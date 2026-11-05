import type { LessonContent } from './types';

// Tiers 3–5: age 13–16 and A-level.
export const LESSONS_B: Record<string, LessonContent> = {
  lingraph: {
    big: 'A linear graph is a straight line, and its equation `y = mx + c` describes it completely: m is the **gradient**, how much y rises for each 1 across, and c is the **y-intercept**, where the line crosses the y-axis.',
    visual: { kind: 'graph', plot: 'line' },
    sections: [
      { title: 'Gradient: the climb per step', body: [
        'The gradient is the change in y divided by the change in x between any two points on the line: `gradient = change in y ÷ change in x`. People often call it “rise over run”.',
        'On `y = 2x + 1` the points (1, 3) and (3, 7) give `(7 − 3) ÷ (3 − 1) = 4 ÷ 2 = 2`. Every step of 1 to the right climbs 2. A negative gradient means the line goes downhill from left to right, and a gradient of 0 is flat.'
      ] },
      { title: 'Intercept: where it starts', body: [
        'The y-intercept is the value of y when x = 0. For `y = 2x + 1`, putting x = 0 gives y = 1, so the line crosses the y-axis at (0, 1).',
        'Why is the graph straight? The rule adds the same amount, m, for every step across, so the climb never speeds up or slows down. Equal steps across always give equal steps up.'
      ] },
      { title: 'Finding the equation of a line', body: [
        'Work out the gradient from two points first. Then put one of the points into `y = mx + c` and solve for c.',
        'Lines with the same gradient are **parallel**: `y = 2x + 1` and `y = 2x − 4` climb at the same rate and never meet.'
      ] }
    ],
    example: {
      question: 'Water is pumped into a tank at a steady rate. After 2 minutes the water is 5 cm deep; after 6 minutes it is 13 cm deep. Find an equation for the depth d (cm) after t minutes. How deep was the water at the start?',
      steps: [
        'Gradient: `(13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2`. The depth rises 2 cm every minute, so m = 2.',
        'Put the point (2, 5) into `d = 2t + c`: `5 = 2 × 2 + c`, so c = 1.',
        'Check with the other point: `2 × 6 + 1 = 13`. ✓',
        'The start is t = 0, which is exactly the intercept: d = 1.'
      ],
      answer: '`d = 2t + 1`, so the water was 1 cm deep at the start'
    },
    watch: [
      { mistake: 'Reading `y = 3x + 5` as “starts at 3 and climbs 5 each step”.', fix: 'The number multiplying x is the gradient, 3. The number added on is the intercept, 5.', misc: 'slope-intercept-swap' },
      { mistake: 'Working out change in x ÷ change in y.', fix: 'The gradient is how much y changes for each step in x, so the change in y goes on top.' },
      { mistake: 'Writing `d = 2t` and leaving out the starting depth.', fix: 'Ask what y is when x = 0 and add it on. Then check that your line passes through both points.', misc: 'ignore-start' }
    ],
    words: [
      ['Gradient', 'How steep a line is: the change in y for each 1 increase in x.'],
      ['y-intercept', 'Where a line crosses the y-axis: the value of y when x = 0.'],
      ['Linear', 'Forming a straight line; changing by the same amount each step.'],
      ['Parallel', 'Lines with the same gradient, which never meet.']
    ],
    think: 'A line has gradient 0. What does it look like, and what is its equation if it passes through (4, 3)?'
  },

  sform: {
    big: 'Standard form writes a number as `A × 10ⁿ`, where A is at least 1 and less than 10, and n is a whole number. It makes very large and very small numbers short to write and quick to compare.',
    visual: { kind: 'placevalue', number: '45000' },
    sections: [
      { title: 'Powers of ten', body: [
        '`10¹ = 10`, `10² = 100`, `10³ = 1000`: the power counts how many 10s are multiplied together, which is also the number of zeros. Each time the power goes up by 1, the number is ten times bigger.',
        'Going down, each step divides by 10: `10⁰ = 1`, `10⁻¹ = 0.1`, `10⁻² = 0.01`, `10⁻³ = 0.001`. A negative power gives a number smaller than 1.'
      ] },
      { title: 'Large numbers', body: [
        'Put the point after the first non-zero digit, then count how many places it must move to get back to the original number. In 45 000 the 4 is in the ten-thousands place: from 4.5 the point moves 4 places right, so `45 000 = 4.5 × 10⁴`.',
        'The Sun is about 150 000 000 km from the Earth. In standard form that is `1.5 × 10⁸` km: shorter to write and much harder to miscount.'
      ] },
      { title: 'Small numbers', body: [
        'For a number less than 1 the point has to move left, so the power is negative. A red blood cell is about 0.000 008 m across. Getting from 8 to 0.000 008 moves the point 6 places left, so that is `8 × 10⁻⁶` m.',
        'To compare numbers in standard form, look at the powers first: `3 × 10⁵` is bigger than `9 × 10⁴`, because 300 000 is bigger than 90 000.'
      ] },
      { title: 'Multiplying', body: [
        'Multiply the front numbers and add the powers: `(2 × 10³) × (4 × 10⁵) = 8 × 10⁸`, since three zeros followed by five more makes eight. If the front number reaches 10 or more, adjust it: `20 × 10⁸ = 2 × 10⁹`.'
      ] }
    ],
    example: {
      question: 'The Moon is about 384 000 km from the Earth. Write this distance in standard form.',
      steps: [
        'Put the point after the first digit: 3.84.',
        'Count the places the point moves to get from 3.84 back to 384 000: 38.4, 384, 3840, 38 400, 384 000. That is 5 places.',
        'So the power of ten is 5, and 3.84 is between 1 and 10. ✓'
      ],
      answer: '`3.84 × 10⁵` km'
    },
    watch: [
      { mistake: 'Writing 45 000 as `4.5 × 10³`.', fix: 'Count the moves: 4.5 → 45 → 450 → 4500 → 45 000 is four moves, so the power is 4.', misc: 'sf-power' },
      { mistake: 'Writing `45 × 10³`.', fix: 'It equals 45 000, but it is not standard form: the front number must be at least 1 and less than 10. Write `4.5 × 10⁴`.', misc: 'sf-not-between' },
      { mistake: 'Giving a small number a positive power, such as 0.003 = `3 × 10³`.', fix: '`3 × 10³` is 3000. Numbers between 0 and 1 have negative powers: `0.003 = 3 × 10⁻³`.' }
    ],
    words: [
      ['Standard form', 'A number written as A × 10ⁿ, with A at least 1 and less than 10.'],
      ['Power (index)', 'The small raised number. In 10⁴ it says four 10s are multiplied together.'],
      ['Negative power', 'Dividing by 10 that many times: 10⁻³ = 0.001.']
    ],
    think: 'A grain of sand is about 5 × 10⁻⁴ m across and a football pitch is about 1 × 10² m long. Roughly how many grains would fit in a line along the pitch, and how do the powers help you work it out?'
  },

  pctchange: {
    big: 'Percentage change describes a change as a percentage of the starting amount: `percentage change = change ÷ original × 100`. Because it always compares with where you started, it lets you compare changes of very different sizes fairly.',
    visual: { kind: 'blocks', groups: [
      { count: 40, label: 'Original: 40', tone: 'brand' },
      { count: 10, label: 'Increase: 10', tone: 'amber' }
    ] },
    sections: [
      { title: 'Compare with the original', body: [
        'A town grows from 40 000 people to 50 000. The change is 10 000. Compared with the original 40 000, that is `10 000 ÷ 40 000 = 0.25`, and `0.25 × 100 = 25`: a **25% increase**.',
        'In the blocks each square stands for 1000 people: 40 to start with and 10 added. The 10 is a quarter of the 40, and a quarter is 25%.'
      ] },
      { title: 'Decreases, and why the original matters', body: [
        'A decrease works the same way, with the change being the amount lost. A water tank drops from 50 litres to 40 litres: `10 ÷ 50 × 100 = 20`, a 20% decrease.',
        'Going back up from 40 to 50 is a 25% increase, not 20%. The change is the same 10, but the original is different, so the percentage is different.'
      ] },
      { title: 'Multipliers', body: [
        'A 25% increase leaves you with 100% + 25% = 125% of the original, so you multiply by **1.25**. A 20% decrease leaves 80%, so you multiply by **0.8**.',
        'Multipliers also work backwards. If a town has 50 000 people after a 25% increase, it started with `50 000 ÷ 1.25 = 40 000`. This is called a **reverse percentage**.'
      ] }
    ],
    example: {
      question: 'Your 5 km run time improves from 30 minutes to 27 minutes. What is the percentage decrease in your time?',
      steps: [
        'Find the change: `30 − 27 = 3` minutes.',
        'Divide by the original time, 30 minutes: `3 ÷ 30 = 0.1`.',
        'Multiply by 100: `0.1 × 100 = 10`.'
      ],
      answer: 'A 10% decrease'
    },
    watch: [
      { mistake: 'Dividing by the new amount: growth from 40 to 50 worked out as 10 ÷ 50 = 20%.', fix: 'Divide by the original amount: 10 ÷ 40 = 25%.', misc: 'wrong-base' },
      { mistake: 'Giving the change itself, such as “10 000”, as the answer.', fix: 'The change is only the first step. Divide it by the original, then multiply by 100.', misc: 'change-not-percent' },
      { mistake: 'Thinking a 25% rise followed by a 25% fall gets you back to the start.', fix: 'The fall is 25% of the new, bigger amount: 40 → 50 → 37.5. To undo a change, divide by its multiplier.', misc: 'percent-add' }
    ],
    words: [
      ['Percentage change', 'The change as a percentage of the original amount.'],
      ['Original', 'The starting amount, before the change.'],
      ['Multiplier', 'What you multiply by to apply a percentage change: 1.25 for a 25% increase, 0.8 for a 20% decrease.'],
      ['Reverse percentage', 'Working back to the original amount by dividing by the multiplier.']
    ],
    think: 'A sunflower grows 10% taller one week and 10% taller again the next. Has it grown 20% in total, more than 20%, or less? Why?'
  },

  proportion: {
    big: 'Two quantities are in direct proportion when one is always the same multiple of the other: `y = kx`. Double one and the other doubles; halve one and the other halves. The graph is a straight line through the origin.',
    visual: { kind: 'graph', plot: 'through-origin' },
    sections: [
      { title: 'The constant k', body: [
        'If y is directly proportional to x, written `y ∝ x`, then `y ÷ x` gives the same number every time. Call that number k, the **constant of proportionality**. Then `y = kx`.',
        'A cyclist riding at a steady 20 km/h covers 20 km in 1 hour, 40 km in 2 hours and 60 km in 3 hours. Each distance ÷ time is 20, so `d = 20t`. Here k is the speed: the distance for each 1 hour.'
      ] },
      { title: 'The graph', body: [
        'Plot y against x and the points lie on a straight line through the origin (0, 0), with gradient k. A steeper line means a bigger k.',
        'It must pass through (0, 0): none of one means none of the other. A line like `y = 2x + 1` is straight but not proportional. Doubling x from 1 to 2 takes y from 3 to 5, which is not double.'
      ] },
      { title: 'Solving problems: find k first', body: [
        'Use one known pair of values to find k, then use `y = kx` for any other value. This is the unitary method in disguise: k is the amount for one unit.',
        'You can also scale directly: if x is multiplied by 2.5, so is y. Both ways give the same answer, so use one to check the other.'
      ] }
    ],
    example: {
      question: 'A spring stretches 6 cm when a 4 N weight hangs from it. The stretch is directly proportional to the force (Hooke’s law). How far does it stretch with a 10 N weight?',
      steps: [
        'Find k: `k = 6 ÷ 4 = 1.5`. The spring stretches 1.5 cm for every newton.',
        'Write the rule: `stretch = 1.5 × force`.',
        'Use it: `1.5 × 10 = 15` cm.',
        'Check by scaling: 10 N is 2.5 times 4 N, and `2.5 × 6 = 15`. ✓'
      ],
      answer: '15 cm'
    },
    watch: [
      { mistake: 'Adding the same amount to both: 4 N gives 6 cm, so 10 N (6 more) gives 12 cm (6 more).', fix: 'Proportion multiplies. 10 N is 2.5 times 4 N, so the stretch is 2.5 times 6 cm: 15 cm.', misc: 'additive-ratio' },
      { mistake: 'Calling any straight-line graph direct proportion.', fix: 'Only lines through (0, 0) are. Test it: does doubling x double y?' }
    ],
    words: [
      ['Directly proportional', 'Linked so that y ÷ x is always the same number; written y ∝ x.'],
      ['Constant of proportionality', 'The fixed multiplier k in y = kx: the amount of y for each 1 of x.'],
      ['Origin', 'The point (0, 0) where the axes cross.']
    ],
    think: 'If you double the side length of a square, does its area double? Is area directly proportional to side length, and how could a graph show you?'
  },

  pythag: {
    big: 'In a right-angled triangle, the square on the longest side has the same area as the squares on the other two sides added together: `a² + b² = c²`. Know any two sides and you can find the third.',
    visual: { kind: 'triangle', a: '3', b: '4', c: '5' },
    sections: [
      { title: 'Name the sides', body: [
        'The **hypotenuse**, c, is the longest side. It is always opposite the right angle. The other two sides, a and b, are the two that meet at the right angle.',
        'In the diagram the sides are 3, 4 and 5: `3² + 4² = 9 + 16 = 25`, and `5² = 25`. ✓'
      ] },
      { title: 'Why it is true', body: [
        'Draw a big square with sides a + b and fit four copies of the triangle inside it, one in each corner. The space left in the middle is a tilted square with side c, so its area is c².',
        'Now slide the same four triangles into pairs that make two rectangles. The space left is now two squares, one a × a and one b × b. Same big square, same four triangles, so the leftover areas must be equal: `a² + b² = c²`.'
      ] },
      { title: 'Finding a shorter side', body: [
        'If you know the hypotenuse and one other side, rearrange: `a² = c² − b²`. Add the squares to find the hypotenuse; subtract them to find a shorter side.',
        'A 5 m ladder leans on a wall with its foot 1.4 m out. Its height up the wall: `5² − 1.4² = 25 − 1.96 = 23.04`, and `√23.04 = 4.8` m. Check: the hypotenuse, 5 m, is still the longest side.'
      ] }
    ],
    example: {
      question: 'A rectangular field is 120 m long and 50 m wide. How long is the straight path across it from one corner to the opposite corner?',
      steps: [
        'The diagonal is the hypotenuse of a right-angled triangle whose shorter sides are 120 m and 50 m.',
        'Square and add: `120² + 50² = 14 400 + 2500 = 16 900`.',
        'Take the square root: `√16 900 = 130`.',
        'Sense check: 130 m is longer than either side, but shorter than walking round two edges (170 m).'
      ],
      answer: '130 m'
    },
    watch: [
      { mistake: 'Adding the sides: 3 + 4 = 7.', fix: 'Square first: 9 + 16 = 25, then √25 = 5. Cutting across is always shorter than going round two edges.', misc: 'pythag-add' },
      { mistake: 'Stopping at `c² = 25` and giving 25 as the length.', fix: '25 is the area of the square on the hypotenuse. Take the square root to get the length: c = 5.', misc: 'pythag-root' },
      { mistake: 'Subtracting the squares when the missing side is the hypotenuse.', fix: 'Find the side opposite the right angle first. Missing hypotenuse: add the squares. Missing shorter side: subtract.', misc: 'pythag-subtract' }
    ],
    words: [
      ['Hypotenuse', 'The longest side of a right-angled triangle, opposite the right angle.'],
      ['Right angle', 'A quarter turn, 90°, often marked with a small square.'],
      ['Square root', 'The number that, multiplied by itself, gives the number you started with: √25 = 5.'],
      ['Pythagorean triple', 'Three whole numbers that fit a² + b² = c², such as 3, 4, 5 or 5, 12, 13.']
    ],
    think: 'Builders can mark out a right angle with a loop of rope knotted into lengths of 3, 4 and 5. Why does that work, and would 6, 8 and 10 work too?'
  },

  indices: {
    big: 'A power, or **index**, counts how many times a number is multiplied by itself: `2⁵ = 2 × 2 × 2 × 2 × 2 = 32`. Every law of indices comes from counting those factors.',
    sections: [
      { title: 'Multiplying and dividing', body: [
        '`x³ × x⁴` is three x’s multiplied by four more x’s: seven x’s in all, so `x³ × x⁴ = x⁷`. Multiplying powers of the same base **adds** the indices: `xᵐ × xⁿ = xᵐ⁺ⁿ`.',
        '`x⁶ ÷ x²` cancels two of the six x’s on top against the two below, leaving four: `x⁶ ÷ x² = x⁴`. Dividing **subtracts** the indices: `xᵐ ÷ xⁿ = xᵐ⁻ⁿ`.'
      ] },
      { title: 'Powers of powers and brackets', body: [
        '`(x³)²` means `x³ × x³ = x⁶`: two lots of three x’s. A power of a power **multiplies** the indices: `(xᵐ)ⁿ = xᵐⁿ`.',
        'A power outside a bracket applies to everything inside it: `(2x)³ = 2x × 2x × 2x = 8x³`.'
      ] },
      { title: 'Zero and negative powers', body: [
        'Follow the pattern down: `2³ = 8`, `2² = 4`, `2¹ = 2`. Each step divides by 2, so next come `2⁰ = 1`, `2⁻¹ = ½` and `2⁻² = ¼`.',
        'The division law agrees: `x³ ÷ x³ = x⁰`, and anything divided by itself is 1, so `x⁰ = 1`. In the same way `x⁻ⁿ = 1 ÷ xⁿ`: a negative power means “one over”.'
      ] },
      { title: 'Fractional powers', body: [
        'What is 9 to the power ½? Multiply it by itself and the powers add to ½ + ½ = 1, giving 9¹ = 9. So it must be √9 = 3.',
        'A power of ½ is a square root and a power of ⅓ is a cube root: 8 to the power ⅓ is ∛8 = 2, because 2³ = 8.'
      ] }
    ],
    example: {
      question: 'Simplify `(2x³)² × x⁻⁴`.',
      steps: [
        'Square everything in the bracket: `(2x³)² = 2² × (x³)² = 4x⁶`.',
        'Multiply by x⁻⁴ by adding the indices: `6 + (−4) = 2`, so `4x⁶ × x⁻⁴ = 4x²`.',
        'Check with x = 2: `(2 × 8)² × 2⁻⁴ = 256 ÷ 16 = 16`, and `4 × 2² = 16`. ✓'
      ],
      answer: '`4x²`'
    },
    watch: [
      { mistake: 'Multiplying the indices when multiplying: `x³ × x⁴ = x¹²`.', fix: 'Count the factors: three x’s and four x’s make seven. Add the indices when multiplying; multiply them only for a power of a power.', misc: 'index-multiply' },
      { mistake: 'Thinking `2⁻³` is a negative number.', fix: 'A negative index means “one over”: `2⁻³ = 1 ÷ 2³ = ⅛`, which is positive.' },
      { mistake: 'Thinking `x⁰ = 0`.', fix: '`x⁰ = x³ ÷ x³ = 1`. Any non-zero number to the power 0 is 1.' }
    ],
    words: [
      ['Index (power)', 'The small raised number that says how many times the base is multiplied by itself. Plural: indices.'],
      ['Base', 'The number being multiplied: in 2⁵ the base is 2.'],
      ['Reciprocal', 'One divided by a number: the reciprocal of 8 is ⅛.'],
      ['Root', 'The reverse of a power: ∛8 = 2 because 2³ = 8.']
    ],
    think: 'Each time you fold a sheet of paper in half, the number of layers doubles. How many layers are there after 10 folds, written as a power of 2? Why do you think nobody can fold a sheet 50 times?'
  },

  expgrowth: {
    big: 'Exponential growth multiplies by the same factor every step, instead of adding the same amount. It starts slowly, then each increase is bigger than the last. After n steps, `amount = start × factorⁿ`.',
    visual: { kind: 'graph', plot: 'exp-vs-linear' },
    sections: [
      { title: 'Adding versus multiplying', body: [
        'Start at 1 and add 2 each step: 1, 3, 5, 7, 9, 11. That is **linear** growth: the same increase every time. Start at 1 and double each step: 1, 2, 4, 8, 16, 32. That is **exponential** growth: the increases themselves keep growing.',
        'The graph compares doubling with adding the same amount. Adding gives a straight line. Doubling gives a curve that starts slowly, gets steeper and steeper, and soon leaves the line far behind. After 10 steps, adding 2 has reached 21; doubling has reached 2¹⁰ = 1024.'
      ] },
      { title: 'Growth factors from percentages', body: [
        'Growing by r% each step multiplies by `1 + r ÷ 100`. A 5% rise is ×1.05; a 30% rise is ×1.3. After n steps you have multiplied by the factor n times: `A = A₀ × (1 + r ÷ 100)ⁿ`.',
        '**Decay** works the same way with a factor less than 1. Losing 20% each step means ×0.8 each step, so the amount keeps shrinking but never quite reaches zero.'
      ] },
      { title: 'Doubling time', body: [
        'Exponential growth has a fixed **doubling time**: however big the amount already is, it takes the same time to double again. Bacteria that double every 20 minutes go from 1 to 8 in an hour, and from 8 to 64 in the next hour.'
      ] }
    ],
    example: {
      question: 'A population of 2000 rabbits grows by 10% each year. How many rabbits are there after 3 years?',
      steps: [
        'A 10% rise each year means multiplying by 1.1 each year.',
        'Year 1: `2000 × 1.1 = 2200`. Year 2: `2200 × 1.1 = 2420`. Year 3: `2420 × 1.1 = 2662`.',
        'Or in one go: `2000 × 1.1³ = 2000 × 1.331 = 2662`.',
        'Adding 200 a year would give only 2600. The extra 62 comes from growth on earlier growth.'
      ],
      answer: '2662 rabbits'
    },
    watch: [
      { mistake: 'Adding 10% of the starting amount every year: 2000, 2200, 2400, 2600.', fix: 'Each 10% is of the current amount, which keeps growing: 2000, 2200, 2420, 2662.', misc: 'linear-growth' },
      { mistake: 'Multiplying by 0.1 for a 10% rise.', fix: '×0.1 leaves only a tenth of the amount. To keep the whole 100% and add 10%, multiply by 1.1.', misc: 'growth-factor' },
      { mistake: 'Working out 3 years of growth as `3 × 1.1`.', fix: 'Three years means multiplying by 1.1 three times: `1.1 × 1.1 × 1.1 = 1.1³ = 1.331`.' }
    ],
    words: [
      ['Exponential', 'Changing by multiplying by the same factor each step.'],
      ['Growth factor', 'The number you multiply by each step: 1.1 for a 10% rise, 0.8 for a 20% fall.'],
      ['Doubling time', 'How long an exponentially growing amount takes to double; it stays the same however big the amount is.'],
      ['Decay', 'Exponential shrinking, with a factor between 0 and 1.']
    ],
    think: 'A patch of water lilies doubles in area every day and covers the whole pond on day 30. On which day did it cover half the pond?'
  },

  quad: {
    big: 'A quadratic has an x² term, like `x² − 2x − 3`. Expanding brackets turns a product into a sum, factorising turns it back, and the factorised form shows exactly where the curve crosses the x-axis.',
    visual: { kind: 'graph', plot: 'parabola' },
    sections: [
      { title: 'Expanding: every term times every term', body: [
        'Think of `(x + 3)(x + 2)` as the area of a rectangle with sides x + 3 and x + 2. Split it into four pieces: `x × x = x²`, `x × 2 = 2x`, `3 × x = 3x` and `3 × 2 = 6`.',
        'Add the pieces: `(x + 3)(x + 2) = x² + 5x + 6`. The middle term is the two strips, 3x + 2x; the last term is the two numbers multiplied.'
      ] },
      { title: 'Factorising: going backwards', body: [
        'To factorise `x² + bx + c`, look for two numbers that **multiply to c** and **add to b**. For `x² − 2x − 3` you need a product of −3 and a sum of −2: the numbers are −3 and +1.',
        'So `x² − 2x − 3 = (x − 3)(x + 1)`. Expand it again to check: `x² + x − 3x − 3 = x² − 2x − 3`. ✓'
      ] },
      { title: 'Solving, and the graph', body: [
        'If two numbers multiply to make 0, at least one of them must be 0. So `(x − 3)(x + 1) = 0` means x − 3 = 0 or x + 1 = 0: x = 3 or x = −1.',
        'These **roots** are where the graph of `y = x² − 2x − 3` crosses the x-axis. The curve is a **parabola**, symmetrical about the vertical line halfway between the roots, x = 1. Its lowest point, the turning point, is (1, −4).'
      ] },
      { title: 'When it will not factorise', body: [
        'Use the quadratic formula: for `ax² + bx + c = 0`, `x = (−b ± √(b² − 4ac)) ÷ (2a)`. For `x² − 2x − 3 = 0` it gives `(2 ± √16) ÷ 2`, which is 3 or −1, as before.',
        'If `b² − 4ac` is negative there are no real roots: the parabola never reaches the x-axis.'
      ] }
    ],
    example: {
      question: 'A rectangular vegetable patch is 3 m longer than it is wide, and its area is 40 m². How wide is it?',
      steps: [
        'Let the width be x m, so the length is x + 3 m. Area: `x(x + 3) = 40`.',
        'Expand and make one side 0: `x² + 3x − 40 = 0`.',
        'Find two numbers that multiply to −40 and add to +3: +8 and −5. So `(x + 8)(x − 5) = 0`.',
        'So x = −8 or x = 5. A width cannot be negative, so x = 5.',
        'Check: `5 × 8 = 40`. ✓'
      ],
      answer: '5 m wide (and 8 m long)'
    },
    watch: [
      { mistake: 'Writing `(x + 3)² = x² + 9`.', fix: 'Write it as (x + 3)(x + 3) and do all four products: x² + 3x + 3x + 9 = x² + 6x + 9. The square picture has two extra 3x strips.', misc: 'linear-everything' },
      { mistake: 'Expanding `(x + 3)(x + 2)` as `x² + 6`.', fix: 'Every term in one bracket multiplies every term in the other: four pieces, x², 2x, 3x and 6.', misc: 'expand-miss' },
      { mistake: 'Reading the roots of `(x − 3)(x + 1) = 0` as −3 and 1.', fix: 'Set each bracket equal to 0 and solve: x − 3 = 0 gives x = 3, and x + 1 = 0 gives x = −1.' }
    ],
    words: [
      ['Expand', 'Multiply out brackets to get a sum of terms.'],
      ['Factorise', 'Write an expression as a product of brackets: the reverse of expanding.'],
      ['Quadratic', 'An expression or equation whose highest power is x².'],
      ['Root', 'A solution of an equation equal to 0; on a graph, where the curve crosses the x-axis.'],
      ['Parabola', 'The U-shaped (or upside-down U) curve of a quadratic.']
    ],
    think: 'The parabola y = x² − 2x − 3 has its turning point at x = 1, exactly halfway between its roots −1 and 3. Why must the turning point of a parabola always be halfway between its roots?'
  },

  simeq: {
    big: 'Simultaneous equations are two equations with two unknowns that must both be true at the same time. Each one is a straight line, and the solution is the point where the two lines cross.',
    visual: { kind: 'graph', plot: 'two-lines' },
    sections: [
      { title: 'Why you need two equations', body: [
        '`x + y = 10` has endless solutions: (1, 9), (4, 6), (7.5, 2.5) and so on. One equation in two unknowns gives a whole line of answers. A second equation, such as `x − y = 2`, picks out the one pair that fits both: x = 6, y = 4.',
        'On the graph, that pair is the point where the two lines cross. Parallel lines never cross, so a pair like `y = 2x + 1` and `y = 2x + 5` has no solution at all.'
      ] },
      { title: 'Elimination', body: [
        'Add or subtract the equations to get rid of one letter. Adding `x + y = 10` and `x − y = 2` cancels the y’s: `2x = 12`, so x = 6. Then `6 + y = 10` gives y = 4.',
        'If neither letter cancels straight away, first multiply one or both equations so that one letter has the same number in front of it in both.'
      ] },
      { title: 'Substitution', body: [
        'If one equation already says what y is, put that into the other. With `y = 2x + 1` and `3x + y = 16`: `3x + (2x + 1) = 16`, so `5x = 15`, x = 3 and then y = 7.'
      ] }
    ],
    example: {
      question: 'A basketball team scored 37 points from 16 baskets, all 2-pointers or 3-pointers. How many of each did they score?',
      steps: [
        'Let x be the number of 2-pointers and y the number of 3-pointers. Then `x + y = 16` and `2x + 3y = 37`.',
        'Multiply the first equation by 2 so the x terms match: `2x + 2y = 32`.',
        'Subtract it from the second: `(2x + 3y) − (2x + 2y) = 37 − 32`, so y = 5.',
        'Substitute into `x + y = 16`: x = 11.',
        'Check in the other equation: `2 × 11 + 3 × 5 = 22 + 15 = 37`. ✓'
      ],
      answer: '11 two-pointers and 5 three-pointers'
    },
    watch: [
      { mistake: 'Checking the answer in only one equation.', fix: 'The pair must make both equations true. Always check in the equation you did not use last.', misc: 'one-equation' },
      { mistake: 'Swapping x and y when writing the answer.', fix: 'Write x = … and y = … clearly, and substitute back to see which value belongs to which letter.', misc: 'swap-values' },
      { mistake: 'Sign slips when subtracting, such as `3y − (−2y) = y`.', fix: 'Subtracting a negative adds: `3y − (−2y) = 5y`. If the letter you want to remove has opposite signs, add the equations instead.' }
    ],
    words: [
      ['Simultaneous', 'Happening at the same time: both equations true together.'],
      ['Eliminate', 'Remove one unknown by adding or subtracting the equations.'],
      ['Substitute', 'Replace a letter with the value or expression it equals.'],
      ['Point of intersection', 'Where two graphs cross; its coordinates solve both equations.']
    ],
    think: 'Two cyclists set off at the same time towards each other from towns 60 km apart, one at 18 km/h and the other at 12 km/h. How could you write this as simultaneous equations, and what would the crossing point of the two lines tell you?'
  },

  trig: {
    big: 'In a right-angled triangle, each angle fixes the ratios between the sides. Sine, cosine and tangent are those ratios, so one angle and one side are enough to find the rest. SOH CAH TOA says which ratio is which.',
    visual: { kind: 'triangle', a: 'opp', b: 'adj', c: 'hyp', angle: 'θ' },
    sections: [
      { title: 'Label the sides from the angle', body: [
        'The **hypotenuse** is opposite the right angle. The **opposite** side is across from your angle θ. The **adjacent** side is next to θ but is not the hypotenuse.',
        'The labels depend on which angle you use. Switch to the other acute angle and opposite and adjacent swap places.'
      ] },
      { title: 'Why the ratios are fixed', body: [
        'All right-angled triangles with the same angle θ are the same shape, just scaled up or down: they are **similar**. Scaling multiplies every side by the same number, so the ratio of any two sides stays the same.',
        'So each angle has its own ratios: `sin θ = opp ÷ hyp`, `cos θ = adj ÷ hyp` and `tan θ = opp ÷ adj`. For example, sin 30° = 0.5 in every right-angled triangle: the side opposite 30° is always half the hypotenuse.'
      ] },
      { title: 'Finding a side or an angle', body: [
        'Choose the ratio that links the side you know with the side you want, then rearrange. If `sin θ = opp ÷ hyp`, then `opp = hyp × sin θ`.',
        'To find an angle, use the inverse. In a 3, 4, 5 triangle the angle between the 4 and the 5 has `tan θ = 3 ÷ 4 = 0.75`, so `θ = tan⁻¹(0.75) ≈ 36.9°`.'
      ] }
    ],
    example: {
      question: 'From a point 40 m from the base of a tower, across flat ground, the angle of elevation to the top is 35°. How tall is the tower?',
      steps: [
        'Label from the 35° angle: the height h is opposite, and the 40 m along the ground is adjacent. The hypotenuse is not needed.',
        'Opposite and adjacent means TOA: `tan 35° = h ÷ 40`.',
        'Multiply both sides by 40: `h = 40 × tan 35° = 40 × 0.7002… ≈ 28.0`.'
      ],
      answer: 'About 28.0 m (to 1 decimal place)'
    },
    watch: [
      { mistake: 'Using sin when you know the opposite and adjacent sides.', fix: 'Label all three sides from the angle, ignore the one you neither know nor need, and pick the ratio that uses the other two.', misc: 'trig-ratio' },
      { mistake: 'Rearranging upside down: `opp = hyp ÷ sin θ`.', fix: 'From `sin θ = opp ÷ hyp`, multiply both sides by hyp: `opp = hyp × sin θ`. You divide by sin θ only when the hypotenuse is the unknown.', misc: 'trig-flip' },
      { mistake: 'Getting strange answers because the calculator is in radians.', fix: 'Check it is set to degrees (D or DEG): sin 30 should give 0.5.' }
    ],
    words: [
      ['Opposite', 'The side across from the angle you are using.'],
      ['Adjacent', 'The side next to the angle you are using that is not the hypotenuse.'],
      ['Similar', 'The same shape but a different size; all angles equal and all sides scaled by the same factor.'],
      ['Angle of elevation', 'The angle you look up through, measured from the horizontal.'],
      ['Inverse (sin⁻¹, cos⁻¹, tan⁻¹)', 'Works backwards from a ratio to the angle.']
    ],
    think: 'As θ gets closer and closer to 90°, what happens to the opposite side compared with the hypotenuse? What does that tell you about sin θ, and why can sin θ never be bigger than 1?'
  },

  logs: {
    big: 'A logarithm answers the question “what power?”. `log₂ 8 = 3` because `2³ = 8`. Logs undo exponentials, so they let you solve equations where the unknown is a power.',
    visual: { kind: 'graph', plot: 'log' },
    sections: [
      { title: 'What a log means', body: [
        '`logₐ y = x` means exactly the same as `aˣ = y`. The base a is the number being raised to a power, and the log is the power. So `log₁₀ 1000 = 3`, `log₂ 32 = 5` and `log₃ 1 = 0`, since `3⁰ = 1`.',
        'The graph shows `y = 2ˣ` and `y = log₂ x`. Each is the reflection of the other in the line `y = x`, because the log swaps inputs and outputs. The log curve passes through (1, 0), climbs ever more slowly, and only exists for x > 0.'
      ] },
      { title: 'The laws of logs come from the laws of indices', body: [
        'Multiplying powers of the same base adds the indices, so logs turn multiplying into adding: `log(ab) = log a + log b`. In the same way `log(a ÷ b) = log a − log b` and `log(aⁿ) = n log a`.',
        'Check with base 2: `log₂(4 × 8) = log₂ 32 = 5`, and `log₂ 4 + log₂ 8 = 2 + 3 = 5`. ✓'
      ] },
      { title: 'Solving for a power', body: [
        'To solve `3ˣ = 20`, take logs of both sides: `x log 3 = log 20`, so `x = log 20 ÷ log 3 ≈ 2.73`. Any base works, as long as you use the same one on both sides.',
        'A-level also uses the special number e ≈ 2.718. The **natural log**, `ln x = logₑ x`, undoes `eˣ`.'
      ] },
      { title: 'Log scales', body: [
        'Decibels measure sound on a log scale: every 10 dB more means ten times the sound intensity. So 80 dB is 100 times as intense as 60 dB, not a third more.'
      ] }
    ],
    example: {
      question: 'A colony of bacteria starts at 50 and doubles every hour. After how long will there be 10 000?',
      steps: [
        'Write the model: `50 × 2ᵗ = 10 000`, with t in hours.',
        'Divide by 50: `2ᵗ = 200`.',
        'Sense check: `2⁷ = 128` and `2⁸ = 256`, so t is between 7 and 8.',
        'Take logs: `t log 2 = log 200`, so `t = log 200 ÷ log 2`.',
        'Using base 10: `t ≈ 2.3010 ÷ 0.3010 ≈ 7.64`.'
      ],
      answer: 'After about 7.64 hours (about 7 hours 39 minutes)'
    },
    watch: [
      { mistake: 'Working out `log₂ 8` as 8 ÷ 2 = 4.', fix: 'Ask “2 to what power gives 8?” `2³ = 8`, so `log₂ 8 = 3`.', misc: 'log-divide' },
      { mistake: 'Splitting the log of a sum: `log(a + b) = log a + log b`.', fix: 'The law is for products: `log(ab) = log a + log b`. There is no simple rule for log(a + b).' },
      { mistake: 'Cancelling `log 200 ÷ log 2` to get log 100.', fix: 'That is one number divided by another, about 2.301 ÷ 0.301. Work out each log first, then divide.' }
    ],
    words: [
      ['Logarithm', 'The power you raise the base to in order to get a number: log₂ 8 = 3.'],
      ['Base', 'The number being raised to a power, written small after “log”.'],
      ['Natural log (ln)', 'The log with base e ≈ 2.718; it undoes eˣ.'],
      ['Inverse function', 'A function that undoes another; its graph is the mirror image in y = x.']
    ],
    think: 'log₁₀ 100 = 2 and log₁₀ 1000 = 3. Between which two whole numbers is log₁₀ 4500, and what does that have to do with how many digits 4500 has?'
  },

  diff: {
    big: 'Differentiation finds the gradient of a curve at any point, which tells you how fast y is changing compared with x. A straight line has one gradient everywhere; a curve’s gradient changes, and the **derivative** is a formula for it.',
    visual: { kind: 'graph', plot: 'tangent' },
    sections: [
      { title: 'The gradient of a curve', body: [
        'A curve is steeper in some places than others, so it has no single gradient. The gradient at a point means the gradient of the **tangent** there: the straight line that just touches the curve at that point, heading the same way as the curve.',
        'The gradient is a **rate of change**. If the graph shows distance against time, the gradient at a moment is the speed at that moment. The notation `dy/dx` is a reminder: a tiny change in y divided by a tiny change in x.'
      ] },
      { title: 'Zooming in: where the rule comes from', body: [
        'Take `y = x²` at x = 3. Step a small distance h to the right, to x = 3 + h. The chord joining the two points has gradient `((3 + h)² − 3²) ÷ h = (6h + h²) ÷ h = 6 + h`.',
        'Now let h shrink towards 0. The chord turns into the tangent and its gradient heads to 6. Doing the same at any x gives 2x + h, which heads to 2x. So the derivative of x² is 2x.'
      ] },
      { title: 'The power rule', body: [
        'The same zooming works for every power: if `y = xⁿ` then `dy/dx = nxⁿ⁻¹`. Bring the power down in front, then lower the power by one.',
        'So `x³` gives `3x²`, `5x⁴` gives `20x³`, `7x` gives 7, and a constant gives 0, because a flat line has no slope. Differentiate a sum one term at a time.'
      ] },
      { title: 'Turning points', body: [
        'At the top of a hill or the bottom of a valley the tangent is flat, so `dy/dx = 0`. For `y = x² − 2x − 3`, `dy/dx = 2x − 2`, which is 0 when x = 1: the lowest point of that parabola.'
      ] }
    ],
    example: {
      question: 'A ball is thrown upwards, and its height after t seconds is `h = 20t − 5t²` metres. How fast is it rising at t = 1, and how high does it go?',
      steps: [
        'Differentiate term by term: 20t gives 20, and 5t² gives 10t. So `dh/dt = 20 − 10t`.',
        'At t = 1: `dh/dt = 20 − 10 = 10`. It is rising at 10 m per second.',
        'At the top it stops rising for an instant, so `dh/dt = 0`: `20 − 10t = 0`, giving t = 2.',
        'Height then: `h = 20 × 2 − 5 × 2² = 40 − 20 = 20` m.'
      ],
      answer: 'Rising at 10 m/s when t = 1; it reaches 20 m at t = 2 s'
    },
    watch: [
      { mistake: 'Differentiating `5x⁴` as `5x³`.', fix: 'Bring the 4 down and multiply: 5 × 4 = 20, so the answer is `20x³`.', misc: 'diff-forget-n' },
      { mistake: 'Raising the power: `x³` becomes `x⁴`.', fix: 'Differentiating lowers the power by one: `x³` gives `3x²`. Raising the power is what integrating does.', misc: 'diff-power-up' },
      { mistake: 'Giving h = 15 when asked how fast the ball rises at t = 1.', fix: '15 m is the height at t = 1. The rate comes from putting t = 1 into dh/dt, which gives 10 m/s.', misc: 'diff-value' }
    ],
    words: [
      ['Derivative', 'The formula for the gradient of a curve, written dy/dx or f′(x).'],
      ['Tangent', 'A straight line touching a curve at one point, with the same gradient as the curve there.'],
      ['Rate of change', 'How fast one quantity changes compared with another, such as metres per second.'],
      ['Stationary point', 'A point where the gradient is 0, such as a maximum or a minimum.']
    ],
    think: 'If dy/dx is positive for every value of x, what must the graph look like? On a graph of a train’s distance from a station against time, what would a negative gradient mean?'
  },

  funcs: {
    big: 'A function is a rule that turns each input into exactly one output: `f(x) = x² + 1` turns 3 into 10. Writing models as functions lets you combine them, reverse them and move their graphs in predictable ways.',
    visual: { kind: 'graph', plot: 'shift' },
    sections: [
      { title: 'Inputs, outputs and notation', body: [
        '`f(x)` means the output of f when the input is x. If `f(x) = 2x + 3` then `f(4) = 11` and `f(−1) = 1`.',
        'The **domain** is the set of inputs allowed; the **range** is the set of outputs you can get. For `f(x) = x²` the range is all numbers ≥ 0, because a square is never negative.'
      ] },
      { title: 'Composite and inverse functions', body: [
        '`fg(x)` means apply g first, then f. With `f(x) = 2x + 3` and `g(x) = x²`, `fg(x) = 2x² + 3` but `gf(x) = (2x + 3)²`. The order matters.',
        'The **inverse** `f⁻¹` undoes f. Write `y = 2x + 3` and solve for x: `x = (y − 3) ÷ 2`, so `f⁻¹(x) = (x − 3) ÷ 2`. Check: `f⁻¹(11) = 4`. ✓ The graph of f⁻¹ is the reflection of f in the line y = x.'
      ] },
      { title: 'Moving graphs', body: [
        '`y = f(x) + a` moves the graph **up** by a: every output has a added to it.',
        '`y = f(x − a)` moves the graph **right** by a. That looks backwards, but at x = a the new graph gives f(0), the value the old graph had at x = 0. Everything happens a steps later, so the whole graph slides right. The diagram shows both moves.'
      ] }
    ],
    example: {
      question: 'Starting from f(x) = x², describe the graph of `y = (x − 3)² + 2` and give its turning point.',
      steps: [
        'Spot the pattern: `(x − 3)² + 2 = f(x − 3) + 2`.',
        'The − 3 inside the bracket moves the graph 3 to the right.',
        'The + 2 outside moves it 2 up.',
        'The lowest point of y = x² is (0, 0), so it moves to (3, 2).',
        'Check: at x = 3, y = 0² + 2 = 2, and (x − 3)² is never negative, so 2 is the lowest value. ✓'
      ],
      answer: 'The graph of y = x² moved 3 right and 2 up; turning point (3, 2)'
    },
    watch: [
      { mistake: 'Treating f(x + 2) as f(x) + 2.', fix: 'Replace every x with (x + 2). For f(x) = x², f(x + 2) = (x + 2)² = x² + 4x + 4, not x² + 2.', misc: 'fx-plus-a' },
      { mistake: 'Moving the graph of f(x − 3) to the left.', fix: 'Inside the bracket the shift goes against the sign: f(x − 3) moves right 3, and f(x + 3) moves left 3.' },
      { mistake: 'Working out fg(x) by applying f first.', fix: 'fg(x) means f(g(x)): the function next to x acts first.' }
    ],
    words: [
      ['Function', 'A rule that gives exactly one output for each input.'],
      ['Domain', 'The inputs a function is allowed to take.'],
      ['Range', 'All the outputs a function can give.'],
      ['Composite function', 'Two functions applied one after the other, such as fg(x) = f(g(x)).'],
      ['Inverse function', 'The function f⁻¹ that undoes f.']
    ],
    think: 'The function `f(c) = 1.8c + 32` converts a temperature in °C into °F. What does f⁻¹ do in real life, and what is f⁻¹(f(20))?'
  },

  vectors: {
    big: 'A vector has both a size and a direction, like a velocity or a force. Written in components, such as (3, 1) for 3 across and 1 up, vectors add part by part, and Pythagoras gives their length.',
    visual: { kind: 'vectors', a: [3, 1], b: [1, 2], sum: true },
    sections: [
      { title: 'Size and direction', body: [
        'A **scalar** has only a size: 12 seconds, 5 kg, 20 °C. A **vector** also has a direction: 50 km/h is a speed, but 50 km/h due north is a velocity.',
        'Draw a vector as an arrow. In components, `a = (3, 1)` means 3 across and 1 up. Textbooks often stack the numbers in a column, or write it as `3i + j`.'
      ] },
      { title: 'Adding and scaling', body: [
        'To add vectors, follow one arrow and then the other, nose to tail. The sum, or **resultant**, goes from the very start to the very end. In components you add matching parts: `(3, 1) + (1, 2) = (4, 3)`, as the diagram shows.',
        'Multiplying by a number scales the arrow: `2a = (6, 2)` points the same way but is twice as long, and `−a = (−3, −1)` points the opposite way. So `a − b = a + (−b) = (2, −1)`.'
      ] },
      { title: 'Magnitude', body: [
        'The components are the two shorter sides of a right-angled triangle, so the length of a vector, its **magnitude**, comes from Pythagoras: `|(x, y)| = √(x² + y²)`.',
        '`|(4, 3)| = √(16 + 9) = √25 = 5`. But `|a| + |b| = √10 + √5 ≈ 5.40`, which is more than 5: two legs of a journey are longer than the straight line from start to finish.'
      ] }
    ],
    example: {
      question: 'A boat points straight across a river and moves through the water at 3 m/s. The current carries it downstream at 4 m/s. What is the boat’s actual velocity, and what is its speed?',
      steps: [
        'Set up axes: x downstream along the river, y straight across. Boat through the water: (0, 3). Current: (4, 0).',
        'Add the components: `(0 + 4, 3 + 0) = (4, 3)`.',
        'Speed is the magnitude: `√(4² + 3²) = √25 = 5` m/s.',
        'The speed is not 3 + 4 = 7, because the two velocities are at right angles.'
      ],
      answer: 'Velocity (4, 3) m/s, a speed of 5 m/s'
    },
    watch: [
      { mistake: 'Mixing parts: `(3, 1) + (1, 2) = (5, 2)`.', fix: 'Add x-part to x-part and y-part to y-part: `(3 + 1, 1 + 2) = (4, 3)`.', misc: 'vector-components' },
      { mistake: 'Adding magnitudes, so speeds of 3 and 4 make 7.', fix: 'Lengths only add when the vectors point the same way. Add the components first, then use Pythagoras.' },
      { mistake: 'Squaring a negative component wrongly: `|(−3, 4)| = √(−9 + 16)`.', fix: '`(−3)² = 9`, so `|(−3, 4)| = √25 = 5`. A magnitude is never negative.' }
    ],
    words: [
      ['Vector', 'A quantity with a size and a direction.'],
      ['Scalar', 'A quantity with a size only, such as mass or temperature.'],
      ['Component', 'The part of a vector in one direction: (4, 3) has x-component 4 and y-component 3.'],
      ['Magnitude', 'The length of a vector, written |a|.'],
      ['Resultant', 'The single vector you get by adding vectors together.']
    ],
    think: 'Can three vectors that each have length 1 add up to zero? Try sketching them nose to tail. What shape do they make?'
  },

  condprob: {
    big: 'Conditional probability is the probability of A when you already know that B has happened, written `P(A | B)`. Knowing B shrinks the group you are choosing from, so you divide by the size of B, not by everyone.',
    visual: { kind: 'blocks', groups: [
      { count: 9, label: 'Has it, tests positive', tone: 'brand' },
      { count: 1, label: 'Has it, tests negative', tone: 'amber' },
      { count: 9, label: 'Does not have it, tests positive', tone: 'flag' },
      { count: 81, label: 'Does not have it, tests negative', tone: 'fog' }
    ] },
    sections: [
      { title: '“Given that” shrinks the group', body: [
        'Roll a dice: P(6) = 1/6. But if you are told the roll was even, only 2, 4 and 6 are left, so `P(6 | even) = 1/3`. Read the bar as “given”.',
        'In general `P(A | B) = P(A and B) ÷ P(B)`: of all the times B happens, the fraction in which A happens too.'
      ] },
      { title: 'Count with natural frequencies', body: [
        'Probabilities are easier to handle as counts. The blocks show 100 people. 10 have a condition, and a test spots 9 of them. Of the 90 who do not, the test wrongly flags 9 (a 10% false alarm rate).',
        'Given a positive test, you are one of 9 + 9 = 18 people, and 9 of them have the condition: `P(condition | positive) = 9 ÷ 18 = 50%`. The test is right 90% of the time in each group, yet a positive result is only a 50:50 call.'
      ] },
      { title: 'Independence and tree diagrams', body: [
        'Events are **independent** if knowing one tells you nothing about the other. Then `P(A | B) = P(A)` and `P(A and B) = P(A) × P(B)`.',
        'On a tree diagram the second set of branches are conditional probabilities, and you multiply along the branches: `P(A and B) = P(A) × P(B | A)`. Taking two counters without replacement from a bag of 3 red and 2 blue: `P(red, red) = 3/5 × 2/4 = 3/10`.'
      ] }
    ],
    example: {
      question: 'A rare condition affects 1 in 100 people. A test spots 90% of people who have it, but also gives a positive result for 10% of people who do not. Someone tests positive. What is the probability that they have the condition?',
      steps: [
        'Imagine 1000 people. 1% of them, 10 people, have the condition; 990 do not.',
        'Of the 10 who have it, 90% test positive: 9 people.',
        'Of the 990 who do not, 10% test positive: 99 people.',
        'Positive tests: 9 + 99 = 108, and only 9 of these have the condition.',
        '`P(condition | positive) = 9 ÷ 108 = 1/12 ≈ 0.083`.'
      ],
      answer: 'About 8%: most positive results are false alarms, because the condition is rare'
    },
    watch: [
      { mistake: 'Dividing by everyone: 9 ÷ 1000.', fix: '“Given a positive test” means only the 108 positives count. Divide by 108.', misc: 'wrong-denominator' },
      { mistake: 'Thinking a test that is right 90% of the time makes a positive result 90% certain.', fix: 'That ignores how rare the condition is. Count with real numbers: here a positive is right only about 8% of the time.', misc: 'base-rate' },
      { mistake: 'Mixing up P(A | B) and P(B | A).', fix: 'P(positive | condition) is 90%, but P(condition | positive) is about 8%. The event after the bar is the one you already know.' }
    ],
    words: [
      ['Conditional probability', 'The probability of one event given that another has happened: P(A | B).'],
      ['Given', 'Already known to be true; it narrows the group you count from.'],
      ['Independent', 'Events where knowing one does not change the probability of the other.'],
      ['False positive', 'A test result that says yes when the true answer is no.'],
      ['Natural frequencies', 'Probabilities turned into counts of people or things, such as 9 out of 108.']
    ],
    think: 'If the condition in the example affected 1 in 2 people instead of 1 in 100, would a positive test be more convincing or less? Why?'
  }
};
