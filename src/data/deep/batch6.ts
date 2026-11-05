import type { TopicDeep } from './types';

// pythag, indices, expgrowth, quad.
export const DEEP_6: Record<string, TopicDeep> = {
  pythag: {
    lectures: [
      {
        title: 'Lecture 1: Squares on the sides',
        summary: 'Name the hypotenuse of a right-angled triangle and test whether three lengths fit `a² + b² = c²`.',
        blocks: [
          { t: 'p', text: 'A **right-angled triangle** has one corner that is exactly a quarter turn, 90°, usually marked with a small square. The two sides that meet at that corner are the **shorter sides**. The third side, opposite the right angle, is the **hypotenuse**. It is always the longest side, because it has to stretch across the opening of the right angle.' },
          { t: 'p', text: 'Now draw a square on each side, like tiles. For a triangle with sides 3 cm, 4 cm and 5 cm the squares have areas 9 cm², 16 cm² and 25 cm². The two smaller squares together exactly fill the big one: `9 + 16 = 25`. **Pythagoras’ theorem** says this happens in every right-angled triangle, whatever its size or shape: `a² + b² = c²`, where c is the hypotenuse.' },
          { t: 'visual', v: { kind: 'triangle', a: '3', b: '4', c: '5' } },
          { t: 'p', text: 'The theorem is about **areas**, which is why you met area first. It is not about the lengths themselves: `3 + 4 = 7`, not 5. Walking round two sides of a triangle is always further than cutting straight across the third, so adding the sides can never give the hypotenuse.' },
          { t: 'example', title: 'Is it right-angled?', question: 'A triangle has sides 8 cm, 15 cm and 17 cm. Is it right-angled? If so, where is the right angle?', steps: [
            'If there is a right angle, the hypotenuse must be the longest side, 17 cm.',
            'Square the two shorter sides and add: `8² + 15² = 64 + 225 = 289`.',
            'Square the longest side: `17² = 289`.',
            'The two totals match, so the triangle is right-angled. The right angle is opposite the 17 cm side, where the 8 cm and 15 cm sides meet.'
          ], answer: 'Yes: 64 + 225 = 289 = 17², so the right angle is between the 8 cm and 15 cm sides' },
          { t: 'note', text: 'Find the hypotenuse first: it is the longest side and sits opposite the right angle. In `a² + b² = c²` it is the one on its own.' },
          { t: 'p', text: 'The test also tells you when a triangle is **not** right-angled. For sides 4, 5 and 6: `4² + 5² = 16 + 25 = 41`, but `6² = 36`. The totals differ, so there is no right angle. Because 41 is bigger than 36, the corner opposite the 6 is a little narrower than a right angle.' },
          { t: 'p', text: 'Sets of whole numbers that fit, such as 3, 4, 5 and 8, 15, 17, are called **Pythagorean triples**. Any multiple of a triple works too: 6, 8, 10 is the 3, 4, 5 triangle doubled, and `36 + 64 = 100` checks it.' },
          { t: 'check', q: 'Which of these triangles is right-angled: sides 5, 12, 13 or sides 6, 7, 9?', a: '5² + 12² = 25 + 144 = 169 = 13², so 5, 12, 13 is right-angled. For 6, 7, 9: 36 + 49 = 85 but 9² = 81, so it is not.' }
        ]
      },
      {
        title: 'Lecture 2: Why it works, and finding the hypotenuse',
        summary: 'Explain why `a² + b² = c²` is true and use it to find the longest side of any right-angled triangle.',
        blocks: [
          { t: 'p', text: 'Here is one of the oldest proofs, and it needs nothing but areas. Draw a big square with sides of length a + b. Fit four copies of the triangle into it, one in each corner, with their hypotenuses facing inwards. The space left in the middle is a tilted square with side c, so its area is c².' },
          { t: 'p', text: 'Now slide the same four triangles around inside the same big square so they pair up into two rectangles, each a by b, in opposite corners. The space left is now two squares: one a by a and one b by b. Same big square, same four triangles, so the space left over must be the same both times: `c² = a² + b²`.' },
          { t: 'example', title: 'Checking the proof with numbers', question: 'Follow the proof for the triangle with sides 3, 4 and 5.', steps: [
            'The big square has side 3 + 4 = 7, so its area is 7² = 49.',
            'Each triangle is half of a 3 by 4 rectangle: ½ × 3 × 4 = 6. Four triangles cover 24.',
            'First arrangement: the tilted middle square is 49 − 24 = 25, which is 5².',
            'Second arrangement: the two leftover squares are 3² + 4² = 9 + 16 = 25. Both give 25.'
          ], answer: 'The leftover area is 25 both ways, so 3² + 4² = 5²' },
          { t: 'p', text: 'To **find the hypotenuse**, follow three steps in order: square the two shorter sides, add the squares, then take the square root. The square root turns an area back into a length.' },
          { t: 'example', title: 'A boat trip', question: 'A boat sails 7 km due east and then 9 km due north. How far is it, in a straight line, from where it started?', steps: [
            'East and north are at right angles, so the straight-line distance is the hypotenuse.',
            'Square and add: `7² + 9² = 49 + 81 = 130`.',
            'So c² = 130 and c = √130 ≈ 11.40 km.',
            'Estimate to check: 11² = 121 and 12² = 144, so √130 must be between 11 and 12. ✓'
          ], answer: 'About 11.4 km' },
          { t: 'note', text: 'c² = 130 is the area of the square on the hypotenuse, not its length. Stopping there is the most common slip. Sense check: the hypotenuse must be longer than either shorter side but shorter than the two added together. 130 fails that test; 11.4 passes, since 9 < 11.4 < 16.' },
          { t: 'check', q: 'A right-angled triangle has shorter sides 2.4 m and 1 m. How long is the hypotenuse?', a: '2.4² + 1² = 5.76 + 1 = 6.76, and √6.76 = 2.6 m. Check: 2.6 is between 2.4 and 3.4. ✓' }
        ]
      },
      {
        title: 'Lecture 3: Finding a shorter side',
        summary: 'Rearrange Pythagoras to find a missing shorter side, and choose correctly between adding and subtracting.',
        blocks: [
          { t: 'p', text: 'Sometimes you know the hypotenuse and one shorter side, and need the other. The theorem still holds, but now the unknown is one of the squares being added. Rearranging `a² + b² = c²` gives `a² = c² − b²`. In pictures: the big square, take away the small square you know, leaves the square you want.' },
          { t: 'visual', v: { kind: 'triangle', a: 'h', b: '0.9 m', c: '4.1 m' } },
          { t: 'example', title: 'How high does the ladder reach?', question: 'A 4.1 m ladder leans against a wall with its foot 0.9 m from the wall on flat ground. How high up the wall does it reach?', steps: [
            'The wall meets the ground at a right angle. The ladder is opposite that angle, so the ladder is the hypotenuse.',
            'The height is a shorter side, so subtract: `h² = 4.1² − 0.9² = 16.81 − 0.81 = 16`.',
            'h = √16 = 4 m.',
            'Check: 4 m is less than the ladder’s 4.1 m, and `0.9² + 4² = 0.81 + 16 = 16.81 = 4.1²`. ✓'
          ], answer: 'The ladder reaches 4 m up the wall' },
          { t: 'p', text: 'This ladder is about 1 unit out for every 4 units up, which is the usual safety guidance for leaning ladders. Any steeper and it can tip backwards; any shallower and the foot can slide out.' },
          { t: 'note', text: 'Missing side is the hypotenuse: **add** the squares. Missing side is a shorter side: **subtract** the known square from the hypotenuse’s square. Either way, finish with a square root.' },
          { t: 'p', text: 'Two mistakes are common. One is adding when you should subtract: 4.1² + 0.9² = 17.62 gives √17.62 ≈ 4.2 m, which is longer than the ladder itself, so it cannot be the height. The other is subtracting the wrong way round: 0.9² − 4.1² = −16, and no square has a negative area. Both are warnings that the hypotenuse is in the wrong place.' },
          { t: 'p', text: 'A useful special case is the diagonal of a square. Both shorter sides are the same length s, so the diagonal is `√(s² + s²) = √(2s²) = s√2`, about 1.414 times the side. A square of side 1 m has a diagonal of about 1.41 m.' },
          { t: 'check', q: 'A square has a diagonal of 10 cm. How long is each side?', a: 'The diagonal is the hypotenuse and both shorter sides equal s, so s² + s² = 100, 2s² = 100, s² = 50 and s = √50 ≈ 7.07 cm.' }
        ]
      },
      {
        title: 'Lecture 4: Distances on a grid, in 3D, and the converse',
        summary: 'Find the distance between two points, the longest diagonal of a box, and use the converse of Pythagoras to test for right angles.',
        blocks: [
          { t: 'p', text: 'Any two points on a grid hide a right-angled triangle. To get from (1, 2) to (7, 10) you go 7 − 1 = 6 across and 10 − 2 = 8 up. The straight line between them is the hypotenuse: `√(6² + 8²) = √100 = 10`. In general, the distance from (x₁, y₁) to (x₂, y₂) is `d = √((x₂ − x₁)² + (y₂ − y₁)²)`.' },
          { t: 'example', title: 'Distance between two points', question: 'Find the distance between A(−3, 4) and B(2, −8).', steps: [
            'Across: 2 − (−3) = 5. Up: −8 − 4 = −12, which means 12 down.',
            'Square both: 5² = 25 and (−12)² = 144. Squaring makes the minus sign disappear, so direction does not matter.',
            'Add and take the root: `√(25 + 144) = √169 = 13`.'
          ], answer: 'AB = 13 units' },
          { t: 'p', text: 'In three dimensions, use Pythagoras twice. A box 3 by 4 by 12 has a floor diagonal of `√(3² + 4²) = 5`. That floor diagonal and the 12 upright edge make a new right-angled triangle, so the longest diagonal through the box is `√(5² + 12²) = √169 = 13`. Putting the two steps together gives a shortcut: `d = √(a² + b² + c²)`.' },
          { t: 'example', title: 'Will the tent pole fit?', question: 'A car boot is 1.0 m wide, 0.6 m from front to back and 0.5 m tall. Will a 1.2 m tent pole fit inside in one piece?', steps: [
            'Flat on the floor, the longest line is the floor diagonal: `√(1.0² + 0.6²) = √1.36 ≈ 1.17 m`. Too short for 1.2 m.',
            'Tilt the pole from a bottom corner to the opposite top corner: `√(1.0² + 0.6² + 0.5²) = √(1 + 0.36 + 0.25) = √1.61 ≈ 1.27 m`.',
            '1.27 m is more than 1.2 m, so the pole fits, but only if it is tilted.'
          ], answer: 'Yes: the space diagonal is about 1.27 m, so it fits when tilted corner to corner' },
          { t: 'p', text: 'The theorem also works backwards. This is the **converse**: if three sides fit `a² + b² = c²`, the angle opposite c must be a right angle. Builders have used it for thousands of years: a loop of rope with 12 equally spaced knots, pulled into a 3, 4, 5 triangle, makes a square corner without any protractor.' },
          { t: 'p', text: 'Pythagoras is the starting point for a lot of what comes next. In **trigonometry** you will find angles as well as sides. In **vectors**, the length of the arrow (3, 4) is √(3² + 4²) = 5, the same calculation as on the grid.' },
          { t: 'check', q: 'Is a triangle with sides 20 cm, 21 cm and 29 cm right-angled?', a: 'Yes. 20² + 21² = 400 + 441 = 841 and 29² = 841. By the converse, the angle opposite the 29 cm side is 90°.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Setting out a square base for a garden room',
        field: 'engineering',
        setup: 'A builder is marking out the base of a garden room 6 m long and 4.5 m wide, using pegs and string on rough ground. No protractor is big enough, but a tape measure is. On a first attempt, set out by eye, the two diagonals of the string rectangle measure 7.58 m and 7.42 m. Is the base square, and how can it be fixed?',
        steps: [
          'In a true rectangle each diagonal is the hypotenuse of a right-angled triangle with sides 6 m and 4.5 m: `6² + 4.5² = 36 + 20.25 = 56.25`, and `√56.25 = 7.5 m`. Both diagonals should be 7.5 m.',
          '`7.58² = 57.4564`, which is more than 56.25. So in the triangle made by two sides and this diagonal, the corner opposite the diagonal is wider than 90°: the two corners this diagonal does not touch are too wide.',
          '`7.42² = 55.0564`, which is less than 56.25, so the two corners the shorter diagonal does not touch are narrower than 90°. The strings make a slightly leaning parallelogram, not a rectangle.',
          'To fix it, the builder squares one corner. She marks 3 m along one string and 4 m along the other, then swings the second string until the two marks are exactly 5 m apart. Since `3² + 4² = 9 + 16 = 25 = 5²`, the converse of Pythagoras says the corner is now 90°.',
          'She re-measures 6 m and 4.5 m from that corner, moves the far pegs, and checks again: both diagonals now read 7.50 m. Opposite sides equal and diagonals equal means every corner is a right angle.'
        ],
        result: 'With both diagonals at 7.50 m the base is a true 6 m by 4.5 m rectangle, ready for the concrete to be poured.',
        insight: 'Run backwards, Pythagoras makes right angles with nothing but a tape, and comparing c² with a² + b² even shows which way a corner leans. Without the diagonal check, one diagonal would stay 8 cm too long and the other 8 cm too short, and rectangular wall panels would not sit flush on the base.'
      },
      {
        title: 'The orienteering shortcut',
        field: 'sport',
        setup: 'An orienteering runner stands at one corner of a rectangular field and needs the control flag at the opposite corner. Firm paths run along two edges of the field, 400 m and 300 m long. On the path she runs at 4 m/s; across the long grass in the middle she can only manage 3 m/s. Should she cut across?',
        steps: [
          'Along the edges the distance is 400 + 300 = 700 m. Time = distance ÷ speed = 700 ÷ 4 = 175 s.',
          'The straight line across is the hypotenuse of a right-angled triangle with sides 400 m and 300 m: `400² + 300² = 160 000 + 90 000 = 250 000`.',
          '`√250 000 = 500 m`, which is 200 m shorter than the path route.',
          'Time across: 500 ÷ 3 ≈ 166.7 s. Cutting across saves 175 − 166.7 ≈ 8.3 s, even though she runs a quarter slower on the grass.',
          'When does the shortcut stop being worth it? She must cover 500 m in under 175 s, so she needs more than 500 ÷ 175 ≈ 2.86 m/s. In deep heather at 2.5 m/s the crossing would take 500 ÷ 2.5 = 200 s and lose her 25 s.'
        ],
        result: 'She should cut straight across the field: it is 500 m instead of 700 m and about 8 seconds faster, provided she can keep above roughly 2.9 m/s on the grass.',
        insight: 'The shortcut is always shorter, but shorter is not always faster. Good route choice combines Pythagoras with speed. A runner who “works out” the diagonal by adding the sides would get 700 m, decide the shortcut gains nothing, and lose those 8 seconds.'
      },
      {
        title: 'What size is that screen?',
        field: 'technology',
        setup: 'Screens are described by the length of their diagonal, in inches, where 1 inch is exactly 2.54 cm. A laptop’s lit screen area measures 34.5 cm wide and 19.4 cm tall. What size is it, and how wide and tall is a desk monitor of the same shape with a 27-inch diagonal?',
        steps: [
          'The diagonal is the hypotenuse: `34.5² + 19.4² = 1190.25 + 376.36 = 1566.61`.',
          '`√1566.61 ≈ 39.58 cm`. In inches: 39.58 ÷ 2.54 ≈ 15.58, so it is described as a 15.6-inch screen.',
          'Its shape: 34.5 ÷ 19.4 ≈ 1.778, and 16 ÷ 9 ≈ 1.778, so it is a 16 : 9 screen, the usual widescreen shape.',
          'For the monitor, call the width 16k and the height 9k. Then the diagonal² is `(16k)² + (9k)² = 256k² + 81k² = 337k²`, so the diagonal is k × √337 ≈ 18.36k.',
          'Set 18.36k = 27, so k ≈ 1.471. Width ≈ 16 × 1.471 ≈ 23.5 inches (59.8 cm); height ≈ 9 × 1.471 ≈ 13.2 inches (33.6 cm).'
        ],
        result: 'The laptop is a 15.6-inch screen. A 27-inch monitor of the same shape is about 59.8 cm wide and 33.6 cm tall.',
        insight: 'One number, the diagonal, describes the size because the shape is fixed and Pythagoras links the three lengths. But the diagonal can mislead: the 27-inch monitor’s diagonal is 27 ÷ 15.6 ≈ 1.73 times as long, but its area is about 1.73² ≈ 3 times as large.'
      },
      {
        title: 'Will the wardrobe stand up?',
        field: 'everyday',
        setup: 'A wardrobe 2.3 m tall, 1.0 m wide and 0.6 m deep has been built lying on its back on the floor of a loft bedroom. The ceiling is 2.35 m high. Standing upright, the wardrobe would clear the ceiling by 5 cm. Can it be tipped up into place?',
        steps: [
          'Tipping it up, the wardrobe pivots on the bottom edge that stays on the floor. The corner that sweeps highest is the one diagonally opposite across the side panel, so the height needed is the diagonal of a 2.3 m by 0.6 m rectangle.',
          '`2.3² + 0.6² = 5.29 + 0.36 = 5.65`, and `√5.65 ≈ 2.377 m`.',
          'That is 2.377 − 2.35 ≈ 0.027 m too tall: about 2.7 cm. The top corner would jam against the ceiling before the wardrobe is upright.',
          'Tipping it up from its side instead swings the front panel, 2.3 m by 1.0 m: `√(5.29 + 1) = √6.29 ≈ 2.51 m`. That is even worse.',
          'What depth would work? The diagonal must be at most 2.35 m, so depth² ≤ 2.35² − 2.3² = 5.5225 − 5.29 = 0.2325, giving a depth of at most √0.2325 ≈ 0.48 m.'
        ],
        result: 'It will not stand up: tipping it needs about 2.38 m of headroom and the ceiling is only 2.35 m. It has to be taken apart and built standing upright, or a wardrobe no deeper than about 48 cm used instead.',
        insight: 'How tall something is when still is not how much room it needs while moving. This is why furniture instructions warn about tipping tall units up in low rooms. The last step also shows the subtracting form of Pythagoras doing real work: it finds the largest depth that would have fitted.'
      }
    ],
    python: {
      intro: 'Pythagoras is three operations, square, add and square root, so it fits neatly into small functions. Python’s `math` module gives `math.sqrt` for square roots and `math.isqrt` for whole-number square roots, which is perfect for hunting Pythagorean triples. A chart then shows how much a diagonal shortcut really saves.',
      examples: [
        {
          title: 'Hypotenuse and shorter side as functions',
          explain: [
            '`hypotenuse(a, b)` follows the three steps exactly: square each side with `**2`, add, then `math.sqrt` turns the area back into a length.',
            '`shorter_side(c, a)` uses the rearranged form, missing side² = c² − a²: it subtracts the known square from the square on the hypotenuse.',
            'The loop shows the classic mistake side by side with the right answer: adding the sides always gives more than the hypotenuse.'
          ],
          code: `import math


def hypotenuse(a, b):
    """Longest side from the two shorter sides."""
    return math.sqrt(a**2 + b**2)


def shorter_side(c, a):
    """Missing shorter side from the hypotenuse c and side a."""
    return math.sqrt(c**2 - a**2)


print(f'sides 3 and 4: hypotenuse {hypotenuse(3, 4):g}')
print(f'sides 7 and 9: hypotenuse {hypotenuse(7, 9):.2f}')
print(f'4.1 m ladder, foot 0.9 m out: top {shorter_side(4.1, 0.9):.2f} m up')
print(f'field 120 m by 50 m: {hypotenuse(120, 50):g} m corner to corner')
print()
for a, b in [(3, 4), (5, 12), (1, 1), (2.4, 1)]:
    c = hypotenuse(a, b)
    print(f'{a} + {b} = {a + b:g}, but the hypotenuse is {c:.3f}')`,
          output: `sides 3 and 4: hypotenuse 5
sides 7 and 9: hypotenuse 11.40
4.1 m ladder, foot 0.9 m out: top 4.00 m up
field 120 m by 50 m: 130 m corner to corner

3 + 4 = 7, but the hypotenuse is 5.000
5 + 12 = 17, but the hypotenuse is 13.000
1 + 1 = 2, but the hypotenuse is 1.414
2.4 + 1 = 3.4, but the hypotenuse is 2.600`,
          tryThis: [
            'Call `shorter_side(0.9, 4.1)` with the sides the wrong way round. What error does Python give, and why does it make sense?',
            'Write a function `distance(x1, y1, x2, y2)` that uses `hypotenuse` to find the distance between two points, and test it on (−3, 4) and (2, −8).',
            'Compare `hypotenuse(7, 9)` with `math.hypot(7, 9)`, Python’s built-in version.'
          ]
        },
        {
          title: 'Hunting for Pythagorean triples',
          explain: [
            'Two loops try every pair of shorter sides a and b up to 30, with b starting at a so each triangle is found only once.',
            '`math.isqrt(n)` gives the whole-number part of √n. If squaring it gives back exactly a² + b², then c is a whole number and (a, b, c) is a triple.',
            '`math.gcd(a, b)` is the highest common factor. If it is more than 1, the triple is a scaled-up copy of a smaller one, so dividing by it reveals the original.'
          ],
          code: `import math

triples = []
for a in range(1, 31):
    for b in range(a, 31):
        c_squared = a**2 + b**2
        c = math.isqrt(c_squared)    # whole-number square root
        if c * c == c_squared and c <= 30:
            triples.append((a, b, c))

for a, b, c in triples:
    k = math.gcd(a, b)
    if k == 1:
        note = 'new'
    else:
        note = f'{k} × ({a // k}, {b // k}, {c // k})'
    print(f'{a:>2}² + {b:>2}² = {c:>2}²   {note}')
print(len(triples), 'triples with every side up to 30')`,
          output: ` 3² +  4² =  5²   new
 5² + 12² = 13²   new
 6² +  8² = 10²   2 × (3, 4, 5)
 7² + 24² = 25²   new
 8² + 15² = 17²   new
 9² + 12² = 15²   3 × (3, 4, 5)
10² + 24² = 26²   2 × (5, 12, 13)
12² + 16² = 20²   4 × (3, 4, 5)
15² + 20² = 25²   5 × (3, 4, 5)
18² + 24² = 30²   6 × (3, 4, 5)
20² + 21² = 29²   new
11 triples with every side up to 30`,
          tryThis: [
            'Raise the limit from 30 to 100. How many triples are there now, and how many are new?',
            'Look at the new triples. Is one of the shorter sides always even? Is one side always a multiple of 3?',
            'Change the test to look for whole numbers with a² + b² = c² + 1 instead. Do any appear?'
          ]
        },
        {
          title: 'How much does cutting across save?',
          explain: [
            'The field is 100 m wide and its length `L` runs from 0 to 400 m in steps of 20 m.',
            'Walking round two edges is `width + L`; cutting across is the hypotenuse `math.sqrt(width**2 + L**2)`. Both are stored in lists so they can be drawn.',
            'The two `plot` calls draw both routes on one chart, and `show` puts it under the output. The gap between the lines is the distance saved.'
          ],
          code: `import math
from bedrock import plot, show

width = 100                       # the field is 100 m wide
lengths = list(range(0, 401, 20))
around = []
across = []
for L in lengths:
    around.append(width + L)               # along two edges
    across.append(math.sqrt(width**2 + L**2))  # the diagonal

for L, r, d in zip(lengths, around, across):
    if L % 100 == 0:
        saved = r - d
        print(f'length {L:>3} m: round {r:>3} m, across {d:5.1f} m, '
              f'saves {saved:5.1f} m')

plot(lengths, around, label='round two edges')
plot(lengths, across, label='straight across')
show(title='Cutting across a field 100 m wide',
     xlabel='length of the field (m)', ylabel='distance walked (m)')`,
          output: `length   0 m: round 100 m, across 100.0 m, saves   0.0 m
length 100 m: round 200 m, across 141.4 m, saves  58.6 m
length 200 m: round 300 m, across 223.6 m, saves  76.4 m
length 300 m: round 400 m, across 316.2 m, saves  83.8 m
length 400 m: round 500 m, across 412.3 m, saves  87.7 m`,
          tryThis: [
            'Let `L` go up to 2000 m. The saving creeps towards a limit: what is it, and why can it never be more than the width?',
            'Work out each saving as a percentage of the route round. Which length of field gives the biggest percentage saving?',
            'Chart time instead of distance: divide the route round by 4 m/s and the route across by 3 m/s, as in the orienteering scenario. Is cutting across ever slower?'
          ]
        }
      ]
    }
  },
  indices: {
    lectures: [
      {
        title: 'Lecture 1: Powers count repeated multiplication',
        summary: 'Read, write and work out powers, and avoid the classic slips with negative numbers and brackets.',
        blocks: [
          { t: 'p', text: 'Repeated addition has a shorthand: 4 + 4 + 4 is 3 × 4. Repeated multiplication has one too. `2 × 2 × 2 × 2 × 2` is written `2⁵` and read “2 to the power 5”. The 2 is the **base**, the number being multiplied. The small raised 5 is the **index** or **power**, and it counts how many times the base appears. The plural of index is **indices**.' },
          { t: 'p', text: 'Two powers have their own names because of shapes. `x²` is “x squared”, the area of a square with side x. `x³` is “x cubed”, the volume of a cube with edge x. That is why Pythagoras is about squares, and why doubling the side of a cube makes its volume 2³ = 8 times bigger.' },
          { t: 'note', text: 'The index counts **factors**; it does not multiply the base. `2⁵ = 32`, not 2 × 5 = 10. Swapping base and index changes the answer too: `3² = 9` but `2³ = 8`.' },
          { t: 'example', title: 'Working out powers', question: 'Work out 3⁴, 10⁶ and 0.5³.', steps: [
            '`3⁴ = 3 × 3 × 3 × 3`. Pair them up: 9 × 9 = 81.',
            '`10⁶` is six tens multiplied together: 1 followed by six zeros, 1 000 000. This is why standard form uses powers of 10: in 4.5 × 10⁶ the index 6 counts how many places the digits move, giving 4 500 000.',
            '`0.5³ = 0.5 × 0.5 × 0.5 = 0.125`. Powers of a number between 0 and 1 get **smaller**, because each extra factor takes only part of what you had.'
          ], answer: '3⁴ = 81, 10⁶ = 1 000 000 and 0.5³ = 0.125' },
          { t: 'p', text: 'Negative numbers need care. `(−3)² = (−3) × (−3) = 9`, because a negative times a negative is positive. But `−3²` means “the negative of 3²”, which is −9: powers are worked out before the minus sign is applied, the I that comes before the S in BIDMAS. Odd powers of a negative stay negative, `(−2)³ = −8`, and even powers come out positive.' },
          { t: 'p', text: 'An index applies only to what sits immediately in front of it. In `5x²` only the x is squared, so with x = 3 it is 5 × 9 = 45. In `(5x)²` the bracket is squared, so it is 15² = 225, which is the same as 25x².' },
          { t: 'p', text: 'Powers grow astonishingly fast. `2¹⁰ = 1024`, just over a thousand, and `2²⁰ = 1 048 576`, just over a million. That speed is what **exponential growth** is about, and it is the next topic in this strand.' },
          { t: 'check', q: 'Work out (−1)⁷, −2⁴ and (2 × 3)².', a: '(−1)⁷ = −1, since seven negative factors give a negative. −2⁴ = −(2⁴) = −16. (2 × 3)² = 6² = 36, which is also 2² × 3² = 4 × 9.' }
        ]
      },
      {
        title: 'Lecture 2: Multiplying, dividing and powers of powers',
        summary: 'Work out the three main laws of indices by counting factors, use them to simplify, and spot when they do not apply.',
        blocks: [
          { t: 'p', text: 'Every law of indices comes from counting factors, so you never need to memorise them blindly. Start with multiplying: `x³ × x⁴ = (x × x × x) × (x × x × x × x)`. That is seven x’s multiplied together, so it is x⁷. Three factors and four factors make 3 + 4 = 7 factors. The law: `xᵐ × xⁿ = xᵐ⁺ⁿ`. **Multiplying adds the indices.**' },
          { t: 'p', text: 'Dividing cancels factors. `x⁶ ÷ x²` puts six x’s on top and two underneath; the two below cancel two on top, leaving four: x⁴. The law: `xᵐ ÷ xⁿ = xᵐ⁻ⁿ`. **Dividing subtracts the indices.**' },
          { t: 'p', text: 'A power of a power repeats a whole block. `(x³)² = x³ × x³`: two blocks of three x’s, six in all, so x⁶. The law: `(xᵐ)ⁿ = xᵐⁿ`. **A power of a power multiplies the indices.** The commonest slip is muddling this with the first law and writing x³ × x⁴ = x¹². When in doubt, write the factors out and count.' },
          { t: 'example', title: 'Simplifying with numbers in front', question: 'Simplify 3x² × 4x⁵, then 20y⁹ ÷ 5y³, then (2a⁴)³.', steps: [
            'The ordinary numbers multiply as usual and the powers of x add: 3 × 4 = 12 and x²⁺⁵ = x⁷, so `3x² × 4x⁵ = 12x⁷`.',
            'Divide the numbers and subtract the indices: 20 ÷ 5 = 4 and y⁹⁻³ = y⁶, so `20y⁹ ÷ 5y³ = 4y⁶`.',
            'The cube applies to everything in the bracket: `(2a⁴)³ = 2³ × (a⁴)³ = 8 × a¹² = 8a¹²`.',
            'Check the first with x = 2: 3 × 2² × 4 × 2⁵ = 12 × 128 = 1536, and 12 × 2⁷ = 12 × 128 = 1536. ✓'
          ], answer: '12x⁷, 4y⁶ and 8a¹²' },
          { t: 'note', text: 'The laws only work for the **same base**. `2³ × 3² = 8 × 9 = 72`, which is not a power of 2, 3 or 6. And there is no law for adding: `x² + x³` cannot be combined into a single power.' },
          { t: 'p', text: 'The same laws power standard form. `(3 × 10⁴) × (2 × 10⁵)`: multiply the front numbers, 3 × 2 = 6, and add the indices, 4 + 5 = 9, giving 6 × 10⁹. `(8 × 10⁷) ÷ (4 × 10³)`: 8 ÷ 4 = 2 and 7 − 3 = 4, giving 2 × 10⁴. This is how scientists handle numbers far too big to write out.' },
          { t: 'check', q: 'Simplify a⁵ × a × a³, and (x²)⁵ ÷ x⁴.', a: 'A letter on its own is a¹, so a⁵ × a¹ × a³ = a⁵⁺¹⁺³ = a⁹. (x²)⁵ = x¹⁰, and x¹⁰ ÷ x⁴ = x⁶.' }
        ]
      },
      {
        title: 'Lecture 3: Zero and negative indices',
        summary: 'Explain why x⁰ = 1 and what a negative index means, and use both with fractions and standard form.',
        blocks: [
          { t: 'p', text: 'What could `2⁰` or `2⁻³` mean? You cannot multiply 2 by itself zero times or minus three times. Instead, follow the pattern. `2⁴ = 16`, `2³ = 8`, `2² = 4`, `2¹ = 2`. Each step down the index **divides by 2**. Keep going: `2⁰ = 1`, `2⁻¹ = ½`, `2⁻² = ¼`, `2⁻³ = ⅛`.' },
          { t: 'p', text: 'The division law agrees. `5³ ÷ 5³ = 1`, because anything divided by itself is 1, and the law says it is `5³⁻³ = 5⁰`. So `5⁰ = 1`, and the same works for any base except 0. Next, `5² ÷ 5⁵ = 25 ÷ 3125 = 1/125 = 1/5³`, and the law says it is `5²⁻⁵ = 5⁻³`. So `5⁻³ = 1/5³`. In general, `x⁰ = 1` and `x⁻ⁿ = 1/xⁿ`.' },
          { t: 'note', text: 'A negative index means **one over**, not a negative number: `2⁻³ = ⅛`, which is positive. And `x⁰ = 1`, not 0: with no factors of x at all, you are left with the 1 you started from.' },
          { t: 'example', title: 'Negative powers in action', question: 'Work out 4⁻² and (⅔)⁻², then write 0.000 37 in standard form.', steps: [
            '`4⁻² = 1/4² = 1/16`.',
            '`(⅔)⁻² = 1 ÷ (⅔)² = 1 ÷ 4/9 = 9/4 = 2.25`. A negative power of a fraction turns it upside down: (⅔)⁻² = (3/2)².',
            '`10⁻⁴ = 1/10⁴ = 1/10 000 = 0.0001`, so `0.000 37 = 3.7 × 0.0001 = 3.7 × 10⁻⁴`. Negative powers of 10 are how standard form writes very small numbers.'
          ], answer: '4⁻² = 1/16, (⅔)⁻² = 9/4 and 0.000 37 = 3.7 × 10⁻⁴' },
          { t: 'p', text: 'All the laws keep working with zero and negative indices, which is the whole point of defining them this way. `x⁵ × x⁻² = x³`: multiplying by x⁻² is the same as dividing by x². And `6x³ ÷ 2x⁵ = 3x⁻²`, which you can also write as `3/x²`. Watch that the 3 stays on top: only the x is to the power −2.' },
          { t: 'p', text: 'Small measurements use negative powers all the time. A human hair is about 7 × 10⁻⁵ m across and a typical bacterium about 2 × 10⁻⁶ m long. How many bacteria would fit side by side across a hair? Work out `(7 × 10⁻⁵) ÷ (2 × 10⁻⁶)`: divide the front numbers, 7 ÷ 2 = 3.5, and subtract the indices, −5 − (−6) = 1. That gives 3.5 × 10¹ = 35.' },
          { t: 'check', q: 'Write 1/x⁴ as a power of x, then work out 10⁻² × 10⁵.', a: '1/x⁴ = x⁻⁴. 10⁻² × 10⁵ = 10⁻²⁺⁵ = 10³ = 1000.' }
        ]
      },
      {
        title: 'Lecture 4: Fractional indices',
        summary: 'Use fractional indices as roots, combine a root with a power, and see where indices lead next.',
        blocks: [
          { t: 'p', text: 'A fraction is hard to write as a small raised number, so here we write it the way calculators and computers do: `9^(1/2)` means 9 to the power ½. What could it mean? Use the multiplying law: `9^(1/2) × 9^(1/2) = 9^(1/2 + 1/2) = 9¹ = 9`. So 9^(1/2) is the number that multiplied by itself gives 9. That is the square root: `9^(1/2) = √9 = 3`.' },
          { t: 'p', text: 'In the same way, three factors of 8^(1/3) multiply to 8¹ = 8, so `8^(1/3) = ∛8 = 2`. A power of ½ is a square root, ⅓ is a cube root, and 1/n is an nth root.' },
          { t: 'p', text: 'When the top of the fraction is not 1, split the job in two. **The bottom is the root and the top is the power.** `8^(2/3)` means the cube root of 8, squared: `(∛8)² = 2² = 4`. You can do the two steps in either order, since `(8²)^(1/3) = ∛64 = 4` too, but taking the root first keeps the numbers small.' },
          { t: 'example', title: 'Roots and powers together', question: 'Work out 16^(3/4) and 27^(−2/3).', steps: [
            '16^(3/4): the bottom, 4, means a fourth root. ⁴√16 = 2, because 2⁴ = 16.',
            'The top, 3, means cube it: 2³ = 8. So `16^(3/4) = 8`.',
            '27^(−2/3): the minus sign means “one over”, so it is `1 ÷ 27^(2/3)`.',
            '27^(2/3): ∛27 = 3, then square: 3² = 9. So `27^(−2/3) = 1/9`.'
          ], answer: '16^(3/4) = 8 and 27^(−2/3) = 1/9' },
          { t: 'note', text: 'On a calculator, put fractional indices in brackets. Typing 8 ^ 2 ÷ 3 works out (8²) ÷ 3 ≈ 21.3, not 8^(2/3) = 4.' },
          { t: 'p', text: 'Here is the whole family in one place: `xᵐ × xⁿ = xᵐ⁺ⁿ`, `xᵐ ÷ xⁿ = xᵐ⁻ⁿ`, `(xᵐ)ⁿ = xᵐⁿ`, `x⁰ = 1`, `x⁻ⁿ = 1/xⁿ` and `x^(1/n) = ⁿ√x`. Each new rule was chosen so that the earlier ones keep working.' },
          { t: 'p', text: 'Writing roots as powers is useful later. Because √x = x^(1/2), the laws apply to it: `x × √x = x¹ × x^(1/2) = x^(3/2)`. In **differentiation** you will treat x^(1/2) with exactly the same rule as x². And **logarithms** answer the reverse question: 2 to what power gives 1024? The answer, 10, is an index.' },
          { t: 'check', q: 'Work out 100^(3/2) and 32^(−1/5).', a: '100^(3/2) = (√100)³ = 10³ = 1000. 32^(−1/5) = 1 ÷ ⁵√32 = 1 ÷ 2 = ½, because 2⁵ = 32.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'How much memory does one screen frame need?',
        field: 'technology',
        setup: 'A 4K screen is 3840 pixels wide and 2160 pixels tall. Each pixel mixes red, green and blue light, and each of the three is stored in 8 bits (1 byte), which gives 2⁸ = 256 brightness levels. How many colours can one pixel show, how much memory does one full frame take, and how much data flows each second at 60 frames per second?',
        steps: [
          'Each of the three channels has 2⁸ levels, so the number of colours is `2⁸ × 2⁸ × 2⁸ = 2⁸⁺⁸⁺⁸ = 2²⁴ = 16 777 216`, about 16.8 million.',
          'Pixels in one frame: `3840 × 2160 = 8 294 400`, about 8.29 × 10⁶.',
          'Bytes in one frame: 3 bytes per pixel, so `8 294 400 × 3 = 24 883 200` bytes, about 2.49 × 10⁷.',
          'Computer memory is often counted in mebibytes: 1 MiB = 2²⁰ = 1 048 576 bytes. Since 3840 = 15 × 2⁸ and 2160 = 135 × 2⁴, the frame is `3 × 15 × 135 × 2⁸⁺⁴ = 6075 × 2¹²` bytes. Dividing by 2²⁰ gives `6075 × 2¹²⁻²⁰ = 6075 × 2⁻⁸ = 6075 ÷ 256 ≈ 23.7 MiB`.',
          'Per second: `24 883 200 × 60 = 1 492 992 000` bytes, about 1.49 × 10⁹ bytes, or roughly 1.5 gigabytes every second.'
        ],
        result: 'Each pixel can show 2²⁴, about 16.8 million, colours. One frame needs about 24.9 million bytes (23.7 MiB), and 60 frames a second is about 1.5 × 10⁹ bytes per second.',
        insight: 'Three channels of 2⁸ levels give 2²⁴ colours, not 3 × 2⁸ = 768: multiplying powers adds the indices. The final figure also shows why video is compressed before it is sent or stored: without compression, a single minute would be about 9 × 10¹⁰ bytes.'
      },
      {
        title: 'How old is the sunlight you see?',
        field: 'physics',
        setup: 'Light travels at about 3.0 × 10⁸ m/s. The Sun is about 1.5 × 10¹¹ m from Earth, Neptune is about 4.5 × 10¹² m from the Sun, and the nearest star beyond the Sun, Proxima Centauri, is about 4.0 × 10¹⁶ m away. How long does light take to cross each distance?',
        steps: [
          'Time = distance ÷ speed. For the Sun: `(1.5 × 10¹¹) ÷ (3.0 × 10⁸)`. Divide the front numbers, 1.5 ÷ 3.0 = 0.5, and subtract the indices, 11 − 8 = 3.',
          'That gives 0.5 × 10³ = 5 × 10² = 500 s. In minutes: 500 ÷ 60 ≈ 8.3, so about 8 minutes 20 seconds.',
          'Neptune: `(4.5 × 10¹²) ÷ (3.0 × 10⁸) = 1.5 × 10¹²⁻⁸ = 1.5 × 10⁴ = 15 000 s`. In hours: 15 000 ÷ 3600 ≈ 4.2, about 4 hours 10 minutes.',
          'Proxima Centauri: `(4.0 × 10¹⁶) ÷ (3.0 × 10⁸) ≈ 1.33 × 10⁸ s`.',
          'A year is about 365.25 × 24 × 3600 ≈ 3.16 × 10⁷ s, so that is `(1.33 × 10⁸) ÷ (3.16 × 10⁷) ≈ 0.42 × 10¹ = 4.2` years.'
        ],
        result: 'Sunlight is about 8 minutes 20 seconds old when it reaches you. It takes over 4 hours to reach Neptune, and the light you see from Proxima Centauri set off about 4.2 years ago.',
        insight: 'With the laws of indices, dividing numbers like 4.0 × 10¹⁶ by 3.0 × 10⁸ is just one small division and one subtraction of indices. A common slip is dividing the indices, 16 ÷ 8 = 2, which gives about 1.33 × 10² = 133 s for the star: less than sunlight takes to arrive, a sure sign something is wrong.'
      },
      {
        title: 'Why giant insects stay in films',
        field: 'nature',
        setup: 'Films love giant ants, but could one exist? Suppose an ant can lift about 20 times its own weight, and imagine scaling every length of it up by a factor of 100, from about 5 mm to 50 cm. A muscle’s strength depends on the area of its cross-section, while weight depends on volume.',
        steps: [
          'Scaling every length by 100 multiplies every area by 100² = (10²)² = 10⁴ = 10 000. So the cross-section of each leg muscle, and its strength, is 10⁴ times bigger.',
          'Every volume is multiplied by 100³ = (10²)³ = 10⁶ = 1 000 000, so the giant ant weighs 10⁶ times as much.',
          'Strength compared with weight changes by `10⁴ ÷ 10⁶ = 10⁴⁻⁶ = 10⁻² = 1/100`.',
          'The ant could lift 20 times its own weight, so the giant could lift only `20 × 10⁻² = 0.2` times its own weight.',
          'To stand up at all, it must support 1 times its own weight. With legs that can manage only 0.2, it would collapse.'
        ],
        result: 'A 50 cm ant built exactly like a real one could support only about a fifth of its own weight, so it could not even stand, let alone lift anything.',
        insight: 'For any scale factor k, area grows as k², volume as k³, and strength per weight as k² ÷ k³ = k⁻¹. This is the **square–cube law**, and it is why large animals such as elephants have relatively much thicker legs than small ones, and why small animals can seem so strong for their size.'
      },
      {
        title: 'Could a computer just try every pattern?',
        field: 'games',
        setup: 'A light-switching puzzle has a square grid of lights, each either on or off, and the goal is to reach a target pattern. One way to solve it is brute force: get a computer to test every possible pattern. Suppose it can test a million (10⁶) patterns a second. How long would it take for a 4 × 4 grid, a 5 × 5 grid and a 7 × 7 grid?',
        steps: [
          'Each light has 2 states, and every light multiplies the number of patterns by 2. A 4 × 4 grid has 16 lights, so there are 2¹⁶ = 65 536 patterns. At 10⁶ a second that takes about 0.066 s.',
          'A 5 × 5 grid has 25 lights: 2²⁵ = 33 554 432 patterns, which takes about 34 s. Compared with the 4 × 4 grid that is `2²⁵ ÷ 2¹⁶ = 2⁹ = 512` times as many.',
          'A 7 × 7 grid has 49 lights: 2⁴⁹ patterns. Estimate with 2¹⁰ ≈ 10³: `2⁴⁹ = 2⁹ × (2¹⁰)⁴ ≈ 512 × (10³)⁴ = 512 × 10¹² ≈ 5.1 × 10¹⁴`.',
          'The exact value is 562 949 953 421 312, about 5.63 × 10¹⁴. At 10⁶ a second that is 5.63 × 10⁸ s.',
          'With about 3.16 × 10⁷ s in a year, that is `(5.63 × 10⁸) ÷ (3.16 × 10⁷) ≈ 17.8` years.'
        ],
        result: 'Brute force takes a fraction of a second for 4 × 4, about half a minute for 5 × 5, and nearly 18 years for 7 × 7.',
        insight: 'Adding just 33 lights multiplied the work by 2³³, about 8.6 billion. This is why puzzle solvers and computer scientists look for clever methods instead of trying everything. The estimate 2¹⁰ ≈ 10³ uses the power-of-a-power law and gets within 10% without a calculator.'
      }
    ],
    python: {
      intro: 'Python writes powers with `**`, so `2**5` is 32. Ordinary decimals cannot store ⅛ or 1/1024 neatly, but the `fractions` module can, which makes it ideal for checking the laws of indices exactly. Fractional powers then reveal a small surprise about how computers store numbers.',
      examples: [
        {
          title: 'Testing the laws of indices',
          explain: [
            '`Fraction(2)` is the number 2 stored as a fraction, so a negative power such as `two**-3` comes out as exactly `1/8` instead of 0.125.',
            'For each pair m and n the table compares 2ᵐ × 2ⁿ with 2ᵐ⁺ⁿ (the true law) and with 2ᵐⁿ (the common mistake). The first two columns always match; the third almost never does.',
            'The last loop runs the index down from 3 to −3, showing each step divides by 2 and that 2⁰ = 1.'
          ],
          code: `from fractions import Fraction

two = Fraction(2)        # a fraction, so 2**-3 stays exactly 1/8

print(' m   n    2**m * 2**n   2**(m + n)   2**(m * n)')
for m, n in [(3, 4), (2, 5), (5, -2), (-1, -3), (4, 0)]:
    product = two**m * two**n
    add_rule = two**(m + n)
    wrong = two**(m * n)
    print(f'{m:>2}  {n:>2}   {str(product):>11}   {str(add_rule):>10}'
          f'   {str(wrong):>10}')

print()
for k in range(3, -4, -1):
    print(f'2**{k:<2} = {str(two**k):>3}')`,
          output: ` m   n    2**m * 2**n   2**(m + n)   2**(m * n)
 3   4           128          128         4096
 2   5           128          128         1024
 5  -2             8            8       1/1024
-1  -3          1/16         1/16            8
 4   0            16           16            1

2**3  =   8
2**2  =   4
2**1  =   2
2**0  =   1
2**-1 = 1/2
2**-2 = 1/4
2**-3 = 1/8`,
          tryThis: [
            'Add a column for `two**m / two**n` and another for `two**(m - n)` to test the division law.',
            'Add a test of the power-of-a-power law: compare `(two**m)**n` with `two**(m * n)`.',
            'The pair (4, 0) makes the wrong rule give 1 while the right one gives 16. Can you find a pair where the wrong rule happens to give the right answer?'
          ]
        },
        {
          title: 'Fractional powers and a floating-point surprise',
          explain: [
            '`8 ** (2/3)` should be 4, but Python prints 3.9999999999999996. The fraction 2/3 cannot be stored exactly in binary, so the answer is a tiny bit off. Rounding fixes it.',
            '`8 ** 2/3` without brackets works out (8²) ÷ 3, because `**` is done before `/`. This is the same mistake as missing brackets on a calculator.',
            'The loop splits each fractional index into two jobs: the bottom of the fraction gives a root (`base ** (1 / bottom)`) and the top gives a power. Rounding the root to 9 decimal places hides the tiny binary errors.'
          ],
          code: `print('8 ** (2/3) =', 8 ** (2/3))
print('8 ** 2/3   =', 8 ** 2/3)
print('rounded    =', round(8 ** (2/3), 10))
print()
cases = [(9, 1, 2), (8, 1, 3), (16, 3, 4), (27, -2, 3), (100, 3, 2)]
for base, top, bottom in cases:
    root = round(base ** (1 / bottom), 9)   # bottom of the fraction: root
    value = root ** top                     # top of the fraction: power
    print(f'{base:>3}^({top}/{bottom}): root {root:g}, then power {top}: '
          f'{value:.6g}')
print()
print(f'16 cubed first is {16**3}, and its fourth root is '
      f'{(16**3) ** (1/4):g}')`,
          output: `8 ** (2/3) = 3.9999999999999996
8 ** 2/3   = 21.333333333333332
rounded    = 4.0

  9^(1/2): root 3, then power 1: 3
  8^(1/3): root 2, then power 1: 2
 16^(3/4): root 2, then power 3: 8
 27^(-2/3): root 3, then power -2: 0.111111
100^(3/2): root 10, then power 3: 1000

16 cubed first is 4096, and its fourth root is 8`,
          tryThis: [
            'Add `(32, -1, 5)` and `(1000, 2, 3)` to `cases` and predict the answers before running.',
            'Compare `2 ** 0.5` with `math.sqrt(2)` (add `import math`). Are they exactly equal?',
            'Try `(-8) ** (1/3)`. Python gives a complex number (a topic for later) instead of −2, because it handles fractional powers of negative numbers in a more general way. What does `-(8 ** (1/3))` give?'
          ]
        },
        {
          title: 'Drawing the powers of 2',
          explain: [
            '`xs` holds every quarter from −3 to 5, and `ys` the value of 2 to that power, so `plot` can draw the smooth curve y = 2ˣ.',
            'The whole-number powers are printed both as exact fractions and as decimals, and marked on the chart with `scatter`.',
            'The picture shows what the laws predict: the curve passes through (0, 1), every step right doubles the height, and negative indices give positive values that halve towards 0 without ever reaching it.'
          ],
          code: `from fractions import Fraction
from bedrock import plot, scatter, show

xs = [k / 4 for k in range(-12, 21)]     # from -3 to 5 in quarters
ys = [2 ** x for x in xs]

whole = list(range(-3, 6))
values = [2 ** k for k in whole]
for k in whole:
    exact = Fraction(2) ** k
    print(f'2**{k:<2} = {str(exact):>3} = {float(exact):g}')
print(f'2**0.5 = {2 ** 0.5:.4f}, the square root of 2')

plot(xs, ys, label='y = 2^x')
scatter(whole, values, label='whole-number powers')
show(title='Powers of 2 from 2^-3 to 2^5', xlabel='index x', ylabel='2^x')`,
          output: `2**-3 = 1/8 = 0.125
2**-2 = 1/4 = 0.25
2**-1 = 1/2 = 0.5
2**0  =   1 = 1
2**1  =   2 = 2
2**2  =   4 = 4
2**3  =   8 = 8
2**4  =  16 = 16
2**5  =  32 = 32
2**0.5 = 1.4142, the square root of 2`,
          tryThis: [
            'Change the base from 2 to 3, and then to 0.5. What happens to the shape of the curve when the base is less than 1?',
            'Read off the curve where y = 3. Between which two whole-number indices does it fall, and roughly where?',
            'Add a second curve for y = 2^(x + 1). How does it compare with y = 2ˣ, and which law of indices explains it?'
          ]
        }
      ]
    }
  },
  expgrowth: {
    lectures: [
      {
        title: 'Lecture 1: Adding the same versus multiplying by the same',
        summary: 'Tell linear growth from exponential growth in a table, a rule or a graph, and explain why multiplying always wins in the end.',
        blocks: [
          { t: 'p', text: 'Picture two ponds. In pond A, a patch of weed covers 10 m² and spreads by another 10 m² every week: 10, 20, 30, 40, 50… In pond B, the patch starts at just 1 m² but **doubles** every week: 1, 2, 4, 8, 16… Which pond is in more trouble?' },
          { t: 'p', text: 'Pond A shows **linear growth**: the same amount is **added** each step, so the differences between terms are all equal. Pond B shows **exponential growth**: the amount is **multiplied** by the same number each step, so the ratios between terms are all equal. That fixed multiplier is called the **growth factor**; for pond B it is 2.' },
          { t: 'visual', v: { kind: 'graph', plot: 'exp-vs-linear' } },
          { t: 'p', text: 'The graph shows both ponds. Adding 10 each step gives a straight line. Doubling gives a curve that starts almost flat, then bends upwards more and more steeply. For six weeks pond A is ahead: after 6 steps it is 70 m² against 64 m². But at step 7 doubling reaches 128 m² against 80 m², and by step 10 it is 2¹⁰ = 1024 m² against 110 m².' },
          { t: 'example', title: 'Linear or exponential?', question: 'Decide whether each sequence is linear or exponential, and give the amount added or the growth factor: (a) 3, 6, 12, 24, 48; (b) 3, 6, 9, 12, 15; (c) 200, 180, 162, 145.8.', steps: [
            '(a) Differences: 3, 6, 12, 24, which keep changing. Ratios: 6 ÷ 3 = 2, 12 ÷ 6 = 2, and so on, all equal. Exponential, growth factor 2.',
            '(b) Differences: 3, 3, 3, 3, all equal. Linear, adding 3 each step. Its ratios (2, 1.5, 1.33…) are not equal.',
            '(c) Differences: −20, −18, −16.2, not equal. Ratios: 180 ÷ 200 = 0.9, 162 ÷ 180 = 0.9, 145.8 ÷ 162 = 0.9. Exponential with factor 0.9: it is shrinking by 10% each step.'
          ], answer: '(a) exponential, ×2; (b) linear, +3; (c) exponential, ×0.9' },
          { t: 'note', text: 'Linear: equal **differences**, rule `start + n × d`. Exponential: equal **ratios**, rule `start × rⁿ`. In exponential growth every increase is bigger than the one before.' },
          { t: 'p', text: 'The rule `start × rⁿ` uses an index because n steps means multiplying by r, n times over. One more step multiplies by r again, and the laws of indices agree: `rⁿ × r = rⁿ⁺¹`. Whatever numbers you choose, any exponential growth with a factor above 1 will overtake any linear growth eventually. It might take a while, but it always happens.' },
          { t: 'check', q: 'A dish holds 5000 cells, and the number of cells triples every day. How many are there after 4 days? How many would there be if 10 000 cells were added each day instead?', a: 'Tripling: 5000 × 3⁴ = 5000 × 81 = 405 000 cells. Adding: 5000 + 4 × 10 000 = 45 000 cells. Tripling gives nine times as many.' }
        ]
      },
      {
        title: 'Lecture 2: Growth factors from percentages',
        summary: 'Turn a percentage growth rate into a multiplier and use `A = A₀ × (1 + r ÷ 100)ⁿ` for any number of steps.',
        blocks: [
          { t: 'p', text: 'Real growth is rarely neat doubling. More often something grows by a **percentage** each step: a town by 2% a year, a colony of seals by 6% a year. Exponential growth is exactly this, because the percentage is always taken of the **current** amount, which keeps getting bigger.' },
          { t: 'p', text: 'Growing by 6% means the new amount is the old amount plus 6% of it: 100% + 6% = 106% of the old amount. As a multiplier, that is × 1.06. In general, growing by r% each step multiplies by `1 + r ÷ 100`. So 10% growth is × 1.1, 2% is × 1.02 and 150% is × 2.5.' },
          { t: 'note', text: 'Multiplying by 0.06 does not give 6% growth: it gives only the **increase**, 6% of the amount, and throws the rest away. To keep the 100% you already have and add 6%, multiply by 1.06.' },
          { t: 'example', title: 'A growing seal colony', question: 'A colony of 1200 seals grows by 6% a year. How many seals are there after 5 years?', steps: [
            'The growth factor is 1 + 6 ÷ 100 = 1.06.',
            'Year by year: 1200 × 1.06 = 1272; × 1.06 = 1348.32; × 1.06 ≈ 1429.22; × 1.06 ≈ 1514.97; × 1.06 ≈ 1605.87.',
            'In one step: `1200 × 1.06⁵ = 1200 × 1.33823 ≈ 1605.87`.',
            'Seals come in whole numbers, so round at the end, not along the way.'
          ], answer: 'About 1606 seals' },
          { t: 'p', text: 'Notice that five years of 6% growth is not 30%. `1.06⁵ ≈ 1.338`, which is a rise of about 33.8%. The extra 3.8% comes from growth on earlier growth: in year 5 the colony adds 6% of 1515 seals, not 6% of the original 1200. For the same reason, “5 years at 6%” is never `5 × 1.06`, which would be 5.3, a factor that would claim the colony had grown more than fivefold.' },
          { t: 'note', text: 'After n steps of r% growth: `A = A₀ × (1 + r ÷ 100)ⁿ`, where A₀ is the starting amount. Find the factor, raise it to the number of steps, then multiply by the start.' },
          { t: 'p', text: 'This is the same multiplier idea as **percentage change**, used again and again. It also links to **direct proportion**: double the starting colony and the colony after 5 years doubles too, because everything is multiplied by the same 1.06⁵.' },
          { t: 'check', q: 'A culture of yeast grows by 25% every hour. What is the growth factor, and by what overall factor has it grown after 4 hours?', a: 'The factor is 1.25 each hour. After 4 hours: 1.25⁴ ≈ 2.44, so it has more than doubled, a rise of about 144%, not 4 × 25% = 100%.' }
        ]
      },
      {
        title: 'Lecture 3: Exponential decay',
        summary: 'Model shrinking amounts with a growth factor between 0 and 1, including half-lives and cooling.',
        blocks: [
          { t: 'p', text: 'Exponential **decay** is the same idea run backwards: the amount is multiplied by the same factor each step, but the factor is **between 0 and 1**, so it keeps shrinking. Losing r% each step multiplies by `1 − r ÷ 100`. Losing 20% is × 0.8; losing 3% is × 0.97.' },
          { t: 'p', text: 'Radioactive substances decay like this. Each atom has a fixed chance of decaying in a given time, so a fixed **fraction** of whatever is left decays in each stretch of time. The time for half of it to decay is the **half-life**. After one half-life ½ is left, after two ¼, after three ⅛: the growth factor per half-life is 0.5.' },
          { t: 'example', title: 'A falling count rate', question: 'A detector next to a radioactive sample reads 6400 counts per minute. The substance has a half-life of 6 hours. Ignoring background radiation, what will the detector read after 30 hours, and when will it read 100?', steps: [
            '30 hours is 30 ÷ 6 = 5 half-lives, so the factor is `0.5⁵ = 1/32`.',
            'Count rate after 30 hours: `6400 × 1/32 = 200` counts per minute.',
            'For 100: 6400 ÷ 100 = 64 = 2⁶, so it takes 6 half-lives.',
            '6 × 6 = 36 hours.'
          ], answer: '200 counts per minute after 30 hours; 100 counts per minute after 36 hours' },
          { t: 'p', text: 'Cooling follows a similar rule, called **Newton’s law of cooling**. It is not the temperature that decays but the **gap** between the drink and the room. In the graph, a drink starts at 90 °C in a 20 °C room, so the gap is 70 °C. Here the gap shrinks by about 6% each minute: a factor of about 0.94.' },
          { t: 'visual', v: { kind: 'graph', plot: 'decay' } },
          { t: 'p', text: 'After 10 minutes the gap is about `70 × 0.94¹⁰ ≈ 70 × 0.539 ≈ 37.7 °C`, so the drink is about 20 + 37.7 ≈ 58 °C. The curve falls fast at first, when the gap is big, then levels off towards room temperature. In the model it never quite reaches 20 °C, because each minute leaves 94% of the gap. In practice the gap soon becomes too small to notice: after 90 minutes it is about `70 × 0.94⁹⁰ ≈ 0.3 °C`.' },
          { t: 'note', text: 'Two 20% falls are not a 40% fall. `0.8 × 0.8 = 0.64`, so 64% is left: a fall of 36%. The second 20% is taken from a smaller amount.' },
          { t: 'check', q: 'The gap between a drink and the room shrinks by 6% each minute. Has it shrunk by 12% after 2 minutes, and by 60% after 10 minutes?', a: 'No. After 2 minutes the factor is 0.94² = 0.8836, a fall of about 11.6%: close to 12%, but less. After 10 minutes it is 0.94¹⁰ ≈ 0.539, a fall of only about 46%, far from 60%.' }
        ]
      },
      {
        title: 'Lecture 4: Doubling times, half-lives and limits',
        summary: 'Use doubling times, estimate how long growth takes, and explain why exponential growth cannot carry on forever.',
        blocks: [
          { t: 'p', text: 'Exponential growth has a remarkable property: it takes the same time to double, however big the amount already is. This is the **doubling time**. Bacteria that double every 20 minutes go from 1 to 8 in an hour, and later on, from 8 million to 64 million in an hour as well. In 8 hours there are 24 doublings, so one cell becomes 2²⁴ = 16 777 216 cells.' },
          { t: 'p', text: 'For percentage growth there is a handy approximation, the **rule of 70**: doubling time ≈ 70 ÷ (percentage growth per step). At 2% a year, a population doubles in about 70 ÷ 2 = 35 years, and indeed `1.02³⁵ ≈ 2.00`. It works well for small rates and gets worse for large ones: at 50% per step it predicts 1.4 steps, but the true doubling time is about 1.7.' },
          { t: 'example', title: 'When will the town pass 30 000?', question: 'A town of 20 000 people grows by 3% a year. In which year does its population first pass 30 000?', steps: [
            'Passing 30 000 means growing by a factor of 30 000 ÷ 20 000 = 1.5, so we need 1.03ⁿ ≥ 1.5.',
            'The rule of 70 gives a doubling time of about 23 years, so a factor of 1.5 should take roughly half that or a bit more. Start trying near 13.',
            '`1.03¹³ ≈ 1.4685`, giving 20 000 × 1.4685 ≈ 29 371. Not yet.',
            '`1.03¹⁴ ≈ 1.5126`, giving 20 000 × 1.5126 ≈ 30 252. Past 30 000.'
          ], answer: 'During the 14th year' },
          { t: 'p', text: 'Trying values like this is called **trial and improvement**. **Logarithms**, the next step on from this topic, answer “what power gives 1.5?” in one go.' },
          { t: 'p', text: 'A famous puzzle shows why exponential change feels sudden. A patch of water lilies doubles in area every day and covers the whole pond on day 30. On day 29 it covered half; on day 28 a quarter; on day 25 only 1/32, about 3%. For almost the whole month the pond looks nearly clear, then it fills in the last few days.' },
          { t: 'p', text: 'Exponential growth never lasts forever. A single bacterium doubling every 20 minutes for 48 hours would make 2¹⁴⁴ ≈ 2.2 × 10⁴³ cells. At about 10⁻¹⁵ kg each, that is around 2.2 × 10²⁸ kg, nearly 4000 times the mass of the Earth. Long before that, food and space run out and growth slows down. The curve bends into an **S-shape**, which you will meet again with differential equations.' },
          { t: 'check', q: 'Cells double every 20 minutes. Roughly how long does it take 1000 cells to pass a million?', a: '2¹⁰ = 1024, which is just over 1000, so it takes 10 doublings: 1000 × 1024 = 1 024 000. That is 10 × 20 = 200 minutes, or 3 hours 20 minutes.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Bacteria in a flask',
        field: 'science',
        setup: 'In a microbiology lab, bacteria such as E. coli can double about every 20 minutes in warm, nutrient-rich broth. A flask holding 100 ml of broth is started at 09:00 with about 500 cells. The broth can support roughly 2 × 10⁹ cells in every millilitre before its food runs out. How many cells are there at 13:00, and when does the flask reach its limit?',
        steps: [
          'From 09:00 to 13:00 is 240 minutes, which is 240 ÷ 20 = 12 doublings. Cells: `500 × 2¹² = 500 × 4096 = 2 048 000`, about 2 million.',
          'In each hour there are 3 doublings, so the growth factor per hour is 2³ = 8: an increase of 700% every hour.',
          'The whole flask can hold about 100 × 2 × 10⁹ = 2 × 10¹¹ cells. We need `500 × 2ⁿ ≥ 2 × 10¹¹`, so `2ⁿ ≥ 4 × 10⁸`.',
          'Try powers of 2: 2²⁸ = 268 435 456 ≈ 2.7 × 10⁸, which is too small; 2²⁹ ≈ 5.4 × 10⁸, which is enough. So the limit comes between 28 and 29 doublings.',
          '28 × 20 = 560 minutes and 29 × 20 = 580 minutes, which is between 9 h 20 min and 9 h 40 min after 09:00.',
          'At 13:00 the flask held 2 048 000 ÷ (2 × 10¹¹) ≈ 0.00001 of its limit: about a thousandth of one per cent.'
        ],
        result: 'There are about 2 million cells at 13:00, and the broth reaches its limit between about 18:20 and 18:40, after which growth stops.',
        insight: 'For most of the day the flask would look clear; it turns visibly cloudy only in the last few hours. Microbiologists call the doubling stage the **exponential phase**, and the levelling off as food runs out the **stationary phase**. The model is excellent while its assumption, plenty of food, is true, and useless after that.'
      },
      {
        title: 'Dating an ancient hearth',
        field: 'physics',
        setup: 'Living wood keeps a steady level of carbon-14, a radioactive form of carbon, because the tree keeps taking in carbon dioxide from the air. Once the tree dies, its carbon-14 decays with a half-life of about 5730 years. Charcoal from an ancient hearth contains 18% of the carbon-14 found in living wood. Roughly how old is the hearth?',
        steps: [
          'Each half-life multiplies the carbon-14 by 0.5. After 1 half-life, 50% is left; after 2, 25%; after 3, 12.5%.',
          '18% lies between 25% and 12.5%, so the charcoal is between 2 and 3 half-lives old: between 2 × 5730 = 11 460 and 3 × 5730 = 17 190 years.',
          'Narrow it down using fractional powers: `0.5^2.4 ≈ 0.189` (18.9%) and `0.5^2.5 ≈ 0.177` (17.7%). Closer still, `0.5^2.47 ≈ 0.180`, which is 18.0%.',
          'So the charcoal is about 2.47 half-lives old: `2.47 × 5730 ≈ 14 150` years.',
          'Compare the classic mistake of treating decay as linear: losing 50 percentage points per 5730 years, the 82 points lost would take 82 ÷ 50 × 5730 ≈ 9400 years.'
        ],
        result: 'The hearth is roughly 14 000 years old.',
        insight: 'The linear answer is wrong by nearly 5000 years because decay slows down as it goes: the first half-life removes 50 percentage points, the second only 25 and the third only 12.5. Real laboratories also correct for the fact that the amount of carbon-14 in the air has varied over time. Logarithms, the next topic, find the 2.47 directly instead of by trial.'
      },
      {
        title: 'How fast does a message spread round a school?',
        field: 'technology',
        setup: 'At 08:00, 4 students in a school of 1400 see a message about a change to the sports day timetable. Each person who sees it shows or forwards it to a couple of friends, and at first the number who have seen it roughly **triples** every 15 minutes. A simple model is `4 × 3ⁿ` after n quarter-hours. How well does it work?',
        steps: [
          'With a growth factor of 3 per quarter-hour: 08:15, 4 × 3 = 12; 08:30, 36; 08:45, 108; 09:00, 324.',
          'Per hour the factor is 3⁴ = 81. That is an increase of 8000% every hour, not 4 × 200% = 800%.',
          'At 08:45 only 108 ÷ 1400 ≈ 8% of the school has seen it. At 09:00 it is 324 ÷ 1400 ≈ 23%.',
          'At 09:15 the model gives 4 × 3⁵ = 972, about 69% of the school. At 09:30 it gives 4 × 3⁶ = 2916, more than twice the number of students in the school.',
          'So the model must break down before 09:30. Tripling means that every 15 minutes, for each person who has already seen it, two more people see it for the first time. Once most of the school has seen it, most of the people it is passed to already have, so the number of new viewers falls.'
        ],
        result: 'The model is believable until about 09:00 and predicts nearly 1000 students by 09:15, but its forecast of the whole school before 09:30 cannot be right in detail: the real spread slows sharply as it approaches 1400.',
        insight: 'Exponential growth is a good model only while almost everyone is still new to the message. Real spreading curves bend into an S-shape, called **logistic growth**. The same maths describes the spread of illnesses and populations with limited food, and you will meet it again with differential equations. Notice also how sudden it feels: 8% at 08:45 becomes 69% half an hour later.'
      },
      {
        title: 'The weed that fills a lake',
        field: 'environment',
        setup: 'An invasive floating weed is spotted on a 5000 m² lake on 1 May, covering just 2 m². In warm weather some floating weeds can grow very fast; suppose this one grows by 20% a day. When does it cover 1% of the lake, half of it, and all of it? And what does removing 90% of it on one day achieve?',
        steps: [
          'The growth factor is 1.2 per day, so after n days the area is `2 × 1.2ⁿ` m². Its doubling time is a little under 4 days, since 1.2⁴ ≈ 2.07.',
          '1% of the lake is 50 m², so we need 1.2ⁿ ≥ 25. Trial: 1.2¹⁷ ≈ 22.2 (44 m²) and 1.2¹⁸ ≈ 26.6 (53 m²). It passes 1% on day 18, 19 May.',
          'Half the lake is 2500 m², so we need 1.2ⁿ ≥ 1250. 1.2³⁹ ≈ 1225 (2450 m²) and 1.2⁴⁰ ≈ 1470 (2940 m²): day 40, 10 June.',
          'The whole lake needs 1.2ⁿ ≥ 2500. 1.2⁴² ≈ 2116 (4233 m²) and 1.2⁴³ ≈ 2540 (5080 m²): day 43, 13 June.',
          'Suppose volunteers remove 90% on day 18, leaving about 53 × 0.1 ≈ 5.3 m². From there it needs 1.2ⁿ ≥ 5000 ÷ 5.3 ≈ 940, which takes 38 more days: the lake fills on day 56 instead of day 43.'
        ],
        result: 'The weed covers less than 1% of the lake for the first 18 days, half of it by 10 June and all of it by 13 June. Removing 90% on day 18 delays the lake filling by only 13 days.',
        insight: 'Exponential growth hides at first: for over a fortnight the weed is easy to overlook, then it goes from half the lake to all of it in 3 days. Cutting away 90% is like going back about 13 days, since 1.2¹³ ≈ 10.7. That is why invasive species need to be tackled early and repeatedly.'
      }
    ],
    python: {
      intro: 'Exponential growth is repeated multiplication, which is exactly what a loop does well. These examples compare adding with multiplying, simulate radioactive decay with random numbers, and count how many steps it takes to double. Every model here is about populations, cells, atoms or area.',
      examples: [
        {
          title: 'Adding versus doubling',
          explain: [
            'Two variables track the two ponds from Lecture 1: `a` has 10 added each step and `b` is multiplied by 2 each step. Each value is stored in a list before the next step is worked out.',
            'The second loop finds the first step where doubling is ahead, and `break` stops the loop there.',
            'The two `plot` calls draw the straight line and the curve on the same chart, just like the graph in Lecture 1.'
          ],
          code: `from bedrock import plot, show

steps = list(range(11))
adding = []       # pond A: starts at 10 m², gains 10 m² a step
doubling = []     # pond B: starts at 1 m², doubles every step
a, b = 10, 1
for n in steps:
    adding.append(a)
    doubling.append(b)
    a = a + 10
    b = b * 2

print('step  add 10  double')
for n in steps:
    print(f'{n:>4}  {adding[n]:>6}  {doubling[n]:>6}')

for n in steps:
    if doubling[n] > adding[n]:
        print(f'Doubling overtakes at step {n}.')
        break

plot(steps, adding, label='add 10 each step')
plot(steps, doubling, label='double each step')
show(title='Adding versus multiplying', xlabel='step', ylabel='area (m²)')`,
          output: `step  add 10  double
   0      10       1
   1      20       2
   2      30       4
   3      40       8
   4      50      16
   5      60      32
   6      70      64
   7      80     128
   8      90     256
   9     100     512
  10     110    1024
Doubling overtakes at step 7.`,
          tryThis: [
            'Make pond A add 100 each step instead of 10. Predict when doubling overtakes now, then run it to check.',
            'Change doubling to growing by 10% a step (`b = b * 1.1`) and let the steps run to 80. Does it still overtake, and when?',
            'Print the ratio `doubling[n] / doubling[n - 1]` and the difference `adding[n] - adding[n - 1]` for each step. Which stays the same for which pond?'
          ]
        },
        {
          title: 'Simulating radioactive decay',
          explain: [
            'Each of 1000 atoms gets a random number between 0 and 1. If it is 0.5 or more the atom survives this half-life, so each atom has a 50% chance. `random.seed(1)` makes the “random” numbers the same every run.',
            'No single atom follows a rule, yet the total roughly halves every step. That is why a fixed half-life appears: the same fraction of whatever is left decays each time.',
            'The table and chart compare the simulation with the model `1000 × 0.5ⁿ`. With few atoms left, chance matters more, so the last steps wobble away from the model.'
          ],
          code: `import random
from bedrock import plot, scatter, show

random.seed(1)
atoms = 1000
counts = [atoms]
for step in range(8):                  # each step is one half-life
    survivors = 0
    for i in range(atoms):
        if random.random() >= 0.5:     # a 50% chance of not decaying
            survivors += 1
    atoms = survivors
    counts.append(atoms)

print('half-lives  left     model')
for n, c in enumerate(counts):
    print(f'{n:>10}  {c:>4}  {1000 * 0.5**n:>8g}')

xs = list(range(len(counts)))
scatter(xs, counts, label='simulated atoms')
plot(xs, [1000 * 0.5**n for n in xs], label='1000 × 0.5^n')
show(title='Random decay, one half-life per step',
     xlabel='half-lives', ylabel='atoms left')`,
          output: `half-lives  left     model
         0  1000      1000
         1   527       500
         2   270       250
         3   128       125
         4    62      62.5
         5    32     31.25
         6    14    15.625
         7     7    7.8125
         8     1   3.90625`,
          tryThis: [
            'Start with 100 000 atoms instead of 1000. Does the simulation follow the model more closely? Why?',
            'Change the survival test to `random.random() >= 0.2` so each step is shorter than a half-life (80% survive). Change the model to `1000 * 0.8**n` to match.',
            'Change the seed to 2 or 3. Which numbers change a lot, and which hardly change?'
          ]
        },
        {
          title: 'How long does it take to double?',
          explain: [
            '`steps_to_double(rate)` multiplies 1 by the growth factor `1 + rate / 100` until it reaches 2, counting the steps. It returns whole steps, so at 2% it says 36: after 35 steps the amount is 1.9999, just short of 2.',
            'The `exact` column uses `math.log`, a logarithm (the next topic), to find the doubling time as a decimal. The last column is the rule of 70, `70 / rate`.',
            'The final loop runs the lake weed scenario: 2 m² growing 20% a day until it covers 5000 m².'
          ],
          code: `import math


def steps_to_double(rate):
    """Count whole steps until growth of rate% per step has doubled."""
    factor = 1 + rate / 100
    amount = 1.0
    steps = 0
    while amount < 2:
        amount = amount * factor
        steps += 1
    return steps


print('rate %  whole steps  exact  rule of 70')
for rate in [1, 2, 3, 5, 10, 20, 50, 100]:
    exact = math.log(2) / math.log(1 + rate / 100)   # needs logarithms
    print(f'{rate:>6}  {steps_to_double(rate):>11}  {exact:>5.1f}'
          f'  {70 / rate:>10.1f}')

# The lake weed: 2 m² growing 20% a day on a 5000 m² lake
area, day = 2.0, 0
while area < 5000:
    area = area * 1.2
    day += 1
print(f'The weed covers the lake on day {day} ({area:.0f} m²).')`,
          output: `rate %  whole steps  exact  rule of 70
     1           70   69.7        70.0
     2           36   35.0        35.0
     3           24   23.4        23.3
     5           15   14.2        14.0
    10            8    7.3         7.0
    20            4    3.8         3.5
    50            2    1.7         1.4
   100            1    1.0         0.7
The weed covers the lake on day 43 (5080 m²).`,
          tryThis: [
            'Write `steps_to_halve(rate)` for decay of rate% per step, and use it to find how many minutes the gap between a drink and the room takes to halve at 6% a minute.',
            'Change the weed loop to stop at 50 m² (1% of the lake), then at 2500 m² (half). Do you get days 18 and 40, as in the scenario?',
            'Try a rule of 72 instead of 70. For which rates is it closer to the exact column?'
          ]
        }
      ]
    }
  },
  quad: {
    lectures: [
      {
        title: 'Lecture 1: Expanding brackets with the area model',
        summary: 'Expand single and double brackets by multiplying every term by every term, and check the result by substituting a number.',
        blocks: [
          { t: 'p', text: 'Start with one bracket. `3(x + 4)` means 3 lots of x + 4. Think of a rectangle 3 wide and x + 4 long: it splits into a 3 by x piece and a 3 by 4 piece, so `3(x + 4) = 3x + 12`. The number outside multiplies **everything** inside. Writing 3x + 4 forgets that the 4 is also multiplied by 3.' },
          { t: 'p', text: 'Two brackets work the same way. `(x + 3)(x + 2)` is the area of a rectangle with sides x + 3 and x + 2. Cut each side into its two parts and the rectangle splits into four pieces: `x × x = x²`, `x × 2 = 2x`, `3 × x = 3x` and `3 × 2 = 6`. Add the pieces and collect the like terms: `(x + 3)(x + 2) = x² + 5x + 6`.' },
          { t: 'visual', v: { kind: 'blocks', groups: [
            { count: 4, label: 'x² = 4', tone: 'brand' },
            { count: 4, label: '2x = 4', tone: 'amber' },
            { count: 6, label: '3x = 6', tone: 'flag' },
            { count: 6, label: '6', tone: 'fog' }
          ] } },
          { t: 'p', text: 'The squares above check this with x = 2. The rectangle is then 5 by 4, which is 20 unit squares, and the four pieces hold 4, 4, 6 and 6 of them. The expansion agrees: `2² + 5 × 2 + 6 = 4 + 10 + 6 = 20`. Substituting a small number like this is the quickest way to catch an expanding mistake.' },
          { t: 'example', title: 'Brackets with a minus sign', question: 'Expand and simplify (x − 4)(x + 5).', steps: [
            'Treat the −4 as a term with its sign attached, and multiply every term in the first bracket by every term in the second.',
            '`x × x = x²`, `x × 5 = 5x`, `−4 × x = −4x` and `−4 × 5 = −20`.',
            'Collect the two x terms: 5x − 4x = x. So the answer is `x² + x − 20`.',
            'Check with x = 1: `(1 − 4)(1 + 5) = −3 × 6 = −18`, and `1 + 1 − 20 = −18`. ✓'
          ], answer: '(x − 4)(x + 5) = x² + x − 20' },
          { t: 'note', text: 'Two brackets of two terms always make **four** multiplications. Writing (x + 3)(x + 2) = x² + 6 misses the two middle pieces, 2x and 3x. Some people remember the four as First, Outside, Inside, Last.' },
          { t: 'p', text: 'Look at the pattern: `(x + a)(x + b) = x² + (a + b)x + ab`. The middle number is the **sum** of the two numbers in the brackets and the last number is their **product**. This pattern is the key to factorising in Lecture 3. When there is a number in front of x, the same four products still do the job: `(2x + 1)(x − 3) = 2x² − 6x + x − 3 = 2x² − 5x − 3`.' },
          { t: 'check', q: 'Expand (x + 7)(x − 2), then check your answer with x = 3.', a: 'x² − 2x + 7x − 14 = x² + 5x − 14. With x = 3: (10)(1) = 10, and 9 + 15 − 14 = 10. ✓' }
        ]
      },
      {
        title: 'Lecture 2: Squaring brackets and the difference of two squares',
        summary: 'Expand perfect squares and differences of two squares correctly, and use them for quick mental calculations.',
        blocks: [
          { t: 'p', text: '`(x + 3)²` means `(x + 3)(x + 3)`. All four products: `x² + 3x + 3x + 9 = x² + 6x + 9`. Picture a square with side x + 3. Inside it are a square of x², a small square of 9, and **two** strips, each 3 by x. Those two strips are the 6x.' },
          { t: 'note', text: '`(x + 3)²` is not `x² + 9`. Test with x = 1: (1 + 3)² = 16, but 1² + 9 = 10. The difference, 6, is the two missing strips, 2 × 3 × 1. Squaring does not work like adding: it does not share out over a plus sign.' },
          { t: 'p', text: 'In general, `(a + b)² = a² + 2ab + b²` and `(a − b)² = a² − 2ab + b²`. This is the same picture used to prove Pythagoras: the big square of side a + b holds four triangles and the tilted square, so `a² + 2ab + b² = c² + 4 × ½ab = c² + 2ab`. Take 2ab from both sides and you are left with `a² + b² = c²`.' },
          { t: 'example', title: 'Two perfect squares', question: 'Expand (x − 5)² and (3x + 2)².', steps: [
            '`(x − 5)² = (x − 5)(x − 5) = x² − 5x − 5x + 25 = x² − 10x + 25`. The last term is +25, because −5 × −5 is positive.',
            '`(3x + 2)² = (3x + 2)(3x + 2) = 9x² + 6x + 6x + 4 = 9x² + 12x + 4`. Remember to square the 3 as well: 3x × 3x = 9x².',
            'Check the second with x = 1: (3 + 2)² = 25, and 9 + 12 + 4 = 25. ✓'
          ], answer: 'x² − 10x + 25 and 9x² + 12x + 4' },
          { t: 'p', text: 'Now multiply a sum by a difference: `(x + 4)(x − 4) = x² − 4x + 4x − 16 = x² − 16`. The two middle terms cancel exactly. In general `(a + b)(a − b) = a² − b²`, called the **difference of two squares**.' },
          { t: 'p', text: 'Both patterns make mental arithmetic easy. `51² = (50 + 1)² = 2500 + 100 + 1 = 2601`. And `49 × 51 = (50 − 1)(50 + 1) = 2500 − 1 = 2499`. Both are much quicker than long multiplication.' },
          { t: 'note', text: 'A squared bracket always has a middle term, 2ab. A sum times a difference never does: its middle terms cancel.' },
          { t: 'check', q: 'Without a calculator, work out 103² and 97 × 103.', a: '103² = (100 + 3)² = 10 000 + 600 + 9 = 10 609. 97 × 103 = (100 − 3)(100 + 3) = 10 000 − 9 = 9991.' }
        ]
      },
      {
        title: 'Lecture 3: Factorising quadratics',
        summary: 'Factorise quadratics by finding two numbers with the right product and sum, including differences of two squares and common factors.',
        blocks: [
          { t: 'p', text: '**Factorising** is expanding in reverse: you are given `x² + 7x + 12` and asked for the brackets. The pattern from Lecture 1 tells you what to look for. Since `(x + a)(x + b) = x² + (a + b)x + ab`, you need two numbers that **multiply to 12** and **add to 7**. They are 3 and 4, so `x² + 7x + 12 = (x + 3)(x + 4)`.' },
          { t: 'p', text: 'Signs follow simple rules. If the last number is positive, both numbers have the same sign, the sign of the middle term: `x² − 7x + 12 = (x − 3)(x − 4)`. If the last number is negative, the numbers have opposite signs, and the bigger one takes the sign of the middle term.' },
          { t: 'example', title: 'A negative product', question: 'Factorise x² − x − 12.', steps: [
            'You need two numbers with product −12 and sum −1.',
            'The product is negative, so one number is positive and one negative. Factor pairs of 12: 1 and 12, 2 and 6, 3 and 4.',
            'Only 3 and 4 can make a sum of size 1. The bigger one, 4, takes the minus sign: 3 + (−4) = −1, and 3 × (−4) = −12. ✓',
            'So `x² − x − 12 = (x + 3)(x − 4)`. Check by expanding: `x² − 4x + 3x − 12 = x² − x − 12`. ✓'
          ], answer: '(x + 3)(x − 4)' },
          { t: 'p', text: 'Two special cases are worth spotting. A **difference of two squares** has no middle term: `x² − 25 = (x + 5)(x − 5)`, because 5 and −5 multiply to −25 and add to 0. And always take out a **common factor** first: `2x² + 10x + 12 = 2(x² + 5x + 6) = 2(x + 2)(x + 3)`, and `x² + 6x = x(x + 6)`.' },
          { t: 'p', text: 'When there is a number in front of x², multiply it by the last number and look for a pair with that product. For `2x² + 7x + 3`, you need a product of 2 × 3 = 6 and a sum of 7: that is 6 and 1. Split the middle term with them: `2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)`.' },
          { t: 'note', text: 'Always check a factorisation by expanding it again. Not every quadratic factorises with whole numbers: for `x² + x − 1` no two whole numbers multiply to −1 and add to 1. Then you need the formula in Lecture 4.' },
          { t: 'check', q: 'Factorise x² + 2x − 15 and x² − 49.', a: 'x² + 2x − 15: product −15, sum 2, so 5 and −3, giving (x + 5)(x − 3). x² − 49 is a difference of two squares: (x + 7)(x − 7).' }
        ]
      },
      {
        title: 'Lecture 4: Solving quadratics and reading the parabola',
        summary: 'Solve quadratic equations by factorising or with the formula, and link the roots, turning point and y-intercept to the graph.',
        blocks: [
          { t: 'p', text: 'Factorising is powerful because of one fact: if two numbers multiply to make **0**, at least one of them must be 0. So `(x − 3)(x + 1) = 0` means x − 3 = 0 or x + 1 = 0, giving x = 3 or x = −1. These solutions are called the **roots**.' },
          { t: 'p', text: 'This only works with 0 on one side. To solve `x(x − 2) = 8` you cannot say x = 8 or x − 2 = 8; try x = 8 and you get 8 × 6 = 48. Instead rearrange: `x² − 2x − 8 = 0`, factorise: `(x − 4)(x + 2) = 0`, so x = 4 or x = −2. Check: 4 × 2 = 8 ✓ and −2 × −4 = 8 ✓.' },
          { t: 'visual', v: { kind: 'graph', plot: 'parabola' } },
          { t: 'p', text: 'The graph of `y = x² − 2x − 3` is a **parabola**. It crosses the x-axis at the roots, −1 and 3, because those are the x values where y = 0. It crosses the y-axis at (0, −3), the number on the end. It is symmetrical, so its lowest point, the **turning point**, sits halfway between the roots at x = 1, where `y = 1 − 2 − 3 = −4`. That is the point (1, −4) marked on the graph.' },
          { t: 'p', text: 'When a quadratic will not factorise, use the **quadratic formula**. For `ax² + bx + c = 0`: `x = (−b ± √(b² − 4ac)) ÷ (2a)`. The ± gives the two roots, one on each side of the line of symmetry.' },
          { t: 'example', title: 'Using the formula', question: 'Solve x² + 4x − 1 = 0, giving the roots to 2 decimal places.', steps: [
            'Read off a = 1, b = 4, c = −1. Watch the sign of c.',
            'The part under the root: `b² − 4ac = 16 − 4 × 1 × (−1) = 16 + 4 = 20`.',
            '`x = (−4 ± √20) ÷ 2`, and √20 ≈ 4.472.',
            'So x ≈ (−4 + 4.472) ÷ 2 ≈ 0.236, or x ≈ (−4 − 4.472) ÷ 2 ≈ −4.236.',
            'Check the first: 0.236² + 4 × 0.236 − 1 ≈ 0.056 + 0.944 − 1 = 0. ✓'
          ], answer: 'x ≈ 0.24 or x ≈ −4.24 (exactly, x = −2 ± √5)' },
          { t: 'p', text: 'The part under the square root, `b² − 4ac`, is called the **discriminant**, and it tells you how many roots to expect before you finish. Positive: two roots, the parabola crosses the axis twice. Zero: one repeated root, it just touches the axis. Negative: no real roots, since there is no real square root of a negative number, and the parabola misses the axis completely. For `x² + 2x + 5` it is 4 − 20 = −16, and indeed the lowest point of that parabola is (−1, 4), above the axis. Later, **complex numbers** give those missing roots a meaning.' },
          { t: 'check', q: 'How many real roots does x² − 6x + 9 = 0 have?', a: 'b² − 4ac = 36 − 36 = 0, so exactly one: x = 3. That fits, because x² − 6x + 9 = (x − 3)². The parabola just touches the x-axis at (3, 0).' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'A ball thrown straight up',
        field: 'physics',
        setup: 'A ball is thrown straight up at 12 m/s from a hand 1.5 m above the ground. Ignoring air resistance, its height after t seconds is `h = 1.5 + 12t − 4.9t²` metres. The 4.9 is half of g, using g ≈ 9.8 m/s² (more precisely 9.81 m/s²). When is the ball 6 m up, how high does it go, and when does it land?',
        steps: [
          'Height 6 m: `1.5 + 12t − 4.9t² = 6`. Rearrange to 0: `4.9t² − 12t + 4.5 = 0`, so a = 4.9, b = −12, c = 4.5.',
          'Discriminant: `144 − 4 × 4.9 × 4.5 = 144 − 88.2 = 55.8`, and √55.8 ≈ 7.470. So `t = (12 ± 7.470) ÷ 9.8`, which gives t ≈ 0.462 s or t ≈ 1.987 s.',
          'Both make sense: the ball passes 6 m once on the way up and once on the way down.',
          'The parabola is symmetrical, so the top comes halfway between those times: (0.462 + 1.987) ÷ 2 ≈ 1.2245 s. Height then: `1.5 + 12 × 1.2245 − 4.9 × 1.2245² ≈ 1.5 + 14.69 − 7.35 ≈ 8.85 m`.',
          'Landing means h = 0: `4.9t² − 12t − 1.5 = 0`. Discriminant: `144 + 29.4 = 173.4`, √173.4 ≈ 13.168, so `t = (12 ± 13.168) ÷ 9.8`, giving t ≈ 2.568 s or t ≈ −0.119 s.',
          'The negative root would be a time before the ball was thrown, so it does not fit the situation and is rejected.'
        ],
        result: 'The ball is 6 m up at about 0.46 s and again at about 1.99 s, reaches about 8.85 m after 1.22 s, and lands after about 2.57 s.',
        insight: 'A quadratic has two roots, and the situation decides which ones count: both crossings of 6 m are real moments, but the negative landing time is not. Symmetry found the highest point without any extra method, and the model ignores air resistance, which is fair for a small, heavy ball but not for a light beach ball.'
      },
      {
        title: 'A gravel path round the lawn',
        field: 'everyday',
        setup: 'A rectangular lawn is 8 m long and 6 m wide. A path of the same width all the way round it is to be laid with gravel, and there is enough gravel for 32 m² of path, laid 5 cm deep. How wide can the path be?',
        steps: [
          'Let the path be x m wide. The lawn and path together make a rectangle `(8 + 2x)` by `(6 + 2x)`, since the path adds x at both ends of each side.',
          'Path area = outer rectangle − lawn: `(8 + 2x)(6 + 2x) − 48 = 32`.',
          'Expand: `48 + 16x + 12x + 4x² − 48 = 32`, which simplifies to `4x² + 28x − 32 = 0`. Divide every term by 4: `x² + 7x − 8 = 0`.',
          'Two numbers with product −8 and sum 7: 8 and −1. So `(x + 8)(x − 1) = 0`, giving x = −8 or x = 1. A width cannot be negative, so x = 1.',
          'Check: the outer rectangle is 10 m by 8 m, which is 80 m², and 80 − 48 = 32 m². ✓',
          'Volume of gravel: 32 m² × 0.05 m = 1.6 m³.'
        ],
        result: 'The path can be 1 m wide all the way round, using 1.6 m³ of gravel.',
        insight: 'A tempting shortcut is “perimeter × width”: 28 m × 1 m = 28 m². That misses the four corner squares, each 1 m by 1 m, which is exactly the 4x² term in the expansion. Missing the x² term is the same slip as missing a piece when expanding brackets.'
      },
      {
        title: 'Designing an animal pen against a wall',
        field: 'engineering',
        setup: 'A city farm has 60 m of fencing to build a rectangular pen for goats against a long, straight wall, so fencing is needed on only three sides. The two sides that meet the wall are each x m long, and the side opposite the wall uses the rest of the fence. The goats need at least 400 m². What designs give exactly 400 m², and what is the largest pen possible?',
        steps: [
          'The side opposite the wall is 60 − 2x m long, so the area is `A = x(60 − 2x) = 60x − 2x²`.',
          'For 400 m²: `60x − 2x² = 400`. Rearrange: `2x² − 60x + 400 = 0`, and divide by 2: `x² − 30x + 200 = 0`.',
          'Two numbers with product 200 and sum −30: −10 and −20. So `(x − 10)(x − 20) = 0`, giving x = 10 or x = 20.',
          'x = 10 gives a pen 10 m by 40 m; x = 20 gives a pen 20 m by 20 m. Both have area 400 m². ✓',
          'The graph of A against x is an upside-down parabola, so its highest point is halfway between the two values with the same area: x = (10 + 20) ÷ 2 = 15.',
          'At x = 15 the pen is 15 m by 60 − 30 = 30 m, so its area is 15 × 30 = 450 m².'
        ],
        result: 'Both 10 m by 40 m and 20 m by 20 m give exactly 400 m², and the largest possible pen is 15 m by 30 m, giving 450 m².',
        insight: 'Equal outputs from a quadratic come in pairs placed symmetrically about the turning point, so finding two of them locates the best design. A square is not the best shape here, because the wall already supplies one side for free: the best pen is twice as long as it is wide.'
      },
      {
        title: 'The golden rectangle',
        field: 'art',
        setup: 'A designer wants a canvas with a special shape: cutting a square off one end leaves a smaller rectangle with exactly the same shape as the original. The canvas is to be 50 cm tall. How wide should it be?',
        steps: [
          'Scale it so the short side is 1 and the long side is x. Cutting off a 1 by 1 square leaves a rectangle 1 by (x − 1), whose long side is 1 and short side is x − 1.',
          'Same shape means the same ratio of long side to short side: `x ÷ 1 = 1 ÷ (x − 1)`.',
          'Multiply both sides by (x − 1): `x(x − 1) = 1`, so `x² − x − 1 = 0`. No two whole numbers multiply to −1 and add to −1, so use the formula with a = 1, b = −1, c = −1.',
          'Discriminant: `(−1)² − 4 × 1 × (−1) = 1 + 4 = 5`, so `x = (1 ± √5) ÷ 2`. That gives x ≈ 1.618 or x ≈ −0.618, and a length cannot be negative.',
          'This number, about 1.618, is called the **golden ratio**, φ. For a canvas 50 cm tall the width is 50 × 1.618 ≈ 80.9 cm.',
          'Check: cutting a 50 cm square off leaves 80.9 − 50 = 30.9 cm, and 50 ÷ 30.9 ≈ 1.618, the same shape. ✓'
        ],
        result: 'The canvas should be about 80.9 cm wide, a ratio of (1 + √5) ÷ 2 ≈ 1.618 to its 50 cm height.',
        insight: 'A question about shape turned into a quadratic that does not factorise, which is exactly when the formula is needed. Cutting squares off again and again leaves smaller and smaller golden rectangles, which is how the well-known golden spiral is drawn. Many artists and designers like the shape, but claims that famous ancient buildings were planned around it are often exaggerated.'
      }
    ],
    python: {
      intro: 'Quadratics are a good fit for small functions. Python can multiply out brackets by following the pattern `x² + (a + b)x + ab`, check an expansion by substituting numbers, solve any quadratic with the formula, and draw the parabola so you can see the roots and the turning point.',
      examples: [
        {
          title: 'Expanding brackets and testing with numbers',
          explain: [
            'For `(x + p)(x + q)` the middle coefficient is `p + q`, the two strips, and the last number is `p * q`, the corner piece of the grid.',
            '`term(coef, letter)` only tidies the display: it writes each term with its sign, leaves out a 1 in front of x, and drops terms that are 0, so the difference of two squares shows as `x² - 16`.',
            'The table substitutes values of x into `(x + 3)²`, its correct expansion and the common wrong answer `x² + 9`. The first two columns always agree; the third agrees only when x = 0.'
          ],
          code: `def term(coef, letter):
    """Write one term with its sign, such as ' + 5x' or ' - 20'."""
    if coef == 0:
        return ''
    sign = ' - ' if coef < 0 else ' + '
    if abs(coef) == 1 and letter:
        return sign + letter
    return sign + str(abs(coef)) + letter


for p, q in [(3, 2), (-4, 5), (7, -2), (4, -4), (3, 3)]:
    b = p + q          # the two strips, px and qx, add up
    c = p * q          # the corner piece, p times q
    left = f'(x{term(p, "")})(x{term(q, "")})'
    print(f'{left} = x²{term(b, "x")}{term(c, "")}')

print()
print('  x   (x + 3)²   x² + 6x + 9   x² + 9')
for x in [0, 1, 2, 5, -3]:
    print(f'{x:>3}   {(x + 3)**2:>8}   {x**2 + 6*x + 9:>11}   {x**2 + 9:>6}')`,
          output: `(x + 3)(x + 2) = x² + 5x + 6
(x - 4)(x + 5) = x² + x - 20
(x + 7)(x - 2) = x² + 5x - 14
(x + 4)(x - 4) = x² - 16
(x + 3)(x + 3) = x² + 6x + 9

  x   (x + 3)²   x² + 6x + 9   x² + 9
  0          9             9        9
  1         16            16       10
  2         25            25       13
  5         64            64       34
 -3          0             0       18`,
          tryThis: [
            'Add the pair `(-5, -5)` to the list. Does the output match (x − 5)² = x² − 10x + 25 from Lecture 2?',
            'Add a column to the table for the gap between `(x + 3)**2` and `x**2 + 9`. What is it always equal to, and how does the square picture explain it?',
            'Extend the idea to `(2x + p)(x + q)`. What are the three coefficients now? Test your answer on (2x + 1)(x − 3).'
          ]
        },
        {
          title: 'Solving any quadratic with the formula',
          explain: [
            '`solve(a, b, c)` works out the discriminant `b**2 - 4*a*c` first, because its sign decides how many real roots there are.',
            'A negative discriminant returns an empty list; zero returns one root, `-b / (2*a)`; positive returns both roots from `(-b ± √d) / (2a)`, smaller first.',
            'The list covers the parabola from the lectures, an equation with no whole-number factors, a repeated root, one with no real roots, a quadratic with 2x², and the ball reaching 6 m. `or` prints a message when the list of roots is empty.'
          ],
          code: `import math


def solve(a, b, c):
    """Real solutions of ax² + bx + c = 0, using the formula."""
    d = b**2 - 4*a*c                 # the discriminant
    if d < 0:
        return []                    # the parabola misses the x-axis
    if d == 0:
        return [-b / (2*a)]          # it just touches the axis
    root = math.sqrt(d)
    return [(-b - root) / (2*a), (-b + root) / (2*a)]


equations = [(1, -2, -3), (1, 4, -1), (1, -6, 9), (1, 2, 5),
             (2, 7, 3), (4.9, -12, 4.5)]
for a, b, c in equations:
    xs = solve(a, b, c)
    d = b**2 - 4*a*c
    shown = ', '.join(f'{x:.3f}' for x in xs) or 'no real roots'
    print(f'a={a}, b={b}, c={c}: discriminant {d:g} -> {shown}')`,
          output: `a=1, b=-2, c=-3: discriminant 16 -> -1.000, 3.000
a=1, b=4, c=-1: discriminant 20 -> -4.236, 0.236
a=1, b=-6, c=9: discriminant 0 -> 3.000
a=1, b=2, c=5: discriminant -16 -> no real roots
a=2, b=7, c=3: discriminant 25 -> -3.000, -0.500
a=4.9, b=-12, c=4.5: discriminant 55.8 -> 0.462, 1.987`,
          tryThis: [
            'Add `(1, -1, -1)`, the golden rectangle equation. Which root is the golden ratio, and what is special about the other one?',
            'Add the ball landing equation `(4.9, -12, -1.5)`. Which root makes sense for the ball?',
            'Use the roots to check the factorisation of 2x² + 7x + 3: if the roots are −3 and −0.5, why does that fit (2x + 1)(x + 3)?'
          ]
        },
        {
          title: 'Drawing the parabola',
          explain: [
            '`f(x)` is the quadratic from the lectures. `xs` runs from −3 to 5 in steps of 0.1, so `plot` can draw a smooth curve.',
            'The table of whole-number values shows the symmetry: x = 0 and x = 2 both give −3, x = −1 and x = 3 both give 0, all paired around x = 1.',
            'Separate `scatter` calls mark the roots, the turning point and the y-intercept, so the chart matches the graph in Lecture 4.'
          ],
          code: `from bedrock import plot, scatter, show


def f(x):
    return x**2 - 2*x - 3


xs = [k / 10 for k in range(-30, 51)]      # x from -3 to 5
ys = [f(x) for x in xs]

print(' x   y')
for x in range(-2, 5):
    print(f'{x:>2}  {f(x):>2}')
print('Equal heights pair up around x = 1, the line of symmetry.')

plot(xs, ys, label='y = x² - 2x - 3')
scatter([-1, 3], [0, 0], label='roots')
scatter([1], [f(1)], label='turning point (1, -4)')
scatter([0], [f(0)], label='y-intercept (0, -3)')
show(title='The parabola y = x² - 2x - 3', xlabel='x', ylabel='y')`,
          output: ` x   y
-2   5
-1   0
 0  -3
 1  -4
 2  -3
 3   0
 4   5
Equal heights pair up around x = 1, the line of symmetry.`,
          tryThis: [
            'Change `f` to the ball’s height, `1.5 + 12*x - 4.9*x**2`, and let x run from 0 to 2.6. Where is the top of the curve?',
            'Try `x**2 + 2*x + 5`. Does the curve ever reach the x-axis? Compare with its discriminant.',
            'Add a second curve for `-(x**2 - 2*x - 3)`. What happens to the roots and the turning point?'
          ]
        }
      ]
    }
  }
};
