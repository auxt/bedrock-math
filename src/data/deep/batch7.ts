import type { TopicDeep } from './types';

// simeq, trig, logs, diff.
export const DEEP_7: Record<string, TopicDeep> = {
  simeq: {
    lectures: [
      {
        title: 'Lecture 1: Two clues, one answer',
        summary: 'Explain why one equation in two unknowns has endless solutions, and why a second equation usually pins down exactly one pair.',
        blocks: [
          { t: 'p', text: 'Here is a puzzle: “I am thinking of two numbers that add up to 10.” You cannot say what they are. They could be 1 and 9, 4 and 6, 7.5 and 2.5, or even 12 and −2. Written as an equation, `x + y = 10` has **endless solutions**, because for every x you choose there is a y that fits.' },
          { t: 'p', text: 'Each solution is a pair of numbers, so it can be plotted as a point (x, y). Plot all of them and they form a straight line: the graph of `x + y = 10`, which you met in linear graphs as `y = 10 − x`. **Every point on the line is a solution, and every solution is a point on the line.**' },
          { t: 'p', text: 'Now add a second clue: “the difference between the numbers is 2”, or `x − y = 2`. That equation also has endless solutions, such as (2, 0), (5, 3) and (6, 4), and they form a second line. A pair that answers the whole puzzle must make **both equations true at the same time**. That is what **simultaneous** means. On the graph it is the one point that lies on both lines: where they cross.' },
          { t: 'visual', v: { kind: 'graph', plot: 'two-lines' } },
          { t: 'example', title: 'Finding the pair from two lists', question: 'Find two numbers whose sum is 10 and whose difference is 2, by listing whole-number solutions of each equation.', steps: [
            'Solutions of `x + y = 10`: (0, 10), (1, 9), (2, 8), (3, 7), (4, 6), (5, 5), (6, 4), (7, 3) and so on.',
            'Solutions of `x − y = 2`: (2, 0), (3, 1), (4, 2), (5, 3), (6, 4), (7, 5) and so on.',
            'The only pair in both lists is (6, 4).',
            'Check it in both equations: 6 + 4 = 10 ✓ and 6 − 4 = 2 ✓.'
          ], answer: 'x = 6 and y = 4: the point (6, 4) where the two lines cross' },
          { t: 'p', text: 'Listing works for small whole numbers, but real answers are often fractions or negatives, and a graph is only as accurate as your drawing. That is why the next two lectures give exact algebraic methods. The picture still tells you what to expect. Two lines with **different gradients** cross exactly once, so there is one solution. Two lines with the **same gradient** but different y-intercepts are parallel and never meet: `y = 2x + 1` and `y = 2x + 5` have no solution. And if one equation is just the other multiplied, like `x + y = 10` and `2x + 2y = 20`, both describe the same line and every point on it is a solution.' },
          { t: 'note', text: 'A solution of simultaneous equations must make **both** equations true. Checking it in only one proves nothing, because every point on that one line would pass the test.' },
          { t: 'check', q: 'Without solving, how many solutions does the pair `y = 3x − 4` and `y = 3x + 2` have? What about `y = 3x − 4` and `y = −x + 4`?', a: 'The first pair has the same gradient, 3, but different intercepts, so the lines are parallel: no solutions. The second pair has gradients 3 and −1, so the lines cross once: exactly one solution. (It is (2, 2), since 3 × 2 − 4 = 2 and −2 + 4 = 2.)' }
        ]
      },
      {
        title: 'Lecture 2: Elimination',
        summary: 'Solve a pair of linear equations by adding or subtracting them to remove one unknown, multiplying first when needed.',
        blocks: [
          { t: 'p', text: 'An equation is a balance: the two sides weigh the same. If you have two balances, you can put both left sides on one pan and both right sides on the other, and it still balances. In symbols, if `A = B` and `C = D`, then `A + C = B + D` and `A − C = B − D`. That is the whole idea of **elimination**: combine the equations so that one unknown disappears, leaving an ordinary equation in the other.' },
          { t: 'example', title: 'Adding to remove y', question: 'Solve `3x + 2y = 16` and `5x − 2y = 8`.', steps: [
            'The y terms are +2y and −2y. They have opposite signs, so adding the equations cancels them.',
            'Add the left sides and the right sides: `(3x + 2y) + (5x − 2y) = 16 + 8`, so `8x = 24`.',
            'Divide by 8: x = 3.',
            'Substitute into the first equation: `3 × 3 + 2y = 16`, so `2y = 7` and y = 3.5.',
            'Check in the second equation: `5 × 3 − 2 × 3.5 = 15 − 7 = 8` ✓.'
          ], answer: 'x = 3, y = 3.5' },
          { t: 'p', text: 'When a letter has the **same sign** in both equations, subtract instead. A memory aid: same signs subtract, different signs add. Often neither letter matches yet, so you first multiply one or both equations by a number. Multiplying a whole equation keeps it balanced, as long as **every** term on both sides is multiplied.' },
          { t: 'example', title: 'Multiplying both equations first', question: 'Solve `3x + 4y = 18` and `2x + 3y = 13`.', steps: [
            'Choose to eliminate x. The lowest common multiple of 3 and 2 is 6.',
            'Multiply the first equation by 2: `6x + 8y = 36`. Multiply the second by 3: `6x + 9y = 39`.',
            'Both have +6x, so subtract: `(6x + 9y) − (6x + 8y) = 39 − 36`, which gives y = 3.',
            'Substitute into `3x + 4y = 18`: `3x + 12 = 18`, so `3x = 6` and x = 2.',
            'Check in the other original equation: `2 × 2 + 3 × 3 = 4 + 9 = 13` ✓.'
          ], answer: 'x = 2, y = 3' },
          { t: 'p', text: 'Watch the signs when subtracting. Taking `4x − 2y = 6` away from `4x + 3y = 21` gives `3y − (−2y) = 5y`, not y, because subtracting a negative adds. So `5y = 21 − 6 = 15`, y = 3, and then x = 3. If subtracting feels risky, multiply one equation by −1 and add instead.' },
          { t: 'note', text: 'Check your pair in the equation you did **not** use to find the second value. It catches arithmetic slips and confirms the answer fits both conditions.' },
          { t: 'check', q: 'Solve `2x + 5y = 1` and `3x − 2y = 11`.', a: 'Multiply the first by 2 and the second by 5: `4x + 10y = 2` and `15x − 10y = 55`. The y terms have opposite signs, so add: `19x = 57`, x = 3. Then `6 + 5y = 1`, so y = −1. Check: `3 × 3 − 2 × (−1) = 9 + 2 = 11` ✓.' }
        ]
      },
      {
        title: 'Lecture 3: Substitution, and problems in words',
        summary: 'Use substitution when one equation already gives a letter on its own, and turn a worded problem into a pair of equations with clearly defined letters.',
        blocks: [
          { t: 'p', text: 'Sometimes one equation already says what a letter equals, such as `y = 2x − 3`. Then the quickest method is **substitution**: wherever y appears in the other equation, replace it by `(2x − 3)`, brackets and all. The second equation now has only x in it, and you solve it as an ordinary linear equation.' },
          { t: 'example', title: 'Substituting an expression', question: 'Solve `y = 2x − 3` and `4x − 3y = 1`.', steps: [
            'Replace y in the second equation: `4x − 3(2x − 3) = 1`.',
            'Expand carefully: `4x − 6x + 9 = 1`, because −3 × −3 = +9.',
            'Collect terms: `−2x + 9 = 1`, so `−2x = −8` and x = 4.',
            'Then `y = 2 × 4 − 3 = 5`.',
            'Check in the second equation: `4 × 4 − 3 × 5 = 16 − 15 = 1` ✓.'
          ], answer: 'x = 4, y = 5' },
          { t: 'p', text: 'The brackets matter. Writing `4x − 3 × 2x − 3` without them would multiply only the 2x by 3 and leave the −3 alone, which is a different equation with a different answer.' },
          { t: 'p', text: 'Real problems arrive in words, and setting them up is most of the work. Three habits help. First, **define each letter** in a full sentence, with units: “let h be the number of hens”. Second, find **two separate facts**, one for each equation. Third, when you have an answer, **say which value is which** and check it against the original words, not just your equations. This is where x and y get swapped: if you solve for g first, make sure you do not report it as the number of hens.' },
          { t: 'example', title: 'Heads and legs', question: 'A farmyard has hens and goats. Together they have 30 heads and 84 legs. How many of each are there?', steps: [
            'Let h be the number of hens and g the number of goats.',
            'Each animal has one head: `h + g = 30`. Hens have 2 legs and goats have 4: `2h + 4g = 84`.',
            'From the first equation, `h = 30 − g`. Substitute: `2(30 − g) + 4g = 84`, so `60 + 2g = 84`, giving `2g = 24` and g = 12.',
            'Then h = 30 − 12 = 18.',
            'Check with the words: 18 + 12 = 30 heads, and 18 × 2 + 12 × 4 = 36 + 48 = 84 legs ✓.'
          ], answer: '18 hens and 12 goats' },
          { t: 'note', text: 'Elimination and substitution always give the same answer. Choose substitution when a letter is already on its own, and elimination when both equations look like `ax + by = c`.' },
          { t: 'check', q: 'Of two numbers, the larger is 7 more than the smaller, and three times the smaller plus the larger is 51. Find both numbers.', a: 'Let s be the smaller and l the larger: `l = s + 7` and `3s + l = 51`. Substitute: `3s + s + 7 = 51`, so `4s = 44` and s = 11. Then l = 18. Check: 18 − 11 = 7 ✓ and 3 × 11 + 18 = 33 + 18 = 51 ✓.' }
        ]
      },
      {
        title: 'Lecture 4: When a line meets a curve',
        summary: 'Solve a linear and a quadratic equation together by substitution, and explain why there can be two, one or no solutions.',
        blocks: [
          { t: 'p', text: 'At higher GCSE, one of the two equations can be a curve. Rearrange the linear equation to get one letter on its own, then substitute it into the curve’s equation. That gives a **quadratic**, which can have two solutions, one or none. Each x has its own partner y, so the answers come in **pairs**.' },
          { t: 'example', title: 'A line and a parabola', question: 'Solve `y = x²` and `y = 2x + 3`.', steps: [
            'Both equations say what y is, so set them equal: `x² = 2x + 3`.',
            'Rearrange to equal zero: `x² − 2x − 3 = 0`.',
            'Factorise: `(x − 3)(x + 1) = 0`, so x = 3 or x = −1.',
            'Find each y from the linear equation: x = 3 gives y = 2 × 3 + 3 = 9, and x = −1 gives y = 1.',
            'Check on the curve: 3² = 9 ✓ and (−1)² = 1 ✓.'
          ], answer: 'The line crosses the parabola at (3, 9) and (−1, 1)' },
          { t: 'p', text: 'The graph below is `y = x² − 2x − 3`, the left side of the rearranged equation. Its roots, −1 and 3, are exactly the x-values where `y = x²` and `y = 2x + 3` meet, because there the gap between the curve and the line is zero. Solving simultaneous equations and finding roots are the same job seen from two angles.' },
          { t: 'visual', v: { kind: 'graph', plot: 'parabola' } },
          { t: 'p', text: 'A line can cut a curve twice, touch it once as a **tangent**, or miss it completely. The quadratic tells you which, through its **discriminant** `b² − 4ac`: positive, zero or negative. For the line `y = 2x + c` and the curve `y = x²`, the quadratic is `x² − 2x − c = 0`, whose discriminant is `4 + 4c`. So the line crosses twice when c > −1, touches when c = −1, and misses when c < −1.' },
          { t: 'example', title: 'A line and a circle', question: 'Solve `x + y = 7` and `x² + y² = 25`.', steps: [
            'Rearrange the line: `y = 7 − x`.',
            'Substitute into the circle: `x² + (7 − x)² = 25`.',
            'Expand: `x² + 49 − 14x + x² = 25`, so `2x² − 14x + 24 = 0`. Divide by 2: `x² − 7x + 12 = 0`.',
            'Factorise: `(x − 3)(x − 4) = 0`, so x = 3 or x = 4.',
            'Use the line for y: y = 7 − 3 = 4, or y = 7 − 4 = 3. Check: 3² + 4² = 9 + 16 = 25 ✓.'
          ], answer: '(3, 4) and (4, 3)' },
          { t: 'note', text: 'Find each y from the **linear** equation. Using the circle instead gives extra values: x = 3 makes `y² = 16`, so y = 4 or −4, but only y = 4 is on the line.' },
          { t: 'p', text: 'Looking ahead: with three or more unknowns, elimination still works but gets long. University courses write the whole system as a **matrix**, which is how computers solve thousands of equations at once.' },
          { t: 'check', q: 'Does the line `y = 2x − 1` cross, touch or miss the curve `y = x²`?', a: 'Set them equal: `x² = 2x − 1`, so `x² − 2x + 1 = 0`, which is `(x − 1)² = 0`. There is only one solution, x = 1, so the line touches the curve at (1, 1): it is a tangent.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Where do the two cyclists meet?',
        field: 'travel',
        setup: 'Ashby and Brook are 60 km apart along a straight cycle route. Amira leaves Ashby at 09:00 riding towards Brook at a steady 18 km/h. Ben leaves Brook at 09:30 riding towards Ashby at a steady 12 km/h. When and where do they pass each other?',
        steps: [
          'Measure everything from Ashby and from 09:00. Let t be the time in hours after 09:00 and d the distance from Ashby in km.',
          'Amira starts at d = 0 and gains 18 km every hour: `d = 18t`.',
          'Ben starts at d = 60, but not until t = 0.5. After that he has ridden for (t − 0.5) hours, each hour bringing him 12 km closer to Ashby: `d = 60 − 12(t − 0.5) = 66 − 12t`.',
          'They meet when they are at the same place at the same time, so both equations hold: `18t = 66 − 12t`, giving `30t = 66` and t = 2.2 hours.',
          '0.2 hours is 0.2 × 60 = 12 minutes, so they meet at 11:12. Amira is then 18 × 2.2 = 39.6 km from Ashby.',
          'Check with Ben: he has ridden 2.2 − 0.5 = 1.7 hours, covering 12 × 1.7 = 20.4 km from Brook, which is 60 − 20.4 = 39.6 km from Ashby ✓.'
        ],
        result: 'They pass each other at 11:12, 39.6 km from Ashby and 20.4 km from Brook.',
        insight: 'On a distance–time graph each rider is a straight line, and the meeting is where the lines cross. The classic mistake is to forget Ben’s late start and write `d = 60 − 12t`. That gives t = 2 hours and a meeting point 36 km from Ashby: 12 minutes early and 3.6 km out. Checking the answer against both riders, not just one, is what catches it.'
      },
      {
        title: 'Mixing salt solutions for a practical',
        field: 'science',
        setup: 'A school science technician needs 500 ml of a 16% salt solution for a class practical. The store cupboard has bottles of 10% and 25% solution, where 10% means 10 g of salt in every 100 ml. How much of each should be mixed?',
        steps: [
          'Let a be the volume of 10% solution and b the volume of 25% solution, both in ml.',
          'Volume fact: `a + b = 500`.',
          'Salt fact: 500 ml at 16% contains 0.16 × 500 = 80 g of salt. The 10% solution supplies 0.10a grams and the 25% solution 0.25b grams, so `0.10a + 0.25b = 80`.',
          'Multiply the salt equation by 10 to clear the decimals: `a + 2.5b = 800`.',
          'Subtract the volume equation: `(a + 2.5b) − (a + b) = 800 − 500`, so `1.5b = 300` and b = 200 ml.',
          'Then a = 500 − 200 = 300 ml.',
          'Check the salt: 0.10 × 300 + 0.25 × 200 = 30 + 50 = 80 g in 500 ml, which is 16% ✓.'
        ],
        result: 'Mix 300 ml of the 10% solution with 200 ml of the 25% solution.',
        insight: 'A tempting shortcut is to average the strengths: (10 + 25) ÷ 2 = 17.5%. That only works when the volumes are equal. Here 16% is closer to 10% than to 25%, so more of the weaker solution is needed. In fact the volumes 300 : 200 = 3 : 2 match the gaps 25 − 16 = 9 and 16 − 10 = 6 the other way round. Chemists, cooks and anyone diluting squash meet the same pair of equations: one for the total amount and one for the total of the ingredient.'
      },
      {
        title: 'The missing split on a training watch',
        field: 'sport',
        setup: 'A triathlete does a “brick” session: a bike ride straight into a run. Her watch failed to record the split, but it logged 2.5 hours in total and 61.5 km in total. She knows she rode at a steady 30 km/h and ran at 12 km/h. How long did she spend on each?',
        steps: [
          'Let c be the cycling time and r the running time, both in hours.',
          'Time fact: `c + r = 2.5`.',
          'Distance fact: distance = speed × time for each part, so `30c + 12r = 61.5`.',
          'Multiply the time equation by 12: `12c + 12r = 30`.',
          'Subtract it from the distance equation: `18c = 31.5`, so c = 1.75 hours.',
          'Then r = 2.5 − 1.75 = 0.75 hours.',
          'Convert: 1.75 h is 1 h 45 min on the bike and 0.75 h is 45 min running. Check the distance: 30 × 1.75 + 12 × 0.75 = 52.5 + 9 = 61.5 km ✓.'
        ],
        result: 'She cycled for 1 hour 45 minutes (52.5 km) and ran for 45 minutes (9 km).',
        insight: 'The time equation alone allows any split, and so does the distance equation: only together do they fix the answer. A common slip is writing the distance equation as `12c + 30r = 61.5`, pairing each speed with the wrong activity. That gives 0.75 h cycling and 1.75 h running, and checking against the words exposes it at once: 0.75 h at 30 km/h plus 1.75 h at 12 km/h is 22.5 + 21 = 43.5 km, not 61.5 km. Defining c and r in words, with units, before writing any equation prevents the swap.'
      },
      {
        title: 'Planning a workshop’s week',
        field: 'economics',
        setup: 'A community woodwork workshop is making chairs and tables for a new village hall. Each week it has 100 labour hours and 60 metres of timber. A chair takes 2 hours and 1 m of timber; a table takes 4 hours and 3 m. The organisers want a weekly plan that uses all the hours and all the timber, leaving nothing idle.',
        steps: [
          'Let c be the number of chairs and t the number of tables made in a week.',
          'Labour: `2c + 4t = 100`. Timber: `c + 3t = 60`.',
          'Multiply the timber equation by 2: `2c + 6t = 120`.',
          'Subtract the labour equation: `(2c + 6t) − (2c + 4t) = 120 − 100`, so `2t = 20` and t = 10.',
          'Substitute into the timber equation: `c + 30 = 60`, so c = 30.',
          'Check both resources: labour 2 × 30 + 4 × 10 = 60 + 40 = 100 hours ✓; timber 30 + 3 × 10 = 60 m ✓.',
          'Compare another plan. If the hall asked for 12 tables, timber gives c + 36 = 60, so c = 24, and the labour used is 2 × 24 + 4 × 12 = 96 hours: 4 hours would be left idle.'
        ],
        result: 'Making 30 chairs and 10 tables a week uses exactly 100 labour hours and 60 m of timber.',
        insight: 'Each limited resource gives one equation, and the plan that uses every resource fully is where the two lines cross. Economists call each line a **constraint**. Any other plan leaves something unused, as the 12-table plan shows. With more products and more resources this grows into linear programming and constrained optimisation, which are built on exactly this idea.'
      }
    ],
    python: {
      intro: 'Python is a good partner for simultaneous equations. It can list the solutions of each equation, solve any pair exactly using the `fractions` module, and draw both lines so you can see where they cross. Every example finishes the way you should on paper: by checking the answer in both equations.',
      examples: [
        {
          title: 'One equation, a whole line of answers',
          explain: [
            'Each list holds pairs `(x, y)` that fit one equation on its own. For `x + y = 10` the partner of x is `10 - x`; for `x - y = 2` it is `x - 2`.',
            'The list comprehension `[p for p in first if p in second]` keeps only the pairs that appear in both lists: the crossing point of the two lines.',
            'The second loop uses the heads equation to link hens to goats, then tests every possibility against the legs equation. Searching like this only works when the answers are whole numbers in a small range, which is why the algebra methods matter.'
          ],
          code: `# Whole-number pairs that fit each clue on its own
first = []     # x + y = 10
second = []    # x - y = 2
for x in range(0, 11):
    first.append((x, 10 - x))
    second.append((x, x - 2))

print('x + y = 10:', first[:5], '...')
print('x - y = 2: ', second[:5], '...')

both = [p for p in first if p in second]
print('in both lists:', both)
print()

# Hens and goats: 30 heads, 84 legs
for goats in range(0, 31):
    hens = 30 - goats              # the heads equation
    legs = 2 * hens + 4 * goats    # the legs equation
    if legs == 84:
        print(f'{hens} hens and {goats} goats: {hens + goats} heads, '
              f'{legs} legs')`,
          output: `x + y = 10: [(0, 10), (1, 9), (2, 8), (3, 7), (4, 6)] ...
x - y = 2:  [(0, -2), (1, -1), (2, 0), (3, 1), (4, 2)] ...
in both lists: [(6, 4)]

18 hens and 12 goats: 30 heads, 84 legs`,
          tryThis: [
            'Change the second clue to `x - y = 3` (partner `x - 3`). Why does the list of pairs in both now come out empty, even though the lines still cross?',
            'Change the farmyard to 35 heads and 100 legs and predict the answer before you run it.',
            'Try 30 heads and 85 legs. Why can no farmyard have that many legs?'
          ]
        },
        {
          title: 'An exact solver for any pair',
          explain: [
            'Doing elimination once with letters instead of numbers gives a formula. Multiply the first equation by `b2` and the second by `b1`, subtract, and the y terms vanish: `(a1*b2 - a2*b1) * x = c1*b2 - c2*b1`.',
            'The number `d = a1*b2 - a2*b1` is zero exactly when the two lines have the same gradient, so the function returns `None` for parallel lines instead of dividing by zero.',
            '`Fraction` keeps answers exact, so 19/2 stays 19/2 rather than becoming a rounded decimal. That makes the final check, both equations true, completely reliable.'
          ],
          code: `from fractions import Fraction

def solve(a1, b1, c1, a2, b2, c2):
    """Solve a1*x + b1*y = c1 and a2*x + b2*y = c2 exactly."""
    d = a1 * b2 - a2 * b1          # 0 means same gradient
    if d == 0:
        return None
    x = Fraction(c1 * b2 - c2 * b1, d)
    y = Fraction(a1 * c2 - a2 * c1, d)
    return x, y

def eq(a, b, c):
    sign = '-' if b < 0 else '+'
    return f'{a}x {sign} {abs(b)}y = {c}'

systems = [(3, 2, 16, 5, -2, 8), (3, 4, 18, 2, 3, 13),
           (2, 5, 1, 3, -2, 11), (1, 1, 10, 3, 5, 31),
           (2, 1, 1, 4, 2, 10)]

for a1, b1, c1, a2, b2, c2 in systems:
    print(eq(a1, b1, c1), ' and ', eq(a2, b2, c2))
    answer = solve(a1, b1, c1, a2, b2, c2)
    if answer is None:
        print('   parallel lines: no single solution')
        continue
    x, y = answer
    ok = a1 * x + b1 * y == c1 and a2 * x + b2 * y == c2
    print(f'   x = {x}, y = {y}   true in both: {ok}')`,
          output: `3x + 2y = 16  and  5x - 2y = 8
   x = 3, y = 7/2   true in both: True
3x + 4y = 18  and  2x + 3y = 13
   x = 2, y = 3   true in both: True
2x + 5y = 1  and  3x - 2y = 11
   x = 3, y = -1   true in both: True
1x + 1y = 10  and  3x + 5y = 31
   x = 19/2, y = 1/2   true in both: True
2x + 1y = 1  and  4x + 2y = 10
   parallel lines: no single solution`,
          tryThis: [
            'Add the workshop equations `(2, 4, 100, 1, 3, 60)` to `systems` and check you get 30 chairs and 10 tables.',
            'Add `(1, 1, 10, 2, 2, 20)`. The solver says “parallel”, but the lines are actually the same line. Change the message so it can tell the two cases apart (hint: check whether `a1*c2 - a2*c1` is also 0).',
            'Improve `eq` so it writes `x + y = 10` instead of `1x + 1y = 10`.'
          ]
        },
        {
          title: 'Seeing the crossing point',
          explain: [
            'Each cyclist’s distance from Ashby is a function of time, written as a Python function. Ben’s line only starts at `t = 0.5`, so his list of times is filtered with `if t >= 0.5`.',
            'The meeting time comes from setting the two expressions equal, exactly as on paper: `18t = 66 - 12t` gives `t = 66 / 30`.',
            '`plot` draws each line and `scatter` marks the crossing point. The time is turned into a clock reading with whole-number division `//` and remainder `%`.'
          ],
          code: `from bedrock import plot, scatter, show

def amira(t):
    return 18 * t          # leaves Ashby at 09:00

def ben(t):
    return 66 - 12 * t     # leaves Brook (60 km) at 09:30, t = 0.5

ts = [i / 10 for i in range(0, 34)]          # 0 to 3.3 hours
plot(ts, [amira(t) for t in ts], label='Amira: d = 18t')
late = [t for t in ts if t >= 0.5]
plot(late, [ben(t) for t in late], label='Ben: d = 66 - 12t')

# Both equations true at once: 18t = 66 - 12t, so 30t = 66
t = 66 / 30
d = amira(t)
print(f'They meet {t:.1f} hours after 09:00, {d:.1f} km from Ashby')
print(f'Check with Ben: {ben(t):.1f} km from Ashby')
mins = round(t * 60)
print(f'Clock time: {9 + mins // 60:02d}:{mins % 60:02d}')

scatter([t], [d], label='meeting point')
show(title='Two cyclists on one route', xlabel='hours after 09:00',
     ylabel='km from Ashby')`,
          output: `They meet 2.2 hours after 09:00, 39.6 km from Ashby
Check with Ben: 39.6 km from Ashby
Clock time: 11:12`,
          tryThis: [
            'Make Ben leave at 09:00 instead: his function becomes `60 - 12 * t`. Update the solving line and see how much earlier they meet.',
            'Give Ben a speed of 18 km/h (so `ben` is `69 - 18 * t`). They ride equally fast, so why is the meeting point not halfway?',
            'Plot the gap `ben(t) - amira(t)` instead. Where does that line cross zero, and why?'
          ]
        }
      ]
    }
  },

  trig: {
    lectures: [
      {
        title: 'Lecture 1: Same angle, same shape',
        summary: 'Label the hypotenuse, opposite and adjacent sides from a given angle, and explain why each angle has its own fixed side ratios.',
        blocks: [
          { t: 'p', text: 'Pythagoras’ theorem links the three sides of a right-angled triangle, but it says nothing about the angles. Trigonometry fills that gap, and it starts from one observation: **if two right-angled triangles share another angle, they are the same shape**. Their angles must all match, because the angles of a triangle add up to 180°: 90°, θ and 90° − θ. Triangles with matching angles are **similar**, so one is just a scaled copy of the other.' },
          { t: 'p', text: 'Scaling multiplies every side by the same factor, so the **ratio** of any two sides does not change. Draw a right-angled triangle with a 30° angle and a hypotenuse of 6 cm, and the side opposite the 30° measures 3 cm. Draw another with a hypotenuse of 10 cm and that side measures 5 cm. In both, the opposite side is exactly half the hypotenuse. That ratio belongs to the angle, not to any particular triangle.' },
          { t: 'visual', v: { kind: 'triangle', a: 'opp', b: 'adj', c: 'hyp', angle: 'θ' } },
          { t: 'p', text: 'To talk about these ratios, name the sides **from the angle you are using**, marked θ. The **hypotenuse** (hyp) is the longest side, opposite the right angle; it never changes. The **opposite** side (opp) is across from θ and does not touch it. The **adjacent** side (adj) is the other side that touches θ. Move to the other acute angle and the hypotenuse stays put, but opposite and adjacent swap.' },
          { t: 'p', text: 'The three ratios have names: `sin θ = opp ÷ hyp`, `cos θ = adj ÷ hyp` and `tan θ = opp ÷ adj`. The memory aid **SOH CAH TOA** packs them together: Sine is Opposite over Hypotenuse, Cosine is Adjacent over Hypotenuse, Tangent is Opposite over Adjacent.' },
          { t: 'example', title: 'Ratios from a 5, 12, 13 triangle', question: 'A right-angled triangle has sides 5 cm, 12 cm and 13 cm. θ is the angle between the 12 cm side and the 13 cm side. Write down sin θ, cos θ and tan θ.', steps: [
            'The hypotenuse is the longest side, 13 cm. Pythagoras confirms the right angle: 5² + 12² = 25 + 144 = 169 = 13² ✓.',
            'The 12 cm side touches θ and is not the hypotenuse, so it is adjacent. The 5 cm side is across from θ, so it is opposite.',
            '`sin θ = 5 ÷ 13 ≈ 0.385`, `cos θ = 12 ÷ 13 ≈ 0.923` and `tan θ = 5 ÷ 12 ≈ 0.417`.',
            'Any triangle with this angle gives the same three numbers. Doubling every side to 10, 24 and 26 gives sin θ = 10 ÷ 26, which is 5 ÷ 13 again.'
          ], answer: 'sin θ = 5/13, cos θ = 12/13, tan θ = 5/12' },
          { t: 'check', q: 'In the same 5, 12, 13 triangle, let φ be the other acute angle. What are sin φ and tan φ?', a: 'From φ, the 12 cm side is opposite and the 5 cm side is adjacent. So sin φ = 12 ÷ 13 ≈ 0.923 and tan φ = 12 ÷ 5 = 2.4. Notice that sin φ equals cos θ: the two angles add up to 90°, and each one’s opposite side is the other’s adjacent.' }
        ]
      },
      {
        title: 'Lecture 2: Finding a missing side',
        summary: 'Choose the right ratio for the sides you know and need, and rearrange it correctly whether the unknown is on the top or the bottom.',
        blocks: [
          { t: 'p', text: 'Your calculator knows the ratios for every angle. Press sin 35 and it gives 0.5736, meaning that in any right-angled triangle with a 35° angle, the opposite side is 0.5736 times the hypotenuse. To use this, follow the same three steps every time. **Label** the sides from the given angle. **Pick** the ratio that uses the side you know and the side you want, ignoring the third. **Rearrange** and calculate.' },
          { t: 'note', text: 'Check that your calculator is in degrees: sin 30 should give 0.5. In radians mode the same keys answer a question about a completely different angle.' },
          { t: 'example', title: 'Unknown on top', question: 'A 6 m ladder leans against a wall, making an angle of 72° with the level ground. How high up the wall does it reach?', steps: [
            'Label from the 72° angle at the foot of the ladder: the ladder is the hypotenuse (6 m), the height h up the wall is opposite, and the gap along the ground is adjacent.',
            'We know hyp and want opp: that is SOH, so `sin 72° = h ÷ 6`.',
            'Multiply both sides by 6: `h = 6 × sin 72° = 6 × 0.9511 ≈ 5.71`.'
          ], answer: 'About 5.71 m up the wall' },
          { t: 'p', text: 'When the unknown is on the **bottom** of the ratio, there is one more step. From `sin θ = opp ÷ hyp`, multiply by hyp to get `hyp × sin θ = opp`, then divide by sin θ: `hyp = opp ÷ sin θ`. Many mistakes come from writing `opp = hyp ÷ sin θ` or `hyp = opp × sin θ`. A sense check catches them: for an acute angle, sin θ and cos θ are less than 1, so the hypotenuse must come out **longer** than the other sides.' },
          { t: 'visual', v: { kind: 'triangle', a: '25 m', b: 'adj', c: 'L', angle: '40°' } },
          { t: 'example', title: 'Unknown on the bottom', question: 'A kite string makes an angle of 40° with the horizontal, and the kite flies 25 m above the hand holding it. How long is the string, if it is pulled straight?', steps: [
            'Label from 40°: the string is the hypotenuse L (unknown) and the 25 m height is opposite.',
            'We know opp and want hyp: SOH, so `sin 40° = 25 ÷ L`.',
            'Multiply both sides by L: `L × sin 40° = 25`. Divide by sin 40°: `L = 25 ÷ sin 40° = 25 ÷ 0.6428 ≈ 38.9`.',
            'Sense check: the string, the hypotenuse, is longer than the 25 m height ✓.'
          ], answer: 'About 38.9 m of string' },
          { t: 'p', text: 'If you are unsure which ratio to use, write down the two sides involved. Opp and hyp: sin. Adj and hyp: cos. Opp and adj: tan. The wrong ratio still produces a number, so this choice is where most marks are lost.' },
          { t: 'check', q: 'A ramp makes an angle of 8° with the ground and runs 3.2 m along the ground. How high does it rise?', a: 'From the 8° angle, the 3.2 m along the ground is adjacent and the rise is opposite, so use tan: rise = 3.2 × tan 8° = 3.2 × 0.1405 ≈ 0.45 m.' }
        ]
      },
      {
        title: 'Lecture 3: Finding an angle',
        summary: 'Use sin⁻¹, cos⁻¹ and tan⁻¹ to find an angle from two sides, and connect the gradient of a slope to its angle.',
        blocks: [
          { t: 'p', text: 'Sometimes you know two sides and want the angle. The ratio of the sides is easy to work out, so the question becomes: **which angle has this ratio?** The inverse functions answer it. `sin⁻¹(0.5) = 30°` means “the angle whose sine is 0.5 is 30°”. The little −1 is not a power: sin⁻¹ x does not mean 1 ÷ sin x. It means “undo sin”, in the same way that a square root undoes squaring.' },
          { t: 'visual', v: { kind: 'triangle', a: 'rise', b: 'run', c: 'slope', angle: 'θ' } },
          { t: 'example', title: 'An angle from two sides', question: 'A straight path climbs 45 m in height over a horizontal distance of 300 m. What angle does it make with the horizontal?', steps: [
            'The 45 m rise is opposite the angle and the 300 m is adjacent, so use tan.',
            '`tan θ = 45 ÷ 300 = 0.15`.',
            '`θ = tan⁻¹(0.15) ≈ 8.53°`.'
          ], answer: 'About 8.5°' },
          { t: 'p', text: 'Notice that `45 ÷ 300` is the **gradient** of the path, rise over run, exactly as in linear graphs. So **tan θ is the gradient** of a line that makes an angle θ with the horizontal, and a gradient of 1 is 45°. UK road signs give steepness as a percentage: a 15% hill rises 15 m for every 100 m across, so its angle is tan⁻¹(0.15) ≈ 8.5°, the same as the path. Hills that sound dramatic are usually fairly small angles.' },
          { t: 'p', text: 'To choose the inverse, label the sides as before: opp and hyp means sin⁻¹, adj and hyp means cos⁻¹, opp and adj means tan⁻¹. Once you have one acute angle, the other is 90° minus it, because the three angles add up to 180°.' },
          { t: 'example', title: 'Every angle and side of a triangle', question: 'A right-angled triangle has a hypotenuse of 10 cm and one shorter side of 6 cm. Find both acute angles and the third side.', steps: [
            'Let θ be the angle between the 6 cm side and the hypotenuse. Then 6 cm is adjacent: `cos θ = 6 ÷ 10 = 0.6`.',
            '`θ = cos⁻¹(0.6) ≈ 53.13°`.',
            'The other acute angle is 90° − 53.13° = 36.87°.',
            'Third side by Pythagoras: `√(10² − 6²) = √64 = 8` cm.',
            'Check with a different ratio: `tan θ = 8 ÷ 6 ≈ 1.333`, and tan⁻¹(1.333…) ≈ 53.13° ✓.'
          ], answer: 'The angles are about 53.1° and 36.9°, and the third side is 8 cm' },
          { t: 'note', text: 'Keep the full calculator value of a ratio and round only the final angle. Rounding the ratio first can shift the angle noticeably.' },
          { t: 'check', q: 'A 5 m ladder reaches 4.6 m up a wall. What angle does it make with the ground? Ladder safety guidance suggests about 75°: is this ladder set up safely?', a: 'The ladder is the hypotenuse and the height is opposite, so `sin θ = 4.6 ÷ 5 = 0.92` and `θ = sin⁻¹(0.92) ≈ 66.9°`. That is well below 75°, so the foot is too far from the wall and the ladder is more likely to slip.' }
        ]
      },
      {
        title: 'Lecture 4: Exact values, and what comes next',
        summary: 'Derive the exact values of sin, cos and tan for 30°, 45° and 60°, and use Pythagoras to show that sin²θ + cos²θ = 1.',
        blocks: [
          { t: 'p', text: 'Most angles have ratios that are long decimals, but three special angles have **exact values** that come straight from two simple shapes. GCSE expects you to know them, and it is far easier to rebuild them from the shapes than to memorise a table.' },
          { t: 'p', text: 'For 45°, take a square with sides of 1 and cut it along a diagonal. Each half is a right-angled triangle with two 45° angles and two sides of 1. By Pythagoras the diagonal is `√(1² + 1²) = √2`. So `sin 45° = cos 45° = 1/√2 = √2/2 ≈ 0.707`, and `tan 45° = 1 ÷ 1 = 1`.' },
          { t: 'p', text: 'For 30° and 60°, take an equilateral triangle with sides of 2 and cut it down the middle. Each half has angles of 30°, 60° and 90°, a hypotenuse of 2 and a short side of 1. Its height is `√(2² − 1²) = √3`. The side opposite the 30° angle is 1, and the side opposite the 60° angle is √3.' },
          { t: 'visual', v: { kind: 'triangle', a: '1', b: '√3', c: '2', angle: '30°' } },
          { t: 'example', title: 'Reading exact values from the half triangle', question: 'Use the half equilateral triangle to find sin 30°, cos 30° and tan 60° exactly.', steps: [
            'From the 30° angle: opposite = 1, adjacent = √3, hypotenuse = 2.',
            '`sin 30° = 1/2` and `cos 30° = √3/2 ≈ 0.866`.',
            'From the 60° angle the two shorter sides swap roles: opposite = √3 and adjacent = 1, so `tan 60° = √3 ÷ 1 = √3 ≈ 1.732`.'
          ], answer: 'sin 30° = 1/2, cos 30° = √3/2, tan 60° = √3' },
          { t: 'p', text: 'Two facts hold for every angle. First, `sin θ ÷ cos θ = (opp ÷ hyp) ÷ (adj ÷ hyp) = opp ÷ adj`, so `tan θ = sin θ ÷ cos θ`. Second, Pythagoras says `opp² + adj² = hyp²`. Divide every term by hyp² and you get `(sin θ)² + (cos θ)² = 1`, usually written `sin²θ + cos²θ = 1`. Check with 30°: (1/2)² + (√3/2)² = 1/4 + 3/4 = 1 ✓.' },
          { t: 'note', text: 'For acute angles, sin θ and cos θ always lie between 0 and 1, because the hypotenuse is the longest side. But tan θ can be as large as you like: as θ approaches 90°, the adjacent side shrinks towards zero and tan θ grows without limit.' },
          { t: 'p', text: 'Where this leads: the **sine rule** and **cosine rule** extend trigonometry to triangles with no right angle. A-level defines sin and cos for any angle using a point moving round a circle, measures angles in **radians**, and uses sine curves for waves, tides and anything that repeats. Vectors use the same ratios to split a force or a velocity into horizontal and vertical parts.' },
          { t: 'check', q: 'Without a calculator, find the exact height of an equilateral triangle with sides of 8 cm, and use it to confirm that sin 60° = √3/2.', a: 'Half the base is 4 cm, so the height is `√(8² − 4²) = √48 = 4√3 ≈ 6.93` cm. From a 60° base angle, the height is opposite and the 8 cm side is the hypotenuse, so sin 60° = 4√3 ÷ 8 = √3/2 ✓.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'How tall is the oak?',
        field: 'nature',
        setup: 'A class wants the height of an oak tree on the school field without climbing it. One student stands 25.0 m from the base of the trunk on level ground and uses a clinometer, a protractor with a weighted string, to measure the angle of elevation to the top: 38°. Her eyes are 1.55 m above the ground.',
        steps: [
          'Draw the right-angled triangle from her eye. The horizontal line from her eye to the trunk is 25.0 m (adjacent), and the height of the tree above eye level is opposite the 38° angle.',
          'Opposite and adjacent means tan: `tan 38° = h ÷ 25.0`.',
          'So `h = 25.0 × tan 38° = 25.0 × 0.7813 ≈ 19.53` m above eye level.',
          'Add her eye height: 19.53 + 1.55 = 21.08 m.',
          'Test the sensitivity: if the clinometer were misread as 39°, the height above eye level would be 25.0 × tan 39° ≈ 20.24 m, about 0.71 m more. One degree matters.'
        ],
        result: 'The oak is about 21 m tall. Given how precisely a clinometer can be read, “21 m, give or take a metre” is an honest answer.',
        insight: 'The most common mistake is forgetting the eye height: the triangle starts at the eye, not the ground, so leaving it out under-reads by 1.55 m. The angle reading is the other weak point. The error caused by a one-degree slip is smallest when the angle is near 45°, which means standing about as far from the trunk as the top of the tree is above your eyes. That is why surveyors choose their spot carefully and take several readings.'
      },
      {
        title: 'Flying the 3° glide path',
        field: 'travel',
        setup: 'Most airliners approach a runway along a glide path that slopes at 3° to the horizontal, guided by radio beams and lights beside the runway. A pilot wants to know how high the aircraft should be at 10 km, 5 km and 2 km from the touchdown point (measured along the ground), and how fast it must descend at an approach ground speed of 70 m/s, which is about 250 km/h.',
        steps: [
          'Height is opposite the 3° angle and ground distance is adjacent, so `height = distance × tan 3°`, with tan 3° ≈ 0.05241.',
          'At 10 km: 10 000 × 0.05241 ≈ 524 m. At 5 km: about 262 m. At 2 km: about 105 m.',
          'In one second the aircraft moves 70 m over the ground, so it must lose 70 × tan 3° ≈ 3.67 m of height to stay on the path.',
          'That is a descent rate of about 3.67 m/s, or 3.67 × 60 ≈ 220 m per minute.',
          'The distance flown along the slope from 10 km out is the hypotenuse: 10 000 ÷ cos 3° ≈ 10 014 m, only about 14 m more than the ground distance.'
        ],
        result: 'On a 3° approach the aircraft should be about 524 m up at 10 km, 262 m at 5 km and 105 m at 2 km, descending at roughly 3.7 m/s.',
        insight: 'Because tan 3° is a fixed ratio, height is directly proportional to distance: halve the distance and you halve the height. That gives a handy rule of thumb of about 52 m of height for every kilometre from touchdown. The tiny difference between slope distance and ground distance shows a useful fact for small angles: cos θ is very close to 1, so the hypotenuse and the adjacent side are almost equal.'
      },
      {
        title: 'Designing an access ramp',
        field: 'engineering',
        setup: 'A community centre has a doorway 0.50 m above the path and needs a wheelchair ramp. UK building guidance links the steepest allowed gradient to the length of the ramp: the longer the ramp, the gentler it must be, down to 1 : 20 for a run of 10 m. A gradient of 1 : 20 means 1 m up for every 20 m along. The engineer needs the angle, the length of ground the ramp covers and the length of its sloping surface.',
        steps: [
          'A gradient of 1 : 20 means rise ÷ run = 1 ÷ 20 = 0.05. The rise is opposite the angle and the run is adjacent, so `tan θ = 0.05`.',
          '`θ = tan⁻¹(0.05) ≈ 2.86°`, a very gentle slope.',
          'Run along the ground: rise ÷ tan θ = 0.50 ÷ 0.05 = 10.0 m, which is within the 10 m allowed at this gradient.',
          'Sloping surface (the hypotenuse): 0.50 ÷ sin 2.86° ≈ 10.01 m. Pythagoras agrees: `√(10.0² + 0.50²) = √100.25 ≈ 10.01` m.',
          'For comparison, a 1 : 12 slope has angle tan⁻¹(1 ÷ 12) ≈ 4.76° and would need only 0.50 × 12 = 6.0 m of ground, but the guidance only allows that steepness for much shorter ramps.'
        ],
        result: 'The ramp slopes at about 2.9°, covers 10 m of ground and has a surface about 10.01 m long.',
        insight: 'A gradient such as 1 : 20 is a tangent, not an angle: it is 2.86°, not one twentieth of 90°. Small angle changes make a big practical difference, since going from 4.76° to 2.86° adds 4 m to the ramp. And at such small angles the sloping surface is only about 1.25 cm longer than the run, so builders can often treat the two as equal.'
      },
      {
        title: 'Measuring the Earth with a stick',
        field: 'science',
        setup: 'Around 240 BC, the scholar Eratosthenes learned that at noon on midsummer’s day the Sun was directly overhead at Syene in southern Egypt, so upright objects there cast no shadow. At the same moment in Alexandria, roughly 800 km to the north, a vertical stick did cast a short shadow. Suppose a 1.000 m stick casts a shadow 0.126 m long. What does that say about the size of the Earth?',
        steps: [
          'The stick, its shadow and the Sun’s ray past the tip of the stick form a right-angled triangle. For the angle θ between the ray and the stick, the shadow is opposite and the stick is adjacent.',
          '`tan θ = 0.126 ÷ 1.000 = 0.126`, so `θ = tan⁻¹(0.126) ≈ 7.18°`.',
          'The Sun is so far away that its rays arrive parallel. The stick points to the centre of the Earth, and so does the line straight down at Syene. Those two lines meet at the centre at the same angle θ (alternate angles between parallel lines).',
          'So the arc from Syene to Alexandria is 7.18° out of a full 360°, about 1/50 of the way round the Earth (360 ÷ 7.18 ≈ 50.1).',
          'Circumference ≈ 800 km × 360 ÷ 7.18 ≈ 40 100 km.'
        ],
        result: 'The estimate gives a circumference of about 40 100 km, remarkably close to the modern value of about 40 000 km measured around the poles.',
        insight: 'One measured ratio and one known distance were enough to estimate the size of the planet, more than 1700 years before anyone sailed round it. The method rests on assumptions worth questioning: that the Sun’s rays are parallel (very nearly true) and that the two cities lie on the same north–south line (only roughly true). The weakest number is the distance between the cities, a reminder that a calculation is only as good as its least accurate measurement.'
      }
    ],
    python: {
      intro: 'Python’s `math` module has `math.sin`, `math.cos` and `math.tan`, and the inverses `math.asin`, `math.acos` and `math.atan`. They all work in **radians**, not degrees, so `math.radians(30)` converts 30° before you use it and `math.degrees` converts an answer back. Forgetting this is the computer version of leaving a calculator in the wrong mode.',
      examples: [
        {
          title: 'The ratio belongs to the angle',
          explain: [
            'The loop scales a 3, 4, 5 triangle by different factors `k`. `math.hypot(opp, adj)` is Pythagoras: it returns `√(opp² + adj²)`.',
            'Every size prints the same three ratios, because the triangles are similar. That is why sin, cos and tan can depend on the angle alone.',
            '`math.atan(3 / 4)` finds the angle whose tangent is 0.75, in radians, and `math.degrees` turns it into 36.87°. The last two lines show what goes wrong if you hand a number of degrees straight to `math.sin`.'
          ],
          code: `import math

# A 3-4-5 triangle scaled up and down: same angle, same shape
for k in [0.5, 1, 2, 7.3]:
    opp, adj = 3 * k, 4 * k
    hyp = math.hypot(opp, adj)          # Pythagoras
    print(f'sides {opp:5.2f} {adj:5.2f} {hyp:5.2f}:  '
          f'sin {opp / hyp:.3f}  cos {adj / hyp:.3f}  tan {opp / adj:.3f}')

angle = math.degrees(math.atan(3 / 4))
print(f'The angle is {angle:.2f} degrees')
t = math.radians(angle)
print(f'sin {math.sin(t):.3f}  cos {math.cos(t):.3f}  tan {math.tan(t):.3f}')
print()
print(f'math.sin(30)               = {math.sin(30):.4f}   (30 radians!)')
print(f'math.sin(math.radians(30)) = {math.sin(math.radians(30)):.4f}')`,
          output: `sides  1.50  2.00  2.50:  sin 0.600  cos 0.800  tan 0.750
sides  3.00  4.00  5.00:  sin 0.600  cos 0.800  tan 0.750
sides  6.00  8.00 10.00:  sin 0.600  cos 0.800  tan 0.750
sides 21.90 29.20 36.50:  sin 0.600  cos 0.800  tan 0.750
The angle is 36.87 degrees
sin 0.600  cos 0.800  tan 0.750

math.sin(30)               = -0.9880   (30 radians!)
math.sin(math.radians(30)) = 0.5000`,
          tryThis: [
            'Use a 5, 12, 13 triangle instead (`opp, adj = 5 * k, 12 * k`) and check the ratios against Lecture 1.',
            'Print `math.sin(t)**2 + math.cos(t)**2` for a few different angles. What do you always get, and why?',
            'One radian is about 57.3°. Print `math.degrees(1)` to check, then explain why `math.sin(30)` came out negative.'
          ]
        },
        {
          title: 'A SOH CAH TOA solver',
          explain: [
            'The dictionary `ratio` stores the three definitions: the key `(\'opp\', \'hyp\')` means opp ÷ hyp, which is sin θ, and so on.',
            'If the side you want is on top of a stored ratio, multiply: opp = hyp × sin θ. Otherwise it must be on the bottom, so divide: hyp = opp ÷ sin θ. That one `if` handles both rearrangements, the step people most often get upside down.',
            'Angles from two sides use the inverse functions `math.atan` and `math.asin`, converted back to degrees.'
          ],
          code: `import math

def side(angle, have, known, want):
    """Find side 'want' from side 'have' of length known.
    Sides are 'opp', 'adj' or 'hyp', named from the angle."""
    t = math.radians(angle)
    ratio = {('opp', 'hyp'): math.sin(t),     # SOH
             ('adj', 'hyp'): math.cos(t),     # CAH
             ('opp', 'adj'): math.tan(t)}     # TOA
    if (want, have) in ratio:        # unknown on top: multiply
        return known * ratio[(want, have)]
    return known / ratio[(have, want)]   # unknown on the bottom: divide

print(f'Ladder reaches {side(72, "hyp", 6, "opp"):.2f} m up the wall')
print(f'Kite string is {side(40, "opp", 25, "hyp"):.1f} m long')
print(f'Ramp rises {side(8, "adj", 3.2, "opp"):.2f} m')
tree = side(38, 'adj', 25.0, 'opp') + 1.55      # add eye height
print(f'Tree is {tree:.2f} m tall')

# Angles from two sides use the inverse functions
print(f'Path angle: {math.degrees(math.atan(45 / 300)):.2f} degrees')
print(f'Ladder angle: {math.degrees(math.asin(4.6 / 5)):.1f} degrees')`,
          output: `Ladder reaches 5.71 m up the wall
Kite string is 38.9 m long
Ramp rises 0.45 m
Tree is 21.08 m tall
Path angle: 8.53 degrees
Ladder angle: 66.9 degrees`,
          tryThis: [
            'Use the solver for the glide path: how high should the aircraft be 7.5 km from touchdown on a 3° slope?',
            'Find the gap at the foot of the ladder with `side(72, "hyp", 6, "adj")`, then check all three sides with Pythagoras.',
            'Write a function `angle(opp=None, adj=None, hyp=None)` that picks `asin`, `acos` or `atan` depending on which two sides are given.'
          ]
        },
        {
          title: 'Shadows and the height of a building',
          explain: [
            'A pole of height 2 m and its shadow form a right-angled triangle. The Sun’s elevation is the angle at the tip of the shadow, so `shadow = pole / tan(elevation)`.',
            'The list comprehension works out the shadow for every elevation from 10° to 80°, and `plot` draws the curve. The shadow is very long when the Sun is low and equals the pole’s height at 45°, where tan θ = 1.',
            'For the building, the angle is found from the pole and then used again. The angle cancels out: the height is just 30 × 2 ÷ 2.5, which is the similar triangles idea from Lecture 1.'
          ],
          code: `import math
from bedrock import plot, show

pole = 2.0                                   # metres
angles = list(range(10, 81, 2))              # Sun elevation in degrees
shadows = [pole / math.tan(math.radians(a)) for a in angles]

for a, s in zip(angles, shadows):
    if a % 10 == 0:
        print(f'Sun at {a} degrees: shadow {s:5.2f} m')

# At the same moment a building's shadow is 30 m and the pole's 2.5 m
sun = math.degrees(math.atan(pole / 2.5))
height = 30.0 * math.tan(math.radians(sun))
print(f'Sun elevation {sun:.1f} degrees, so the building is '
      f'{height:.1f} m tall')

plot(angles, shadows, label='shadow of a 2 m pole')
show(title='Shadow length and the Sun', xlabel='Sun elevation (degrees)',
     ylabel='shadow (m)')`,
          output: `Sun at 10 degrees: shadow 11.34 m
Sun at 20 degrees: shadow  5.49 m
Sun at 30 degrees: shadow  3.46 m
Sun at 40 degrees: shadow  2.38 m
Sun at 50 degrees: shadow  1.68 m
Sun at 60 degrees: shadow  1.15 m
Sun at 70 degrees: shadow  0.73 m
Sun at 80 degrees: shadow  0.35 m
Sun elevation 38.7 degrees, so the building is 24.0 m tall`,
          tryThis: [
            'Print the shadow at 45° and check that it equals the height of the pole.',
            'Change the range to go up to 89°. What happens to the shadow as the Sun gets close to overhead?',
            'Plot `pole / math.sin(math.radians(a))` too: the distance from the tip of the pole to the tip of its shadow. Why is it always longer than the shadow?'
          ]
        }
      ]
    }
  },

  logs: {
    lectures: [
      {
        title: 'Lecture 1: A logarithm is a power',
        summary: 'Switch between index form and log form, and evaluate logs by asking “what power?”, including logs of 1 and of fractions.',
        blocks: [
          { t: 'p', text: 'You already know how to answer “what is 2 to the power 5?”: 2⁵ = 32. A **logarithm** answers the reverse question: “2 to **what power** gives 32?” The answer is 5, written `log₂ 32 = 5`. The small 2 is the **base**, the number being raised to a power. The log is the **power** itself.' },
          { t: 'p', text: 'The statements `logₐ y = x` and `aˣ = y` are the same fact written two ways. Switching between them is the most useful skill in this whole topic. So `log₁₀ 1000 = 3` because 10³ = 1000, and `log₅ 25 = 2` because 5² = 25.' },
          { t: 'note', text: '`log₂ 8` is not 8 ÷ 2. Division asks how many 2s **add up** to 8 (four of them). The log asks how many 2s **multiply** to make 8: 2 × 2 × 2, so three.' },
          { t: 'p', text: 'The laws of indices fill in the unusual cases. Any base to the power 0 is 1, so `logₐ 1 = 0` for every base. A base to the power 1 is itself, so `logₐ a = 1`. Negative powers give fractions, so logs of numbers between 0 and 1 are **negative**: `log₂ (1/8) = −3` because `2⁻³ = 1/8`. Fractional powers give roots, so `log₉ 3 = 1/2` because `9^(1/2) = √9 = 3`.' },
          { t: 'p', text: 'What about `log₂ 0` or `log₂ (−4)`? A positive base raised to any power always gives a positive answer, so no power of 2 is 0 or negative. **Logs only exist for positive numbers.** The graph shows it: `y = log₂ x` is the mirror image of `y = 2ˣ` in the line `y = x`, so it lies entirely to the right of the y-axis, passes through (1, 0), and climbs ever more slowly.' },
          { t: 'visual', v: { kind: 'graph', plot: 'log' } },
          { t: 'example', title: 'Evaluating logs', question: 'Find `log₃ 81`, `log₁₀ 0.001` and `log₄ 2`.', steps: [
            '`log₃ 81`: 3 to what power is 81? 3 × 3 × 3 × 3 = 81, so the answer is 4.',
            '`log₁₀ 0.001`: 0.001 = 1/1000 = 10⁻³, so the answer is −3.',
            '`log₄ 2`: 2 is the square root of 4, and a square root is the power 1/2, so the answer is 1/2.'
          ], answer: '4, −3 and 1/2' },
          { t: 'p', text: 'Base 10 logs have a neat meaning: they measure how many digits a number has. `log₁₀ 100 = 2` and `log₁₀ 1000 = 3`, so every number from 100 up to 999 has a log between 2 and 3. For example `log₁₀ 4500 ≈ 3.65`, and 4500 is a 4-digit number. In general, a whole number has as many digits as the whole-number part of its log₁₀, plus one.' },
          { t: 'check', q: 'Write `2⁷ = 128` in log form, and `log₅ (1/25) = −2` in index form. Then find `log₁₀ 1 000 000`.', a: '`log₂ 128 = 7`; `5⁻² = 1/25`; and since 1 000 000 = 10⁶, `log₁₀ 1 000 000 = 6`.' }
        ]
      },
      {
        title: 'Lecture 2: The laws of logs',
        summary: 'Prove the laws of logs from the laws of indices, use them to combine and simplify logs, and change the base of a log.',
        blocks: [
          { t: 'p', text: 'Logs are powers, so every law of indices has a matching law of logs. Start with multiplication. Suppose `logₐ x = m` and `logₐ y = n`, which means `x = aᵐ` and `y = aⁿ`. Then `xy = aᵐ × aⁿ = aᵐ⁺ⁿ`, and switching back to log form gives `logₐ (xy) = m + n = logₐ x + logₐ y`.' },
          { t: 'p', text: 'The other two laws come the same way. Dividing powers subtracts the indices, so the log of a quotient is a difference. Raising a power to a power multiplies the indices, `(aᵐ)ᵏ = aᵐᵏ`, so `logₐ (xᵏ) = k logₐ x`. This last law lets you **bring a power down** in front, and it is the key to solving equations like `3ˣ = 20` in the next lecture.' },
          { t: 'note', text: 'The three laws, true in any base: `log (xy) = log x + log y`, `log (x ÷ y) = log x − log y` and `log (xᵏ) = k log x`.' },
          { t: 'p', text: 'Turning multiplication into addition is what logs were invented for, around 400 years ago. To multiply two long numbers, people looked up their logs in printed tables, added them, and looked the answer up again. Slide rules, used by engineers until pocket calculators arrived, work on exactly this principle.' },
          { t: 'example', title: 'Combining logs into one', question: 'Simplify `2 log₁₀ 5 + log₁₀ 12 − log₁₀ 3`.', steps: [
            'Power law first: `2 log₁₀ 5 = log₁₀ 5² = log₁₀ 25`.',
            'Adding logs means multiplying inside: `log₁₀ 25 + log₁₀ 12 = log₁₀ 300`.',
            'Subtracting means dividing: `log₁₀ 300 − log₁₀ 3 = log₁₀ 100`.',
            '10² = 100, so the whole expression equals 2.'
          ], answer: '2' },
          { t: 'p', text: 'Two look-alikes are **not** laws. `log (x + y)` does not split up: in base 10, `log 10 + log 10 = 2`, but `log 20 ≈ 1.301`. And `log x ÷ log y` is not `log (x ÷ y)`: `log 100 ÷ log 10 = 2 ÷ 1 = 2`, while `log (100 ÷ 10) = log 10 = 1`.' },
          { t: 'p', text: 'Calculators usually have only log₁₀ and ln buttons. To find a log in another base, use the **change of base** rule: `logₐ x = log x ÷ log a`, with the same base on top and bottom. It follows from the power law: if `logₐ x = k` then `x = aᵏ`, so `log x = k log a`, and dividing by log a gives k.' },
          { t: 'example', title: 'Changing the base', question: 'Find `log₂ 50` to 3 decimal places.', steps: [
            '`log₂ 50 = log₁₀ 50 ÷ log₁₀ 2`.',
            '`= 1.69897 ÷ 0.30103 ≈ 5.644`.',
            'Sense check: 2⁵ = 32 and 2⁶ = 64, so the answer must lie between 5 and 6 ✓.'
          ], answer: 'log₂ 50 ≈ 5.644' },
          { t: 'check', q: 'Write `log₃ 54 − log₃ 2` as a single number. Then decide whether `log (2x) = 2 log x` is true.', a: '`log₃ (54 ÷ 2) = log₃ 27 = 3`. The second is false in general: `2 log x = log (x²)`, which equals `log (2x)` only when x² = 2x, that is when x = 2.' }
        ]
      },
      {
        title: 'Lecture 3: Solving for a power, and the number e',
        summary: 'Solve equations with the unknown in a power, use e and the natural log, and find doubling times and half-lives.',
        blocks: [
          { t: 'p', text: 'When the unknown is a power, as in `3ˣ = 20`, no amount of adding or dividing will bring it down. Take logs of both sides and use the power law: `log (3ˣ) = log 20` becomes `x log 3 = log 20`, so `x = log 20 ÷ log 3 ≈ 2.73`. Now x is just one number divided by another.' },
          { t: 'example', title: 'An unknown in a power', question: 'Solve `5^(2x − 1) = 40`, giving x to 3 significant figures.', steps: [
            'Take logs of both sides and bring the power down: `(2x − 1) log 5 = log 40`.',
            'Divide by log 5: `2x − 1 = log 40 ÷ log 5 = 1.60206 ÷ 0.69897 ≈ 2.2920`.',
            'So `2x ≈ 3.2920` and x ≈ 1.646.',
            'Check: 2 × 1.646 − 1 = 2.292, and 5 to the power 2.292 is about 40.0 ✓.'
          ], answer: 'x ≈ 1.65' },
          { t: 'p', text: 'In growth and decay, one base turns up everywhere: **e ≈ 2.71828**. It is the only base a for which the curve `y = aˣ` has a gradient equal to its own height at every point, which makes it the natural language of calculus. Its inverse is the **natural log**, `ln x = logₑ x`. Each undoes the other: `ln (eˣ) = x`, and e to the power ln x is x.' },
          { t: 'p', text: 'Something that grows continuously at rate k is modelled by `N = N₀e^(kt)`. To find when it has doubled, set N = 2N₀: `e^(kt) = 2`, so `kt = ln 2` and the **doubling time** is `ln 2 ÷ k ≈ 0.693 ÷ k`. Decay works the same way: for `N = N₀e^(−kt)`, the **half-life** is also `ln 2 ÷ k`.' },
          { t: 'example', title: 'A doubling time', question: 'A town’s population grows by 1.8% each year. How long does it take to double?', steps: [
            'Each year multiplies the population by 1.018, so after t years it is `P₀ × 1.018ᵗ`.',
            'Doubling means `1.018ᵗ = 2`.',
            'Take natural logs: `t ln 1.018 = ln 2`, so `t = 0.69315 ÷ 0.017840 ≈ 38.9`.',
            'Sense check: 1.018 to the power 39 is about 2.005, just over 2 ✓.'
          ], answer: 'About 38.9 years' },
          { t: 'p', text: 'Equations containing logs are solved the other way round: combine the logs into one, then switch to index form. Watch the **domain**: logs need positive inputs, so every answer must be checked in the original equation.' },
          { t: 'example', title: 'An equation with logs in it', question: 'Solve `log₂ x + log₂ (x − 2) = 3`.', steps: [
            'Combine with the product law: `log₂ (x(x − 2)) = 3`.',
            'Index form: `x(x − 2) = 2³ = 8`, so `x² − 2x − 8 = 0`.',
            'Factorise: `(x − 4)(x + 2) = 0`, so x = 4 or x = −2.',
            'x = −2 would need log₂ (−2), which does not exist, so reject it. x = 4 gives `log₂ 4 + log₂ 2 = 2 + 1 = 3` ✓.'
          ], answer: 'x = 4' },
          { t: 'check', q: 'A radioactive sample decays as `N = N₀e^(−kt)` with k = 0.05 per day. Find its half-life.', a: 'Half-life = ln 2 ÷ k = 0.6931 ÷ 0.05 ≈ 13.9 days.' }
        ]
      },
      {
        title: 'Lecture 4: Log scales and straight-line graphs',
        summary: 'Read log scales such as decibels and pH, and use logs to turn exponential and power-law data into straight lines so you can find their constants.',
        blocks: [
          { t: 'p', text: 'Some quantities range over enormous sizes. The loudest sound you can bear is about a million million (10¹²) times as intense as the quietest one you can detect. A **log scale** replaces each value by its logarithm, so every step of 1 on the scale means multiplying by 10. Equal steps on a log scale are equal **ratios**, not equal differences.' },
          { t: 'p', text: 'Sound level in **decibels** is `L = 10 log₁₀ (I ÷ I₀)`, where I is the intensity and I₀ = 10⁻¹² W/m² is about the quietest sound people can hear. Every 10 dB means ten times the intensity, so 80 dB is 100 times as intense as 60 dB. Acidity uses **pH**, `pH = −log₁₀ [H⁺]`, where [H⁺] is the concentration of hydrogen ions: each step down the scale is ten times more acidic. Earthquake magnitudes work in a similar way.' },
          { t: 'example', title: 'Comparing on a log scale', question: 'Lemon juice has a pH of about 2.3 and pure water has a pH of 7. How many times greater is the hydrogen ion concentration in lemon juice?', steps: [
            'The pH values differ by 7 − 2.3 = 4.7.',
            'Each unit is a factor of 10, so the ratio is `10^(4.7)`.',
            '`10^(4.7) = 10⁴ × 10^(0.7) ≈ 10 000 × 5.01 ≈ 50 000`.'
          ], answer: 'About 50 000 times' },
          { t: 'p', text: 'Logs also **straighten curves**. A-level questions often give data thought to follow `y = abˣ` (exponential) or `y = axⁿ` (a power law), and ask for the constants. Taking logs turns each model into a straight line. For `y = abˣ`: `log y = log a + x log b`, so plotting log y against x gives a line with gradient log b and intercept log a. For `y = axⁿ`: `log y = log a + n log x`, so plotting log y against log x gives a line whose gradient is the power n itself.' },
          { t: 'example', title: 'A growth model from a straight line', question: 'A bacteria culture is counted every hour. On a graph of log₁₀ N against t (in hours), the points lie close to a straight line through (0, 2.70) and (6, 4.26). Find a model `N = abᵗ`.', steps: [
            'The line is `log₁₀ N = log₁₀ a + t log₁₀ b`.',
            'Intercept: `log₁₀ a = 2.70`, so a = `10^(2.70)` ≈ 501.',
            'Gradient: (4.26 − 2.70) ÷ 6 = 0.26, so `log₁₀ b = 0.26` and b = `10^(0.26)` ≈ 1.82.',
            'So the culture started near 500 cells and multiplied by about 1.82 every hour.'
          ], answer: 'N ≈ 501 × 1.82ᵗ' },
          { t: 'note', text: 'Exponential data gives a straight line when you plot **log y against x**. Power-law data gives a straight line when you plot **log y against log x**. Whichever graph comes out straight tells you which model fits.' },
          { t: 'check', q: 'Measurements of a falling ball, plotted as log₁₀ s against log₁₀ t (s in metres, t in seconds), give a straight line with gradient 2.00 and intercept 0.69. Find the model `s = atⁿ`.', a: 'The gradient is the power, so n = 2. The intercept is log₁₀ a = 0.69, so a = `10^(0.69)` ≈ 4.9. The model is s ≈ 4.9t², which matches ½gt² with g ≈ 9.8 m/s².' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Why two violins are not twice as loud',
        field: 'music',
        setup: 'In a school orchestra rehearsal, a sound level monitor at the conductor’s stand reads 70 dB when one violin plays alone. Sound level is `L = 10 log₁₀ (I ÷ I₀)`, with I₀ = 10⁻¹² W/m². What will the monitor read when 2, 10 and 30 violins play equally loudly, and how many violins would it take to reach 90 dB?',
        steps: [
          'One violin: 70 = 10 log₁₀ (I ÷ I₀), so log₁₀ (I ÷ I₀) = 7 and I = 10⁷ × 10⁻¹² = 10⁻⁵ W/m².',
          'Intensities from separate instruments add, so n violins give n × 10⁻⁵ W/m². By the product law, `L = 10 log₁₀ (n × 10⁷) = 70 + 10 log₁₀ n`.',
          'Two violins: 70 + 10 × log₁₀ 2 = 70 + 10 × 0.301 ≈ 73.0 dB.',
          'Ten violins: 70 + 10 × 1 = 80 dB. Thirty violins: 70 + 10 × log₁₀ 30 ≈ 70 + 14.8 = 84.8 dB.',
          'For 90 dB: 70 + 10 log₁₀ n = 90, so log₁₀ n = 2 and n = 10² = 100 violins.'
        ],
        result: 'Two violins read about 73 dB, ten read 80 dB and thirty about 84.8 dB. Reaching 90 dB would take 100 violins.',
        insight: 'Doubling the players adds only about 3 dB, not another 70 dB. The log scale squeezes huge ratios into small steps, which suits our ears: a 10 dB rise sounds roughly twice as loud, even though it is ten times the intensity. The flip side matters for hearing care. Because the scale is logarithmic, a reading only 3 dB higher already means twice the sound energy reaching your ears.'
      },
      {
        title: 'Comparing two earthquakes',
        field: 'nature',
        setup: 'Earthquake magnitude is a log scale. On the original Richter scale each whole step means the seismometer trace swings 10 times as far, and the energy released grows by a factor of about 31.6, which is `10^(1.5)`. A magnitude 5.0 earthquake is felt widely but rarely does serious damage; a magnitude 7.0 can be devastating. How do they compare?',
        steps: [
          'Difference in magnitude: 7.0 − 5.0 = 2.0 steps.',
          'Amplitude ratio: 10² = 100. The trace for the magnitude 7.0 swings 100 times as far.',
          'Energy ratio: `(10^(1.5))² = 10³ = 1000`. One magnitude 7.0 releases about as much energy as a thousand magnitude 5.0 earthquakes.',
          'A smaller gap, 6.2 against 5.8, is 0.4 steps, so the energy ratio is `10^(1.5 × 0.4) = 10^(0.6) ≈ 3.98`. A reading just 0.4 higher means nearly 4 times the energy.',
          'Working backwards: an earthquake releasing 500 times the energy of a magnitude 4.5 event has magnitude 4.5 + log₁₀ 500 ÷ 1.5 = 4.5 + 2.699 ÷ 1.5 ≈ 4.5 + 1.80 = 6.3.'
        ],
        result: 'A magnitude 7.0 earthquake makes the seismometer swing 100 times as far as a 5.0 and releases about 1000 times the energy.',
        insight: 'Magnitudes are logs, so differences between them stand for ratios. Reading 7.0 as “40% bigger than 5.0” underestimates the energy by a huge factor. Seismologists now use the moment magnitude scale, which was designed to agree with Richter numbers for moderate earthquakes and keeps the same rule: each whole step is about 32 times the energy.'
      },
      {
        title: 'Dating an ancient wooden bowl',
        field: 'science',
        setup: 'Living plants take in carbon from the air, so they keep a steady level of carbon-14, a radioactive form of carbon. Once wood stops taking in carbon, its carbon-14 decays with a half-life of about 5730 years. A wooden bowl found preserved in a peat bog is measured to contain 38% of the carbon-14 found in living wood. Roughly how old is it?',
        steps: [
          'Decay constant: `k = ln 2 ÷ 5730 ≈ 0.693147 ÷ 5730 ≈ 0.00012097` per year.',
          'Model: `N = N₀e^(−kt)`. We know N ÷ N₀ = 0.38, so `e^(−kt) = 0.38`.',
          'Take natural logs: `−kt = ln 0.38 ≈ −0.96758`.',
          'So `t = 0.96758 ÷ 0.00012097 ≈ 7999` years.',
          'Sense check: one half-life (5730 years) leaves 50% and two half-lives (11 460 years) leave 25%. 38% lies between, so the age must be between 5730 and 11 460 years ✓.'
        ],
        result: 'The wood of the bowl stopped taking in carbon about 8000 years ago.',
        insight: 'Logs turn “how long until only 38% is left?” into one division. A common mistake is to assume the amount falls in a straight line: if 50% goes in 5730 years, then losing 62% would take 5730 × 62 ÷ 50 ≈ 7105 years, almost 900 years too young. Decay is not steady loss: each 5730 years halves whatever is left. Real laboratories also correct for small changes in the atmosphere’s carbon-14 over time, so this is an approximation.'
      },
      {
        title: 'How many guesses to find a name?',
        field: 'technology',
        setup: 'A phone keeps 2000 contacts in alphabetical order. To find a name, it can check the middle entry, see whether the target comes before or after it, and throw away the wrong half: a **binary search**. How many checks are needed at most for 2000 entries, for 1 000 000 entries, and for about 8 000 000 000, roughly the number of people on Earth? And how many binary digits (bits) does each list need to give every entry its own ID number?',
        steps: [
          'Each check halves what is left, so after k checks at most N ÷ 2ᵏ entries remain. The search is finished when this is 1 or less, so we need `2ᵏ ≥ N`, which means `k ≥ log₂ N`.',
          '2000 entries: `log₂ 2000 = log₁₀ 2000 ÷ log₁₀ 2 = 3.3010 ÷ 0.30103 ≈ 10.97`, so 11 checks.',
          '1 000 000 entries: log₂ 1 000 000 ≈ 19.93, so 20 checks.',
          '8 000 000 000 entries: log₂ (8 × 10⁹) ≈ 32.9, so 33 checks.',
          'ID numbers: k bits can label 2ᵏ different things, so N things need log₂ N bits, rounded up: 11 bits for 2000, 20 bits for a million and 33 bits for 8 billion.'
        ],
        result: 'A binary search needs at most 11, 20 and 33 checks for 2000, a million and 8 billion sorted entries, and the same numbers of bits label every entry.',
        insight: 'Multiplying the size of the list by 1000 adds only about 10 checks, because log₂ 1000 ≈ 9.97. That is why searching sorted data stays fast however much of it there is, and why computer scientists say binary search takes “log n” time. Checking the entries one by one could take 8 billion checks for the biggest list.'
      }
    ],
    python: {
      intro: 'Python’s `math` module has `math.log10`, `math.log2`, `math.log(x)` for the natural log ln x, `math.log(x, base)` for any base, and `math.exp(x)` for eˣ. These examples check that a log really counts multiplications, work out doubling times and half-lives, and use logs to straighten noisy growth data.',
      examples: [
        {
          title: 'A log counts multiplications',
          explain: [
            '`times_to_reach` starts at 1 and keeps multiplying by the base until it reaches the target, counting as it goes. That count is the “what power?” question answered by brute force.',
            'When the target is an exact power, such as 8 = 2³, the count and the log agree. When it is not, such as 1000, the log is a decimal (9.966) and the count is the next whole number up, because 2¹⁰ = 1024 is the first power to pass 1000.',
            'The second loop uses `math.floor(math.log10(n)) + 1` to count digits. `math.floor` takes the whole-number part, so a number from 1000 to 9999 has a log of 3.something and therefore 4 digits.'
          ],
          code: `import math

def times_to_reach(base, target):
    """How many multiplications by base until we reach target?"""
    count, value = 0, 1
    while value < target:
        value = value * base
        count = count + 1
    return count

for base, target in [(2, 8), (2, 1000), (3, 81), (10, 4500)]:
    n = times_to_reach(base, target)
    exact = math.log(target, base)
    print(f'{base} to reach {target}: {n} multiplications, '
          f'log = {exact:.3f}')

print()
# The whole-number part of log10, plus one, counts the digits
for n in [42, 365, 4500, 1000000, 2**64]:
    digits = math.floor(math.log10(n)) + 1
    print(f'{n} has {digits} digits (log10 = {math.log10(n):.3f})')`,
          output: `2 to reach 8: 3 multiplications, log = 3.000
2 to reach 1000: 10 multiplications, log = 9.966
3 to reach 81: 4 multiplications, log = 4.000
10 to reach 4500: 4 multiplications, log = 3.653

42 has 2 digits (log10 = 1.623)
365 has 3 digits (log10 = 2.562)
4500 has 4 digits (log10 = 3.653)
1000000 has 7 digits (log10 = 6.000)
18446744073709551616 has 20 digits (log10 = 19.266)`,
          tryThis: [
            'Add `(2, 1000000)` and `(2, 8000000000)` to the first list and compare the counts with the binary search scenario.',
            'Try a target below 1, such as `(2, 0.125)`. Why does the loop give 0, when the true log is −3?',
            'Check the digit trick against `len(str(n))` for a few numbers.'
          ]
        },
        {
          title: 'Doubling times and half-lives',
          explain: [
            'Growing by p% a year multiplies by `1 + p/100` each year, so the doubling time solves `(1 + p/100)ᵗ = 2`. Taking logs gives `t = ln 2 ÷ ln(1 + p/100)`, which is the function.',
            'The rule of 70 is a mental shortcut: 70 ÷ p. It works because ln 2 ≈ 0.693 and, for small rates, ln(1 + r) is very close to r. The table shows it is excellent for small percentages and drifts for large ones.',
            'For carbon-14, `k = ln 2 / 5730`, and the age with a fraction `left` remaining is `-ln(left) / k`. The format `:4.0%` prints a fraction such as 0.38 as a percentage.'
          ],
          code: `import math

def doubling_time(percent):
    """Years to double when growing by percent each year."""
    return math.log(2) / math.log(1 + percent / 100)

print('growth  exact  rule of 70')
for p in [0.5, 1, 1.8, 3, 7, 10, 25]:
    print(f'{p:5.1f}% {doubling_time(p):6.1f} {70 / p:8.1f}')

print()
# Half-life: carbon-14 halves every 5730 years
k = math.log(2) / 5730
print(f'decay constant k = {k:.4e} per year')
for left in [0.5, 0.38, 0.25, 0.1]:
    age = -math.log(left) / k
    print(f'{left:4.0%} of carbon-14 left: about {age:5.0f} years')`,
          output: `growth  exact  rule of 70
  0.5%  139.0    140.0
  1.0%   69.7     70.0
  1.8%   38.9     38.9
  3.0%   23.4     23.3
  7.0%   10.2     10.0
 10.0%    7.3      7.0
 25.0%    3.1      2.8

decay constant k = 1.2097e-04 per year
 50% of carbon-14 left: about  5730 years
 38% of carbon-14 left: about  7999 years
 25% of carbon-14 left: about 11460 years
 10% of carbon-14 left: about 19035 years`,
          tryThis: [
            'Add a column for the time to triple: replace `math.log(2)` with `math.log(3)`. Is there a “rule of 110”?',
            'Find what percentage of carbon-14 is left after 1000 years, using `math.exp(-k * 1000)`.',
            'Make the rule-of-70 column more accurate for big rates by trying 72 instead of 70. Which rates does it suit best?'
          ]
        },
        {
          title: 'Straightening growth data with logs',
          explain: [
            'The counts are made from the model N = 500 × 1.8ᵗ, then multiplied by random factors near 1 to imitate counting error. `np.random.default_rng(1)` fixes the random numbers so the output is the same every run.',
            'Taking `np.log10` of every count turns the curve into a straight line, because `log N = log 500 + t log 1.8`. `np.polyfit(t, logN, 1)` finds the best straight line through the points and returns its gradient and intercept.',
            'Undoing the logs gives the model back: b = 10 to the power of the gradient, a = 10 to the power of the intercept. They come out close to the true 1.8 and 500, despite the noise.'
          ],
          code: `import math
import numpy as np
from bedrock import scatter, plot, show

rng = np.random.default_rng(1)
t = np.arange(0, 9)                      # hours
noise = rng.normal(1, 0.05, t.size)      # about 5% counting error
N = 500 * 1.8**t * noise                 # the true model, plus noise

for hour, count in zip(t[::2], N[::2]):
    print(f'hour {hour}: about {count:6.0f} cells')

logN = np.log10(N)
grad, icpt = np.polyfit(t, logN, 1)      # best straight line
a, b = 10**icpt, 10**grad
print(f'line: log10 N = {icpt:.3f} + {grad:.4f} t')
print(f'model: N = {a:.0f} x {b:.3f}^t   (true: 500 x 1.8^t)')
print(f'doubling time: {math.log(2) / math.log(b):.2f} hours')

scatter(t, logN, label='log10 of count')
plot(t, icpt + grad * t, label='best straight line')
show(title='Growth data on a log scale', xlabel='hours',
     ylabel='log10 N')`,
          output: `hour 0: about    509 cells
hour 2: about   1647 cells
hour 4: about   5486 cells
hour 6: about  16550 cells
hour 8: about  56104 cells
line: log10 N = 2.704 + 0.2551 t
model: N = 506 x 1.799^t   (true: 500 x 1.8^t)
doubling time: 1.18 hours`,
          tryThis: [
            'Plot `N` itself against `t` instead of `logN`. How easy is it to read the growth factor from that curve?',
            'Raise the noise to 20% with `rng.normal(1, 0.2, t.size)`. How far do a and b drift from 500 and 1.8?',
            'Make power-law data, `N = 3 * t**2.5` for t from 1 to 9, and fit `np.log10(N)` against `np.log10(t)`. Does the gradient come out as 2.5?'
          ]
        }
      ]
    }
  },

  diff: {
    lectures: [
      {
        title: 'Lecture 1: From average speed to speed at an instant',
        summary: 'Find the gradient of a chord, and explain how shrinking the chord gives the gradient of a curve at a single point.',
        blocks: [
          { t: 'p', text: 'A straight line has the same gradient everywhere: rise ÷ run, from any two points on it. A curve does not. A car pulling away from traffic lights, a cyclist on a hill that gets steeper, a population that grows faster each year: in each case the rate keeps changing. **Differentiation** measures the rate of change at a single instant, and it is one of the most useful ideas in all of science.' },
          { t: 'p', text: 'Start with something you can already work out: an **average** rate. A car moves away from rest so that its distance from the lights after t seconds is `s = t²` metres. Between t = 3 and t = 4 it goes from 9 m to 16 m, so its average speed over that second is `(16 − 9) ÷ (4 − 3) = 7` m/s. On the graph, that is the gradient of the **chord**, the straight line joining the two points.' },
          { t: 'p', text: 'But 7 m/s is not its speed **at** t = 3. The car is speeding up all through that second, so it started below 7 m/s and finished above it. To get closer to the speed at t = 3, use a shorter interval.' },
          { t: 'example', title: 'Shrinking the interval', question: 'For the car with `s = t²`, find the average speed over shorter and shorter intervals starting at t = 3.', steps: [
            'From t = 3 to 3.1: `(3.1² − 3²) ÷ 0.1 = (9.61 − 9) ÷ 0.1 = 6.1` m/s.',
            'From t = 3 to 3.01: `(9.0601 − 9) ÷ 0.01 = 6.01` m/s.',
            'From t = 3 to 3.001: `(9.006001 − 9) ÷ 0.001 = 6.001` m/s.',
            'The averages close in on 6. Coming from the other side, t = 2.999 to 3 gives 5.999 m/s, so 6 is trapped in between.'
          ], answer: 'The speed at exactly t = 3 s is 6 m/s' },
          { t: 'visual', v: { kind: 'graph', plot: 'tangent' } },
          { t: 'p', text: 'As the second point slides towards the first, the chord swings round and settles on the **tangent**: the straight line that just touches the curve at (3, 9) and heads the same way as the curve there. The gradient of a curve at a point is defined as the gradient of its tangent. In the picture the tangent at (3, 9) has gradient 6, matching the speed we found.' },
          { t: 'note', text: 'A gradient is a rate, measured in units of y per unit of x. On a distance–time graph it is a speed; on a graph of water depth against time it is metres per hour. It is not the height of the graph: at t = 3 the car is 9 m from the lights, but it is moving at 6 m/s.' },
          { t: 'check', q: 'For `y = x²`, find the gradient of the chord from x = 1 to x = 1.01. What do you think the gradient of the curve at x = 1 is?', a: '`(1.01² − 1²) ÷ 0.01 = (1.0201 − 1) ÷ 0.01 = 2.01`. Shorter chords give 2.001, 2.0001 and so on, so the gradient at x = 1 is 2.' }
        ]
      },
      {
        title: 'Lecture 2: Differentiation from first principles',
        summary: 'Use the limit of a chord gradient to find the exact derivative of x² and x³, and read the notation dy/dx and f′(x).',
        blocks: [
          { t: 'p', text: 'Lecture 1 used numbers. To get an exact answer for **every** point at once, use algebra. Take the point (x, f(x)) on the curve and a second point a small step h further along, at (x + h, f(x + h)). The chord between them has gradient `(f(x + h) − f(x)) ÷ h`. Simplify that, then ask what it approaches as h shrinks towards zero. That limit is the **derivative**.' },
          { t: 'note', text: '`f′(x)` is the limit, as h → 0, of `(f(x + h) − f(x)) ÷ h`. The arrow means “approaches”: h gets as close to 0 as you like but is never actually 0, so dividing by h is always allowed.' },
          { t: 'example', title: 'The derivative of x²', question: 'Find the derivative of `f(x) = x²` from first principles.', steps: [
            'Expand: `f(x + h) = (x + h)² = x² + 2xh + h²`.',
            'Subtract f(x): `f(x + h) − f(x) = 2xh + h²`.',
            'Divide by h: `(2xh + h²) ÷ h = 2x + h`. This is the chord gradient for any x and any step h.',
            'Let h → 0: the h term vanishes, leaving 2x.'
          ], answer: 'f′(x) = 2x, so at x = 3 the gradient is 6, as the tangent showed' },
          { t: 'example', title: 'The derivative of x³', question: 'Find the derivative of `f(x) = x³` from first principles.', steps: [
            'Expand: `(x + h)³ = x³ + 3x²h + 3xh² + h³`.',
            'Subtract x³: the difference is `3x²h + 3xh² + h³`.',
            'Divide by h: `3x² + 3xh + h²`.',
            'Let h → 0: both terms containing h vanish.'
          ], answer: 'f′(x) = 3x²' },
          { t: 'p', text: 'Look at the pattern: x² gives 2x, and x³ gives 3x². Each time, the old power comes down in front and the new power is one less. That pattern, the **power rule**, holds for every power, and the next lecture uses it to skip the long algebra.' },
          { t: 'p', text: 'There are two common notations. If y = f(x), the derivative is written `dy/dx` or `f′(x)`, read “f dash of x”. The first is a reminder that it is a tiny change in y divided by a tiny change in x; the second is handy for putting a number in, as in f′(3) = 6. When the variable is time, dy/dt means how fast y changes per second, per hour or per year.' },
          { t: 'check', q: 'Use first principles to differentiate `f(x) = 5x`. Why does the answer make sense?', a: '`f(x + h) − f(x) = 5x + 5h − 5x = 5h`, and dividing by h gives 5, with no h left to vanish. So f′(x) = 5. It makes sense because y = 5x is a straight line with gradient 5 everywhere.' }
        ]
      },
      {
        title: 'Lecture 3: The power rule, tangents and normals',
        summary: 'Differentiate sums of powers, including negative and fractional powers, and find the equations of a tangent and a normal.',
        blocks: [
          { t: 'p', text: 'The **power rule**: if `y = xⁿ` then `dy/dx = nxⁿ⁻¹`. It works for every real power n, not only whole numbers. Two more rules handle any polynomial. A **constant multiple** stays: `kxⁿ` gives `knxⁿ⁻¹`. A **sum** is differentiated one term at a time. And a constant on its own gives 0, because adding a constant moves a graph up without changing its steepness.' },
          { t: 'example', title: 'A polynomial', question: 'Differentiate `y = 4x³ − 5x² + 7x − 9`.', steps: [
            '`4x³` gives 4 × 3x² = 12x².',
            '`−5x²` gives −5 × 2x = −10x.',
            '`7x` is 7x¹, which gives 7 × 1 × x⁰ = 7.',
            '`−9` is a constant, which gives 0.'
          ], answer: 'dy/dx = 12x² − 10x + 7' },
          { t: 'p', text: 'The two classic slips are both about the power. Forgetting to multiply by it turns `5x⁴` into `5x³` instead of `20x³`. Raising the power instead of lowering it turns `x³` into `x⁴`: that is closer to what **integration** does, the reverse process you will meet next.' },
          { t: 'p', text: 'For roots and fractions, first rewrite them as powers using the laws of indices: `√x = x^(1/2)` and `1/x² = x⁻²`. Then the rule applies as normal: `x⁻²` gives `−2x⁻³ = −2/x³`, and `x^(1/2)` gives `(1/2)x^(−1/2) = 1/(2√x)`.' },
          { t: 'example', title: 'Roots and fractions', question: 'Differentiate `y = 6√x + 8/x`, and find the gradient at x = 4.', steps: [
            'Rewrite as powers: `y = 6x^(1/2) + 8x⁻¹`.',
            'Differentiate each term: `6 × (1/2)x^(−1/2) = 3x^(−1/2)`, and `8 × (−1)x⁻² = −8x⁻²`.',
            'So `dy/dx = 3/√x − 8/x²`.',
            'At x = 4: `3/2 − 8/16 = 1.5 − 0.5 = 1`.'
          ], answer: 'dy/dx = 3/√x − 8/x², which equals 1 at x = 4' },
          { t: 'p', text: 'Once you can find a gradient, you can find the **tangent** line. It passes through the point (x₁, y₁) on the curve with gradient m = f′(x₁), so its equation is `y − y₁ = m(x − x₁)`. The **normal** passes through the same point at right angles to the tangent. Its gradient is `−1/m`, because perpendicular gradients multiply to −1.' },
          { t: 'example', title: 'Tangent and normal', question: 'Find the equations of the tangent and the normal to `y = x³ − 3x` at x = 2.', steps: [
            'The point: y = 2³ − 3 × 2 = 8 − 6 = 2, so it is (2, 2).',
            'The gradient: `dy/dx = 3x² − 3`, so at x = 2 it is 12 − 3 = 9.',
            'Tangent: `y − 2 = 9(x − 2)`, which simplifies to `y = 9x − 16`.',
            'Normal: gradient −1/9, so `y − 2 = −(1/9)(x − 2)`. Multiply by 9: `9y − 18 = −x + 2`, so `x + 9y = 20`.'
          ], answer: 'Tangent y = 9x − 16; normal x + 9y = 20' },
          { t: 'note', text: 'A-level adds a few more derivatives: `eˣ` is its own derivative, `ln x` gives `1/x`, and `sin x` gives `cos x` when x is in radians. Each comes from first principles too.' },
          { t: 'check', q: 'Differentiate `y = 2x⁵ − 3/x + 4`, and give the gradient at x = 1.', a: 'Rewrite as `2x⁵ − 3x⁻¹ + 4`. Then `dy/dx = 10x⁴ + 3x⁻² = 10x⁴ + 3/x²`. At x = 1 the gradient is 10 + 3 = 13.' }
        ]
      },
      {
        title: 'Lecture 4: Stationary points and optimisation',
        summary: 'Find and classify stationary points using dy/dx = 0 and the second derivative, and use them to optimise a real design.',
        blocks: [
          { t: 'p', text: 'At the top of a hill or the bottom of a valley, a curve is momentarily flat: its tangent is horizontal, so `dy/dx = 0`. These are **stationary points**. Finding them gives the greatest or least value of anything you can write as a formula: the biggest volume, the least material, the shortest time.' },
          { t: 'p', text: 'To tell a maximum from a minimum, see how the gradient is changing. Differentiate again to get the **second derivative**, `d²y/dx²`. If `d²y/dx² > 0`, the gradient is increasing, going from negative through zero to positive: a minimum. If `d²y/dx² < 0`, it goes from positive to negative: a maximum. If the second derivative is 0, the test gives no verdict, and you check the gradient on either side instead.' },
          { t: 'example', title: 'Classifying stationary points', question: 'Find and classify the stationary points of `y = x³ − 3x`.', steps: [
            '`dy/dx = 3x² − 3 = 3(x² − 1)`, which is 0 when x = 1 or x = −1.',
            'At x = 1: y = 1 − 3 = −2. At x = −1: y = −1 + 3 = 2.',
            '`d²y/dx² = 6x`. At x = 1 it is 6, which is positive, so (1, −2) is a minimum. At x = −1 it is −6, so (−1, 2) is a maximum.'
          ], answer: 'A maximum at (−1, 2) and a minimum at (1, −2)' },
          { t: 'p', text: '“Maximum” here means a **local** maximum, the top of one hill: the cubic keeps rising for large x, so (−1, 2) is not the highest point of the whole graph. In real problems, also check the ends of the sensible range.' },
          { t: 'example', title: 'The biggest box', question: 'An open box is made from a 30 cm square of card by cutting a square of side x cm from each corner and folding up the sides. What value of x gives the greatest volume?', steps: [
            'The base is (30 − 2x) cm square and the height is x cm, so `V = x(30 − 2x)² = 4x³ − 120x² + 900x`. Sensible values are 0 < x < 15.',
            '`dV/dx = 12x² − 240x + 900 = 12(x² − 20x + 75) = 12(x − 5)(x − 15)`.',
            'So dV/dx = 0 when x = 5 or x = 15. At x = 15 the base has no width at all, so the box holds nothing.',
            '`d²V/dx² = 24x − 240`, which is −120 at x = 5, so this is a maximum.',
            '`V = 5 × (30 − 10)² = 5 × 400 = 2000` cm³.'
          ], answer: 'Cut 5 cm squares; the box then holds 2000 cm³' },
          { t: 'note', text: 'Setting the derivative to zero only finds where the graph is flat. Finish by saying what that means in context: the best value of x, and the greatest or least value itself.' },
          { t: 'p', text: 'Where this leads: **integration** reverses differentiation, turning a speed back into a distance. **Newton’s method** uses tangents to solve equations that no formula can. **Partial derivatives** handle quantities that depend on several inputs at once.' },
          { t: 'check', q: 'Check the box answer by working out the volume for x = 4 and x = 6. Is 2000 cm³ really bigger than both?', a: 'x = 4: V = 4 × 22² = 1936 cm³. x = 6: V = 6 × 18² = 1944 cm³. Both are less than 2000 cm³, so x = 5 wins.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'The ball thrown straight up',
        field: 'sport',
        setup: 'A cricketer warming up throws a ball straight up. It leaves her hand 1.8 m above the ground at 12 m/s. Ignoring air resistance and taking g = 9.81 m/s², its height after t seconds is `h = 1.8 + 12t − 4.905t²` metres. How fast is it moving at t = 0.5 s and at t = 2 s, how high does it go, and how fast is it moving when it comes back to her hand?',
        steps: [
          'Velocity is the rate of change of height: `v = dh/dt = 12 − 9.81t`. The 1.8 is a constant, so it disappears, and 4.905 × 2 = 9.81.',
          'At t = 0.5: v = 12 − 4.905 = 7.095 ≈ 7.1 m/s, still rising.',
          'At t = 2: v = 12 − 19.62 = −7.62 m/s. The minus sign means it is now falling.',
          'At the top, v = 0: `12 − 9.81t = 0`, so t = 12 ÷ 9.81 ≈ 1.223 s.',
          'Greatest height: h = 1.8 + 12 × 1.2232 − 4.905 × 1.2232² ≈ 1.8 + 14.679 − 7.339 ≈ 9.14 m.',
          'Back at hand height, h = 1.8: `12t − 4.905t² = 0`, so t(12 − 4.905t) = 0 and t = 12 ÷ 4.905 ≈ 2.446 s. Then v = 12 − 9.81 × 2.446 ≈ −12.0 m/s.',
          'Differentiating again: `d²h/dt² = −9.81`, the acceleration due to gravity, the same at every moment.'
        ],
        result: 'The ball is rising at 7.1 m/s after 0.5 s, reaches about 9.14 m after 1.22 s, is falling at 7.62 m/s at t = 2 s, and returns to her hand at 12 m/s.',
        insight: 'The derivative of position is velocity, and the derivative of velocity is acceleration: two differentiations recover g. A classic slip is to answer “how fast at t = 2?” with h(2) = 1.8 + 24 − 19.62 = 6.18 m. That is where the ball is, not how fast it is going. The ball also comes back at the same speed it left with, as you would expect when no energy is lost to air resistance.'
      },
      {
        title: 'The can that uses the least metal',
        field: 'engineering',
        setup: 'A packaging engineer is designing a cylindrical food can that must hold 500 cm³, using as little sheet metal as possible. Ignoring seams and rims, what radius r and height h (both in cm) should it have?',
        steps: [
          'Volume: `πr²h = 500`, so `h = 500 ÷ (πr²)`.',
          'Metal used is the surface area, two circular ends plus the curved side: `A = 2πr² + 2πrh`. Substitute h: `A = 2πr² + 2πr × 500 ÷ (πr²) = 2πr² + 1000/r`.',
          'Differentiate, writing 1000/r as 1000r⁻¹: `dA/dr = 4πr − 1000/r²`.',
          'Set it to zero: `4πr = 1000/r²`, so `r³ = 1000 ÷ (4π) ≈ 79.58` and r ≈ 4.30 cm.',
          'Then h = 500 ÷ (π × 4.30²) ≈ 8.60 cm, exactly twice the radius: the best can is as tall as it is wide.',
          'Check it is a minimum: `d²A/dr² = 4π + 2000/r³`, which is positive for every r > 0.',
          'Area: A ≈ 2π × 4.30² + 1000 ÷ 4.30 ≈ 116.2 + 232.5 = 348.7 cm².'
        ],
        result: 'The least-metal can has a radius of about 4.30 cm and a height of about 8.60 cm, using about 349 cm² of metal.',
        insight: 'Calculus shows the best can has height equal to its diameter. A taller, thinner can with r = 3 cm needs h ≈ 17.68 cm and A = 2π × 9 + 1000 ÷ 3 ≈ 56.5 + 333.3 = 389.9 cm², about 12% more metal. Real cans are not always the ideal shape, because other things matter too: how they stack and fit in a hand, the thicker metal used for the ends, and the scrap left when circles are cut from square sheets.'
      },
      {
        title: 'How much fertiliser is enough?',
        field: 'economics',
        setup: 'An agronomist models the wheat yield on a farm as `Y = 3 + 0.05N − 0.000125N²` tonnes per hectare, where N is the nitrogen fertiliser applied in kg per hectare, for 0 ≤ N ≤ 300. Extra nitrogen helps, but each kilogram helps less than the one before. How much gives the greatest yield, and where should the farm stop if each extra kilogram of nitrogen must add at least 10 kg of grain?',
        steps: [
          'The **marginal yield** is the rate of change of yield with nitrogen: `dY/dN = 0.05 − 0.00025N` tonnes per kg.',
          'At N = 0 it is 0.05 t/kg: the first kilogram adds about 50 kg of grain. At N = 100 it is 0.05 − 0.025 = 0.025 t/kg, about 25 kg of grain.',
          'Greatest yield: dY/dN = 0 when `N = 0.05 ÷ 0.00025 = 200` kg/ha. Then Y = 3 + 10 − 0.000125 × 40 000 = 3 + 10 − 5 = 8 t/ha.',
          'Check: `d²Y/dN² = −0.00025`, which is negative, so this is a maximum.',
          'Stopping rule: 10 kg of grain is 0.01 t, so solve `0.05 − 0.00025N = 0.01`, giving N = 0.04 ÷ 0.00025 = 160 kg/ha.',
          'Yield at N = 160: 3 + 8 − 0.000125 × 25 600 = 3 + 8 − 3.2 = 7.8 t/ha.'
        ],
        result: 'The model peaks at 8 t/ha with 200 kg/ha of nitrogen. Stopping at 160 kg/ha gives 7.8 t/ha: 97.5% of the peak yield from 20% less fertiliser.',
        insight: 'Economists call dY/dN the **marginal product**, and it drives good decisions: the best amount of a resource is rarely where output peaks, but where the extra output stops justifying the extra input. Making fertiliser takes a lot of energy, and nitrogen the crop does not use can wash into rivers, so the last 40 kg/ha, which add only 0.2 t/ha in total, are hard to defend. The classic mistake is to treat the height of the curve, 8 t/ha, as the answer to a question about its slope.'
      },
      {
        title: 'Is the train really doing 10 m/s?',
        field: 'travel',
        setup: 'A train pulls out of a station with steady acceleration. For the first 80 seconds its distance from the end of the platform is `s = 0.25t²` metres. A passenger notices it covers 400 m in the first 40 seconds and concludes it is doing 400 ÷ 40 = 10 m/s. What is its actual speed at t = 40 s, and when does it pass 100 km/h?',
        steps: [
          'Speed is the rate of change of distance: `v = ds/dt = 0.5t` m/s.',
          'At t = 40: v = 0.5 × 40 = 20 m/s, which is 20 × 3.6 = 72 km/h.',
          'The passenger’s 10 m/s is the average speed over the first 40 s: the gradient of the chord from (0, 0) to (40, 400). The train started from rest and sped up steadily, so its average is exactly half its final speed.',
          'Acceleration: `d²s/dt² = 0.5` m/s², constant, as the model assumes.',
          '100 km/h is 100 ÷ 3.6 ≈ 27.8 m/s. Solving 0.5t = 27.8 gives t ≈ 55.6 s, when the train is 0.25 × 55.6² ≈ 772 m from the platform.'
        ],
        result: 'At t = 40 s the train is doing 20 m/s (72 km/h), twice the passenger’s estimate, and it passes 100 km/h after about 55.6 s, roughly 772 m from the platform.',
        insight: 'Total distance ÷ total time gives an average, the gradient of a chord, not the speed at the end. The derivative gives the speed at an instant, the gradient of the tangent, and when speed is changing the two can be very different: here one is double the other. The other trap is giving s = 400 m when asked how fast: a distance answers “how far?”, and only the derivative answers “how fast?”.'
      }
    ],
    python: {
      intro: 'Computers differentiate in two ways. **Numerically**, they work out a chord gradient with a very small step, which is exactly the idea of Lecture 1. **Symbolically**, they apply rules such as the power rule. These examples do both and compare the answers, then draw a curve with its derivative so you can see that the gradient is zero at the turning points.',
      examples: [
        {
          title: 'Chord gradients closing in',
          explain: [
            '`(f(x + h) - f(x)) / h` is rise over run for the chord from x to x + h. The loop makes h ten times smaller each time with `10**-k`, so h runs from 0.1 down to 0.000001.',
            'For `x**2` at x = 3 the chord gradient is exactly 6 + h, so each answer is 6 plus the step size: the gap shrinks as h does.',
            'A centred chord, from x − h to x + h, balances the errors on either side. For x² it lands on 6 exactly. For x³ at x = 2 the one-sided chords approach 12 = 3 × 2², as the power rule predicts.'
          ],
          code: `def f(x):
    return x**2

x = 3
print('       h   chord gradient')
for k in range(1, 7):
    h = 10**-k
    grad = (f(x + h) - f(x)) / h        # rise over run
    print(f'{h:8.6f}   {grad:.8f}')

# A centred chord steps back and forward by h
h = 0.001
centred = (f(x + h) - f(x - h)) / (2 * h)
print(f'centred chord, h = 0.001: {centred:.8f}')
print()

def g(x):
    return x**3

# Power rule says the gradient of x^3 at x = 2 is 3 * 2**2 = 12
for h in [0.1, 0.01, 0.001]:
    grad = (g(2 + h) - g(2)) / h
    print(f'x^3 at x = 2, h = {h}: {grad:.6f}')`,
          output: `       h   chord gradient
0.100000   6.10000000
0.010000   6.01000000
0.001000   6.00100000
0.000100   6.00010000
0.000010   6.00001000
0.000001   6.00000100
centred chord, h = 0.001: 6.00000000

x^3 at x = 2, h = 0.1: 12.610000
x^3 at x = 2, h = 0.01: 12.060100
x^3 at x = 2, h = 0.001: 12.006001`,
          tryThis: [
            'Push h much smaller: change the loop to `range(1, 16)`. Around h = 10⁻⁹ the answers start to get worse, not better. Why might rounding inside the computer cause that?',
            'Change `f` to `x**4` and predict the gradient at x = 3 from the power rule before running it.',
            'Use the centred chord for `g`. How much closer to 12 is it than the one-sided chord with the same h?'
          ]
        },
        {
          title: 'The power rule in code',
          explain: [
            'A sum of powers is stored as a list of pairs `(coefficient, power)`, so `4x³ − 5x² + 7x − 9` is `[(4, 3), (-5, 2), (7, 1), (-9, 0)]`.',
            '`differentiate` applies the rule to each pair: bring the power down (`c * n`) and lower it by one (`n - 1`). Constants, with power 0, are dropped because their gradient is 0.',
            'Fractional and negative powers need no special treatment: 6√x is `(6, 0.5)` and 8/x is `(8, -1)`. The last lines check the rule against a tiny chord: both give a gradient of 1 at x = 4, as in Lecture 3.'
          ],
          code: `def differentiate(terms):
    """terms is a list of (coefficient, power): 4x^3 is (4, 3)."""
    result = []
    for c, n in terms:
        if n != 0:                       # a constant has gradient 0
            result.append((c * n, n - 1))   # bring down, lower by 1
    return result

def value(terms, x):
    return sum(c * x**n for c, n in terms)

def text(terms):
    parts = []
    for c, n in terms:
        if n == 0:
            parts.append(f'{c:g}')
        elif n == 1:
            parts.append(f'{c:g}x')
        else:
            parts.append(f'{c:g}x^{n:g}')
    return ' + '.join(parts).replace('+ -', '- ')

y = [(4, 3), (-5, 2), (7, 1), (-9, 0)]
print('y     =', text(y))
print('dy/dx =', text(differentiate(y)))

z = [(6, 0.5), (8, -1)]                  # 6 root x + 8/x
dz = differentiate(z)
print('z     =', text(z))
print('dz/dx =', text(dz))
print(f'gradient of z at x = 4: {value(dz, 4):g}')

h = 0.000001                             # check with a tiny chord
chord = (value(z, 4 + h) - value(z, 4)) / h
print(f'chord estimate at x = 4: {chord:.4f}')`,
          output: `y     = 4x^3 - 5x^2 + 7x - 9
dy/dx = 12x^2 - 10x + 7
z     = 6x^0.5 + 8x^-1
dz/dx = 3x^-0.5 - 8x^-2
gradient of z at x = 4: 1
chord estimate at x = 4: 1.0000`,
          tryThis: [
            'Differentiate twice with `differentiate(differentiate(y))` to get the second derivative `24x - 10`.',
            'Enter `y = x³ − 3x` and find its gradient at x = 2. Do you get the 9 used for the tangent in Lecture 3?',
            'Add a function `integrate` that does the reverse: raise each power by one and divide by the new power. Check that differentiating its answer gets you back where you started.'
          ]
        },
        {
          title: 'A curve, its gradient and its turning points',
          explain: [
            '`dydx` is the power rule applied by hand to `y`, and `d2ydx2` differentiates once more. Setting `3x² - 3 = 0` gives x = −1 and x = 1, and the sign of the second derivative classifies each one.',
            'The box from Lecture 4 is checked by brute force: `max(..., key=volume)` tries every cut from 0.1 cm to 14.9 cm in steps of 0.1 and keeps the one with the biggest volume. It agrees with the calculus answer, x = 5.',
            'The chart draws the curve and its derivative together. Wherever the curve has a turning point, the derivative line crosses zero; where the curve climbs, the derivative is positive.'
          ],
          code: `from bedrock import plot, scatter, show

def y(x):
    return x**3 - 3 * x

def dydx(x):
    return 3 * x**2 - 3          # power rule

def d2ydx2(x):
    return 6 * x                 # differentiate again

# dy/dx = 3(x^2 - 1) = 0 when x = -1 or x = 1
for x in [-1, 1]:
    kind = 'maximum' if d2ydx2(x) < 0 else 'minimum'
    print(f'x = {x:2d}: y = {y(x):2d}, dy/dx = {dydx(x)}, '
          f'second derivative = {d2ydx2(x):2d}, so a {kind}')

# The open box from a 30 cm square: try every x from 0.1 to 14.9
def volume(x):
    return x * (30 - 2 * x)**2

best = max((i / 10 for i in range(1, 150)), key=volume)
print(f'box: best cut x = {best:.1f} cm, volume {volume(best):.0f} cm³')

xs = [i / 20 for i in range(-50, 51)]      # -2.5 to 2.5
plot(xs, [y(x) for x in xs], label='y = x³ - 3x')
plot(xs, [dydx(x) for x in xs], label='dy/dx = 3x² - 3')
scatter([-1, 1], [y(-1), y(1)], label='stationary points')
show(title='A curve and its gradient', xlabel='x', ylabel='y')`,
          output: `x = -1: y =  2, dy/dx = 0, second derivative = -6, so a maximum
x =  1: y = -2, dy/dx = 0, second derivative =  6, so a minimum
box: best cut x = 5.0 cm, volume 2000 cm³`,
          tryThis: [
            'Change the curve to `x**3 - 12 * x` (and its derivative to match). Where are the turning points now?',
            'Change the card to a 40 cm square. Predict the best cut first: is it still one sixth of the side?',
            'Add `plot(xs, [d2ydx2(x) for x in xs], label=...)`. Where does the second derivative cross zero, and what is the curve doing there?'
          ]
        }
      ]
    }
  }
};
