import type { TopicDeep } from './types';

// lagrange, dotcross, normal, regression.
export const DEEP_11: Record<string, TopicDeep> = {
  lagrange: {
    lectures: [
      {
        title: 'Lecture 1: Making the most of a limit',
        summary: 'Recognise an objective and a constraint, solve simple problems by substitution, and read the picture of a constraint line touching a contour.',
        blocks: [
          { t: 'p', text: 'Many real questions share one shape: you want as much as possible of something (output, area, food grown), but the inputs draw on a shared limit, such as hours in a day, solar energy, water or a length of material. The quantity to make as large (or as small) as possible is the **objective**. The limit is the **constraint**.' },
          { t: 'p', text: 'Without a limit you would use partial derivatives: set ∂f/∂x = 0 and ∂f/∂y = 0 and look for a peak. With a limit that usually fails. Take a rectangular garden bed with sides x and y metres and 16 m of edging to go round it. Its area `A = xy` has no peak at all: make x and y bigger and A grows for ever. The only thing that stops it is the edging, `2x + 2y = 16`, which simplifies to `x + y = 8`.' },
          { t: 'example', title: 'Substitution: one letter out', question: 'With 16 m of edging, which rectangle encloses the most area?', steps: [
            'Use the constraint to remove one letter: y = 8 − x.',
            'Substitute into the objective: A = x(8 − x) = 8x − x². Now A depends on x alone.',
            'Differentiate and set to zero: dA/dx = 8 − 2x = 0, so x = 4, and then y = 8 − 4 = 4.',
            'Second derivative: d²A/dx² = −2 < 0, so this is a maximum, not a minimum.',
            'Area: A = 4 × 4 = 16 m². A 6 m by 2 m bed uses the same edging but encloses only 12 m².'
          ], answer: 'A 4 m by 4 m square, enclosing 16 m²' },
          { t: 'visual', v: { kind: 'graph', plot: 'constraint' } },
          { t: 'p', text: 'The picture shows the same problem on a map of x and y. The curves are **contours** of the objective: along each one xy stays the same (7, 16 and 25 m², rising towards the top right). The straight line is the constraint `x + y = 8`, and every possible bed is a point on it. Walk along it from (1, 7): you start on the contour A = 7, climb to A = 16 at (4, 4), then fall back to A = 7 at (7, 1). The contour A = 25 is out of reach.' },
          { t: 'p', text: 'At the best point the line does not cross the contour: it just **touches** it. This is the key picture for the whole topic. Wherever the line crosses a contour, sliding along it towards the higher side does better, so a crossing point can never be the best.' },
          { t: 'note', text: 'Two tempting shortcuts fail in general. Putting everything into one input (x = 8, y = 0) gives zero area, because a product needs some of both. And the equal split only worked here because x and y use up the edging at the same rate. When one input uses more of the limit per unit, the best split is uneven.' },
          { t: 'check', q: 'With 20 m of edging, what is the largest rectangular bed, and which contour in the picture would its constraint line touch?', a: 'Now x + y = 10, so A = x(10 − x) = 10x − x², and dA/dx = 10 − 2x = 0 gives x = 5. The best bed is a 5 m square of area 25 m², so the line x + y = 10 touches the outer contour A = 25 at (5, 5).' }
        ]
      },
      {
        title: 'Lecture 2: Why the gradients line up',
        summary: 'Explain why ∇f = λ∇g at a constrained best point, and use the three Lagrange equations to find maximum and minimum candidates.',
        blocks: [
          { t: 'p', text: 'Substitution works when you can solve the constraint for one letter. Often you cannot (try x² + xy + y³ = 10), and with three or more inputs it gets messy fast. Joseph-Louis Lagrange’s idea, from the late 18th century, was to turn the touching picture straight into equations.' },
          { t: 'p', text: 'Recall from partial derivatives that the **gradient** `∇f = (∂f/∂x, ∂f/∂y)` points straight uphill and is at right angles to the contour through that point. The constraint g(x, y) = c is itself a contour of the function g, so ∇g is at right angles to the constraint curve. Where the constraint touches a contour of f, the two curves share a tangent, so both right-angled arrows lie along the same line. One is a multiple of the other: `∇f = λ∇g` for some number λ (lambda), the **Lagrange multiplier**.' },
          { t: 'p', text: 'Written out, that is two equations, `∂f/∂x = λ ∂g/∂x` and `∂f/∂y = λ ∂g/∂y`. Add the constraint g = c and you have three equations for three unknowns x, y and λ, the kind of system you met in simultaneous equations. A tidy way to remember all three is the **Lagrangian** `ℒ = f − λ(g − c)`: setting its partial derivatives with respect to x, y and λ to zero gives exactly those equations.' },
          { t: 'example', title: 'Largest and smallest on a circle', question: 'Find the largest and smallest values of f = x + y for points on the circle x² + y² = 8.', steps: [
            'Gradients: ∇f = (1, 1) and ∇g = (2x, 2y), where g = x² + y².',
            'Lagrange equations: 1 = 2λx and 1 = 2λy. λ cannot be 0 (that would say 1 = 0), so x = y = 1 ÷ (2λ).',
            'Constraint: x² + x² = 8, so x² = 4 and x = 2 or x = −2.',
            'Candidates: (2, 2) with f = 4 and λ = 1/4, and (−2, −2) with f = −4 and λ = −1/4.',
            'Compare the values: the larger is the maximum, the smaller the minimum.'
          ], answer: 'Largest value 4 at (2, 2); smallest value −4 at (−2, −2)' },
          { t: 'p', text: 'The method found both answers at once. Picture the lines x + y = k sliding across the circle: the last one to touch it at the top right has k = 4, and the last at the bottom left has k = −4. Lagrange’s equations find every point where the constraint touches a contour, so they give **candidates**. You still compare their values, or think about the picture, to decide which is the maximum and which the minimum.' },
          { t: 'note', text: 'λ can be positive, negative or zero. Its sign says whether ∇f points the same way as ∇g or the opposite way, and in Lecture 3 its size turns out to be the most useful number in the whole calculation.' },
          { t: 'check', q: 'Use Lagrange’s method on the garden bed from Lecture 1, writing the constraint as 2x + 2y = 16. What are x, y and λ?', a: '∇A = (y, x) and ∇g = (2, 2), so y = 2λ and x = 2λ. The constraint gives 4λ + 4λ = 16, so λ = 2 and x = y = 4, the same 4 m square as before.' }
        ]
      },
      {
        title: 'Lecture 3: What λ is worth',
        summary: 'Interpret the Lagrange multiplier as the extra best output from one more unit of the limited resource, and use the equal-marginal rule to explain uneven splits.',
        blocks: [
          { t: 'p', text: 'The multiplier is not a helper to throw away. Suppose the limit c grows by a little, Δc. The best point moves a little, by Δx and Δy, and the best value f* changes by about `Δf ≈ (∂f/∂x)Δx + (∂f/∂y)Δy`. At the best point each ∂f is λ times the matching ∂g, so this is `λ[(∂g/∂x)Δx + (∂g/∂y)Δy] ≈ λΔg = λΔc`. So `df*/dc = λ`: **λ is the extra best output from one more unit of the limited resource**. Economists call it the **shadow value** of the resource, measured in units of output per unit of resource.' },
          { t: 'p', text: 'Test it on the garden: λ = 2 m² per metre of edging. With 17 m of edging the best bed is a square of side 4.25 m, with area 18.0625 m², about 2.06 m² more than 16. That is close to λ = 2, and it gets closer for smaller changes.' },
          { t: 'example', title: 'An off-grid workshop', question: 'A workshop runs on 200 kWh of solar energy a day. Its output is Q = 10√(LK) units, where L is labour hours at the benches (1 kWh each, for lights and power tools) and K is machine hours (4 kWh each). So L + 4K = 200. Find the best plan and λ.', steps: [
            'Partial derivatives: ∂Q/∂L = 5√(K/L) and ∂Q/∂K = 5√(L/K). The constraint’s gradient is ∇g = (1, 4).',
            'Lagrange: 5√(K/L) = λ and 5√(L/K) = 4λ. Dividing the second equation by the first gives L/K = 4, so L = 4K.',
            'Constraint: 4K + 4K = 200, so K = 25 machine hours and L = 100 labour hours.',
            'Output: Q = 10√(100 × 25) = 10 × 50 = 500 units. Multiplier: λ = 5√(25/100) = 2.5 units per kWh.',
            'Compare equal hours, L = K = 40, which also uses 40 + 160 = 200 kWh: Q = 10√1600 = 400 units, a fifth less.'
          ], answer: '100 labour hours and 25 machine hours give 500 units; each extra kWh is worth about 2.5 units' },
          { t: 'p', text: 'Two lessons hide here. First, the hours are far from equal, because a machine hour uses four times the energy. What does come out equal is the energy: 100 kWh to each input. That is no accident: for an output of the form x^α y^β, the best plan gives each input a share of the resource in proportion to its exponent, here ½ and ½.' },
          { t: 'p', text: 'Second, ∇Q = λ∇g says `(∂Q/∂L) ÷ 1 = (∂Q/∂K) ÷ 4`: extra output per kWh is the same for both inputs. **At the best plan, the last kWh produces the same extra output whichever input it goes to.** Otherwise, moving a kWh from the weaker use to the stronger would do better. This is the **equal-marginal rule**, one of the central ideas of economics.' },
          { t: 'note', text: 'When a plan faces several limits (energy, floor space, hours of daylight), each has its own multiplier. The largest multiplier marks the limit most worth easing.' },
          { t: 'check', q: 'Use λ to predict the best output with 220 kWh, then check it exactly.', a: 'λ predicts 500 + 20 × 2.5 = 550 units. Exactly: L = 4K and 8K = 220, so K = 27.5 and L = 110, giving Q = 10√3025 = 550. It is exact here because the best output, 2.5 × energy, is a straight line in the energy.' }
        ]
      },
      {
        title: 'Lecture 4: “At most” limits, more inputs and checks',
        summary: 'Handle limits that may not bind, extend the method to three inputs, and check what kind of point you have found.',
        blocks: [
          { t: 'p', text: 'Lagrange’s equations find where the constraint touches a contour, but a careful solver asks three more questions. Is it a maximum or a minimum? Compare the candidates. Is the limit really an equality? Real limits usually say **at most**, such as x + y ≤ 8. And are there edges? Hours and litres cannot be negative, so the ends of the allowed region are candidates too.' },
          { t: 'p', text: 'For an “at most” limit there are two cases. If the best point without the limit already fits inside it, the limit does not bind and λ = 0: more of the resource would not help. Otherwise the answer sits on the boundary, where Lagrange’s method applies with λ > 0 for a maximum. These two cases grow into the **Karush–Kuhn–Tucker conditions** of operational research.' },
          { t: 'example', title: 'A limit that may or may not bind', question: 'A greenhouse row yields Y = 50 − (x − 2)² − (y − 3)² kg, where x and y are daily litres of water and of nutrient feed (too much of either harms the plants). Find the best plan if the pump can deliver at most 8 litres a day in total, and if it can deliver at most 4.', steps: [
            'Without a limit, the peak is at x = 2, y = 3, with Y = 50 kg, using 5 litres.',
            'Limit 8 litres: 5 ≤ 8, so the peak is allowed. The limit does not bind: λ = 0.',
            'Limit 4 litres: the peak is not allowed, so use x + y = 4. Lagrange: −2(x − 2) = λ and −2(y − 3) = λ, so x − 2 = y − 3 and y = x + 1.',
            'Constraint: x + (x + 1) = 4, so x = 1.5 and y = 2.5. Then λ = −2(1.5 − 2) = 1.',
            'Yield: Y = 50 − 0.25 − 0.25 = 49.5 kg.'
          ], answer: 'With 8 litres: x = 2, y = 3, Y = 50 kg and λ = 0. With 4 litres: x = 1.5, y = 2.5, Y = 49.5 kg and λ = 1' },
          { t: 'p', text: 'More inputs fit the same pattern: with three inputs, `∇f = λ∇g` is three equations, plus the constraint. With two constraints g = c and h = d, the condition becomes `∇f = λ∇g + μ∇h`, one multiplier per limit.' },
          { t: 'example', title: 'Three inputs: the nearest point of a plane', question: 'Find the point of the plane x + 2y + 2z = 18 nearest to the origin.', steps: [
            'Minimise the squared distance f = x² + y² + z² (same best point, no square root).',
            '∇f = (2x, 2y, 2z) and ∇g = (1, 2, 2). So 2x = λ, 2y = 2λ, 2z = 2λ, giving x = λ/2, y = λ, z = λ.',
            'Constraint: λ/2 + 2λ + 2λ = 4.5λ = 18, so λ = 4 and the point is (2, 4, 4).',
            'Distance: √(4 + 16 + 16) = √36 = 6.'
          ], answer: '(2, 4, 4), at distance 6 from the origin' },
          { t: 'p', text: 'The arrow to (2, 4, 4) is twice (1, 2, 2), the plane’s coefficients. That arrow is the plane’s **normal**, at right angles to it, an idea the dot and cross product topic builds on.' },
          { t: 'check', q: 'In the greenhouse with a 4-litre pump, what does λ = 1 tell you, and what happens to λ as the limit rises towards 5 litres?', a: 'One more litre of pump capacity adds about 1 kg of yield. Exactly, a limit of c litres gives a best yield of 50 − (c − 5)² ÷ 2, with slope 5 − c: 1 at c = 4, falling to 0 at c = 5, where the peak becomes reachable.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'The rainwater tank that uses the least sheet',
        field: 'engineering',
        setup: 'A farm needs a closed cylindrical tank holding 2 m³ (2000 litres) of rainwater, rolled and welded from steel sheet. Every square metre of sheet is material to make, carry and weld, so the engineer wants the radius r and height h that use the least. The sheet area is `A = 2πr² + 2πrh` (two round ends plus the curved side), and the volume constraint is `πr²h = 2`.',
        steps: [
          'Gradients: ∇A = (4πr + 2πh, 2πr) and ∇V = (2πrh, πr²).',
          'The h-equation is 2πr = λπr², so λ = 2/r.',
          'The r-equation is 4πr + 2πh = λ × 2πrh = (2/r) × 2πrh = 4πh. Dividing by 2π: 2r + h = 2h, so h = 2r. The height equals the diameter.',
          'Constraint: πr² × 2r = 2, so r³ = 1/π ≈ 0.3183, giving r ≈ 0.683 m and h ≈ 1.366 m.',
          'Sheet: A = 2πr² + 2πr(2r) = 6πr² = 6π × 0.4662 ≈ 8.79 m².',
          'Compare: a slim tank with r = 0.5 m needs h = 2 ÷ (π × 0.25) ≈ 2.55 m and about 9.57 m² of sheet. A squat one with r = 1 m needs h ≈ 0.64 m and about 10.28 m².',
          'Multiplier: λ = 2/r ≈ 2.93 m² per m³, so each extra cubic metre of capacity needs roughly 2.9 m² more sheet at the best shape.'
        ],
        result: 'The best tank is as tall as it is wide: radius about 0.68 m, height about 1.37 m, using 8.79 m² of sheet. The slim and squat designs need about 9% and 17% more.',
        insight: 'The neat rule “height equals diameter” assumes the ends and the side are the same sheet. If the ends must be k times thicker, minimising k × 2πr² + 2πrh with the same method gives h = 2kr, so thicker ends push the best shape taller. That is one reason drinks cans, whose ends are thicker than their thin walls, are taller than they are wide.'
      },
      {
        title: 'Sharing irrigation water between two fields',
        field: 'economics',
        setup: 'A farm has 130 thousand m³ of irrigation water for the season and two fields. Field A yields `30√w₁` tonnes of grain and field B yields `20√w₂` tonnes, where w₁ and w₂ are the water each receives in thousands of m³. The square roots model **diminishing returns**: the first water matters most. The constraint is `w₁ + w₂ = 130`.',
        steps: [
          'Partial derivatives of total yield Y: ∂Y/∂w₁ = 15/√w₁ and ∂Y/∂w₂ = 10/√w₂. The constraint’s gradient is (1, 1).',
          'Lagrange: 15/√w₁ = λ and 10/√w₂ = λ. So √w₁ ÷ √w₂ = 15 ÷ 10 = 3/2, and squaring, w₁ ÷ w₂ = 9/4.',
          'Split 130 in the ratio 9 : 4: w₁ = 130 × 9/13 = 90 and w₂ = 130 × 4/13 = 40.',
          'Yield: 30√90 + 20√40 ≈ 284.6 + 126.5 = 411.1 tonnes.',
          'Multiplier: λ = 15/√90 ≈ 1.58 tonnes per thousand m³, and 10/√40 ≈ 1.58 gives the same ✓.',
          'Compare: an equal split of 65 each gives 50√65 ≈ 403.1 tonnes. All 130 to the better field gives 30√130 ≈ 342.1 tonnes.'
        ],
        result: 'Give field A 90 thousand m³ and field B 40 thousand m³, for about 411 tonnes. Each extra thousand m³ would add roughly 1.6 tonnes.',
        insight: 'This is the equal-marginal rule at work: at the best split, the last thousand m³ adds the same 1.58 tonnes in either field. The equal split wastes 8 tonnes and the all-in-one plan wastes 69. The multiplier also helps the farm judge water-saving work: lining a channel to save 10 thousand m³ would be worth about 16 tonnes of grain.'
      },
      {
        title: 'Light takes the quickest path',
        field: 'physics',
        setup: 'A lamp A is 1.0 m above a still pond, and a point B on the bottom is 1.0 m below the surface and 1.5 m along. **Fermat’s principle** says light travels along the path that takes the least time. Light moves at about 3.00 × 10⁸ m/s in air and 3.00 × 10⁸ ÷ 1.33 ≈ 2.26 × 10⁸ m/s in water. Where does the ray cross the surface?',
        steps: [
          'Let x₁ be the horizontal distance covered in air and x₂ in water. The constraint is x₁ + x₂ = 1.5.',
          'Time taken: T = √(1 + x₁²) ÷ v₁ + √(1 + x₂²) ÷ v₂, each path length coming from Pythagoras.',
          '∂T/∂x₁ = x₁ ÷ (v₁√(1 + x₁²)). The fraction x₁ ÷ √(1 + x₁²) is sin θ₁, where θ₁ is the angle between the ray and the vertical. In the same way ∂T/∂x₂ = sin θ₂ ÷ v₂.',
          'Lagrange, with constraint gradient (1, 1): sin θ₁ ÷ v₁ = λ = sin θ₂ ÷ v₂.',
          'So sin θ₁ ÷ sin θ₂ = v₁ ÷ v₂ = 1.33. This is **Snell’s law** of refraction.',
          'Solving numerically: x₁ ≈ 0.912 m and x₂ ≈ 0.588 m, so θ₁ ≈ 42.4° and θ₂ ≈ 30.4°. Check: sin 42.4° ÷ sin 30.4° ≈ 0.674 ÷ 0.507 ≈ 1.33 ✓.',
          'The trip takes about 9.654 ns, against 9.708 ns along the straight line from A to B.'
        ],
        result: 'The ray meets the water about 0.91 m along and bends from 42° to 30° from the vertical, just as Snell’s law predicts.',
        insight: 'The straight line is shortest in distance but not in time, because it spends longer in the slow water. The multiplier has a meaning too: λ = sin θ₁ ÷ v₁ ≈ 2.25 × 10⁻⁹ s per metre, so moving B 1 cm further along delays the light by about 0.0225 ns. A whole law of optics drops out of “touching contours”.'
      },
      {
        title: 'The biggest planter box from 3 m² of boards',
        field: 'everyday',
        setup: 'A family has 3 m² of outdoor boards to build an open-topped planter box with a base for the patio. Which length x, width y and depth z hold the most compost? The volume is `V = xyz`, and the boards cover the base and four sides: `xy + 2xz + 2yz = 3` (ignoring board thickness and offcuts).',
        steps: [
          'Gradients: ∇V = (yz, xz, xy) and ∇g = (y + 2z, x + 2z, 2x + 2y).',
          'Lagrange: yz = λ(y + 2z), xz = λ(x + 2z) and xy = λ(2x + 2y).',
          'Multiply the first equation by x and the second by y. Both left sides become xyz, so λ(xy + 2xz) = λ(xy + 2yz), giving 2xz = 2yz and x = y.',
          'Multiply the third equation by z: xyz = λ(2xz + 2yz). Matching it with the first times x gives xy + 2xz = 2xz + 2yz, so xy = 2yz and x = 2z.',
          'So x = y = 2z. The constraint becomes 4z² + 4z² + 4z² = 12z² = 3, so z = 0.5 m and x = y = 1 m.',
          'Volume: 1 × 1 × 0.5 = 0.5 m³, which is 500 litres.',
          'Compare: a cube (5s² = 3, s ≈ 0.775 m) holds about 0.465 m³. A 1.2 m square base leaves (3 − 1.44) ÷ 4.8 = 0.325 m for the depth: 0.468 m³.'
        ],
        result: 'Build it 1 m by 1 m and 0.5 m deep, holding 500 litres. Here λ = yz ÷ (y + 2z) = 0.5 ÷ 2 = 0.25, so another square metre of board would add about 250 litres.',
        insight: 'The cube, the “equal split”, is not the answer because there is no top to build. A neat check: put two of these boxes rim to rim and you get a closed box made from 6 m² of board. The best closed box is a cube, here 1 m on each side, so the best open box is exactly half a cube.'
      }
    ],
    python: {
      intro: 'Real constrained problems rarely have tidy algebra, so they are solved numerically. These examples search along a constraint with numpy arrays, solve the three Lagrange equations at once with Newton’s method, and share water between four fields with a simple greedy rule that rediscovers the equal-marginal principle.',
      examples: [
        {
          title: 'Search along the constraint',
          explain: [
            '`plan` makes trial values of the machine hours K with `np.linspace`. For each one the constraint `L + mK = 200` fixes the labour hours, so every trial is a point on the constraint line. `np.maximum(..., 0)` stops a tiny rounding error making L negative at the far end.',
            '`np.argmax(Q)` finds the trial with the most output. This brute-force search agrees with the Lagrange answer: K = 25, L = 100, Q = 500.',
            'Running the search again with 201 kWh and subtracting estimates df*/dc, the change in the best output per extra kWh. It matches λ = 2.5 units per kWh.',
            'The chart shows output rising and then falling as you walk along the constraint, with its single peak marked.'
          ],
          code: `import numpy as np
from bedrock import plot, scatter, show

E = 200.0      # kWh of energy per day
m = 4.0        # kWh per machine hour (a labour hour uses 1 kWh)


def output(L, K):
    return 10 * np.sqrt(L * K)


def plan(energy, n):
    K = np.linspace(0, energy / m, n)     # machine hours to try
    L = np.maximum(energy - m * K, 0)     # labour hours left over
    return K, L, output(L, K)


K, L, Q = plan(E, 1001)
i = int(np.argmax(Q))
print(f'best: K = {K[i]:.2f} h, L = {L[i]:.2f} h, Q = {Q[i]:.1f} units')
e = E / (1 + m)                           # equal hours: L = K = e
print(f'equal hours, L = K = {e:.1f}: Q = {output(e, e):.1f} units')

gain = plan(E + 1, 200001)[2].max() - plan(E, 200001)[2].max()
print(f'one more kWh adds {gain:.3f} units: this is λ')

plot(K, Q, label='output along the energy limit')
scatter([K[i]], [Q[i]], label='best point')
show(title='Output along L + mK = 200', xlabel='machine hours K',
     ylabel='output Q (units)')`,
          output: `best: K = 25.00 h, L = 100.00 h, Q = 500.0 units
equal hours, L = K = 40.0: Q = 400.0 units
one more kWh adds 2.500 units: this is λ`,
          tryThis: [
            'Set `m = 2.0`, so a machine hour uses only 2 kWh. Predict the best K before you run it (hint: the energy still splits equally).',
            'Change `output` to return `10 * K**0.7 * L**0.3`. Lecture 3 says the energy should now split 30 : 70 between labour and machines. Does it?',
            'Search with `plan(E, 8)`, only 8 trial values. How far off is the best point now, and why?'
          ]
        },
        {
          title: 'Newton’s method on the Lagrange equations',
          explain: [
            'The tank problem has three unknowns, r, h and λ. `F` returns the three equations ∂A/∂r − λ∂V/∂r, ∂A/∂h − λ∂V/∂h and V − 2, which are all zero at the answer.',
            '`J` is the Jacobian: the 3 × 3 matrix of partial derivatives of those equations. It plays the part of f′ in one-variable Newton’s method.',
            'Each step solves `J × step = F` with `np.linalg.solve` and subtracts the step, the matrix version of x − f(x) ÷ f′(x). The digits settle within about four steps.',
            'At the end h ÷ r = 2 (height equals diameter) and λ = 2/r ≈ 2.93 m² of sheet per extra m³, matching the scenario.'
          ],
          code: `import numpy as np

V = 2.0                       # volume needed, m³
pi = np.pi


def F(r, h, lam):
    # gradient of area minus λ times gradient of volume, then the limit
    return np.array([4*pi*r + 2*pi*h - lam * 2*pi*r*h,
                     2*pi*r - lam * pi*r**2,
                     pi*r**2*h - V])


def J(r, h, lam):
    # Jacobian: how each equation changes with r, h and λ
    return np.array([[4*pi - 2*pi*lam*h, 2*pi - 2*pi*lam*r, -2*pi*r*h],
                     [2*pi - 2*pi*lam*r, 0.0, -pi*r**2],
                     [2*pi*r*h, pi*r**2, 0.0]])


x = np.array([0.8, 1.0, 2.0])  # first guess for r, h, λ
for step in range(6):
    x = x - np.linalg.solve(J(*x), F(*x))
    r, h, lam = x
    print(f'{step + 1}: r = {r:.5f}  h = {h:.5f}  λ = {lam:.5f}')

area = 2*pi*r**2 + 2*pi*r*h
print(f'h / r = {h / r:.4f}, sheet area = {area:.3f} m²')`,
          output: `1: r = 0.59894  h = 1.49736  λ = 2.87698
2: r = 0.70049  h = 1.26689  λ = 2.92981
3: r = 0.68321  h = 1.35992  λ = 2.92927
4: r = 0.68278  h = 1.36556  λ = 2.92918
5: r = 0.68278  h = 1.36557  λ = 2.92918
6: r = 0.68278  h = 1.36557  λ = 2.92918
h / r = 2.0000, sheet area = 8.788 m²`,
          tryThis: [
            'Start from `[1.0, 1.0, 1.0]`. Newton’s method lands on r = 0, where the Jacobian has no inverse, and breaks down: you get an error or `nan` (not a number) instead of an answer. A reminder that it needs a sensible first guess.',
            'Make the ends twice as thick: change `4*pi*r` to `8*pi*r` in `F` and `4*pi` to `8*pi` in `J`, and start from `[0.5, 2.0, 4.0]` (the old guess now runs away). Check that h ÷ r becomes 4.',
            'Change `V` to 3.0 and compare the new λ with the area gained per extra m³.'
          ]
        },
        {
          title: 'Greedy sharing finds the equal-marginal rule',
          explain: [
            'Four fields yield `a√w` tonnes from w thousand m³ of water. The loop hands out the water in parcels of 0.5, each time to the field where the next parcel adds the most yield.',
            'Lagrange’s equations a/(2√w) = λ give the exact shares, w = W × a² ÷ Σa², and the greedy shares land within one parcel of them.',
            'The last column shows the extra yield from the last unit in each field. They all come out at about 1.59 tonnes: that common value is λ, and the equal values are the equal-marginal rule.',
            'The bar chart shows how uneven the best shares are: the strongest field gets nine times the water of the weakest.'
          ],
          code: `import numpy as np
from bedrock import bar, show

a = np.array([30.0, 20.0, 25.0, 10.0])  # yield factors: yield = a√w
W = 200.0                               # thousand m³ of water
step = 0.5                              # hand out water in small parcels

w = np.zeros(4)
for _ in range(int(W / step)):
    gain = a * (np.sqrt(w + step) - np.sqrt(w))  # extra from next parcel
    w[np.argmax(gain)] += step                   # give it to the best field

exact = W * a**2 / np.sum(a**2)         # from the Lagrange equations
for k in range(4):
    print(f'field {k + 1}: greedy {w[k]:5.1f}, Lagrange {exact[k]:5.1f},'
          f' last unit adds {a[k] / (2 * np.sqrt(w[k])):.2f} t')

print(f'total yield: {np.sum(a * np.sqrt(w)):.1f} t')
print(f'equal split: {np.sum(a * np.sqrt(W / 4)):.1f} t')

bar(['field 1', 'field 2', 'field 3', 'field 4'], w, label='water')
show(title='Best share of 200 thousand m³', ylabel='thousand m³')`,
          output: `field 1: greedy  89.0, Lagrange  88.9, last unit adds 1.59 t
field 2: greedy  39.5, Lagrange  39.5, last unit adds 1.59 t
field 3: greedy  61.5, Lagrange  61.7, last unit adds 1.59 t
field 4: greedy  10.0, Lagrange   9.9, last unit adds 1.58 t
total yield: 636.4 t
equal split: 601.0 t`,
          tryThis: [
            'Make `step` 5.0 instead of 0.5. How close do the greedy shares stay to the Lagrange ones?',
            'Give field 4 a factor of 40. Which field gets the most water now?',
            'Change the yields to `a * w**0.3`. Work out the Lagrange shares by hand first (they are proportional to a raised to a power), then compare.'
          ]
        }
      ]
    }
  },
  dotcross: {
    lectures: [
      {
        title: 'Lecture 1: The dot product: how much two arrows agree',
        summary: 'Calculate a dot product from components, read its sign, and use it to find the work done by a force.',
        blocks: [
          { t: 'p', text: 'Pull a sledge across flat snow with a rope that slopes upwards. Only part of your pull moves the sledge forwards; the rest just lifts the front a little. GCSE physics says work done = force × distance moved **in the direction of the force**. The **dot product** picks out “the part along” automatically, for arrows pointing any way in 2D or 3D.' },
          { t: 'p', text: 'For vectors a = (a₁, a₂, a₃) and b = (b₁, b₂, b₃), multiply matching components and add: `a · b = a₁b₁ + a₂b₂ + a₃b₃`. In 2D, leave out the third term. The answer is a single number, a **scalar**, which is why this is also called the **scalar product**.' },
          { t: 'visual', v: { kind: 'vectors', a: [4, 2], b: [1, 3], angle: true } },
          { t: 'p', text: 'In the picture, a = (4, 2) and b = (1, 3), so a · b = 4 × 1 + 2 × 3 = 10. The same number comes from the lengths and the angle θ between the arrows: `a · b = |a||b| cos θ`. Here |a| = √20 and |b| = √10, so cos θ = 10 ÷ √200 ≈ 0.707 and θ = 45°. Lecture 2 proves that the two formulas always agree.' },
          { t: 'p', text: 'Read |b| cos θ as the length of b’s **shadow** on a, found by dropping a perpendicular from the tip of b onto the line of a. So a · b is the length of a times the length of b’s shadow on it, here √20 × 2.24 ≈ 10.' },
          { t: 'example', title: 'Work done pulling a sledge', question: 'A child pulls a sledge with a rope force F = (40, 30) N, where x is along the ground and y is straight up. The sledge moves d = (12, 0) m across flat snow, then d = (12, 5) m up a straight slope. Find the work done by the pull on each stretch, assuming the rope keeps the same direction.', steps: [
            'Work done is W = F · d, in joules (1 J = 1 N m).',
            'Flat stretch: W = 40 × 12 + 30 × 0 = 480 J. The upward 30 N does no work, because the sledge does not move upwards.',
            'Check with lengths: |F| = √(40² + 30²) = 50 N and cos θ = 40 ÷ 50 = 0.8, so W = 50 × 12 × 0.8 = 480 J ✓.',
            'Slope: W = 40 × 12 + 30 × 5 = 480 + 150 = 630 J. Now the sledge rises 5 m, so the upward part of the pull does work too.'
          ], answer: '480 J on the flat and 630 J up the slope' },
          { t: 'p', text: 'The sign of a dot product says how two arrows relate. **Positive**: the angle is under 90° and they broadly agree. **Zero**: they are **perpendicular**, because cos 90° = 0. **Negative**: the angle is over 90° and they broadly oppose, like friction acting against the motion, which does negative work.' },
          { t: 'note', text: 'A dot product is always one number. Writing (a₁b₁, a₂b₂, a₃b₃) and stopping is the most common slip: the products must be **added**.' },
          { t: 'check', q: 'Are (3, −2, 1) and (2, 4, 2) perpendicular? What about (3, −2, 1) and (1, 1, 1)?', a: '(3, −2, 1) · (2, 4, 2) = 6 − 8 + 2 = 0, so yes, they are perpendicular. (3, −2, 1) · (1, 1, 1) = 3 − 2 + 1 = 2, which is positive, so those two make an acute angle.' }
        ]
      },
      {
        title: 'Lecture 2: Angles, shadows and a proof',
        summary: 'Prove that the two forms of the dot product agree, find angles between 3D directions, and resolve a force along any direction.',
        blocks: [
          { t: 'p', text: 'Why should multiplying components and adding give |a||b| cos θ? Draw a and b from one point, and the third side of the triangle, a − b. The **cosine rule** says `|a − b|² = |a|² + |b|² − 2|a||b| cos θ`.' },
          { t: 'p', text: 'Now work out |a − b|² from components instead: (a₁ − b₁)² + (a₂ − b₂)² + (a₃ − b₃)². Expanding each bracket gives a₁² + a₂² + a₃², plus b₁² + b₂² + b₃², minus 2(a₁b₁ + a₂b₂ + a₃b₃). That is `|a|² + |b|² − 2 a · b`. Comparing the two lines gives `a · b = |a||b| cos θ`. A useful special case: a · a = |a|², the length squared.' },
          { t: 'example', title: 'Angles inside a cube', question: 'A cube has one corner at the origin and edges along the axes. Find the angle between a long diagonal (1, 1, 1) and an edge (1, 0, 0), and between two face diagonals (1, 1, 0) and (0, 1, 1).', steps: [
            'Diagonal and edge: the dot product is 1 × 1 + 1 × 0 + 1 × 0 = 1, and the lengths are √3 and 1.',
            'So cos θ = 1 ÷ √3 ≈ 0.577 and θ ≈ 54.7°.',
            'Face diagonals: the dot product is 0 + 1 + 0 = 1, and both lengths are √2, so cos θ = 1 ÷ 2 and θ = 60°.',
            'Sense check: the origin, (1, 1, 0) and (0, 1, 1) are all √2 apart, so they form an equilateral triangle, whose angles are 60°.'
          ], answer: 'About 54.7° between the long diagonal and an edge; exactly 60° between the face diagonals' },
          { t: 'p', text: 'Dividing a · b by |a| gives the **component** of b along a: the signed length of its shadow. With a **unit vector** û (length 1) this is neat: the component of any force along û is just F · û. This is how mechanics resolves a force along a slope without drawing a single triangle.' },
          { t: 'p', text: 'Take a crate of mass 20 kg on a ramp, with x along the ground and y upwards. Its weight is W = (0, −196.2) N, using g = 9.81 m/s². A ramp rising 0.28 m for every 0.96 m along has unit direction û = (0.96, 0.28), since 0.96² + 0.28² = 1. Then W · û = 0 + (−196.2) × 0.28 ≈ −54.9 N: the weight pulls 54.9 N down the slope. The rest of it, 196.2 × 0.96 ≈ 188.4 N, presses into the ramp.' },
          { t: 'note', text: 'To find an angle, always divide by both lengths: cos θ = a · b ÷ (|a||b|). The dot product alone mixes up direction with size.' },
          { t: 'check', q: 'In a methane molecule the carbon atom sits at the centre of a cube and the four hydrogen atoms at alternate corners, so two of the bonds point along (1, 1, 1) and (1, −1, −1). Find the angle between them.', a: 'The dot product is 1 − 1 − 1 = −1 and each length is √3, so cos θ = −1 ÷ 3 and θ ≈ 109.5°. This is the tetrahedral bond angle from chemistry, and it is obtuse because the dot product is negative.' }
        ]
      },
      {
        title: 'Lecture 3: The cross product',
        summary: 'Calculate a cross product, find its direction with the right-hand rule, and use its length as an area.',
        blocks: [
          { t: 'p', text: 'In three dimensions, two arrows that are not parallel lie in one flat plane, and there is exactly one direction at right angles to that plane. The **cross product** builds an arrow along it: `a × b = (a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁)`. This time the answer is a vector, so it is also called the **vector product**, and it only works in 3D.' },
          { t: 'p', text: 'The pattern is easier than it looks: each component uses the other two, going round the cycle x → y → z → x. It comes from the unit vectors: i × j = k, j × k = i and k × i = j, while going backwards round the cycle gives a minus sign (j × i = −k) and any vector crossed with itself gives 0. Expanding (a₁i + a₂j + a₃k) × (b₁i + b₂j + b₃k) with those rules gives the formula.' },
          { t: 'p', text: 'Its **direction** follows the **right-hand rule**: curl the fingers of your right hand from a towards b, and your thumb points along a × b. Its **length** is `|a × b| = |a||b| sin θ`, the area of the parallelogram with sides a and b. For example, a = (2, 1, 0) and b = (1, 3, 0) both lie flat on the floor, and a × b = (1 × 0 − 0 × 3, 0 × 1 − 2 × 0, 2 × 3 − 1 × 1) = (0, 0, 5): straight up, and the parallelogram has area 5.' },
          { t: 'example', title: 'A cross product in 3D', question: 'Find a × b for a = (1, −1, 2) and b = (3, 0, 1), check it, and find the area of the triangle with sides a and b.', steps: [
            'x-part: a₂b₃ − a₃b₂ = (−1) × 1 − 2 × 0 = −1.',
            'y-part: a₃b₁ − a₁b₃ = 2 × 3 − 1 × 1 = 5.',
            'z-part: a₁b₂ − a₂b₁ = 1 × 0 − (−1) × 3 = 3. So a × b = (−1, 5, 3).',
            'Check it is perpendicular to both: (−1, 5, 3) · (1, −1, 2) = −1 − 5 + 6 = 0 and (−1, 5, 3) · (3, 0, 1) = −3 + 0 + 3 = 0 ✓.',
            'Length: √(1 + 25 + 9) = √35 ≈ 5.92, the parallelogram’s area. The triangle is half of it: about 2.96.'
          ], answer: 'a × b = (−1, 5, 3), and the triangle’s area is ½√35 ≈ 2.96' },
          { t: 'p', text: 'Swap the order and your fingers curl the other way, so `b × a = −(a × b)`: same length, opposite direction. Here, unlike ordinary multiplication, order matters. Parallel arrows have sin θ = 0, so their cross product is the zero vector.' },
          { t: 'note', text: 'The middle component is a₃b₁ − a₁b₃, not a₁b₃ − a₃b₁. Following the cycle (z then x for the y-part) keeps the sign right, and checking that the answer is perpendicular to both a and b catches any slip.' },
          { t: 'check', q: 'For the flat vectors a = (2, 1, 0) and b = (1, 3, 0), what is b × a, and which way does it point?', a: 'b × a = (0, 0, −5), straight down. Curling from b to a is clockwise seen from above, so the right-hand rule points your thumb down. It has the same length as a × b and the opposite direction.' }
        ]
      },
      {
        title: 'Lecture 4: Turning, planes and volumes',
        summary: 'Use cross and dot products together for torque, equations of planes and volumes, the tools behind mechanics and 3D graphics.',
        blocks: [
          { t: 'p', text: 'A force F applied at position r, measured from a pivot, has a turning effect called **torque**: `τ = r × F`, in newton metres. Its length |r||F| sin θ is the GCSE moment, force × perpendicular distance, and its direction is the axis the force tries to turn things about. This is why a spanner works best when you push at right angles to the handle, and why a longer handle helps.' },
          { t: 'p', text: 'A **plane** is fixed by one point P on it and a **normal** n at right angles to it. A point R lies in the plane exactly when the arrow from P to R is perpendicular to n: `n · (R − P) = 0`. Writing R = (x, y, z) and n = (a, b, c), that becomes `ax + by + cz = d`, where d = n · P. Given three points of a plane, the cross product of two edges gives the normal.' },
          { t: 'example', title: 'A plane through three points', question: 'Find the equation of the plane through P(1, 0, 0), Q(0, 2, 0) and R(0, 0, 3), and its distance from the origin.', steps: [
            'Two edges: Q − P = (−1, 2, 0) and R − P = (−1, 0, 3).',
            'Normal: n = (2 × 3 − 0 × 0, 0 × (−1) − (−1) × 3, (−1) × 0 − 2 × (−1)) = (6, 3, 2).',
            'd = n · P = 6 × 1 + 3 × 0 + 2 × 0 = 6, so the plane is 6x + 3y + 2z = 6.',
            'Check Q: 0 + 6 + 0 = 6 ✓. Check R: 0 + 0 + 6 = 6 ✓.',
            'Distance from the origin: d ÷ |n| = 6 ÷ √(36 + 9 + 4) = 6 ÷ 7 ≈ 0.857, the shadow of P on the unit normal.'
          ], answer: '6x + 3y + 2z = 6, at distance 6/7 ≈ 0.857 from the origin' },
          { t: 'p', text: 'Three arrows a, b and c from one corner make a slanted box, a **parallelepiped**. Its base has area |b × c|, and its height is the component of a along that base’s normal, so its volume is the **scalar triple product** `|a · (b × c)|`. If it is 0, the box is flat: the three arrows lie in one plane.' },
          { t: 'p', text: 'Both products appear constantly together. Torque and angular momentum are cross products, while work and power are dot products. Every 3D game crosses two edges of each triangle to find its normal, then dots that normal with the light direction to decide how brightly to draw it.' },
          { t: 'check', q: 'Do (1, 2, 3), (2, 0, 1) and (3, 2, 4) lie in one plane through the origin?', a: '(2, 0, 1) × (3, 2, 4) = (0 × 4 − 1 × 2, 1 × 3 − 2 × 4, 2 × 2 − 0 × 3) = (−2, −5, 4). Then (1, 2, 3) · (−2, −5, 4) = −2 − 10 + 12 = 0, so yes: the box is flat. Indeed (3, 2, 4) = (1, 2, 3) + (2, 0, 1).' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'A proton in a magnet: force without work',
        field: 'physics',
        setup: 'In a laboratory, protons travel at v = (3.0 × 10⁶, 0, 0) m/s into a magnet whose field B = (0, 0, 0.50) T points straight up. A moving charge q in a magnetic field feels the force `F = q v × B`. A proton has charge q = 1.602 × 10⁻¹⁹ C and mass m = 1.673 × 10⁻²⁷ kg. Which way is it pushed, and what does that do?',
        steps: [
          'Cross product: v × B = (0 × 0.50 − 0 × 0, 0 × 0 − 3.0 × 10⁶ × 0.50, 3.0 × 10⁶ × 0 − 0 × 0) = (0, −1.5 × 10⁶, 0).',
          'Force: F = q v × B = (0, −2.40 × 10⁻¹³, 0) N, sideways, at right angles to both the motion and the field.',
          'The power a force delivers is F · v, and here F · v = 0 because F has no part along v. The force does no work, so the proton’s speed never changes.',
          'A force of fixed size always at right angles to the motion bends the path into a circle. Setting |F| = mv²/r gives r = mv ÷ (qB) = (1.673 × 10⁻²⁷ × 3.0 × 10⁶) ÷ (1.602 × 10⁻¹⁹ × 0.50) ≈ 0.063 m.',
          'One lap takes 2πr ÷ v = 2πm ÷ (qB) ≈ 1.3 × 10⁻⁷ s, whatever the speed.',
          'If the proton also drifted upwards, say v = (3.0 × 10⁶, 0, 1.0 × 10⁶) m/s, v × B would be unchanged, because the part of v along B has a zero cross product with B. It would circle while drifting up: a helix.'
        ],
        result: 'The proton feels a sideways force of 2.4 × 10⁻¹³ N and circles at constant speed, with radius about 6.3 cm, once every 0.13 microseconds.',
        insight: 'The cross product makes the magnetic force perpendicular to the velocity, and the dot product then shows it can never speed a charge up or slow it down: it only steers. The speed-independent lap time is the idea behind the cyclotron, and the helix is how charged particles from the Sun spiral along Earth’s magnetic field towards the poles, lighting up the aurora.'
      },
      {
        title: 'Tightening a wheel nut',
        field: 'engineering',
        setup: 'A wheel nut must be tightened to about 110 N m, a typical figure for a family car. The axle points along z, straight out of the wheel towards the person, and a 0.40 m spanner lies along x, so the hand is at r = (0.40, 0, 0) m from the nut. Pushing awkwardly, the person applies F = (60, −240, −50) N: mainly down, but partly along the handle and partly towards the wheel. The torque is `τ = r × F`.',
        steps: [
          'x-part: r₂F₃ − r₃F₂ = 0 × (−50) − 0 × (−240) = 0.',
          'y-part: r₃F₁ − r₁F₃ = 0 × 60 − 0.40 × (−50) = 20 N m.',
          'z-part: r₁F₂ − r₂F₁ = 0.40 × (−240) − 0 × 60 = −96 N m.',
          'Only the z-part turns the nut about its axis. Its minus sign means clockwise as seen looking at the wheel, which tightens an ordinary right-hand thread.',
          'The y-part, 20 N m, only tries to tip the spanner off the nut. The 60 N along the handle gives no torque at all: it is parallel to r, and parallel arrows have a zero cross product.',
          'The push has size |F| = √(60² + 240² + 50²) ≈ 252 N, yet gives only 96 N m of tightening.',
          'To reach 110 N m with this spanner, the downward part must be 110 ÷ 0.40 = 275 N. Keeping 240 N, the handle would need to be 110 ÷ 240 ≈ 0.46 m long.'
        ],
        result: 'The nut receives 96 N m, short of the 110 N m needed. A firmer push straight down (275 N), or a 0.46 m handle, would do it.',
        insight: 'The cross product sorts a clumsy push into its parts automatically: the part along the handle is wasted, the part towards the wheel only tips the spanner, and just the part perpendicular to the handle in the wheel’s plane tightens the nut. That is why torque wrenches have long handles and you are told to push at right angles to them.'
      },
      {
        title: 'Lighting a roof in a 3D game',
        field: 'technology',
        setup: 'A game engine draws a house roof as triangles. One has corners P = (0, 0, 0), Q = (4, 0, 0) and R = (0, 3, 2) in metres, with z upwards. To shade it, the engine compares the unit normal n̂ with the unit vector ŝ towards the sun using **Lambert’s cosine law**: brightness = n̂ · ŝ, or 0 if that is negative.',
        steps: [
          'Edges from P: e₁ = Q − P = (4, 0, 0) and e₂ = R − P = (0, 3, 2).',
          'Normal: e₁ × e₂ = (0 × 2 − 0 × 3, 0 × 0 − 4 × 2, 4 × 3 − 0 × 0) = (0, −8, 12).',
          'Its length is √(64 + 144) = √208 ≈ 14.42, so n̂ ≈ (0, −0.555, 0.832).',
          'With the sun towards ŝ = (0.6, 0, 0.8): n̂ · ŝ ≈ 0 + 0 + 0.832 × 0.8 ≈ 0.67, so the roof is drawn at 67% of full brightness.',
          'Later the sun is low behind the roof, ŝ = (0, 0.96, 0.28): n̂ · ŝ ≈ −0.533 + 0.233 ≈ −0.30. Negative means the roof faces away, so its brightness is 0.',
          'A camera at C = (2, −10, 3) sees the triangle’s front if the normal points towards it: (0, −8, 12) · (2, −10, 3) = 80 + 36 = 116 > 0, so it is drawn.',
          'Listing the corners as P, R, Q instead gives e₂ × e₁ = (0, 8, −12). The dot product becomes −116, and the engine skips the triangle as a back face.'
        ],
        result: 'The roof is drawn at about 67% brightness in the first sunlight and goes dark when the sun is behind it. The camera sees it only if its corners are listed in the right order.',
        insight: 'One cross product and two dot products per triangle take very little computing, so games can shade millions of triangles many times a second. And the order of the cross product really matters: swap two corners and the normal flips, the roof turns inside out and vanishes from the screen.'
      },
      {
        title: 'Should the solar panels lie flat?',
        field: 'everyday',
        setup: 'A family in southern England (latitude about 51.5° N) is fitting solar panels to a south-facing roof tilted at 35°. Take x east, y north and z up. The roof’s unit normal is n = (0, −sin 35°, cos 35°) ≈ (0, −0.574, 0.819). At midday the sun is due south at an elevation e above the horizon, so the unit vector towards it is s = (0, −cos e, sin e). The share of full sunlight each square metre of panel catches is n · s.',
        steps: [
          'Midday elevation is 90° − latitude + the sun’s declination: about 90 − 51.5 + 23.4 = 61.9° in late June, 38.5° at the March and September equinoxes and 90 − 51.5 − 23.4 = 15.1° in late December.',
          'Dot product: n · s = sin 35° cos e + cos 35° sin e, which the addition formula turns into sin(35° + e).',
          'June: sin 96.9° ≈ 0.993. Equinox: sin 73.5° ≈ 0.959. December: sin 50.1° ≈ 0.767.',
          'A panel lying flat has n = (0, 0, 1), so n · s = sin e: about 0.882 in June, 0.623 at the equinox and 0.260 in December.',
          'Tilted ÷ flat: about 1.13 in June, 1.54 at the equinox and 2.94 in December.'
        ],
        result: 'Tilted at 35°, the panels catch between 77% and 99% of the full midday sunlight all year. Lying flat they would catch only 26% in December, so the tilt nearly triples the winter midday light on each panel.',
        insight: 'The dot product of two unit vectors is the cosine of the angle between them, so n · s measures how squarely the light arrives: slanting light is spread over more panel. This is only the geometry. Haze, cloud and the sun’s path through the day matter too, but the cosine factor is why panels in Britain are tilted rather than laid flat.'
      }
    ],
    python: {
      intro: 'numpy has both products built in: `np.dot(a, b)` and `np.cross(a, b)`. These examples check the key facts numerically, shade the faces of a pyramid with Lambert’s law the way a game engine does, and add up `F · dr` along a path to find the work done by a force.',
      examples: [
        {
          title: 'Both products, checked',
          explain: [
            '`np.dot(a, b)` multiplies matching parts and adds them, giving one number. `np.cross(a, b)` gives a new vector.',
            'The angle comes from rearranging a · b = |a||b| cos θ, with `np.linalg.norm` for the lengths and `np.arccos` to undo the cosine.',
            'The checks confirm that a × b is perpendicular to both arrows (both dot products are 0), that b × a = −(a × b), and that |a × b| = |a||b| sin θ.',
            'The last line tests the identity |a × b|² + (a · b)² = |a|²|b|², which is just sin²θ + cos²θ = 1 multiplied by |a|²|b|².'
          ],
          code: `import numpy as np


def fmt(v):
    return '(' + ', '.join(f'{x:g}' for x in v) + ')'


a = np.array([1.0, -1.0, 2.0])
b = np.array([3.0, 0.0, 1.0])

d = np.dot(a, b)                  # multiply matching parts, then add
c = np.cross(a, b)                # a new vector
la, lb = np.linalg.norm(a), np.linalg.norm(b)
theta = np.arccos(d / (la * lb))  # from a · b = |a||b| cos θ

print(f'a · b = {d:g}, angle = {np.degrees(theta):.1f}°')
print(f'a × b = {fmt(c)} and b × a = {fmt(np.cross(b, a))}')
print(f'(a × b) · a = {np.dot(c, a):g}, (a × b) · b = {np.dot(c, b):g}')
print(f'|a × b| = {np.linalg.norm(c):.4f}, '
      f'|a||b| sin θ = {la * lb * np.sin(theta):.4f}')
print(f'|a × b|² + (a · b)² = {np.dot(c, c) + d**2:g}, '
      f'|a|²|b|² = {(la * lb)**2:g}')`,
          output: `a · b = 5, angle = 49.8°
a × b = (-1, 5, 3) and b × a = (1, -5, -3)
(a × b) · a = 0, (a × b) · b = 0
|a × b| = 5.9161, |a||b| sin θ = 5.9161
|a × b|² + (a · b)² = 60, |a|²|b|² = 60`,
          tryThis: [
            'Change b to `[2.0, -2.0, 4.0]`, which is parallel to a. The cross product becomes zero, but the angle prints as `nan`, with a warning: rounding pushes the cosine a hair above 1. Fix it with `np.arccos(np.clip(d / (la * lb), -1, 1))`.',
            'Pick any two perpendicular vectors and check that `np.dot` gives 0 and the cross product’s length equals |a||b|.',
            'Add a third vector c and print `np.dot(a, np.cross(b, c))`, the volume of the box the three arrows span.'
          ]
        },
        {
          title: 'Shading the faces of a pyramid',
          explain: [
            'The pyramid has a square base from (−1, −1, 0) to (1, 1, 0) and its apex at height 1.5. Each face is the triangle made by two neighbouring base corners and the apex.',
            'Going round the base anticlockwise (seen from above), `np.cross(q - p, apex - p)` points outwards for every face. Dividing by the length makes a unit normal.',
            'Brightness is the dot product of the unit normal with the unit vector towards the sun, Lambert’s cosine law, with negative values clipped to 0 because those faces are in shade.',
            'The bar chart shows the sunlit south and east faces and the two dark faces.'
          ],
          code: `import numpy as np
from bedrock import bar, show

apex = np.array([0.0, 0.0, 1.5])
base = [(-1, -1), (1, -1), (1, 1), (-1, 1)]  # anticlockwise from above
names = ['south', 'east', 'north', 'west']
sun = np.array([0.5, -0.6, 0.62])
sun = sun / np.linalg.norm(sun)              # unit vector towards the sun

light = []
for k in range(4):
    p = np.array([*base[k], 0.0])
    q = np.array([*base[(k + 1) % 4], 0.0])
    n = np.cross(q - p, apex - p)            # normal, pointing outwards
    n = n / np.linalg.norm(n) + 0.0          # unit length (+ 0.0 tidies −0)
    b = max(0.0, float(np.dot(n, sun)))      # Lambert's cosine law
    light.append(b)
    print(f'{names[k]:>5} face: normal ({n[0]:5.2f}, {n[1]:5.2f}, '
          f'{n[2]:4.2f}), brightness {b:.2f}')

bar(names, light, label='brightness')
show(title='Sunlight on the faces of a pyramid', ylabel='n̂ · ŝ')`,
          output: `south face: normal ( 0.00, -0.83, 0.55), brightness 0.85
 east face: normal ( 0.83,  0.00, 0.55), brightness 0.76
north face: normal ( 0.00,  0.83, 0.55), brightness 0.00
 west face: normal (-0.83,  0.00, 0.55), brightness 0.00`,
          tryThis: [
            'Move the sun overhead with `sun = np.array([0.0, 0.0, 1.0])`. Why are all four faces now equally bright?',
            'Make the pyramid taller (apex at height 4). What happens to the brightness of the south face, and why?',
            'Reverse the order in the cross product, `np.cross(apex - p, q - p)`. Which faces now look lit, and what has gone wrong?'
          ]
        },
        {
          title: 'Work along a path: adding up F · dr',
          explain: [
            'A path is stored as 2001 points. `np.diff` gives the small steps dr between neighbouring points, and the force is measured at the middle of each step.',
            '`force(mid) * dr` multiplies matching parts, and `np.sum` adds them all, so the total is the sum of every small F · dr: the work done, like an integral built from dot products.',
            'Gravity gives −58.86 J along both the quarter circle and the straight line, the same as F · (end − start) = −19.62 × 3. A force like this, whose work depends only on the ends, is called **conservative**.',
            'The swirling force F = (−y, x) gives different work along the two paths (about 14.14 J against 9 J), so it is not conservative: no potential energy, like height for gravity, could describe it.'
          ],
          code: `import numpy as np

t = np.linspace(0, 1, 2001)
arc = np.column_stack([3 * np.cos(t * np.pi / 2), 3 * np.sin(t * np.pi / 2)])
line = np.column_stack([3 - 3 * t, 3 * t])   # straight from (3, 0) to (0, 3)


def gravity(p):                  # weight of a 2 kg ball, in newtons
    return np.zeros_like(p) + [0.0, -19.62]


def swirl(p):                    # a force circling the origin, F = (−y, x)
    return np.column_stack([-p[:, 1], p[:, 0]])


def work(force, path):
    dr = np.diff(path, axis=0)               # small steps along the path
    mid = (path[:-1] + path[1:]) / 2         # the middle of each step
    return float(np.sum(force(mid) * dr))    # add up F · dr for every step


for name, force in [('gravity', gravity), ('swirl', swirl)]:
    print(f'{name:>7}: arc {work(force, arc):7.3f} J,'
          f' straight line {work(force, line):7.3f} J')`,
          output: `gravity: arc -58.860 J, straight line -58.860 J
  swirl: arc  14.137 J, straight line   9.000 J`,
          tryThis: [
            'Use only 5 points instead of 2001. How far is the arc result for the swirl from 9π/2 ≈ 14.137 J?',
            'Add a path that goes from (3, 0) to (0, 0) and then up to (0, 3). Does gravity still give −58.86 J?',
            'Try the force F = (x, y), which points straight out from the origin. Is it conservative?'
          ]
        }
      ]
    }
  },
  normal: {
    lectures: [
      {
        title: 'Lecture 1: Where the bell comes from',
        summary: 'Explain why so many measurements form a bell shape, read μ and σ from the curve, and use the 68–95–99.7 rule.',
        blocks: [
          { t: 'p', text: 'Weigh 1000 apples from one orchard, sort them into 5 g bins and draw a histogram. You get a hump: most apples near the middle, fewer and fewer further out, and roughly the same on both sides. Adult heights, errors in repeated timings, the lengths of leaves on one tree: collect enough of them and the same smooth, symmetrical **bell curve** appears. It is called the **normal distribution**.' },
          { t: 'p', text: 'Why the same shape so often? Each of these quantities is the **sum of many small, independent effects**. An apple’s mass depends on the sunlight on its branch, water, the tree’s age, its position and much more. A stopwatch error adds up reaction time, a moment’s distraction and the button’s travel. The **central limit theorem** says that adding many independent effects produces a bell, whatever each effect looks like on its own. Lecture 4 comes back to it.' },
          { t: 'p', text: 'Two numbers fix a normal distribution. The **mean** μ is where the peak sits, the centre of symmetry. The **standard deviation** σ measures the spread: roughly the typical distance of values from the mean. We write X ~ N(μ, σ²). Probability is **area** under the curve, and the whole area is 1.' },
          { t: 'visual', v: { kind: 'graph', plot: 'normal' } },
          { t: 'p', text: 'The picture shows the **68–95–99.7 rule**. About 68% of values lie within one σ of the mean (the darker band), about 95% within two σ (both bands together), and about 99.7% within three σ. The curve is symmetrical, so whatever lies outside a band is split equally between the two tails.' },
          { t: 'example', title: 'Apples from one orchard', question: 'An orchard’s apples have masses that are roughly normal with mean 150 g and standard deviation 20 g. Estimate the percentage of apples (a) between 130 g and 170 g, (b) between 110 g and 190 g, (c) heavier than 190 g, (d) lighter than 130 g.', steps: [
            '(a) 130 g and 170 g are 150 − 20 and 150 + 20, one σ either side of the mean: about 68%.',
            '(b) 110 g and 190 g are two σ either side: about 95%.',
            '(c) Outside two σ is 100% − 95% = 5%, split equally between the tails, so about 2.5% are heavier than 190 g.',
            '(d) Outside one σ is 32%, half in each tail, so about 16% are lighter than 130 g.'
          ], answer: 'About 68%, 95%, 2.5% and 16%' },
          { t: 'note', text: 'The 5% outside two standard deviations is shared between **both** tails. A question about one side only (“heavier than”, “below”) wants half of it.' },
          { t: 'p', text: 'The height of the curve is not itself a probability. For a continuous measurement, any one exact value, such as 150.000… g, has probability 0; only ranges have probability, and that is an area. The height is a **probability density**: probability per gram.' },
          { t: 'check', q: 'In the orchard, roughly what percentage of apples weigh between 150 g and 190 g?', a: 'From the mean up to two σ is half of the 95% band, so about 47.5%.' }
        ]
      },
      {
        title: 'Lecture 2: z-scores and the standard normal',
        summary: 'Standardise any normal value to a z-score and use Φ(z) to find areas below, above and between values.',
        blocks: [
          { t: 'p', text: 'There are endless normal distributions, one for every μ and σ, but they all have the same shape, just shifted and stretched. Measure distance from the mean **in standard deviations** and they all become one curve. That count is the **z-score**: `z = (x − μ) ÷ σ`. A positive z is above the mean and a negative z below it.' },
          { t: 'p', text: 'The z-scores of a normal variable follow the **standard normal** distribution N(0, 1). Its area to the left of z is written Φ(z) (capital phi), from tables or a calculator. Values worth knowing: Φ(0) = 0.5, Φ(1) ≈ 0.8413, Φ(1.5) ≈ 0.9332 and Φ(2) ≈ 0.9772. For negative z use symmetry: Φ(−z) = 1 − Φ(z).' },
          { t: 'p', text: 'Three kinds of question then need just that one function. **Below** x: Φ(z). **Above** x: 1 − Φ(z), the small tail on the right. **Between** two values: Φ(z₂) − Φ(z₁). A quick sketch with the wanted area shaded is the best guard against answering for the wrong side.' },
          { t: 'example', title: 'Steel rods off the line', question: 'A machine cuts steel rods whose lengths are normal with mean 250.0 mm and standard deviation 0.4 mm. What fraction are longer than 250.6 mm? What fraction lie between 249.5 mm and 250.6 mm?', steps: [
            'z for 250.6 mm: (250.6 − 250.0) ÷ 0.4 = 0.6 ÷ 0.4 = 1.5.',
            '“Longer than” is the right-hand tail: 1 − Φ(1.5) ≈ 1 − 0.9332 = 0.0668, about 6.7%.',
            'z for 249.5 mm: (249.5 − 250.0) ÷ 0.4 = −1.25, and Φ(−1.25) = 1 − Φ(1.25) ≈ 1 − 0.8944 = 0.1056.',
            'Between: Φ(1.5) − Φ(−1.25) ≈ 0.9332 − 0.1056 = 0.8276, about 82.8%.'
          ], answer: 'About 6.7% are longer than 250.6 mm, and about 82.8% lie between 249.5 mm and 250.6 mm' },
          { t: 'note', text: 'Two slips spoil z-scores. Forgetting to divide (taking z = 0.6) counts millimetres, not standard deviations. Dividing by the variance σ² = 0.16 instead of σ = 0.4 gives z = 3.75, wildly too far out. Always divide by σ itself.' },
          { t: 'p', text: 'z-scores also compare things measured on completely different scales. A value with z = 2 is equally unusual whether it is a rod length, a reaction time or a month’s rainfall.' },
          { t: 'check', q: 'In one athletics club, long jumps have mean 5.5 m and σ = 0.4 m, and 100 m times have mean 13.4 s and σ = 0.6 s. Which is more exceptional: a 6.1 m jump or a 12.2 s sprint?', a: 'Jump: z = (6.1 − 5.5) ÷ 0.4 = 1.5. Sprint: z = (12.2 − 13.4) ÷ 0.6 = −2, and for times, below the mean is better. Only about 2.3% run faster than 12.2 s, while about 6.7% jump further than 6.1 m, so the sprint is more exceptional.' }
        ]
      },
      {
        title: 'Lecture 3: Working backwards, and the curve’s formula',
        summary: 'Find the value that cuts off a given percentage, set a process mean to meet a limit, and read the formula for the normal curve.',
        blocks: [
          { t: 'p', text: 'Often the question runs the other way: not “what fraction lies beyond this value?” but “which value has this fraction beyond it?”. Look up z in reverse (the inverse of Φ), then undo the standardising: `x = μ + zσ`. Values worth knowing: 90% lie below z ≈ 1.282, 95% below 1.645, 97.5% below 1.960, 99% below 2.326 and 99.9% below 3.090.' },
          { t: 'example', title: 'Setting a filling machine', question: 'A machine fills bags marked 500 g with flour. Its fills are normal with standard deviation 4 g, and its mean can be adjusted. At most 1% of bags may weigh less than 500 g. What mean should it be set to?', steps: [
            'We want 500 g to cut off the bottom 1%. By symmetry, the z with 1% below it is −2.326, because 99% lie below +2.326.',
            'So 500 g must sit 2.326 standard deviations below the mean: 500 = μ − 2.326 × 4.',
            'μ = 500 + 9.3 = 509.3 g.',
            'Sense check: the mean sits well above 500 g, so only a thin left-hand tail dips under the line.'
          ], answer: 'Set the mean to about 509.3 g' },
          { t: 'p', text: 'A machine with half the spread (σ = 2 g) needs a mean of only about 504.7 g to meet the same rule. Less variation lets you aim closer to the limit and use less flour: this is the central idea of **process control** in manufacturing.' },
          { t: 'p', text: 'The curve itself has a formula: `f(x) = (1 ÷ (σ√(2π))) × e^(−(x − μ)² ÷ (2σ²))`. In z-scores it is e^(−z²/2), scaled. The square makes it symmetrical, and the minus sign makes it fall away on both sides, slowly at first and then very fast. One σ from the mean the height is e^(−½) ≈ 61% of the peak, two σ away it is e^(−2) ≈ 14%, and three σ away only about 1%.' },
          { t: 'p', text: 'The factor 1 ÷ (σ√(2π)) makes the total area exactly 1. So a wider bell (bigger σ) must also be a lower one: doubling σ halves the peak height.' },
          { t: 'note', text: 'The curve changes from bending downwards to bending upwards exactly at μ − σ and μ + σ, its **points of inflection**. That is a handy way to estimate σ by eye from a picture of a bell.' },
          { t: 'check', q: 'For the flour machine set to μ = 509.3 g with σ = 4 g, what is the height of the curve at its peak, and roughly what fraction of bags weigh between 509 g and 510 g?', a: 'Peak height: 1 ÷ (4 × √(2π)) ≈ 1 ÷ 10.03 ≈ 0.0997 per gram. The curve is almost flat over that 1 g strip at the peak, so the area is about 0.0997 × 1 ≈ 0.10: roughly 10% of bags.' }
        ]
      },
      {
        title: 'Lecture 4: Adding, averaging and the central limit theorem',
        summary: 'Combine independent normal quantities, explain why an average is more precise than one measurement, and use the central limit theorem.',
        blocks: [
          { t: 'p', text: 'If X₁ and X₂ are independent and normal, their sum is normal too. The means add, as you would expect. The spreads do **not** simply add: the **variances** add, `Var(X₁ + X₂) = σ₁² + σ₂²`, and the same is true for the difference X₁ − X₂. A high X₁ is as likely to meet a low X₂ as a high one, so the spreads partly cancel and the total spread is less than σ₁ + σ₂.' },
          { t: 'example', title: 'A relay team’s total time', question: 'A 4 × 100 m relay team’s legs take independent, normal times with means 11.2, 11.0, 11.4 and 10.9 s, each with σ = 0.2 s. Model the total time and estimate how often the team runs under 44.0 s.', steps: [
            'Mean total: 11.2 + 11.0 + 11.4 + 10.9 = 44.5 s.',
            'Variance: 4 × 0.2² = 0.16 s², so σ = √0.16 = 0.4 s, not 4 × 0.2 = 0.8 s.',
            'z = (44.0 − 44.5) ÷ 0.4 = −1.25, and Φ(−1.25) ≈ 0.106.',
            'Adding the σs instead would give z = −0.625 and about 27%, far too hopeful.'
          ], answer: 'The total is about N(44.5, 0.4²), so the team runs under 44.0 s in about 11% of races' },
          { t: 'p', text: 'Now averages. The total of n independent measurements, each with spread σ, has variance nσ² and so standard deviation σ√n. Dividing the total by n gives the mean, with standard deviation `σ ÷ √n`, called the **standard error**. Averaging 4 timings halves the error, and averaging 100 cuts it to a tenth. That is why scientists repeat measurements, and also why precision comes slowly: halving the error takes four times as many readings.' },
          { t: 'p', text: 'The **central limit theorem** goes further: the sum or mean of many independent quantities is close to normal **even when each one is not**. Toss a fair coin 100 times. Each toss gives 0 or 1 heads, nothing like a bell, yet the number of heads has mean 100 × ½ = 50 and σ = √(100 × ½ × ½) = 5, and its histogram is a very good bell. The chance of 60 or more heads is about 1 − Φ((59.5 − 50) ÷ 5) = 1 − Φ(1.9) ≈ 2.9%, against 2.8% from exact counting. Using 59.5 treats the whole number 60 as the strip from 59.5 to 60.5, a **continuity correction**.' },
          { t: 'note', text: 'The normal model is an approximation. It is excellent near the middle, but real data often have heavier tails, so be wary of trusting it for one-in-a-million events.' },
          { t: 'check', q: 'A pendulum’s period is timed once with σ = 0.05 s. How many timings must be averaged to bring the standard error down to 0.01 s?', a: 'σ ÷ √n = 0.01 means √n = 0.05 ÷ 0.01 = 5, so n = 25 timings.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'How sure is the class about g?',
        field: 'physics',
        setup: 'Each of 30 students measures g, the acceleration due to gravity, by timing a pendulum. Their results have mean 9.79 m/s² and standard deviation 0.15 m/s². The accepted value in Britain is about 9.81 m/s². Is the class result consistent with it, and how precise is it?',
        steps: [
          'Single measurements: about 95% lie within 1.96σ of the mean, so 9.79 ± 1.96 × 0.15 = 9.79 ± 0.29, from about 9.50 to 10.08 m/s². One student’s answer could easily be 0.2 m/s² out.',
          'The average of 30 is far more precise. Its standard error is 0.15 ÷ √30 ≈ 0.15 ÷ 5.477 ≈ 0.0274 m/s².',
          'A 95% confidence interval for the true value: 9.79 ± 1.96 × 0.0274 ≈ 9.79 ± 0.054, from about 9.736 to 9.844 m/s².',
          'The accepted 9.81 lies inside it. It is 0.02 above the class mean, which is less than one standard error (0.02 ÷ 0.0274 ≈ 0.73).',
          'To pin g down to ±0.01 m/s² at 95%, they would need 1.96 × 0.15 ÷ √n = 0.01, so √n ≈ 29.4 and n ≈ 865 measurements.'
        ],
        result: 'The class value is 9.79 ± 0.05 m/s² (95% confidence), comfortably consistent with 9.81 m/s². A single measurement is only good to about ±0.3 m/s².',
        insight: 'Averaging beats any single careful measurement, but precision improves only like √n: 30 readings give about ±0.05, and ±0.01, about five times better, needs about 29 times as many. It also only removes random error. A systematic error, such as measuring every string from the wrong point, shifts all 30 results the same way, and no amount of averaging can remove it.'
      },
      {
        title: 'Will the shaft fit the bearing?',
        field: 'engineering',
        setup: 'A factory machines steel shafts to fit into bearing holes. Shaft diameters are normal with mean 24.980 mm and σ = 0.006 mm (6 μm). Hole diameters, made on a different machine and so independent, are normal with mean 25.000 mm and σ = 0.008 mm (8 μm). The **clearance** C = hole − shaft must be above 0 for the shaft to fit, and at most 40 μm so that it does not rattle.',
        steps: [
          'Mean clearance: 25.000 − 24.980 = 0.020 mm = 20 μm.',
          'Variances add, even for a difference: the variance of C is 6² + 8² = 36 + 64 = 100 μm², so σ for C is 10 μm.',
          'Too tight: C < 0 means z = (0 − 20) ÷ 10 = −2, and Φ(−2) ≈ 0.0228, so about 2.3% of pairs will not go together.',
          'Too loose: C > 40 means z = (40 − 20) ÷ 10 = +2, another 2.3% by symmetry.',
          'So about 100% − 2 × 2.3% ≈ 95.4% of randomly chosen pairs fit within the limits.',
          'The classic mistake adds the standard deviations: 6 + 8 = 14 μm. Then z = −20 ÷ 14 ≈ −1.43, predicting about 7.7% too tight, more than three times the true share.'
        ],
        result: 'About 2.3% of pairs are too tight and 2.3% too loose, so roughly 95% of shafts and holes can be paired at random.',
        insight: 'Independent variations combine like the sides of a right-angled triangle, √(6² + 8²) = 10, not 6 + 8 = 14: Pythagoras for spreads. Engineers call this **statistical tolerancing**. Simply adding tolerances gives the worst case, which is safe but forces every part to be made far more precisely than it needs to be.'
      },
      {
        title: 'How much generating capacity does a grid need?',
        field: 'economics',
        setup: 'In a model of a national electricity grid, the evening peak demand on a winter weekday is roughly normal with mean 44 GW and standard deviation 2.5 GW, varying with the weather. Power stations, wind farms and storage take years to build, so planners must decide in advance how much capacity to have available. How much is needed so that demand exceeds it on only 1 winter day in 1000? And with 48 GW available, on how many of the 90 winter days would demand be higher?',
        steps: [
          'A 1-in-1000 risk needs the value with 99.9% of the curve below it: z ≈ 3.090.',
          'Capacity = μ + zσ = 44 + 3.090 × 2.5 ≈ 44 + 7.7 = 51.7 GW.',
          'With 48 GW: z = (48 − 44) ÷ 2.5 = 1.6, and 1 − Φ(1.6) ≈ 1 − 0.9452 = 0.0548.',
          'Over 90 winter days that is 90 × 0.0548 ≈ 4.9, so about 5 days when demand would exceed 48 GW.',
          'With 50 GW: z = 2.4 and 1 − Φ(2.4) ≈ 0.0082, about 0.7 days per winter.'
        ],
        result: 'About 51.7 GW keeps the risk to 1 day in 1000. With 48 GW, demand would exceed capacity on about 5 winter days a year; 50 GW cuts that to less than one.',
        insight: 'The last few GW guard against rare days: going from 48 to 51.7 GW (about 8% more capacity) removes only about 5 risky days a winter. That is the real economic choice, because every GW of standby plant uses land, materials and labour that could be put to other uses. The answer also depends on the far tail of the curve, where the normal model is least reliable: a cold, still, dark week can raise demand and cut wind output together, which a simple bell does not capture.'
      },
      {
        title: 'When to leave for school',
        field: 'everyday',
        setup: 'A family times the walk-and-bus journey to school over a term. It takes 24 minutes on average, with a standard deviation of 3 minutes, and the times are roughly normal. School starts at 8:45. When should they leave to be on time on 95% of days?',
        steps: [
          'On time on 95% of days means the journey must be shorter than the time allowed on 95% of days. That is a **one-sided** question about the upper tail only.',
          'The z with 95% below it is 1.645, so allow 24 + 1.645 × 3 ≈ 24 + 4.9 = 28.9 minutes, about 29 minutes.',
          'So leave at 8:16.',
          'The two-tail slip uses 1.96 (from “95% lie within 1.96σ”) and allows 24 + 1.96 × 3 ≈ 29.9 minutes. That gives on time on 97.5% of days, a minute more than needed.',
          'Leaving at 8:18 allows 27 minutes: z = (27 − 24) ÷ 3 = 1, and 1 − Φ(1) ≈ 0.16, so late on about 16% of days, roughly 0.8 days in a five-day week.'
        ],
        result: 'Leave at about 8:16, allowing 29 minutes, to be on time on 95% of days. Leaving at 8:18 means being late about one day a week.',
        insight: 'The 95% band of about two standard deviations covers both tails, but lateness lives only in the upper one, so the right z is 1.645, not 1.96. Real journeys are not truly normal either: they cannot be much quicker than the timetable allows, but a breakdown or a road closure can add 20 minutes, giving a long right-hand tail. The normal model is a good guide to ordinary days and an underestimate of the rare bad one.'
      }
    ],
    python: {
      intro: 'Python can both simulate the normal distribution and calculate with it. These examples watch a bell appear from dice totals, build Φ(z) and its inverse from `math.erf` with a bisection search, and check the shaft-and-bearing calculation with a simulation of 200 000 random pairs.',
      examples: [
        {
          title: 'A bell from dice',
          explain: [
            '`rng.integers(1, 7, size=(50000, n))` rolls n = 10 dice 50 000 times (the seed makes it repeatable), and `.sum(axis=1)` adds up each row.',
            'One die has mean 3.5 and variance 35/12. Variances add for independent rolls, so the total has mean 35 and standard deviation √(10 × 35/12) ≈ 5.40.',
            'The shares within 1, 2 and 3 standard deviations come out close to 68%, 95% and 99.7%, even though one die is flat, not bell-shaped: the central limit theorem at work. They are not exact because totals are whole numbers.',
            '`np.bincount` counts how often each total appears. The chart puts those shares beside the normal curve with the same mean and standard deviation.'
          ],
          code: `import numpy as np
from bedrock import scatter, plot, show

n = 10                                # dice per go
rng = np.random.default_rng(1)
rolls = rng.integers(1, 7, size=(50000, n))  # 50 000 goes of n dice
totals = rolls.sum(axis=1)

mu = n * 3.5                          # each die has mean 3.5
sigma = np.sqrt(n * 35 / 12)          # and variance 35/12; variances add
print(f'theory:     mean {mu:.3f}, sd {sigma:.3f}')
print(f'simulation: mean {totals.mean():.3f}, sd {totals.std():.3f}')
for k in (1, 2, 3):
    share = np.mean(np.abs(totals - mu) <= k * sigma)
    print(f'within {k} sd of the mean: {100 * share:.1f}%')

values = np.arange(n, 6 * n + 1)
share = np.bincount(totals, minlength=6 * n + 1)[n:] / len(totals)
x = np.linspace(n, 6 * n, 201)
bell = np.exp(-((x - mu) / sigma)**2 / 2) / (sigma * np.sqrt(2 * np.pi))

scatter(values, share, label='simulated share of each total')
plot(x, bell, label=f'normal curve, mean {mu:g}, sd {sigma:.2f}')
show(title=f'Totals of {n} dice', xlabel='total', ylabel='share')`,
          output: `theory:     mean 35.000, sd 5.401
simulation: mean 34.990, sd 5.416
within 1 sd of the mean: 68.7%
within 2 sd of the mean: 94.8%
within 3 sd of the mean: 99.9%`,
          tryThis: [
            'Set `n = 2`: the totals of two dice make a triangle, not a bell. Try n = 3, 5 and 20. When does the chart start to look like a bell?',
            'Add 0.5 to the tuple `(1, 2, 3)`. The normal curve puts 38.3% within 0.5 sd, but the simulation gives about 35%. Why do whole-number totals matter more for a narrow band?',
            'Change the seed to 2. Which printed numbers change, and by roughly how much?'
          ]
        },
        {
          title: 'Φ(z) and its inverse from scratch',
          explain: [
            'There is no simple formula for the area under the bell, but the error function `math.erf` computes it, and Φ(z) = ½(1 + erf(z ÷ √2)).',
            'The table reproduces the z-table and the 68–95–99.7 rule: Φ(z) − Φ(−z) is the share within ±z of the mean.',
            '`inverse_Phi` works backwards by **bisection**: it keeps an interval that must contain the answer and halves it 60 times, far more than enough for three decimal places.',
            'The last lines redo two lecture questions: rods longer than 250.6 mm (6.7%) and the flour machine’s mean (509.3 g).'
          ],
          code: `import math


def Phi(z):
    # area to the left of z under the standard normal curve
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))


def inverse_Phi(p):
    lo, hi = -10.0, 10.0
    for _ in range(60):             # each step halves the interval
        mid = (lo + hi) / 2
        if Phi(mid) < p:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


print('  z   Φ(z)    within ±z')
for z in [0, 0.5, 1, 1.5, 2, 2.5, 3]:
    print(f'{z:3.1f}  {Phi(z):.4f}  {Phi(z) - Phi(-z):.4f}')

print()
for p in [0.9, 0.95, 0.975, 0.99, 0.999]:
    print(f'{100 * p:5.1f}% lie below z = {inverse_Phi(p):.3f}')

mu, sigma = 250.0, 0.4              # rod lengths in mm
print()
print(f'rods longer than 250.6 mm: {1 - Phi((250.6 - mu) / sigma):.4f}')
fill = 500 + inverse_Phi(0.99) * 4     # σ = 4 g, only 1% under 500 g
print(f'flour machine mean for 1% under 500 g: {fill:.1f} g')`,
          output: `  z   Φ(z)    within ±z
0.0  0.5000  0.0000
0.5  0.6915  0.3829
1.0  0.8413  0.6827
1.5  0.9332  0.8664
2.0  0.9772  0.9545
2.5  0.9938  0.9876
3.0  0.9987  0.9973

 90.0% lie below z = 1.282
 95.0% lie below z = 1.645
 97.5% lie below z = 1.960
 99.0% lie below z = 2.326
 99.9% lie below z = 3.090

rods longer than 250.6 mm: 0.0668
flour machine mean for 1% under 500 g: 509.3 g`,
          tryThis: [
            'Find the fraction of rods between 249.5 mm and 250.6 mm with two calls to `Phi`. You should get about 0.8275.',
            'Print `inverse_Phi(0.5)` and `inverse_Phi(0.025)`. Explain both answers using symmetry.',
            'Count how many halvings are needed before `hi - lo` is below 0.0001. Why does bisection need so few?'
          ]
        },
        {
          title: 'Simulating shafts and holes',
          explain: [
            '`rng.normal(mean, sd, n)` draws n random diameters. Shafts and holes are drawn separately, so they are independent, as on two different machines.',
            'The clearance is hole minus shaft, converted to micrometres. Its simulated standard deviation is about 10 μm, √(6² + 8²), not 6 + 8 = 14: variances add.',
            'The shares too tight and too loose are both about 2.27%, matching Φ(−2) ≈ 2.28% from the engineering scenario.',
            '`np.histogram` counts clearances in 10 μm bins, and the bar chart shows the bell centred on 20 μm.'
          ],
          code: `import numpy as np
from bedrock import bar, show

rng = np.random.default_rng(1)
n = 200000
shaft = rng.normal(24.980, 0.006, n)   # shaft diameters, mm
hole = rng.normal(25.000, 0.008, n)    # hole diameters, mm
c = (hole - shaft) * 1000              # clearance in micrometres (μm)

print(f'clearance: mean {c.mean():.2f} μm, sd {c.std():.2f} μm')
print(f'too tight, C < 0:  {100 * np.mean(c < 0):.2f}%')
print(f'too loose, C > 40: {100 * np.mean(c > 40):.2f}%')
print('theory, σ = √(6² + 8²) = 10 μm: 2.28% each side')

edges = np.arange(-20, 61, 10)
counts, _ = np.histogram(c, bins=edges)
labels = [f'{a} to {a + 10}' for a in edges[:-1]]
bar(labels, 100 * counts / n, label='share of pairs')
show(title='Clearance between hole and shaft', xlabel='clearance (μm)',
     ylabel='% of pairs')`,
          output: `clearance: mean 19.99 μm, sd 9.98 μm
too tight, C < 0:  2.27%
too loose, C > 40: 2.27%
theory, σ = √(6² + 8²) = 10 μm: 2.28% each side`,
          tryThis: [
            'Tighten the hole machine to σ = 0.004 mm. Predict the new share too tight from σ = √(6² + 4²) before you run it.',
            'Move the mean shaft diameter to 24.985 mm. Which kind of failure becomes more common?',
            'Print `np.mean(np.abs(c - 20) <= 10)`. Is it close to 68%?'
          ]
        }
      ]
    }
  },
  regression: {
    lectures: [
      {
        title: 'Lecture 1: What makes a line “best”?',
        summary: 'Describe a trend with a line, measure each point’s miss as a residual, and explain why least squares adds up squared residuals.',
        blocks: [
          { t: 'p', text: 'Real measurements never sit exactly on a straight line. Plot hours of sunshine against the energy a solar panel produced, or temperature against the speed of sound, and you get a **scatter** of points with a clear trend and some wobble. Linear regression finds the straight line `ŷ = a + bx` that best sums up the trend. It is a linear graph like any other: b is the gradient and a the y-intercept. The hat on ŷ (say “y-hat”) marks a **predicted** value, not a measured one.' },
          { t: 'visual', v: { kind: 'graph', plot: 'scatter-line' } },
          { t: 'p', text: 'In the picture the points rise from left to right and the line runs through the middle of them, with some points above it and some below. Each point misses the line by a vertical gap, its **residual**: `e = y − ŷ`, actual minus predicted. Positive residuals sit above the line and negative ones below. The gaps are vertical because the line is for predicting y from x, so the errors that matter are in y.' },
          { t: 'p', text: 'How should the misses be combined into one score? Adding the residuals fails, because positives and negatives cancel. In fact every line through the point of means (x̄, ȳ) has residuals that add to exactly 0, even a flat line that ignores the trend. Instead, square each residual so that every miss counts, and add: the **sum of squared residuals**, SSE. The **least-squares line** is the one with the smallest SSE.' },
          { t: 'example', title: 'Scoring three lines', question: 'A solar panel’s output over five days was (1 h, 2 kWh), (2 h, 4 kWh), (3 h, 5 kWh), (4 h, 4 kWh) and (5 h, 7 kWh), where x is hours of sunshine and y is energy produced. Score the lines A: ŷ = 1 + x, B: ŷ = 1.4 + x and C: ŷ = 4.4 (flat) by their residuals.', steps: [
            'Line A predicts 2, 3, 4, 5, 6. The residuals are 0, 1, 1, −1, 1: they add to 2, and their squares add to 0 + 1 + 1 + 1 + 1 = 4.',
            'Line B predicts 2.4, 3.4, 4.4, 5.4, 6.4. The residuals are −0.4, 0.6, 0.6, −1.4, 0.6: they add to 0, and SSE = 0.16 + 0.36 + 0.36 + 1.96 + 0.36 = 3.2.',
            'Line C predicts 4.4 every day. The residuals are −2.4, −0.4, 0.6, −0.4, 2.6: they also add to 0, but SSE = 5.76 + 0.16 + 0.36 + 0.16 + 6.76 = 13.2.',
            'The lowest SSE wins: line B. Lecture 2 shows that no line at all does better.'
          ], answer: 'Line B, ŷ = 1.4 + x, with SSE = 3.2. Line C’s residuals also add to 0, which is why that test alone is useless' },
          { t: 'p', text: 'Why squares rather than the sizes of the residuals ignoring signs? Squares give smooth formulas that calculus can minimise, leading to one exact answer. They also punish one big miss more than several small ones: a single miss of 2 scores 4, while two misses of 1 score only 2. The flip side is that one wild point can drag the line noticeably, so always look at the scatter graph first.' },
          { t: 'check', q: 'For line B, which day has the biggest residual, and what does its sign mean?', a: 'Day 4 (4 hours, 4 kWh), with residual −1.4. The panel produced 1.4 kWh less than the line predicts for 4 hours of sunshine, perhaps because the sun was low or the panel was dusty that day.' }
        ]
      },
      {
        title: 'Lecture 2: Finding the least-squares line',
        summary: 'Derive b = Sxy ÷ Sxx and a = ȳ − b x̄ with partial derivatives, and use them to fit a line by hand.',
        blocks: [
          { t: 'p', text: 'For any trial line, the score is a function of two unknowns: `S(a, b) = Σ(y − a − bx)²`, adding over all the data points. We want its lowest point, so we use partial derivatives and set ∂S/∂a = 0 and ∂S/∂b = 0. S is a sum of squares, shaped like a bowl, so its one flat point is the minimum.' },
          { t: 'p', text: 'First, ∂S/∂a = −2Σ(y − a − bx) = 0. Dividing by −2n gives ȳ − a − b x̄ = 0, so `a = ȳ − b x̄`. Two facts follow: the best line always passes through the **point of means** (x̄, ȳ), and its residuals add to 0.' },
          { t: 'p', text: 'Second, ∂S/∂b = −2Σx(y − a − bx) = 0. Substituting a = ȳ − b x̄ turns each bracket into (y − ȳ) − b(x − x̄). Those brackets add to 0, so x can be replaced by (x − x̄) without changing the sum, giving Σ(x − x̄)(y − ȳ) = bΣ(x − x̄)². Hence `b = Sxy ÷ Sxx`, where `Sxx = Σ(x − x̄)²` measures how spread out x is and `Sxy = Σ(x − x̄)(y − ȳ)` measures how x and y move together.' },
          { t: 'example', title: 'A seedling’s height', question: 'A seedling is measured at the end of weeks 1 to 5: 3, 4, 6, 7 and 9 cm. Find the least-squares line of height y on week x, and predict week 6.', steps: [
            'Means: x̄ = 15 ÷ 5 = 3 and ȳ = 29 ÷ 5 = 5.8.',
            'Gaps: x − x̄ = −2, −1, 0, 1, 2 and y − ȳ = −2.8, −1.8, 0.2, 1.2, 3.2.',
            'Sxx = 4 + 1 + 0 + 1 + 4 = 10, and Sxy = 5.6 + 1.8 + 0 + 1.2 + 6.4 = 15.',
            'b = 15 ÷ 10 = 1.5 cm per week, and a = 5.8 − 1.5 × 3 = 1.3 cm. So ŷ = 1.3 + 1.5x.',
            'Check: the predictions 2.8, 4.3, 5.8, 7.3, 8.8 give residuals 0.2, −0.3, 0.2, −0.3, 0.2, which add to 0 ✓.',
            'Week 6: ŷ = 1.3 + 1.5 × 6 = 10.3 cm.'
          ], answer: 'ŷ = 1.3 + 1.5x, predicting about 10.3 cm in week 6' },
          { t: 'note', text: 'Two slips to avoid. The slope is Sxy ÷ Sxx, never the other way up: the spread of x goes on the bottom. And the intercept is ȳ − b x̄, not ȳ itself: ȳ is the height of the line at x̄, not at x = 0.' },
          { t: 'p', text: 'A shortcut: because the gaps x − x̄ add to 0, Sxy also equals Σ(x − x̄)y, which saves subtracting ȳ from every value. For the seedling: (−2)(3) + (−1)(4) + 0 + (1)(7) + (2)(9) = −6 − 4 + 7 + 18 = 15 ✓.' },
          { t: 'check', q: 'Use the formulas on the solar panel data from Lecture 1, (1, 2), (2, 4), (3, 5), (4, 4) and (5, 7), to confirm that line B is the least-squares line.', a: 'x̄ = 3 and ȳ = 4.4. Sxx = 10, and Sxy = (−2)(2) + (−1)(4) + 0 + (1)(4) + (2)(7) = −4 − 4 + 4 + 14 = 10. So b = 10 ÷ 10 = 1 and a = 4.4 − 1 × 3 = 1.4, which is line B, ŷ = 1.4 + x.' }
        ]
      },
      {
        title: 'Lecture 3: How good is the fit, and what does it mean?',
        summary: 'Measure fit with R² and the correlation coefficient r, check residuals for patterns, and avoid the traps of extrapolation and false causes.',
        blocks: [
          { t: 'p', text: 'SSE on its own is hard to judge, because it depends on the units and on the number of points. So compare it with the **total variation** in y, `Syy = Σ(y − ȳ)²`, which is the SSE of the flat line ŷ = ȳ. The share of that variation the line explains is `R² = 1 − SSE ÷ Syy`. R² = 1 is a perfect fit, and R² = 0 means the line does no better than the mean.' },
          { t: 'p', text: 'A close relative is the **correlation coefficient** `r = Sxy ÷ √(Sxx × Syy)`, which lies between −1 and +1 and has the same sign as the slope. For a straight-line fit, R² = r². A useful shortcut for the score of the best line is SSE = Syy − b × Sxy.' },
          { t: 'example', title: 'How well does the seedling line fit?', question: 'For the seedling data from Lecture 2 (Sxx = 10, Sxy = 15, b = 1.5), find Syy, SSE, R² and r.', steps: [
            'Syy = 2.8² + 1.8² + 0.2² + 1.2² + 3.2² = 7.84 + 3.24 + 0.04 + 1.44 + 10.24 = 22.8.',
            'SSE = Syy − b × Sxy = 22.8 − 1.5 × 15 = 0.3. Check with the residuals: 0.04 + 0.09 + 0.04 + 0.09 + 0.04 = 0.3 ✓.',
            'R² = 1 − 0.3 ÷ 22.8 ≈ 0.987: the line explains about 98.7% of the variation in height.',
            'r = 15 ÷ √(10 × 22.8) = 15 ÷ √228 ≈ 0.993, and 0.993² ≈ 0.987 ✓.'
          ], answer: 'Syy = 22.8, SSE = 0.3, R² ≈ 0.987 and r ≈ 0.993' },
          { t: 'p', text: 'A high R² does not prove that a straight line is right. Look at the **residuals** in order of x: if they run +, +, −, −, −, +, + (a U shape), the data curve and a straight line is the wrong model, however good R² looks. Healthy residuals look like random scatter around 0.' },
          { t: 'p', text: 'Which variable goes on which side matters. The line of y on x squares **vertical** gaps, to predict y from x. Swapping the roles squares **horizontal** gaps and gives a different line. For the seedling, x on y has slope Sxy ÷ Syy = 15 ÷ 22.8 ≈ 0.658; as a gradient on the usual axes that is 1 ÷ 0.658 ≈ 1.52, not 1.5. The two lines agree only when r = ±1.' },
          { t: 'note', text: 'Two warnings. **Extrapolation**, using the line far outside the data, assumes the pattern carries on, which it often does not. And a strong trend shows that two things move together, not that one causes the other: over a year, visits to an outdoor pool and hay fever cases rise and fall together because both follow the summer weather.' },
          { t: 'check', q: 'The seedling line predicts 10.3 cm for week 6. What does it predict for week 52, and should you trust it?', a: 'ŷ = 1.3 + 1.5 × 52 = 79.3 cm. Do not trust it: the data cover only weeks 1 to 5, and a seedling’s growth changes as it matures, flowers or runs out of root space. That is extrapolation far outside the data.' }
        ]
      },
      {
        title: 'Lecture 4: Straightening curves and using matrices',
        summary: 'Fit exponential and power laws by transforming the data, and write least squares as matrix normal equations for several inputs.',
        blocks: [
          { t: 'p', text: '“Linear” regression means linear in the unknowns a and b, not that the data must lie on a line. Many laws of nature are curves that turn straight after taking logarithms. An exponential `y = Aeᵏˣ` gives ln y = ln A + kx, a straight line of ln y against x with gradient k. A power law `y = Axᵖ` gives log y = log A + p log x, a straight line on log–log axes with gradient p.' },
          { t: 'example', title: 'A pendulum’s hidden power', question: 'A pendulum of length L takes T seconds per swing: (0.2 m, 0.90 s), (0.4 m, 1.27 s), (0.8 m, 1.79 s) and (1.6 m, 2.54 s). Fit T = A × Lᵖ, then estimate g using the theory T = 2π√(L ÷ g).', steps: [
            'Take logs (base 10): log L ≈ −0.699, −0.398, −0.097, 0.204 and log T ≈ −0.046, 0.104, 0.253, 0.405.',
            'L doubles each time, so log L rises in equal steps of log 2 ≈ 0.301. Meanwhile log T rises by about 0.150 a step, so the gradient is about 0.150 ÷ 0.301 ≈ 0.5.',
            'Least squares on the logs gives gradient p ≈ 0.499 and intercept log A ≈ 0.302, so A ≈ 10^0.302 ≈ 2.006.',
            'So T ≈ 2.006 × L^0.499, very close to T = 2.006√L. Matching the theory, 2π ÷ √g ≈ 2.006, so g ≈ (2π ÷ 2.006)² ≈ 9.81 m/s².'
          ], answer: 'T ≈ 2.0 × L^0.5: the period grows with the square root of the length, and g ≈ 9.81 m/s²' },
          { t: 'p', text: 'For more than one input, matrices take over. Put a column of 1s beside a column of x-values to make a matrix X, and the y-values in a vector y. Minimising SSE gives the **normal equations** `XᵀXβ = Xᵀy`, where β holds the intercept and slope. They are exactly the two equations ∂S/∂a = 0 and ∂S/∂b = 0, written as one matrix equation.' },
          { t: 'p', text: 'Adding a column for a second input, such as machine hours beside labour hours, gives **multiple regression**, `ŷ = a + b₁x₁ + b₂x₂`, solved in exactly the same way. Each slope then means the change in ŷ per unit of that input **holding the others fixed**, just like a partial derivative.' },
          { t: 'note', text: 'Leave out an input that moves together with one you kept, and the kept slope quietly absorbs part of the missing input’s effect. The Python tab shows this happening.' },
          { t: 'check', q: 'Bacteria are counted every hour, and a straight line of ln(count) against time t in hours has gradient 0.35. What is the doubling time?', a: 'The count behaves like A e^(0.35t), which doubles when 0.35t = ln 2. So t = 0.693 ÷ 0.35 ≈ 1.98 hours, about 2 hours.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'The speed of sound and the weather',
        field: 'physics',
        setup: 'A school lab measures the speed of sound in a tube of air warmed to five temperatures: (0 °C, 331.0 m/s), (10 °C, 337.6 m/s), (20 °C, 343.6 m/s), (30 °C, 349.2 m/s) and (40 °C, 355.6 m/s). Theory says `v = 331.3√(1 + T ÷ 273.15)`, which near room temperature is almost a straight line with gradient about 0.606 m/s per °C. What line fits the data, and how far can it be trusted?',
        steps: [
          'Means: T̄ = 100 ÷ 5 = 20 °C and v̄ = 1717 ÷ 5 = 343.4 m/s.',
          'Gaps: T − T̄ = −20, −10, 0, 10, 20 and v − v̄ = −12.4, −5.8, 0.2, 5.8, 12.2.',
          'Sxx = 400 + 100 + 0 + 100 + 400 = 1000, and Sxy = 248 + 58 + 0 + 58 + 244 = 608.',
          'b = 608 ÷ 1000 = 0.608 m/s per °C, and a = 343.4 − 0.608 × 20 = 331.24 m/s. So v ≈ 331.24 + 0.608T.',
          'Residuals: −0.24, 0.28, 0.20, −0.28 and 0.04 m/s, all tiny, and R² ≈ 0.9993.',
          'At 25 °C the line gives 331.24 + 15.2 ≈ 346.4 m/s, and the theory gives 346.1 m/s.',
          'At −100 °C the line gives 270.4 m/s, but the theory gives about 263.8 m/s.'
        ],
        result: 'The fitted line is v ≈ 331.2 + 0.608T m/s, with a gradient within 0.3% of the theoretical 0.606. Inside the data it predicts to within about 0.3 m/s.',
        insight: 'The gradient has a physical meaning: each degree warmer adds about 0.6 m/s. But the true law is a square root, not a line, and the line is only its close-up view. From 0 to 40 °C the two are indistinguishable; at −100 °C the line is out by nearly 7 m/s. Extrapolation can fail even when the fit inside the data looks perfect.'
      },
      {
        title: 'Calibrating a load cell',
        field: 'engineering',
        setup: 'A load cell (a metal block fitted with strain gauges) turns force into a small voltage. To calibrate it, an engineer hangs known masses and records the amplified output: (0 kg, 0.15 mV), (2 kg, 0.95 mV), (4 kg, 1.72 mV), (6 kg, 2.55 mV), (8 kg, 3.31 mV) and (10 kg, 4.12 mV). Later, an unknown load gives 2.80 mV. How heavy is it?',
        steps: [
          'Means: m̄ = 30 ÷ 6 = 5 kg and V̄ = 12.80 ÷ 6 ≈ 2.1333 mV.',
          'Gaps in mass: −5, −3, −1, 1, 3, 5, so Sxx = 25 + 9 + 1 + 1 + 9 + 25 = 70.',
          'Using the shortcut Sxy = Σ(m − m̄)V: −0.75 − 2.85 − 1.72 + 2.55 + 9.93 + 20.60 = 27.76.',
          'Sensitivity: b = 27.76 ÷ 70 ≈ 0.3966 mV per kg. Offset: a = 2.1333 − 0.3966 × 5 ≈ 0.150 mV, the reading with nothing on the cell.',
          'Calibration line: V ≈ 0.150 + 0.3966m. Turned round to read masses: m = (V − 0.150) ÷ 0.3966.',
          'For 2.80 mV: m = (2.80 − 0.150) ÷ 0.3966 = 2.65 ÷ 0.3966 ≈ 6.68 kg.',
          'Forgetting the offset gives 2.80 ÷ 0.3966 ≈ 7.06 kg, about 0.38 kg (6%) too heavy.'
        ],
        result: 'The load is about 6.68 kg. The residuals are all under 0.03 mV, so the calibration is good to within about 0.05 kg across 0 to 10 kg.',
        insight: 'The intercept is not a detail: here it is the sensor’s **zero offset**, and leaving it out adds the same error to every reading. Notice that the line is fitted with mass as x, because the masses are known exactly and the readings carry the noise. Only then is it rearranged to turn readings into masses. That is the standard way to calibrate any instrument, from thermometers to kitchen scales.'
      },
      {
        title: 'Extra output from extra labour hours',
        field: 'economics',
        setup: 'An assembly line records, on six days, the total labour hours worked and the units finished: (40 h, 365), (48 h, 430), (56 h, 515), (64 h, 580), (72 h, 671) and (80 h, 735). The machines and floor space stay the same throughout. How much extra output has each extra labour hour brought, and what would 60 or 160 hours give?',
        steps: [
          'Means: x̄ = 360 ÷ 6 = 60 h and ȳ = 3296 ÷ 6 ≈ 549.3 units.',
          'Gaps in hours: −20, −12, −4, 4, 12, 20, so Sxx = 400 + 144 + 16 + 16 + 144 + 400 = 1120.',
          'Sxy = Σ(x − x̄)y = −20(365) − 12(430) − 4(515) + 4(580) + 12(671) + 20(735) = −7300 − 5160 − 2060 + 2320 + 8052 + 14 700 = 10 552.',
          'b = 10 552 ÷ 1120 ≈ 9.42 units per labour hour, and a = 549.3 − 9.42 × 60 ≈ −16.0.',
          'So output ≈ −16.0 + 9.42 × hours, with R² ≈ 0.998. At 60 hours it gives about 549 units, the mean, as it must.',
          'At 160 hours the line says about −16.0 + 9.42 × 160 ≈ 1491 units.'
        ],
        result: 'Each extra labour hour has gone with about 9.4 more units, which economists call the **marginal product** of labour. Within 40 to 80 hours the line predicts well.',
        insight: 'Two parts of this line must not be read literally. The intercept, −16 units at 0 hours, is impossible: it only positions the line inside the data. And 160 hours means twice the people on the same machines, where workers start waiting for stations and getting in each other’s way, so output grows more slowly. These **diminishing returns** are exactly what constrained optimisation models. The line describes the range it was fitted on, not a law.'
      },
      {
        title: 'How tall will I be at 30?',
        field: 'everyday',
        setup: 'A family has recorded a child’s height on each birthday from 4 to 10: 103, 110, 116, 122, 128, 133 and 139 cm. The child fits a regression line to predict their height next year, at 18 and at 30.',
        steps: [
          'Means: x̄ = 49 ÷ 7 = 7 years and ȳ = 851 ÷ 7 ≈ 121.57 cm.',
          'Gaps in age: −3, −2, −1, 0, 1, 2, 3, so Sxx = 9 + 4 + 1 + 0 + 1 + 4 + 9 = 28.',
          'Sxy = Σ(x − x̄)y = −309 − 220 − 116 + 0 + 128 + 266 + 417 = 166.',
          'b = 166 ÷ 28 ≈ 5.93 cm per year, and a = 121.57 − 5.93 × 7 ≈ 80.07 cm. So height ≈ 80.1 + 5.93 × age, with R² ≈ 0.998.',
          'Age 11: about 145.3 cm, a sensible prediction just beyond the data.',
          'Age 18: about 186.8 cm. Age 30: about 257.9 cm.'
        ],
        result: 'The line is excellent from 4 to 10 and reasonable for 11, but it predicts nearly 2.6 m at age 30, when most adults are somewhere around 1.6 to 1.8 m.',
        insight: 'Growth is not linear over a lifetime: it speeds up in the teenage growth spurt and then stops. The line cannot know that, because none of it is in the data. The intercept is a warning sign too: it says 80 cm at birth, when newborns are about 50 cm long. A line fitted to ages 4 to 10 describes ages 4 to 10.'
      }
    ],
    python: {
      intro: 'numpy can do least squares in one line with `np.polyfit`, but it is worth building it from the formulas first. These examples fit the speed of sound from Sxx and Sxy, recover Kepler’s third law from real planetary data on log–log axes, and solve the matrix normal equations for output from labour and machine hours together.',
      examples: [
        {
          title: 'Least squares from the formulas',
          explain: [
            '`dx` and `dy` are the gaps from the means. `np.sum(dx * dy)` is Sxy and `np.sum(dx * dx)` is Sxx, so `b = Sxy / Sxx` and `a = v.mean() - b * T.mean()` are the formulas from Lecture 2, line for line.',
            'The residuals are actual minus predicted; they add to 0, and R² = 1 − SSE ÷ Syy measures the fit.',
            '`np.polyfit(T, v, 1)` fits a degree-1 polynomial (a straight line) by least squares and returns the slope first, then the intercept. It agrees with the hand-built formulas.',
            'The chart draws the line from −10 °C to 50 °C, a little beyond the data on both sides, through the five measured points.'
          ],
          code: `import numpy as np
from bedrock import scatter, plot, show

T = np.array([0.0, 10.0, 20.0, 30.0, 40.0])       # air temperature, °C
v = np.array([331.0, 337.6, 343.6, 349.2, 355.6])  # speed of sound, m/s

dx, dy = T - T.mean(), v - v.mean()
Sxx, Sxy, Syy = np.sum(dx * dx), np.sum(dx * dy), np.sum(dy * dy)
b = Sxy / Sxx                     # slope
a = v.mean() - b * T.mean()       # the line passes through the means
res = v - (a + b * T)             # residuals: actual minus predicted
R2 = 1 - np.sum(res**2) / Syy

print(f'Sxx = {Sxx:g}, Sxy = {Sxy:g}')
print(f'v ≈ {a:.2f} + {b:.3f}T')
print('residuals:', ', '.join(f'{e:+.2f}' for e in res))
print(f'R² = {R2:.5f}')
slope, icept = np.polyfit(T, v, 1)          # numpy's own least squares
print(f'np.polyfit gives slope {slope:.3f}, intercept {icept:.2f}')
print(f'line at 25 °C:   {a + b * 25:.1f} m/s')
print(f'theory at 25 °C: {331.3 * np.sqrt(1 + 25 / 273.15):.1f} m/s')

grid = np.linspace(-10, 50, 61)
scatter(T, v, label='measured')
plot(grid, a + b * grid, label='least-squares line')
show(title='Speed of sound in air', xlabel='temperature (°C)',
     ylabel='speed (m/s)')`,
          output: `Sxx = 1000, Sxy = 608
v ≈ 331.24 + 0.608T
residuals: -0.24, +0.28, +0.20, -0.28, +0.04
R² = 0.99931
np.polyfit gives slope 0.608, intercept 331.24
line at 25 °C:   346.4 m/s
theory at 25 °C: 346.1 m/s`,
          tryThis: [
            'Change the 40 °C reading to 365.6 m/s, as if one measurement went wrong. How much do the slope and R² change, and which residual gives it away?',
            'Swap the roles and fit `np.polyfit(v, T, 1)`. Is its slope equal to 1 ÷ 0.608? Why not quite?',
            'Print the line at −100 °C and compare with `331.3 * np.sqrt(1 - 100 / 273.15)`.'
          ]
        },
        {
          title: 'Kepler’s third law from real orbits',
          explain: [
            'The arrays hold each planet’s orbit size a in astronomical units (Earth’s distance from the Sun is 1 AU) and its orbital period T in years.',
            'If T = k × aᵖ, then log T = log k + p log a, a straight line. `np.log10` takes the logs and `np.polyfit` fits the line.',
            'The gradient comes out at 1.500 to three decimal places, so T is proportional to a^1.5. Squaring both sides gives Kepler’s third law, T² ∝ a³, and the printed ratios T² ÷ a³ are all 1.00 to within rounding.',
            'On log axes, planets from Mercury to Saturn, whose periods differ by a factor of over 100, fall on one straight line.'
          ],
          code: `import numpy as np
from bedrock import scatter, plot, show

names = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn']
a = np.array([0.387, 0.723, 1.000, 1.524, 5.203, 9.537])    # orbit, AU
T = np.array([0.241, 0.615, 1.000, 1.881, 11.862, 29.457])  # period, years

X, Y = np.log10(a), np.log10(T)
p, c = np.polyfit(X, Y, 1)          # slope first, then intercept
print(f'log T = {c:.4f} + {p:.4f} log a')
print(f'so T ≈ {10**c:.3f} × a^{p:.3f}')
print()
for name, ak, Tk in zip(names, a, T):
    print(f'{name:>8}: T² ÷ a³ = {Tk**2 / ak**3:.3f}')

xs = np.linspace(-0.5, 1.1, 50)
scatter(X, Y, label='planets')
plot(xs, c + p * xs, label=f'least-squares line, slope {p:.3f}')
show(title='Kepler’s third law on log scales',
     xlabel='log₁₀ (orbit size in AU)', ylabel='log₁₀ (period in years)')`,
          output: `log T = 0.0001 + 1.4997 log a
so T ≈ 1.000 × a^1.500

 Mercury: T² ÷ a³ = 1.002
   Venus: T² ÷ a³ = 1.001
   Earth: T² ÷ a³ = 1.000
    Mars: T² ÷ a³ = 1.000
 Jupiter: T² ÷ a³ = 0.999
  Saturn: T² ÷ a³ = 1.000`,
          tryThis: [
            'Add Uranus (a = 19.19 AU, T = 84.01 years) and Neptune (a = 30.07 AU, T = 164.8 years). Does the gradient change?',
            'Fit a straight line to `a` and `T` directly, with no logs. Print the residuals: what pattern do they show?',
            'Use the fitted law to predict the period of an asteroid with a = 2.77 AU.'
          ]
        },
        {
          title: 'Two inputs: the normal equations',
          explain: [
            'Twelve days of data are made up from a hidden rule, Q = 50 + 6L + 14M plus random noise (seeded so it is the same every run), with L labour hours and M machine hours.',
            '`np.column_stack` builds the matrix X with columns 1, L and M. `np.linalg.solve(X.T @ X, X.T @ Q)` solves the normal equations XᵀXβ = Xᵀy for the intercept and both slopes.',
            'The fitted slopes, about 5.8 and 13.6, are close to the hidden 6 and 14: twelve noisy days are enough to recover the rule fairly well.',
            'Fitting labour alone gives a slope of 7.63, too big, because on these days labour and machine hours tended to rise together (correlation 0.36). The labour slope absorbs part of the machines’ effect.'
          ],
          code: `import numpy as np

rng = np.random.default_rng(1)
n = 12                                    # days of records
L = rng.uniform(20, 80, n).round()        # labour hours each day
M = rng.uniform(5, 30, n).round()         # machine hours each day
Q = 50 + 6 * L + 14 * M + rng.normal(0, 15, n)  # output: hidden rule + noise

X = np.column_stack([np.ones(n), L, M])   # one row per day: 1, L, M
beta = np.linalg.solve(X.T @ X, X.T @ Q)  # the normal equations
a, bL, bM = beta
print(f'fitted: Q ≈ {a:.1f} + {bL:.2f}L + {bM:.2f}M')
print('hidden: Q = 50 + 6L + 14M')

res = Q - X @ beta
R2 = 1 - np.sum(res**2) / np.sum((Q - Q.mean())**2)
print(f'R² = {R2:.4f}, size of residual total {abs(np.sum(res)):.6f}')
plan = a + bL * 60 + bM * 20
print(f'60 labour and 20 machine hours: about {plan:.0f} units')

b1 = np.polyfit(L, Q, 1)[0]               # ignoring machine hours
r = np.corrcoef(L, M)[0, 1]
print(f'slope from labour alone: {b1:.2f} units per hour')
print(f'correlation between L and M in these days: {r:.2f}')`,
          output: `fitted: Q ≈ 66.8 + 5.78L + 13.61M
hidden: Q = 50 + 6L + 14M
R² = 0.9837, size of residual total 0.000000
60 labour and 20 machine hours: about 686 units
slope from labour alone: 7.63 units per hour
correlation between L and M in these days: 0.36`,
          tryThis: [
            'Change `n` to 200. How close do the fitted numbers get to 50, 6 and 14?',
            'Make the noise bigger, `rng.normal(0, 60, n)`. What happens to R² and to the slopes?',
            'Add a column `L * M` to X and refit. Does the extra term help, given that the hidden rule has none?'
          ]
        }
      ]
    }
  }
};
