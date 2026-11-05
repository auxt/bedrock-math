import type { LessonContent } from './types';

// Tiers 6–7: university year 1 and degree tracks.
export const LESSONS_C: Record<string, LessonContent> = {
  complex: {
    big: 'A complex number a + bi pairs an ordinary real number with a multiple of i, a new number defined by i² = −1. Drawn as a point on a plane it behaves like an arrow, and multiplying by i turns that arrow a quarter-turn.',
    visual: { kind: 'argand', points: [{ re: 3, im: 2, label: '3 + 2i' }, { re: -2, im: 3, label: '−2 + 3i' }, { re: 0, im: 1, label: 'i' }] },
    sections: [
      { title: 'Why invent i?', body: [
        'No real number squares to a negative: 2² and (−2)² are both 4, so x² = −1 has no real solution. Mathematicians simply defined a new number **i** with `i² = −1`, just as negative numbers were once invented to make 3 − 5 possible.',
        'A **complex number** is `z = a + bi`, where a and b are real: a is the **real part** and b the **imaginary part**. Now every quadratic can be solved. x² + 4 = 0 gives x = ±2i, because (2i)² = 4i² = −4.'
      ] },
      { title: 'The Argand diagram', body: [
        'Plot a + bi as the point (a, b): real part across, imaginary part up. This is the **Argand diagram**, and each complex number is an arrow from 0, like a vector.',
        'Adding works like vectors, real with real and imaginary with imaginary: (3 + 2i) + (1 − i) = 4 + i. The arrow’s length is the **modulus** `|z| = √(a² + b²)`, and its angle from the positive real axis is the **argument**.'
      ] },
      { title: 'Multiplying turns and stretches', body: [
        'Multiply out like brackets, then replace i² with −1: i(3 + 2i) = 3i + 2i² = −2 + 3i. In the picture, (3, 2) has moved to (−2, 3). It has turned 90° anticlockwise and kept its length.',
        'In general, multiplying two complex numbers multiplies their lengths and adds their angles. Two quarter-turns make a half-turn, which is multiplying by −1: that is i² = −1 seen as geometry. This is why engineers use complex numbers for anything that rotates or oscillates, from AC voltages to radio signals.'
      ] }
    ],
    example: {
      question: 'Multiply (2 + 3i)(4 + i), and check that the lengths multiply.',
      steps: [
        'Multiply every term by every term: 2 × 4 + 2 × i + 3i × 4 + 3i × i = 8 + 2i + 12i + 3i².',
        'Replace i² with −1, so 3i² = −3.',
        'Collect the parts: (8 − 3) + (2 + 12)i = 5 + 14i.',
        'Lengths: |2 + 3i| = √13 and |4 + i| = √17, whose product is √221.',
        'And |5 + 14i| = √(25 + 196) = √221 ✓'
      ],
      answer: '5 + 14i'
    },
    watch: [
      { mistake: 'Writing 8 + 14i + 3 = 11 + 14i, as if i² were +1.', fix: 'i × i = −1, so the 3i² term becomes −3 and the answer is 5 + 14i.', misc: 'i-squared' },
      { mistake: 'Adding the real part of one number to the imaginary part of another.', fix: 'Keep the parts separate, like x- and y-components: (3 + 2i) + (1 − i) = 4 + i.', misc: 'vector-components' },
      { mistake: 'Thinking “imaginary” means i is not a proper number.', fix: 'The name is historical. i is as solid as −1: it measures a quarter-turn, and real circuits are designed with it.' }
    ],
    words: [['i', 'The number whose square is −1.'], ['Complex number', 'A number a + bi with real part a and imaginary part b.'], ['Argand diagram', 'A plane with real parts across and imaginary parts up.'], ['Modulus', 'The length of the arrow: |a + bi| = √(a² + b²).'], ['Argument', 'The angle of the arrow, measured anticlockwise from the positive real axis.']],
    think: 'Multiplying by i turns a point 90°. What do you get if you multiply 3 + 2i by i four times in a row, and what does that tell you about i⁴?'
  },

  integ: {
    big: 'Integration adds up a quantity that keeps changing, and the total shows up as the area under its graph. It is differentiation run backwards: to integrate xⁿ, raise the power by one and divide by the new power.',
    visual: { kind: 'graph', plot: 'area-under' },
    sections: [
      { title: 'Area as a running total', body: [
        'At a steady 5 m/s for 4 s you travel 5 × 4 = 20 m: the area of a rectangle under the speed–time graph. When the speed changes, cut the time into thin strips. Each strip is almost a rectangle, so adding their areas gives almost the distance.',
        'Thinner strips give a better total, and the exact limit is the **definite integral** `∫ₐᵇ f(x) dx`, read “the integral of f from a to b”. The ∫ is a stretched S for sum, and dx stands for the width of each strip. The picture shades this area under y = x².'
      ] },
      { title: 'Why it undoes differentiation', body: [
        'Let A(x) be the area under f from a fixed start up to x. Move x on by a tiny amount h: the extra area is a thin strip about f(x) tall and h wide, so A(x + h) − A(x) ≈ f(x) × h.',
        'Divide by h and let h shrink: A′(x) = f(x). So the area function is an **antiderivative** of f, a function whose derivative is f. This is the **fundamental theorem of calculus**, and it turns area problems into reverse differentiation.'
      ] },
      { title: 'The method', body: [
        'Run the power rule backwards: `∫xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C` for any n except −1. The **constant of integration** C is there because any constant differentiates to 0, so the derivative alone cannot reveal it.',
        'For the area from a to b, find an antiderivative F and work out `F(b) − F(a)`. The C cancels, so you can leave it out. Always check by differentiating your answer back.'
      ] }
    ],
    example: {
      question: 'Find the area under y = x² between x = 1 and x = 3.',
      steps: [
        'Raise the power and divide by it: an antiderivative of x² is F(x) = x³ ÷ 3.',
        'Check: the derivative of x³ ÷ 3 is 3x² ÷ 3 = x² ✓',
        'F(3) = 27 ÷ 3 = 9 and F(1) = 1 ÷ 3.',
        'Area = F(3) − F(1) = 9 − 1/3 = 26/3.',
        'Sense check: the region is 2 wide and the curve rises from 1 to 9, so the area must lie between 2 × 1 = 2 and 2 × 9 = 18 ✓'
      ],
      answer: '26/3 ≈ 8.67 square units'
    },
    watch: [
      { mistake: 'Differentiating instead: turning x² into 2x.', fix: 'Integrating goes the other way: the power goes up, x² → x³ ÷ 3.', misc: 'integ-differentiates' },
      { mistake: 'Raising the power but not dividing: x² → x³.', fix: 'Differentiate x³ and you get 3x², not x². Dividing by the new power fixes it: x³ ÷ 3.', misc: 'integ-forget-divide' },
      { mistake: 'Giving the speed at the end as the distance travelled.', fix: 'Distance is the area under the speed–time graph, not its height at one moment.', misc: 'integ-height' }
    ],
    words: [['Integral', 'A total made by adding up thin strips: the area under a graph.'], ['Definite integral', 'An integral between two limits a and b, which gives a number.'], ['Antiderivative', 'A function whose derivative is the one you started with.'], ['Constant of integration', 'The + C: an unknown constant, since constants differentiate to 0.']],
    think: 'Where a graph dips below the x-axis its height is negative. What should the integral of y = x from x = −2 to x = 2 come to, and how does that differ from the total shaded area?'
  },

  odes: {
    big: 'A differential equation is a rule about how something changes: it links a quantity to its own rate of change. Solving it means finding the function that obeys the rule, such as exponential growth or a drink cooling towards room temperature.',
    visual: { kind: 'graph', plot: 'decay' },
    sections: [
      { title: 'Rules about rates', body: [
        'Many laws of nature are easiest to state as rates. Bacteria multiply faster when there are more of them: `dN/dt = kN`. A hot drink cools faster the hotter it is than the room: `dT/dt = −k(T − Tᵣ)`, where Tᵣ is room temperature.',
        'Any equation containing a derivative is a **differential equation**. It is **ordinary** (an ODE) when there is only one input variable, here time t. It does not hand you N or T directly: you have to work them out.'
      ] },
      { title: 'Solving dy/dt = ky', body: [
        'Gather the y’s on one side and the t’s on the other: `(1/y) dy = k dt`. This is **separating the variables**. Integrate both sides: ln y = kt + c (for positive y).',
        'Undo the log: y = eᶜ × e^(kt) = Ae^(kt), where A = eᶜ. Check: the derivative of Ae^(kt) is kAe^(kt) = ky ✓. Putting t = 0 shows A is the starting value, so an **initial condition** picks out the one solution you want. k > 0 gives growth, k < 0 decay.'
      ] },
      { title: 'Cooling towards a level', body: [
        'For the drink, let D = T − Tᵣ be the gap above room temperature. Then dD/dt = −kD, so the gap decays exponentially: `T = Tᵣ + (T₀ − Tᵣ)e^(−kt)`, where T₀ is the starting temperature.',
        'That is the curve in the picture: it falls fast while the gap is big, then levels off towards room temperature without ever quite reaching it. The gap halves every ln 2 ÷ k units of time.'
      ] }
    ],
    example: {
      question: 'Cocoa at 90 °C is left in a 20 °C room, with k = 0.05 per minute. How long until it cools to 55 °C?',
      steps: [
        'The starting gap is 90 − 20 = 70 °C, so T = 20 + 70e^(−0.05t).',
        'Set T = 55: 70e^(−0.05t) = 35, so e^(−0.05t) = 0.5.',
        'Take natural logs: −0.05t = ln 0.5 ≈ −0.693.',
        't ≈ 0.693 ÷ 0.05 ≈ 13.9 minutes.',
        'Sense check: 55 °C means the gap has halved from 70 to 35, and ln 2 ÷ k = 0.693 ÷ 0.05 ≈ 13.9 ✓'
      ],
      answer: 'About 13.9 minutes'
    },
    watch: [
      { mistake: 'Writing y = A + kt, as if the amount rose by the same step each time.', fix: 'The rate depends on y itself, so growth multiplies: y = Ae^(kt).', misc: 'linear-growth' },
      { mistake: 'Dropping the minus sign, so the cocoa heats up for ever.', fix: 'Cooling means the gap shrinks: the exponent is −kt, with k positive.', misc: 'sign-error' },
      { mistake: 'Using T = T₀e^(−kt), which cools the drink all the way to 0 °C.', fix: 'It is the gap above the room that decays. Add room temperature back on.' }
    ],
    words: [['Differential equation', 'An equation that links a quantity to its rate of change.'], ['Separating variables', 'Moving each variable to its own side so both sides can be integrated.'], ['Initial condition', 'A known starting value that fixes the constant in the solution.'], ['Exponential decay', 'Shrinking by the same fraction in each equal step of time.']],
    think: 'If the mug were insulated so that k halved, what would happen to the time for the gap to halve, and why?'
  },

  matrices: {
    big: 'A 2 × 2 matrix is a rule that moves every point of the plane at once: stretching, turning, flipping or shearing it. Its two columns show where the arrows (1, 0) and (0, 1) land, and that fixes where everything else goes.',
    visual: { kind: 'matrix', m: [[2, 1], [0, 1]] },
    sections: [
      { title: 'Matrix times vector', body: [
        'For M = [[a, b], [c, d]] and the point (x, y), the new point is `(ax + by, cx + dy)`. Each output is one row of the matrix times the column vector: go across the row and down the vector, multiply matching numbers and add.'
      ] },
      { title: 'The columns are where the axes land', body: [
        'Put in (1, 0) and you get (a, c), the first column. Put in (0, 1) and you get (b, d), the second column. Every point (x, y) is x lots of (1, 0) plus y lots of (0, 1), so it lands on x lots of the first column plus y lots of the second.',
        'So straight lines stay straight and the origin stays put: the map is **linear**. To build a matrix, decide where the two axis arrows should go. A 90° anticlockwise turn sends (1, 0) to (0, 1) and (0, 1) to (−1, 0), so it is [[0, −1], [1, 0]].'
      ] },
      { title: 'The determinant scales area', body: [
        'The unit square lands on a parallelogram built from the two columns. Its area is the **determinant** `det M = ad − bc`, and every area is scaled by that factor. In the picture, [[2, 1], [0, 1]] has det = 2 × 1 − 1 × 0 = 2: the square becomes a slanted shape twice as big.',
        'A negative determinant means the plane has been flipped over. A zero determinant means it has been squashed onto a line, which cannot be undone: the matrix has no **inverse**.'
      ] },
      { title: 'Combining and undoing', body: [
        'Applying B and then A is the single matrix AB, found by multiplying rows of A by columns of B. Order matters: turning then stretching is not the same as stretching then turning.',
        'The equations 2x + y = 5 and x + y = 3 say M(x, y) = (5, 3) with M = [[2, 1], [1, 1]]. Solving them means undoing M with its inverse (here giving x = 2, y = 1), which is how computers solve thousands of equations at once.'
      ] }
    ],
    example: {
      question: 'Where does M = [[2, 1], [0, 1]] send the point (3, 2)? If a shape of area 5 is transformed by M, what is its new area?',
      steps: [
        'Row 1 times the vector: 2 × 3 + 1 × 2 = 8.',
        'Row 2 times the vector: 0 × 3 + 1 × 2 = 2.',
        'So (3, 2) goes to (8, 2). Check with the columns: 3 × (2, 0) + 2 × (1, 1) = (6, 0) + (2, 2) = (8, 2) ✓',
        'det M = 2 × 1 − 1 × 0 = 2, so every area doubles: 5 becomes 10.'
      ],
      answer: '(8, 2), and the new area is 10'
    },
    watch: [
      { mistake: 'Going down the columns of the matrix: 2 × 3 + 0 × 2.', fix: 'Each output uses a row: across the row of the matrix, down the vector.', misc: 'matrix-transpose' },
      { mistake: 'Finding the determinant as ad + bc.', fix: 'The two diagonal products are subtracted: det = ad − bc.', misc: 'det-sign' },
      { mistake: 'Assuming AB and BA are the same.', fix: 'AB means do B first, then A. Try a turn and a stretch in both orders: the results differ.' }
    ],
    words: [['Matrix', 'A grid of numbers that describes a transformation.'], ['Linear transformation', 'A map that keeps lines straight and the origin fixed.'], ['Determinant', 'ad − bc: the factor by which a 2 × 2 matrix scales area.'], ['Inverse', 'The matrix that undoes another one; it exists only when det ≠ 0.']],
    think: 'Which matrix reflects every point in the x-axis? Start by asking where (1, 0) and (0, 1) must go, then predict its determinant.'
  },

  newton: {
    big: 'Newton’s method finds where a curve crosses zero by sliding down the tangent line again and again. Each new guess is xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ), and near the root the number of correct digits roughly doubles with every step.',
    visual: { kind: 'graph', plot: 'newton' },
    sections: [
      { title: 'The idea', body: [
        'Many equations, such as x³ − 2x − 5 = 0 or cos x = x, have no formula for the answer. But close up, a smooth curve looks almost like its tangent line, and finding where a straight line crosses the axis is easy.',
        'So guess a value, replace the curve by its tangent there, and find where the tangent hits zero. That point is usually much closer to the **root** (where f(x) = 0). Repeat. The picture shows the tangent steps homing in.'
      ] },
      { title: 'Where the formula comes from', body: [
        'At the guess xₙ the curve has height f(xₙ) and slope f′(xₙ). The tangent falls by f(xₙ) over the distance to where it meets the axis. Slope = height ÷ distance, so distance = f(xₙ) ÷ f′(xₙ).',
        'Step that distance towards the axis: `xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ)`. Each repeat is an **iteration**. The signs look after themselves: if the root is to the right, f ÷ f′ comes out negative, and subtracting it moves you right.'
      ] },
      { title: 'Speed and pitfalls', body: [
        'Near a root where the curve crosses the axis at a slant, the new error is roughly proportional to the square of the old one (**quadratic convergence**), so the number of correct digits roughly doubles each step.',
        'It can fail. Where f′(xₙ) is near 0 the tangent is almost flat, so it meets the axis far away and the next guess flies off. A poor start can also lead to a different root, so sketch the curve first and pick a sensible x₀.',
        'For √a, use f(x) = x² − a. The update simplifies to xₙ₊₁ = (xₙ + a ÷ xₙ) ÷ 2, an averaging rule known since ancient times.'
      ] }
    ],
    example: {
      question: 'Use Newton’s method on f(x) = x² − 10, starting at x₀ = 3, to estimate √10.',
      steps: [
        'f(x) = x² − 10, so f′(x) = 2x.',
        'x₀ = 3: f(3) = −1 and f′(3) = 6, so x₁ = 3 − (−1) ÷ 6 = 3.16667.',
        'x₁ = 3.16667: f ≈ 0.02778 and f′ ≈ 6.33333, so x₂ ≈ 3.16667 − 0.00439 = 3.16228.',
        'Check: 3.16228² ≈ 10.00001. The error went from about 0.16 to 0.004 to 0.000003.'
      ],
      answer: '√10 ≈ 3.16228 after two steps (true value 3.162278…)'
    },
    watch: [
      { mistake: 'Dividing the slope by the height: f′ ÷ f.', fix: 'The step is height ÷ slope, f(xₙ) ÷ f′(xₙ): a high point on a gentle slope is far from the root.', misc: 'newton-flip' },
      { mistake: 'Adding the step: xₙ + f ÷ f′.', fix: 'Follow the tangent down to the axis: new guess = old guess − f ÷ f′.', misc: 'newton-plus' },
      { mistake: 'Subtracting f(xₙ) on its own.', fix: 'The slope sets the step size. Divide f(xₙ) by f′(xₙ) before subtracting.', misc: 'newton-no-slope' }
    ],
    words: [['Root', 'A value of x where f(x) = 0: where the curve crosses the x-axis.'], ['Tangent', 'The straight line touching a curve at a point with the same slope.'], ['Iteration', 'One round of a repeated rule, each using the last answer.'], ['Convergence', 'Guesses settling closer and closer to a single value.']],
    think: 'What goes wrong if you start Newton’s method for x² − 10 at x₀ = 0? Look at f′(0) before you calculate.'
  },

  series: {
    big: 'A Taylor series rebuilds a smooth function from what it does at a single point: its value, slope, bend and so on. Near that point, the first few terms make a simple polynomial that is an excellent stand-in for the curve.',
    visual: { kind: 'graph', plot: 'taylor' },
    sections: [
      { title: 'Matching a curve at one point', body: [
        'The tangent at x = 0 copies the value and the slope of f there: f(x) ≈ f(0) + f′(0)x. Adding an x² term lets it copy the bend (the second derivative) too, giving a parabola that hugs the curve for longer. Each further derivative matched improves the fit.',
        'The polynomial that matches f and its first n derivatives at a point is the **Taylor polynomial** of degree n. Taken about x = 0 it is also called a **Maclaurin series**.'
      ] },
      { title: 'Where the factorials come from', body: [
        'Suppose f(x) = c₀ + c₁x + c₂x² + c₃x³ + … . Differentiate n times and put x = 0. Lower powers have vanished, higher powers still contain x so they give 0, and xⁿ has become n! = n × (n − 1) × … × 2 × 1. So the nth derivative at 0 equals n! × cₙ.',
        'That gives every coefficient: `f(x) = f(0) + f′(0)x + f″(0)x²/2! + f‴(0)x³/3! + …`'
      ] },
      { title: 'Three series worth knowing', body: [
        'Every derivative of eˣ is eˣ, which is 1 at 0, so `eˣ = 1 + x + x²/2! + x³/3! + …`. sin x and its derivatives at 0 cycle 0, 1, 0, −1, so `sin x = x − x³/3! + x⁵/5! − …`. In the same way, `cos x = 1 − x²/2! + x⁴/4! − …`.',
        'The picture shows sin x with its first few polynomials: each extra term follows the curve over a wider stretch. For small angles in radians, sin θ ≈ θ, which is how a swinging pendulum is first modelled as simple harmonic motion.'
      ] }
    ],
    example: {
      question: 'Find the first three non-zero terms of cos x about x = 0, and use them to estimate cos(0.5).',
      steps: [
        'cos x and its derivatives are cos x, −sin x, −cos x, sin x, cos x. At 0 these are 1, 0, −1, 0, 1.',
        'Divide each by its factorial: cos x ≈ 1 − x²/2! + x⁴/4! = 1 − x²/2 + x⁴/24.',
        'At x = 0.5: x² = 0.25 and x⁴ = 0.0625.',
        '1 − 0.125 + 0.0026 = 0.8776.',
        'A calculator in radians gives cos 0.5 = 0.87758…, so three terms are already correct to 4 decimal places.'
      ],
      answer: 'cos x ≈ 1 − x²/2 + x⁴/24, so cos(0.5) ≈ 0.8776'
    },
    watch: [
      { mistake: 'Dividing x³ by 3 instead of by 3! = 6.', fix: 'The xⁿ term is divided by n factorial: 2! = 2, 3! = 6, 4! = 24, 5! = 120.', misc: 'taylor-factorial' },
      { mistake: 'Dropping terms, or trusting a few terms far from 0.', fix: 'Each term adds accuracy, and the further from 0 you go the more you need: x − x³/6 gives −1.5 at x = 3, but sin 3 ≈ 0.14.', misc: 'taylor-truncate' },
      { mistake: 'Putting an angle in degrees into the sin or cos series.', fix: 'The series only work in radians, because the derivative of sin x is cos x only in radians. 30° is π/6 ≈ 0.524.' }
    ],
    words: [['Taylor polynomial', 'A polynomial matching a function’s value and first few derivatives at one point.'], ['Factorial', 'n! = n × (n − 1) × … × 1, so 4! = 24.'], ['Maclaurin series', 'A Taylor series taken about x = 0.'], ['Radian', 'The angle unit calculus uses: a full turn is 2π.']],
    think: 'Differentiate the series for eˣ term by term. What do you get, and why is that exactly what should happen?'
  },

  partial: {
    big: 'When a quantity depends on several inputs, a partial derivative measures how it changes as you nudge one input while holding all the others still. It is ordinary differentiation with the other letters treated as fixed numbers.',
    visual: { kind: 'graph', plot: 'contour' },
    sections: [
      { title: 'One input at a time', body: [
        'Crop yield Y depends on water w and sunlight s. A farmer asking “how much more yield from a little more water, at today’s sunlight?” holds s fixed and differentiates with respect to w. The answer is written ∂Y/∂w.',
        'The curly ∂ (say “partial”) is a reminder that other inputs exist and are being held still.'
      ] },
      { title: 'Slices of a surface', body: [
        'A function f(x, y) gives a height above each point of a flat map, like a hillside. **Contour lines** join points of equal height, and where they bunch together the ground is steep.',
        'Holding y fixed slices the hill along the x-direction, and ∂f/∂x is the slope of that slice. Holding x fixed and slicing in the y-direction gives ∂f/∂y. The picture marks one such slice direction.'
      ] },
      { title: 'The method', body: [
        'To find ∂f/∂x, pretend y is a fixed number such as 5 and differentiate as usual. A y multiplying an x-term stays as a constant factor. A term containing only y does not change when x changes, so its x-derivative is 0.',
        'For example, if f = x²y + 3y², then ∂f/∂x = 2xy and ∂f/∂y = x² + 6y.'
      ] },
      { title: 'The gradient', body: [
        'Together the partial derivatives form the **gradient** `∇f = (∂f/∂x, ∂f/∂y)`. It points straight uphill, at right angles to the contours, and its length is the steepest slope. For small changes, `Δf ≈ (∂f/∂x)Δx + (∂f/∂y)Δy`.'
      ] }
    ],
    example: {
      question: 'For f(x, y) = x³y² + 4xy − y, find ∂f/∂x and ∂f/∂y at the point (1, 2).',
      steps: [
        '∂f/∂x: treat y as fixed. x³y² → 3x²y², 4xy → 4y and −y → 0, so ∂f/∂x = 3x²y² + 4y.',
        '∂f/∂y: treat x as fixed. x³y² → 2x³y, 4xy → 4x and −y → −1, so ∂f/∂y = 2x³y + 4x − 1.',
        'At (1, 2): ∂f/∂x = 3 × 1 × 4 + 8 = 20, and ∂f/∂y = 2 × 1 × 2 + 4 − 1 = 7.',
        'Meaning: f(1, 2) = 10, and nudging x up by 0.01 should raise f by about 20 × 0.01 = 0.2. Direct check: f(1.01, 2) ≈ 10.201 ✓'
      ],
      answer: '∂f/∂x = 20 and ∂f/∂y = 7 at (1, 2)'
    },
    watch: [
      { mistake: 'Differentiating y as well when finding ∂f/∂x.', fix: 'Hold the other variable still: treat y like a fixed number such as 5.', misc: 'partial-constant' },
      { mistake: 'Dropping the y: writing ∂/∂x of x²y as 2x.', fix: 'The y is a constant factor and stays: ∂/∂x of x²y is 2xy.', misc: 'partial-drop' },
      { mistake: 'Keeping a term like 3y² in ∂f/∂x.', fix: 'A term with only y in it does not change when x changes, so it differentiates to 0.', misc: 'partial-keep' }
    ],
    words: [['Partial derivative', 'The rate of change with respect to one input, with all the others held fixed.'], ['∂', 'The curly d that marks a partial derivative.'], ['Contour line', 'A line joining points where a function has the same value.'], ['Gradient', 'The arrow of partial derivatives, pointing the way of steepest increase.']],
    think: 'For f = x²y, find ∂/∂y of ∂f/∂x, and ∂/∂x of ∂f/∂y. Are they the same? Would you expect that for other functions?'
  },

  shm: {
    big: 'When a force always pulls something back towards the middle, in proportion to how far it has moved, the motion obeys x″ = −ω²x. The solutions are sine and cosine waves, so the object oscillates; for a mass on a spring, ω = √(k ÷ m).',
    visual: { kind: 'graph', plot: 'oscillation' },
    sections: [
      { title: 'From force to equation', body: [
        'A spring pulls with force −kx, where x is the displacement from rest and k is the **stiffness** (Hooke’s law). Stretch it twice as far and it pulls twice as hard, always back towards rest.',
        'Newton’s second law says force = mass × acceleration, and acceleration is x″, the second derivative of position with respect to time. So mx″ = −kx, or `x″ = −ω²x` with `ω² = k ÷ m`. It is a **second-order** ODE because the highest derivative is the second.'
      ] },
      { title: 'Why the answer is a wave', body: [
        'We need a function that comes back as minus itself (times ω²) when differentiated twice. cos(ωt) → −ω sin(ωt) → −ω² cos(ωt) ✓, and sin(ωt) works too. The general solution is `x = A cos(ωt) + B sin(ωt)`, with A and B fixed by the starting position and velocity.',
        'The systematic way: try x = e^(rt). Then r² = −ω², so r = ±iω. A complex exponent means rotation, since e^(iωt) = cos(ωt) + i sin(ωt) (Euler’s formula), and the real part of a rotation is a wave.'
      ] },
      { title: 'Period and damping', body: [
        'One full cycle takes the **period** `T = 2π ÷ ω = 2π√(m ÷ k)`. A stiffer spring bounces faster and a heavier mass slower, both through a square root: four times the mass doubles the period. The size of the swing does not change T.',
        'Real springs lose energy. A friction term cx′ gives mx″ + cx′ + kx = 0. If the friction is light, r is complex with a negative real part: a wave inside a shrinking envelope, the damped curve in the picture. Car suspension is tuned so bounces die away quickly.'
      ] }
    ],
    example: {
      question: 'A 0.5 kg mass hangs on a spring of stiffness 50 N/m. It is pulled 0.1 m from rest and let go. Find ω, the period, and where it is after 0.2 s.',
      steps: [
        'mx″ = −kx gives x″ = −(50 ÷ 0.5)x = −100x, so ω² = 100 and ω = 10 rad/s.',
        'Period: T = 2π ÷ 10 ≈ 0.63 s.',
        'General solution: x = A cos(10t) + B sin(10t). At t = 0, x = 0.1, so A = 0.1.',
        'Velocity: x′ = −10A sin(10t) + 10B cos(10t). It starts still, so 10B = 0 and B = 0.',
        'So x = 0.1 cos(10t). At t = 0.2: x = 0.1 × cos 2 ≈ 0.1 × (−0.416) ≈ −0.042 m.'
      ],
      answer: 'ω = 10 rad/s and T ≈ 0.63 s; after 0.2 s it is about 4.2 cm on the other side of rest'
    },
    watch: [
      { mistake: 'Taking ω = k ÷ m and forgetting the root.', fix: 'ω² = k ÷ m, so ω = √(k ÷ m): a spring four times stiffer is only twice as fast.', misc: 'shm-sqrt' },
      { mistake: 'Thinking a heavier mass bounces faster.', fix: 'More mass is harder to get moving, so it swings more slowly: ω = √(k ÷ m) gets smaller.', misc: 'shm-flip' },
      { mistake: 'Writing x = Ae^(ωt) + Be^(−ωt), which grows instead of wobbling.', fix: 'r² = −ω² gives r = ±iω, and imaginary exponents mean sines and cosines.', misc: 'shm-real-roots' }
    ],
    words: [['Simple harmonic motion', 'Oscillation where the pull back is proportional to the distance from the middle.'], ['Angular frequency ω', 'How fast the motion cycles, in radians per second.'], ['Period', 'The time for one complete oscillation: T = 2π ÷ ω.'], ['Amplitude', 'The largest distance from the middle.'], ['Damping', 'Friction that drains energy so the swings shrink.']],
    think: 'A pendulum of length L obeys x″ = −(g ÷ L)x for small swings. Why does the mass of the bob not appear, when mass matters so much for a spring?'
  },

  eigen: {
    big: 'A matrix knocks most arrows off their line, but a few special directions are only stretched. These are the eigenvectors, and the stretch factor λ for each one is its eigenvalue: Av = λv.',
    visual: { kind: 'matrix', m: [[2, 1], [1, 2]], eigen: true },
    sections: [
      { title: 'Directions that stay on their line', body: [
        'Take A = [[2, 1], [1, 2]], shown in the picture. It sends (1, 0) to (2, 1), knocked off the x-axis. But (1, 1) goes to (3, 3), the same direction three times as long, and (1, −1) goes to (1, −1), unchanged.',
        'So (1, 1) is an **eigenvector** with **eigenvalue** 3, and (1, −1) is an eigenvector with eigenvalue 1. Any multiple of an eigenvector is one too: only the direction matters.'
      ] },
      { title: 'Finding the eigenvalues', body: [
        'Av = λv can be rewritten (A − λI)v = 0, where I = [[1, 0], [0, 1]] is the **identity matrix**, which changes nothing. A matrix can send a non-zero arrow to 0 only if it squashes the plane flat, so `det(A − λI) = 0`. This is the **characteristic equation**.',
        'For [[a, b], [c, d]] it is (a − λ)(d − λ) − bc = 0, which expands to `λ² − (a + d)λ + (ad − bc) = 0`. So the eigenvalues add up to the **trace** a + d and multiply to the determinant. For the picture: trace 4 = 3 + 1 and det 3 = 3 × 1 ✓'
      ] },
      { title: 'Eigenvectors, and why they matter', body: [
        'Put each λ back into (A − λI)v = 0 and solve for the direction. Along an eigenvector the matrix is just multiplication by λ, so applying A ten times multiplies by λ¹⁰. Hard problems become simple ones.',
        'The eigenvectors of a structure’s stiffness matrix are its natural ways of vibrating (its **modes**), and the eigenvalues set their frequencies: that is how engineers check a bridge will not shake itself apart. Search engines rank pages using an eigenvector of a matrix of links.'
      ] }
    ],
    example: {
      question: 'Find the eigenvalues and eigenvectors of A = [[4, 1], [2, 3]].',
      steps: [
        'Trace = 4 + 3 = 7 and det = 4 × 3 − 1 × 2 = 10, so the characteristic equation is λ² − 7λ + 10 = 0.',
        'Factorise: (λ − 2)(λ − 5) = 0, so λ = 2 or λ = 5.',
        'λ = 5: A − 5I = [[−1, 1], [2, −2]]. Its first row says −x + y = 0, so y = x and v = (1, 1). Check: A(1, 1) = (5, 5) ✓',
        'λ = 2: A − 2I = [[2, 1], [2, 1]]. Its first row says 2x + y = 0, so y = −2x and v = (1, −2). Check: A(1, −2) = (2, −4) ✓'
      ],
      answer: 'λ = 5 with eigenvector (1, 1), and λ = 2 with eigenvector (1, −2)'
    },
    watch: [
      { mistake: 'Reading the eigenvalues off the diagonal: 4 and 3.', fix: 'That only works when b or c is 0. Otherwise solve det(A − λI) = 0.', misc: 'eigen-diagonal' },
      { mistake: 'Writing λ² + 7λ + 10 = 0 and getting −2 and −5.', fix: 'The equation is λ² − (trace)λ + det = 0. Check that the eigenvalues add up to the trace, 7.', misc: 'char-poly-sign' },
      { mistake: 'Mixing up which of trace and determinant is the sum.', fix: 'Eigenvalues add up to the trace and multiply to the determinant: 2 + 5 = 7 and 2 × 5 = 10.', misc: 'eigen-trace-det' }
    ],
    words: [['Eigenvector', 'A non-zero arrow that a matrix only stretches, never turns off its line.'], ['Eigenvalue', 'The stretch factor λ for an eigenvector: Av = λv.'], ['Characteristic equation', 'det(A − λI) = 0, whose solutions are the eigenvalues.'], ['Trace', 'The sum of the diagonal entries, a + d.'], ['Identity matrix', 'I = [[1, 0], [0, 1]], which leaves every vector unchanged.']],
    think: 'A 90° rotation turns every arrow off its line. What happens when you try to solve its characteristic equation, and which earlier topic does the answer point to?'
  },

  lagrange: {
    big: 'To get the most from a limited resource, find where the line of the limit just touches a contour of what you want, without crossing it. There the two gradients point the same way, ∇f = λ∇g: the method of Lagrange multipliers.',
    visual: { kind: 'graph', plot: 'constraint' },
    sections: [
      { title: 'The problem', body: [
        'You want to make some output f(x, y) as large as possible, but x and y share a limited resource: g(x, y) = c, such as a fixed number of hours or units of energy. f is the **objective** and g = c is the **constraint**.',
        'Setting both partial derivatives of f to zero does not work: the unconstrained peak may be out of reach, or, as with f = xy, there may be no peak at all.'
      ] },
      { title: 'Why the curves must touch', body: [
        'Draw contours of f (lines of equal output) and the constraint line, as in the picture. Walk along the constraint. Wherever it crosses a contour, carrying on one way gives more output, so that point cannot be the best.',
        'At the best point the constraint just touches a contour. Touching curves share a tangent, and each gradient is at right angles to its own curve, so the gradients are parallel: `∇f = λ∇g` for some number λ, the **Lagrange multiplier**.'
      ] },
      { title: 'The method', body: [
        'Write `∂f/∂x = λ ∂g/∂x` and `∂f/∂y = λ ∂g/∂y`, add the constraint g = c, and solve these three equations for x, y and λ.',
        'λ means something: it is roughly how much extra best output one more unit of the resource would bring. Economists and engineers use it to judge which limit is most worth easing.'
      ] }
    ],
    example: {
      question: 'A workshop’s output is Q = xy, where x is hours on machine A and y is hours on machine B. A uses 1 unit of energy per hour and B uses 2, with 40 units a day: x + 2y = 40. Which split gives the most output?',
      steps: [
        'Gradients: ∇Q = (y, x) and ∇g = (1, 2).',
        '∇Q = λ∇g gives y = λ and x = 2λ.',
        'Constraint: 2λ + 2λ = 40, so 4λ = 40 and λ = 10.',
        'So x = 20 hours and y = 10 hours, and Q = 20 × 10 = 200.',
        'Compare: an equal split (x = y ≈ 13.3) gives about 178, and x = 30, y = 5 gives 150. With 41 units the best Q is about 210, roughly λ = 10 more ✓'
      ],
      answer: 'x = 20 hours on A and y = 10 hours on B, giving Q = 200'
    },
    watch: [
      { mistake: 'Splitting the hours equally between the two machines.', fix: 'Machine B uses twice the energy per hour, so it should get fewer hours. Use the constraint, not a 50:50 split.', misc: 'lagrange-equal-split' },
      { mistake: 'Putting all 40 units into machine A.', fix: 'Then y = 0 and Q = xy = 0. A product needs some of both.', misc: 'lagrange-corner' },
      { mistake: 'Swapping the answers and giving 20 hours to B.', fix: 'Substitute back: 10 + 2 × 20 = 50, which breaks the limit of 40.', misc: 'swap-values' }
    ],
    words: [['Objective', 'The quantity you want to make as large (or as small) as possible.'], ['Constraint', 'A limit the inputs must satisfy, such as x + 2y = 40.'], ['Lagrange multiplier', 'The number λ linking the two gradients at the best point: roughly the gain from one more unit of the resource.'], ['Contour', 'A line joining points with the same output.']],
    think: 'If machine B used only 1 unit of energy per hour, like machine A, how would the best split change, and why?'
  },

  dotcross: {
    big: 'The dot product of two vectors is a single number measuring how much they point the same way. The cross product of two 3D vectors is a new vector at right angles to both, whose length measures how much they turn away from each other.',
    visual: { kind: 'vectors', a: [3, 1], b: [1, 2], angle: true },
    sections: [
      { title: 'The dot product', body: [
        'Multiply matching components and add: `a · b = a₁b₁ + a₂b₂ + a₃b₃`. Geometrically, `a · b = |a||b| cos θ`, where θ is the angle between the arrows. So it is positive when they roughly agree, 0 when they are **perpendicular** and negative when they point apart.',
        'In the picture, a = (3, 1) and b = (1, 2). a · b = 3 + 2 = 5 and |a||b| = √10 × √5 = √50, so cos θ = 5 ÷ √50 ≈ 0.707 and θ = 45°.',
        'Why the two forms agree: the cosine rule gives |a − b|² = |a|² + |b|² − 2|a||b| cos θ, while expanding |a − b|² in components gives |a|² + |b|² − 2a · b. In physics, the work done by a force is `W = F · d`: only the part of the push along the motion counts.'
      ] },
      { title: 'The cross product', body: [
        '`a × b = (a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁)`. Each component uses the other two, going round the cycle x → y → z → x.',
        'The result is at right angles to both a and b, pointing the way your thumb does when the fingers of your right hand curl from a to b (the **right-hand rule**). Its length is |a||b| sin θ, the area of the parallelogram the two arrows make. Swapping the order flips it: b × a = −(a × b).'
      ] },
      { title: 'Where they are used', body: [
        'The turning effect (torque) of a force F applied at position r is r × F, which is why a spanner works best when pushed at right angles to its handle.',
        '3D games cross two edges of a triangle to get its **normal**, then dot that with the light direction to decide how brightly to shade it.'
      ] }
    ],
    example: {
      question: 'For a = (1, 2, 3) and b = (2, 0, 1), find a · b, the angle between them, and a × b.',
      steps: [
        'a · b = 1 × 2 + 2 × 0 + 3 × 1 = 5.',
        '|a| = √14 and |b| = √5, so cos θ = 5 ÷ √70 ≈ 0.598 and θ ≈ 53°.',
        'a × b: x-part 2 × 1 − 3 × 0 = 2; y-part 3 × 2 − 1 × 1 = 5; z-part 1 × 0 − 2 × 2 = −4.',
        'Check it is perpendicular to both: (2, 5, −4) · (1, 2, 3) = 2 + 10 − 12 = 0 and (2, 5, −4) · (2, 0, 1) = 4 + 0 − 4 = 0 ✓'
      ],
      answer: 'a · b = 5, θ ≈ 53° and a × b = (2, 5, −4)'
    },
    watch: [
      { mistake: 'Giving (2, 0, 3) as the dot product.', fix: 'Multiply matching parts and then add them: the dot product is one number, here 5.', misc: 'dot-componentwise' },
      { mistake: 'Assuming b × a is the same as a × b.', fix: 'Swapping the order flips the direction: b × a = (−2, −5, 4).', misc: 'cross-commute' },
      { mistake: 'Getting the sign of the middle component wrong.', fix: 'The middle part is a₃b₁ − a₁b₃. Follow the cycle x → y → z and the signs look after themselves.', misc: 'cross-middle-sign' }
    ],
    words: [['Dot product', 'a · b: a single number, equal to |a||b| cos θ.'], ['Cross product', 'a × b: a vector at right angles to both, of length |a||b| sin θ.'], ['Perpendicular', 'At right angles; for vectors, a · b = 0.'], ['Right-hand rule', 'Curl your right hand’s fingers from a to b: your thumb gives the direction of a × b.'], ['Normal', 'A vector at right angles to a surface.']],
    think: 'Suppose a · b = 0 and a × b = 0 for two vectors a and b. What must be true about them?'
  },

  normal: {
    big: 'Many measurements cluster around their average in a symmetrical bell shape: the normal distribution. Its centre is the mean μ and its width the standard deviation σ. About 68% of values lie within one σ of the mean, and about 95% within two.',
    visual: { kind: 'graph', plot: 'normal' },
    sections: [
      { title: 'Why the bell appears everywhere', body: [
        'When a measurement is the sum of many small, independent effects, the total tends to follow a normal distribution, whatever the separate effects look like. This is the **central limit theorem**.',
        'Height comes from many genes and many meals, a measurement error from many tiny disturbances, the average of many dice rolls from many rolls. All of them form bells.'
      ] },
      { title: 'Mean, spread and area', body: [
        'We write X ~ N(μ, σ²). The mean μ sets where the peak sits; the standard deviation σ sets how wide the bell is. Probability is area under the curve, and the total area is 1.',
        'Rule of thumb, shown by the bands in the picture: about **68%** of values lie within μ ± σ, **95%** within μ ± 2σ and **99.7%** within μ ± 3σ. The curve is symmetrical, so whatever lies outside a band is split equally between the two tails.'
      ] },
      { title: 'z-scores: one curve for every bell', body: [
        'To place any value in its distribution, count how many standard deviations it is from the mean: `z = (x − μ) ÷ σ`. A positive z is above the mean, a negative z below it.',
        'Converting to z turns every normal distribution into the **standard normal** N(0, 1), so one table, or one calculator function, gives the areas for all of them.'
      ] }
    ],
    example: {
      question: 'Adult heights in a large group are normal with mean 170 cm and standard deviation 8 cm. About what percentage are taller than 186 cm?',
      steps: [
        'z = (186 − 170) ÷ 8 = 16 ÷ 8 = 2, so 186 cm is two standard deviations above the mean.',
        'About 95% lie within 2σ, between 154 cm and 186 cm, so about 5% lie outside.',
        'That 5% is split equally between the two tails, so the top tail holds about 2.5%.',
        'A z-table gives 2.3%, because the exact share within 2σ is 95.4%.'
      ],
      answer: 'About 2.5% (2.3% from a table)'
    },
    watch: [
      { mistake: 'Mixing up the 68, 95 and 99.7 bands.', fix: 'About 68% within 1 standard deviation, 95% within 2, 99.7% within 3.', misc: 'empirical-rule' },
      { mistake: 'Answering 5% for “taller than 186 cm”.', fix: 'The 5% outside 2σ is split between the two ends. Only the top end is taller: 2.5%.', misc: 'normal-both-tails' },
      { mistake: 'Taking z = 186 − 170 = 16.', fix: 'Divide by the standard deviation: z counts standard deviations, not centimetres.', misc: 'z-forget-divide' }
    ],
    words: [['Normal distribution', 'A symmetrical, bell-shaped distribution fixed by its mean and standard deviation.'], ['Mean μ', 'The centre of the bell.'], ['Standard deviation σ', 'A measure of spread: the typical distance of values from the mean.'], ['z-score', 'How many standard deviations a value is above (+) or below (−) the mean.'], ['Standard normal', 'The normal distribution with mean 0 and standard deviation 1.']],
    think: 'Two machines both fill 1000 g bags of flour on average, one with σ = 2 g and one with σ = 10 g. If no bag may weigh under 990 g, which machine would you choose, and roughly what share of bags would each one put under the limit?'
  },

  regression: {
    big: 'Linear regression finds the straight line ŷ = a + bx that best fits a scatter of points, by making the squared vertical gaps between the points and the line as small as possible. The slope b says how y tends to change for each extra unit of x.',
    visual: { kind: 'graph', plot: 'scatter-line' },
    sections: [
      { title: 'What “best” means', body: [
        'Each data point (x, y) sits some vertical distance from the line. That gap, actual y minus predicted ŷ, is the **residual**. Some residuals are positive and some negative, so we square them and choose a and b to make the total of the squares as small as possible.',
        'This is the **least-squares** line, like the one drawn through the points in the picture. Squaring also punishes one big miss more than several small ones.'
      ] },
      { title: 'The formulas', body: [
        'Minimising the sum of squared residuals (set its partial derivatives with respect to a and b to zero) gives the slope `b = Sxy ÷ Sxx`. Here `Sxx = Σ(x − x̄)²` measures how spread out x is, and `Sxy = Σ(x − x̄)(y − ȳ)` measures how x and y move together.',
        'The line always passes through the point of means (x̄, ȳ), so the intercept is `a = ȳ − b x̄`.'
      ] },
      { title: 'Reading it with care', body: [
        'The slope b: each extra unit of x goes with about b more units of y, on average. The intercept a is the predicted y when x = 0, which may mean little if x = 0 is far from the data.',
        'Predictions inside the range of the data (**interpolation**) are fairly safe; far outside it (**extrapolation**) the pattern may change. And a trend shows that two things move together, not that one causes the other.'
      ] }
    ],
    example: {
      question: 'Four tomato plants get 2, 4, 6 and 8 hours of sunshine a day and yield 4, 5, 7 and 8 kg. Find the regression line of yield y on sunshine x, and predict the yield for 7 hours.',
      steps: [
        'Means: x̄ = (2 + 4 + 6 + 8) ÷ 4 = 5 and ȳ = (4 + 5 + 7 + 8) ÷ 4 = 6.',
        'Gaps from the means: x − x̄ = −3, −1, 1, 3 and y − ȳ = −2, −1, 1, 2.',
        'Sxx = 9 + 1 + 1 + 9 = 20 and Sxy = 6 + 1 + 1 + 6 = 14.',
        'b = 14 ÷ 20 = 0.7 and a = 6 − 0.7 × 5 = 2.5, so ŷ = 2.5 + 0.7x.',
        'For 7 hours: ŷ = 2.5 + 0.7 × 7 = 7.4 kg. Check: the residuals 0.1, −0.3, 0.3, −0.1 add up to 0 ✓'
      ],
      answer: 'ŷ = 2.5 + 0.7x, predicting about 7.4 kg for 7 hours'
    },
    watch: [
      { mistake: 'Dividing the wrong way round: b = Sxx ÷ Sxy.', fix: 'b = Sxy ÷ Sxx: how x and y move together, divided by how spread out x is.', misc: 'regression-flip' },
      { mistake: 'Using ȳ as the intercept.', fix: 'The line passes through (x̄, ȳ), so a = ȳ − b × x̄ = 6 − 3.5 = 2.5.', misc: 'intercept-mean' },
      { mistake: 'Using this line to predict the yield for 16 hours of sunshine.', fix: 'The data only covers 2 to 8 hours. Far outside that, heat or water could limit the plants, so the pattern need not hold.', misc: 'regression-extrapolate' }
    ],
    words: [['Residual', 'Actual y minus predicted ŷ: the vertical gap from a point to the line.'], ['Least squares', 'Choosing the line that makes the sum of squared residuals smallest.'], ['Slope b', 'The change in ŷ for each extra unit of x.'], ['Intercept a', 'The predicted y when x = 0.'], ['Extrapolation', 'Predicting outside the range of the data, which is risky.']],
    think: 'If you fitted x on y instead (predicting sunshine from yield), would you get the same line, just rearranged? Think about which gaps are being squared.'
  }
};
