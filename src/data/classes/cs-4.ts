import type { ClassUnit } from './types';

// Computer science: algorithms and data structures.
export const CS_4: ClassUnit[] = [
  {
    id: 'cs-algorithms',
    title: 'Algorithms and data structures',
    summary: 'Measure algorithms by counting their steps, search and sort efficiently, build the classic data structures from scratch and find your way around graphs with BFS, DFS and Dijkstra.',
    lessons: [
      {
        id: 'cs-complexity',
        title: 'Algorithms and counting steps',
        summary: 'Describe an algorithm precisely, count the steps it takes as a function of the input size n, express its growth in big O notation, compare growth rates on a chart, and tell apart the best, worst and average cases.',
        blocks: [
          {
            t: 'p',
            text: 'An **algorithm** is a finite list of precise instructions that solves a problem for every input of a given kind. A recipe is an everyday example, but a computer needs more: every step unambiguous, a guaranteed stop, and the right answer for every allowed input, not just the ones you tried. In the lesson on machine code each line of Python became a handful of CPU instructions; the algorithm is the idea above all that, the same in Python, in assembly or on paper.'
          },
          {
            t: 'p',
            text: 'This unit asks a practical question: **how much work does an algorithm do, and how does that work grow as the input gets bigger?** Two programs can give the same answer, yet one finishes instantly on a million items and the other takes years.'
          },
          {
            t: 'p',
            text: 'Why not simply time the program with a stopwatch? Because the time depends on far more than the algorithm: the processor, the language, and what else the operating system is running at that moment (recall the scheduler from the lesson on operating systems). Run a program twice and you get two different times. Instead we **count steps**: the number of basic operations, such as comparisons, additions and assignments, that the algorithm performs. A step count is exact, the same on every machine, and it lets us reason with algebra.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Algorithm, input size and step count',
            text: [
              'An **algorithm** is a finite sequence of unambiguous instructions that turns any valid input into the correct output and always stops.',
              'The **input size** n measures how big the input is: usually the number of items in a list, the number of characters in a text, or the number of places on a map.',
              'A **basic step** is an operation that takes a fixed amount of work whatever n is: comparing two numbers, adding them, reading or writing one memory cell. This matches the fetch–decode–execute cycle, where each simple instruction takes a fixed number of clock ticks.',
              'The **step count** T(n) is the number of basic steps the algorithm performs on an input of size n. When different inputs of the same size need different amounts of work, we study the **worst case**, the **best case** and the **average case** separately.'
            ]
          },
          {
            t: 'p',
            text: 'Start with a simple task: find the highest mark in a list of n test marks. The obvious algorithm keeps a "best so far", starting with the first mark, then looks at each other mark in turn and replaces the best if the new mark is higher. Each of the other n − 1 marks is compared with the best exactly once, so the algorithm makes **exactly n − 1 comparisons**, whatever the marks are. Double the list and you double the work.'
          },
          {
            t: 'code',
            title: 'Count the comparisons in "find the largest"',
            code: `def largest(values):
    comparisons = 0
    best = values[0]
    for v in values[1:]:
        comparisons += 1          # one comparison per item
        if v > best:
            best = v
    return best, comparisons

marks = [61, 47, 88, 72, 90, 55, 79]
best, steps = largest(marks)
print(f'largest mark = {best}, comparisons = {steps}')

for n in [1, 10, 100, 1000, 10000]:
    data = list(range(n))
    print(f'n = {n:>5}: {largest(data)[1]:>5} comparisons')`,
            output: `largest mark = 90, comparisons = 6
n =     1:     0 comparisons
n =    10:     9 comparisons
n =   100:    99 comparisons
n =  1000:   999 comparisons
n = 10000:  9999 comparisons`,
            explain: [
              'The variable `comparisons` is our step counter. It goes up by one every time the algorithm compares two marks, which is the operation we chose to count.',
              'For the 7 marks the answer is 90 after 6 comparisons, and the table shows n − 1 comparisons for every n: the count is a function of n alone.',
              'Counting one kind of step is usually enough: the other work in the loop, such as updating `best`, happens at most once per comparison.'
            ]
          },
          {
            t: 'p',
            text: 'Now a harder task. A form tutor wants to know whether any two pupils in a class share a birthday. The straightforward algorithm compares every pair of pupils. Pupil 1 is compared with the n − 1 others, pupil 2 with the n − 2 pupils after them, and so on, down to the last pair. The total is `(n − 1) + (n − 2) + … + 2 + 1`.'
          },
          {
            t: 'p',
            text: 'There is a neat way to add this up, often credited to Gauss. Write the sum S forwards and backwards and add the two rows term by term: each column adds to n, and there are n − 1 columns, so 2S = n(n − 1) and **S = n(n − 1)/2**. This sum, the number of pairs from n things, appears again and again in this unit.'
          },
          {
            t: 'example',
            title: 'Counting pairs for the birthday check',
            question: 'A class has 30 pupils. How many comparisons does the all-pairs birthday check make in the worst case (no shared birthday)? How many for a year group of 1000? What happens to the count when the group doubles?',
            steps: [
              'In the worst case there is no match, so the algorithm never stops early and compares every pair.',
              'The number of pairs is n(n − 1)/2. For n = 30: 30 × 29 / 2 = 870 / 2 = 435 comparisons.',
              'For n = 1000: 1000 × 999 / 2 = 999 000 / 2 = 499 500 comparisons.',
              'Doubling n from 1000 to 2000 gives 2000 × 1999 / 2 = 1 999 000, almost exactly 4 times as many. For large n, n(n − 1)/2 ≈ n²/2, and (2n)²/2 = 4 × n²/2.'
            ],
            answer: '435 comparisons for 30 pupils and 499 500 for 1000. Doubling the input roughly quadruples the work: the signature of a **quadratic** algorithm.'
          },
          {
            t: 'code',
            title: 'The all-pairs check and the doubling test',
            code: `def has_duplicate(items):
    comparisons = 0
    n = len(items)
    for i in range(n):
        for j in range(i + 1, n):     # only pairs with j after i
            comparisons += 1
            if items[i] == items[j]:
                return True, comparisons
    return False, comparisons

print(has_duplicate([12, 40, 7, 40, 3]))

previous = None
for n in [10, 20, 40, 80, 160]:
    found, count = has_duplicate(list(range(n)))   # no repeats
    line = f'n = {n:>3}: {count:>5} comparisons, n(n-1)/2 = '
    line += f'{n * (n - 1) // 2:>5}'
    if previous:
        line += f', ratio {count / previous:.2f}'
    print(line)
    previous = count`,
            output: `(True, 6)
n =  10:    45 comparisons, n(n-1)/2 =    45
n =  20:   190 comparisons, n(n-1)/2 =   190, ratio 4.22
n =  40:   780 comparisons, n(n-1)/2 =   780, ratio 4.11
n =  80:  3160 comparisons, n(n-1)/2 =  3160, ratio 4.05
n = 160: 12720 comparisons, n(n-1)/2 = 12720, ratio 4.03`,
            explain: [
              'The inner loop starts at `i + 1`, so each pair is compared once: pupil i with every pupil after them. The first call stops early after 6 comparisons, as soon as it finds the two 40s.',
              'A list of distinct numbers is the worst case: no match, so every pair is tried, and the count equals n(n − 1)/2 exactly.',
              'The ratio column is the **doubling test**: each time n doubles, the count grows by a factor close to 4, and closer to 4 as n grows. A ratio near 2 would mean linear growth, near 8 cubic.'
            ]
          },
          {
            t: 'p',
            text: 'A third pattern is **halving**. Think of the game "I am thinking of a number from 1 to 100". A good strategy guesses the middle, 50; the answer "higher" or "lower" rules out half the numbers. Each wrong guess leaves at most half of the numbers still possible: 100, then at most 50, 25, 12, 6, 3 and finally 1, which the seventh guess must hit. So six halvings plus one last guess always win. In general, how many halvings take n down to 1? The answer k satisfies 2ᵏ ≈ n, so k ≈ **log₂ n**, the logarithm to base 2 (see Exponentials and logarithms in the Learn tab).'
          },
          {
            t: 'p',
            text: 'Logarithms grow astonishingly slowly. Since 2¹⁰ = 1024, about ten halvings reduce a thousand items to one; twenty handle a million (2²⁰ = 1 048 576) and thirty a billion. You met this number in the lesson on binary: log₂ n is roughly the number of bits needed to write n.'
          },
          {
            t: 'code',
            title: 'Halving: how many steps to get down to 1?',
            code: `import math

def halvings(n):
    steps = 0
    while n > 1:
        n = n // 2           # keep the whole-number half
        steps += 1
    return steps

for n in [1, 2, 8, 100, 1000, 10**6, 10**9]:
    print(f'n = {n:>10}: halvings = {halvings(n):>2},'
          f' log2 n = {math.log2(n):6.2f}')`,
            output: `n =          1: halvings =  0, log2 n =   0.00
n =          2: halvings =  1, log2 n =   1.00
n =          8: halvings =  3, log2 n =   3.00
n =        100: halvings =  6, log2 n =   6.64
n =       1000: halvings =  9, log2 n =   9.97
n =    1000000: halvings = 19, log2 n =  19.93
n = 1000000000: halvings = 29, log2 n =  29.90`,
            explain: [
              '`n // 2` is whole-number division, like a right shift by one bit in the lesson on binary arithmetic. The loop counts how many shifts empty out all but the top bit.',
              'The count is the whole-number part of log₂ n: 9 for 1000 (log₂ 1000 ≈ 9.97) and 19 for a million. Going from a million to a billion adds only 10 steps.',
              'Any algorithm that throws away a fixed fraction of the problem at each step, such as binary search in the next lesson, is logarithmic.'
            ]
          },
          {
            t: 'p',
            text: 'Exact counts like n − 1, n(n − 1)/2 or ⌊log₂ n⌋ are precise but fussy: they change a little if you also count assignments. What matters for large inputs is the **shape** of the growth, and big O notation captures exactly that: keep the fastest-growing term, ignore constant factors.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Big O notation',
            text: [
              'Let f(n) and g(n) be step counts. We say **f(n) is O(g(n))** ("big O of g") if there are positive constants c and n₀ such that `f(n) ≤ c·g(n)` for every n ≥ n₀.',
              'In words: from some size onwards, f grows no faster than a fixed multiple of g. Big O is an **upper bound** on growth.',
              'Rules that follow: drop constant factors (5n² is O(n²)); keep only the dominant term (n² + 100n + 7 is O(n²)); the base of a logarithm does not matter, since log₂ n = log₁₀ n / log₁₀ 2 ≈ 3.32 log₁₀ n differs only by a constant.',
              'Two relatives: f is **Ω(g)** ("big Omega") if f(n) ≥ c·g(n) from some n on, a lower bound; and f is **Θ(g)** ("big Theta") if it is both O(g) and Ω(g), a tight bound. In everyday use people write O for the tightest bound they know.'
            ]
          },
          {
            t: 'example',
            title: 'Proving a big O bound from the definition',
            question: 'Show that T(n) = 3n² + 5n + 2 is O(n²), and that n² is not O(n).',
            steps: [
              'We need c and n₀ with 3n² + 5n + 2 ≤ c·n² for all n ≥ n₀. A quick choice: for n ≥ 1 we have 5n ≤ 5n² and 2 ≤ 2n², so 3n² + 5n + 2 ≤ 3n² + 5n² + 2n² = 10n². So c = 10 and n₀ = 1 work.',
              'A tighter choice: c = 4 needs 5n + 2 ≤ n². At n = 5 this says 27 ≤ 25, false; at n = 6 it says 32 ≤ 36, true, and n² grows faster than 5n + 2 from then on. So c = 4 and n₀ = 6 also work. Any valid pair proves the claim.',
              'For the second part, suppose n² ≤ c·n for all n ≥ n₀. Dividing by n gives n ≤ c for all large n, which fails as soon as n > c. No constant can work, so n² is not O(n).'
            ],
            answer: '3n² + 5n + 2 is O(n²) (for example with c = 10, n₀ = 1), but n² is not O(n): a quadratic eventually beats every straight line, however steep.'
          },
          {
            t: 'p',
            text: 'The growth rates you will meet most often, from slowest to fastest: **O(1)**, reading a list item by its position; **O(log n)**, binary search; **O(n)**, finding the largest mark; **O(n log n)**, good sorts such as merge sort; **O(n²)**, the all-pairs check; **O(n³)**, three nested loops; **O(2ⁿ)**, trying every subset of n items; **O(n!)**, trying every order of n items.'
          },
          {
            t: 'table',
            caption: 'Steps for each growth rate (logarithms to base 2), worked out in Python',
            head: ['Growth', 'Name', 'n = 10', 'n = 100', 'n = 1000', 'n = 10⁶'],
            rows: [
              ['`O(1)`', 'constant', '1', '1', '1', '1'],
              ['`O(log n)`', 'logarithmic', '3.3', '6.6', '10', '20'],
              ['`O(n)`', 'linear', '10', '100', '1000', '10⁶'],
              ['`O(n log n)`', 'n log n', '33', '664', '9966', '2.0 × 10⁷'],
              ['`O(n²)`', 'quadratic', '100', '10⁴', '10⁶', '10¹²'],
              ['`O(n³)`', 'cubic', '1000', '10⁶', '10⁹', '10¹⁸'],
              ['`O(2ⁿ)`', 'exponential', '1024', '1.3 × 10³⁰', '1.1 × 10³⁰¹', '301 030 digits'],
              [
                '`O(n!)`',
                'factorial',
                '3 628 800',
                '9.3 × 10¹⁵⁷',
                '4.0 × 10²⁵⁶⁷',
                '5 565 709 digits'
              ]
            ]
          },
          {
            t: 'p',
            text: 'To feel these numbers, imagine a computer doing a billion (10⁹) basic steps per second. With n = 10⁶ items, an n log n algorithm needs about 2 × 10⁷ steps: 0.02 seconds. A quadratic one needs 10¹² steps: 1000 seconds, about 17 minutes. An exponential algorithm with only n = 100 needs 1.3 × 10³⁰ steps, which is about 4 × 10¹³ years, nearly 3000 times the age of the universe. No faster chip rescues a bad growth rate; a better algorithm does.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Growth rates compared',
              xlabel: 'input size n',
              ylabel: 'steps',
              series: [
                {
                  kind: 'line',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                  y: [0, 1, 1.585, 2, 2.322, 2.585, 2.807, 3, 3.17, 3.322, 3.459, 3.585, 3.7, 3.807, 3.907, 4, 4.087, 4.17, 4.248, 4.322, 4.392, 4.459, 4.524, 4.585, 4.644, 4.7, 4.755, 4.807, 4.858, 4.907],
                  label: 'log₂ n'
                },
                {
                  kind: 'line',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                  y: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                  label: 'n'
                },
                {
                  kind: 'line',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                  y: [0, 2, 4.75, 8, 11.61, 15.51, 19.65, 24, 28.53, 33.22, 38.05, 43.02, 48.11, 53.3, 58.6, 64, 69.49, 75.06, 80.71, 86.44, 92.24, 98.11, 104.0, 110.0, 116.1, 122.2, 128.4, 134.6, 140.9, 147.2],
                  label: 'n log₂ n'
                },
                {
                  kind: 'line',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                  y: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625, 676, 729, 784, 841, 900],
                  label: 'n²'
                },
                {
                  kind: 'line',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                  y: [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024],
                  label: '2ⁿ',
                  dashed: true
                }
              ],
              marks: [
                { x: 10, y: 1024, label: '2¹⁰ = 1024' },
                { x: 30, y: 900, label: '30² = 900' }
              ]
            }
          },
          {
            t: 'p',
            text: 'The chart tells the same story for small n. Up to about n = 4 the curves are close together, and for tiny inputs the constant factors that big O ignores can matter more. But they soon separate: by n = 10, 2ⁿ has passed 1000 steps, while n² reaches 900 only at n = 30 and n log₂ n is still below 150.'
          },
          {
            t: 'code',
            title: 'Tabulate and chart the growth rates',
            code: `import math
from bedrock import plot, show

rates = {
    'log n': lambda n: math.log2(n),
    'n': lambda n: n,
    'n log n': lambda n: n * math.log2(n),
    'n^2': lambda n: n ** 2,
    '2^n': lambda n: 2 ** n,
}
print(f"{'n':>4}" + ''.join(f'{name:>11}' for name in rates))
for n in [10, 20, 40, 80]:
    row = ''.join(f'{f(n):>11.4g}' for f in rates.values())
    print(f'{n:>4}' + row)

ns = list(range(1, 31))
for name, f in rates.items():
    xs = [n for n in ns if f(n) <= 1100]     # stop when off the chart
    plot(xs, [f(n) for n in xs], label=name)
show(title='Growth rates compared', xlabel='n', ylabel='steps')`,
            output: `   n      log n          n    n log n        n^2        2^n
  10      3.322         10      33.22        100       1024
  20      4.322         20      86.44        400  1.049e+06
  40      5.322         40      212.9       1600    1.1e+12
  80      6.322         80      505.8       6400  1.209e+24`,
            explain: [
              'The dictionary maps each name to a function of n, so one loop tabulates them all. The format `.4g` keeps 4 significant figures and switches to powers of ten (e+24) for huge numbers.',
              'Each time n doubles, n doubles, n log n slightly more than doubles, n² quadruples and 2ⁿ squares: 2⁴⁰ is (2²⁰)².',
              'Each curve is drawn only while it stays below 1100 steps, otherwise 2ⁿ would squash every other line flat against the axis.'
            ]
          },
          {
            t: 'check',
            q: 'An algorithm makes 4n + 3 comparisons in the worst case. Is it O(n)? Is it also O(n²)? Which would you report?',
            a: 'It is O(n): 4n + 3 ≤ 7n for all n ≥ 1. It is also O(n²), since 4n + 3 ≤ 7n² for n ≥ 1, because big O is only an upper bound. But O(n²) says less, so report the tightest bound, O(n), which here is actually Θ(n).'
          },
          {
            t: 'p',
            text: 'Many algorithms do different amounts of work on different inputs of the same size. **Linear search** looks for a name in a list of n names by checking them one at a time from the front. If the name is first, one comparison is enough: that is the **best case**. If it is last, or not there at all, all n names are checked: the **worst case**. The **average case** depends on an assumption about the inputs, for example that the name is present and equally likely to be in each position.'
          },
          {
            t: 'example',
            title: 'The average case of linear search',
            question: 'A list holds n different names, and the name we want is equally likely to be in any of the n positions. How many comparisons does linear search make on average? Check your formula with n = 8.',
            steps: [
              'If the name is in position k (counting from 1), linear search makes exactly k comparisons.',
              'Each position has probability 1/n, so the average is (1 + 2 + … + n)/n.',
              'Pairing terms as before, 1 + 2 + … + n = n(n + 1)/2. Dividing by n gives the average (n + 1)/2.',
              'For n = 8: the counts are 1, 2, …, 8, whose total is 36, and 36/8 = 4.5 = (8 + 1)/2 ✓.'
            ],
            answer: 'On average (n + 1)/2 comparisons, roughly half the list. That is still O(n): halving the work is only a constant factor, so the average case is linear, just like the worst case.'
          },
          {
            t: 'code',
            title: 'Best, worst and average case of linear search',
            code: `def linear_search(items, target):
    comparisons = 0
    for i, item in enumerate(items):
        comparisons += 1
        if item == target:
            return i, comparisons
    return -1, comparisons          # -1 means "not found"

names = ['Ava', 'Ben', 'Cara', 'Dev', 'Ella', 'Finn', 'Gus', 'Hana']
counts = [linear_search(names, t)[1] for t in names]
print('comparisons for each target:', counts)
print('best =', min(counts), ' worst =', max(counts))
print(f'average = {sum(counts) / len(counts)}')
print('absent name:', linear_search(names, 'Zoe')[1], 'comparisons')`,
            output: `comparisons for each target: [1, 2, 3, 4, 5, 6, 7, 8]
best = 1  worst = 8
average = 4.5
absent name: 8 comparisons`,
            explain: [
              'Searching for every name in turn is exactly the "equally likely positions" assumption of the worked example.',
              'The counts run from 1 (best case, Ava) to 8 (worst case, Hana) and average 4.5 = (n + 1)/2.',
              'A name that is not in the list can only be declared missing after all n comparisons: an unsuccessful search is always a worst case for linear search.'
            ]
          },
          {
            t: 'p',
            text: 'Memory matters as well as time. The **space complexity** of an algorithm counts the extra memory it needs beyond the input: O(1) for finding the largest mark (one variable), O(n) for making a sorted copy. Later in this unit, hash tables trade memory for near-instant lookups.'
          },
          {
            t: 'note',
            text: 'Pitfalls. (1) Big O hides constants: 100n steps is O(n) and n² steps is O(n²), yet the second is fewer for every n below 100. (2) Say which case you mean: quick sort in the next lesson is O(n log n) on average but O(n²) in the worst case. (3) Be clear what n is: for arithmetic on a whole number the input size is its number of digits, not its value, which matters in cryptography. (4) One line of Python is not always one step: `x in my_list`, `my_list.insert(0, x)` and slicing all take O(n) steps.'
          },
          {
            t: 'p',
            text: 'Next you will use step counting to compare searching and sorting algorithms, and see why n log n is the best any comparison-based sort can do. In the lesson on complexity theory, the gap between polynomial growth (n², n³) and exponential growth (2ⁿ) becomes the famous question of P versus NP.'
          }
        ],
        practice: [
          {
            q: 'Show from the definition that f(n) = 5n² + 3n + 7 is O(n²): give values of c and n₀.',
            a: 'For n ≥ 1, 3n ≤ 3n² and 7 ≤ 7n², so f(n) ≤ 5n² + 3n² + 7n² = 15n². Thus c = 15 and n₀ = 1 work. A tighter choice: c = 6 needs 3n + 7 ≤ n². At n = 4 this is 19 ≤ 16, false; at n = 5 it is 22 ≤ 25, true, and it stays true for larger n because n² − 3n − 7 keeps increasing. So c = 6, n₀ = 5 also work.'
          },
          {
            q: 'Count exactly how many times the innermost line runs, then give the big O: `for i in range(n):`, inside it `for j in range(i):`, inside that `for k in range(10):` and the line `steps += 1`.',
            a: 'For a given i the middle loop runs i times and the inner loop 10 times each, so 10i times. Summing over i = 0, 1, …, n − 1 gives 10(0 + 1 + … + (n − 1)) = 10 × n(n − 1)/2 = 5n(n − 1). For n = 4 that is 60. The count is 5n² − 5n, which is O(n²): the constant 10 changes the count but not the growth rate.'
          },
          {
            q: 'An algorithm makes 3000 steps for n = 1000, 12 000 for n = 2000 and 48 000 for n = 4000. What growth rate does this suggest? Predict the step count for n = 8000 and for n = 10⁶.',
            a: 'Each doubling of n multiplies the count by 4 (12 000/3000 = 48 000/12 000 = 4), which suggests quadratic growth, T(n) = an². From n = 1000: a × 10⁶ = 3000, so a = 0.003. Then T(8000) = 0.003 × 64 000 000 = 192 000 (or simply 48 000 × 4). T(10⁶) = 0.003 × 10¹² = 3 × 10⁹ steps.'
          },
          {
            q: 'Put these step counts in order from slowest growing to fastest growing: 100n, n log₂ n, √n, n², 2ⁿ, log₂ n, n!, 1000. Which pair is surprising for practical sizes?',
            a: 'From slowest to fastest: 1000 (constant), log₂ n, √n, 100n, n log₂ n, n², 2ⁿ, n!. The surprising pair is 100n and n log₂ n: n log₂ n grows faster, but it only passes 100n when log₂ n > 100, that is n > 2¹⁰⁰ ≈ 1.3 × 10³⁰. For every realistic input the "faster growing" n log₂ n is actually smaller, a reminder that big O hides constants.'
          }
        ],
        exercises: [
          {
            task: 'Complete `count_steps(n)` so that it runs the nested loop `for i in range(n):` / `for j in range(i, n):` and returns how many times the inner body runs. For n = 10, 20, 40, 80 print `n = 10: 55 steps` (one line each). Then print the ratio of the counts for 80 and 40 as `ratio = 3.95` (2 decimals).',
            starter: `def count_steps(n):
    steps = 0
    # write the two nested loops here and add 1 to steps inside
    return steps

counts = {}
for n in [10, 20, 40, 80]:
    counts[n] = count_steps(n)
    print(f'n = {n}: {counts[n]} steps')`,
            hint: 'The inner loop runs n − i times for each i, so the total is n + (n − 1) + … + 1 = n(n + 1)/2; for n = 10 that is 55. The ratio is `counts[80] / counts[40]`.',
            solution: `def count_steps(n):
    steps = 0
    for i in range(n):
        for j in range(i, n):
            steps += 1
    return steps

counts = {}
for n in [10, 20, 40, 80]:
    counts[n] = count_steps(n)
    print(f'n = {n}: {counts[n]} steps')
print(f'ratio = {counts[80] / counts[40]:.2f}')`,
            output: `n = 10: 55 steps
n = 20: 210 steps
n = 40: 820 steps
n = 80: 3240 steps
ratio = 3.95`
          },
          {
            task: 'Use the doubling test to classify three algorithms. `ratio(f, n)` should return f(2n)/f(n). For each of the step-counting functions `a`, `b` and `c` (already written) compute the ratio at n = 200 and classify it: below 1.5 is `logarithmic`, below 3 is `linear`, below 6 is `quadratic`, otherwise `cubic or worse`. Print one line per function, for example `a: ratio 1.14 -> logarithmic` (2 decimals).',
            starter: `def a(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps

def b(n):
    steps = 0
    for i in range(n):
        steps += 1
    return steps

def c(n):
    steps = 0
    for i in range(n):
        for j in range(i):
            steps += 1
    return steps

def ratio(f, n):
    return 1.0      # replace with f(2n) / f(n)

for name, f in [('a', a), ('b', b), ('c', c)]:
    print(name, ratio(f, 200))`,
            hint: 'Write `ratio` as `f(2 * n) / f(n)`, then a small `classify(r)` function with `if r < 1.5: ... elif r < 3: ...` and so on. Function c counts pairs, so expect a ratio just above 4.',
            solution: `def a(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps

def b(n):
    steps = 0
    for i in range(n):
        steps += 1
    return steps

def c(n):
    steps = 0
    for i in range(n):
        for j in range(i):
            steps += 1
    return steps

def ratio(f, n):
    return f(2 * n) / f(n)

def classify(r):
    if r < 1.5:
        return 'logarithmic'
    elif r < 3:
        return 'linear'
    elif r < 6:
        return 'quadratic'
    return 'cubic or worse'

for name, f in [('a', a), ('b', b), ('c', c)]:
    r = ratio(f, 200)
    print(f'{name}: ratio {r:.2f} -> {classify(r)}')`,
            output: `a: ratio 1.14 -> logarithmic
b: ratio 2.00 -> linear
c: ratio 4.01 -> quadratic`
          }
        ]
      },
      {
        id: 'cs-search-sort',
        title: 'Searching and sorting',
        summary: 'Search a list with linear and binary search, sort it with bubble, insertion, merge and quick sort, count the comparisons each one makes, and explain why about n log₂ n comparisons is the best any comparison sort can do.',
        blocks: [
          {
            t: 'p',
            text: 'Searching and sorting are the two jobs computers do more than almost any other. Your phone searches your contacts as you type a name, a library catalogue searches millions of records, and a music app sorts songs by title, artist or length. They are linked: **sorted data can be searched far faster** than unsorted data, which is why so much effort goes into sorting.'
          },
          {
            t: 'p',
            text: '**Linear search** from the previous lesson works on any list but is O(n). If the list is sorted we can do much better, the way you find a word in a printed dictionary: open it near the middle, see whether your word comes before or after, and ignore the half it cannot be in.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Binary search in a sorted list',
            text: [
              'Keep two positions, **lo** and **hi**, that mark the part of the list where the target could still be. Start with lo = 0 and hi = n − 1.',
              'While lo ≤ hi: look at the middle position `mid = (lo + hi) // 2` (one **probe**).',
              'If `items[mid]` is the target, stop: found at mid. If it is smaller than the target, the target can only be to the right, so set lo = mid + 1. If it is bigger, set hi = mid − 1.',
              'If lo > hi the range is empty and the target is not in the list.'
            ]
          },
          {
            t: 'example',
            title: 'Tracing binary search',
            question: 'The sorted list [3, 8, 12, 19, 23, 31, 37, 42, 50, 61, 77] has positions 0 to 10. Trace binary search for 37, then for 40.',
            steps: [
              'Search for 37. lo = 0, hi = 10, so mid = 5 and items[5] = 31. Since 31 < 37, set lo = 6.',
              'lo = 6, hi = 10, mid = 8, items[8] = 50. Since 50 > 37, set hi = 7.',
              'lo = 6, hi = 7, mid = (6 + 7) // 2 = 6, items[6] = 37: found at position 6 after 3 probes.',
              'Search for 40. The first two probes are the same (31 < 40, then 50 > 40), leaving lo = 6, hi = 7. Probe 3: items[6] = 37 < 40, so lo = 7. Probe 4: items[7] = 42 > 40, so hi = 6.',
              'Now lo = 7 > hi = 6: the range is empty, so 40 is not in the list. That took 4 probes, while linear search would need all 11 comparisons to be sure.'
            ],
            answer: '37 is found at position 6 in 3 probes; 40 is reported missing after 4 probes.'
          },
          {
            t: 'p',
            text: 'Why at most 4 probes for 11 items? Each probe that misses leaves at most half of the range: if the range has r items, both halves beside mid have at most ⌊r/2⌋. Starting from n items, after k missed probes at most ⌊n/2ᵏ⌋ remain, and this reaches 0 once 2ᵏ > n. So binary search makes **at most ⌊log₂ n⌋ + 1 probes**, which is exactly the number of bits needed to write n in binary (see the lesson on binary). For 11 = 1011₂ that is 4; for a million items it is 20.'
          },
          {
            t: 'code',
            title: 'Binary search with a probe counter',
            code: `def binary_search(items, target):
    lo, hi = 0, len(items) - 1
    probes = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        probes += 1
        if items[mid] == target:
            return mid, probes
        if items[mid] < target:
            lo = mid + 1          # target can only be to the right
        else:
            hi = mid - 1          # target can only be to the left
    return -1, probes             # range is empty: not there

scores = [3, 8, 12, 19, 23, 31, 37, 42, 50, 61, 77]
print('find 37:', binary_search(scores, 37))
print('find 40:', binary_search(scores, 40))

for n in [10, 100, 1000, 10000]:
    items = list(range(0, 2 * n, 2))       # n sorted even numbers
    worst = max(binary_search(items, t)[1] for t in range(-1, 2 * n))
    print(f'n = {n:>5}: linear worst = {n:>5},'
          f' binary worst = {worst:>2}, n.bit_length() = {n.bit_length()}')`,
            output: `find 37: (6, 3)
find 40: (-1, 4)
n =    10: linear worst =    10, binary worst =  4, n.bit_length() = 4
n =   100: linear worst =   100, binary worst =  7, n.bit_length() = 7
n =  1000: linear worst =  1000, binary worst = 10, n.bit_length() = 10
n = 10000: linear worst = 10000, binary worst = 14, n.bit_length() = 14`,
            explain: [
              'For each n the loop searches for every even number in the list and every odd number between them (all misses), and records the largest probe count: the true worst case.',
              '`n.bit_length()` is the number of binary digits of n, which equals ⌊log₂ n⌋ + 1. It matches the worst case every time: 14 probes for 10 000 items, against 10 000 comparisons for linear search.'
            ]
          },
          {
            t: 'note',
            text: 'Binary search is famously easy to get slightly wrong. The list must be sorted, or the method silently gives wrong answers. The loop test must be lo ≤ hi, not lo < hi, or a one-item range is never checked. In languages with fixed-width integers, `(lo + hi) // 2` can overflow when lo + hi passes the largest value (recall overflow in the lesson on binary arithmetic), so careful code writes `lo + (hi − lo) // 2`. Python has a tested version in the `bisect` module.'
          },
          {
            t: 'p',
            text: 'Now to **sorting**: putting items in order. First, some words to describe sorting algorithms.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Sorting words',
            text: [
              'A **sorting algorithm** rearranges a list so that each item is ≤ the next. A **comparison sort** learns about the items only by comparing two of them at a time.',
              'A sort is **stable** if items that compare equal keep their original order. Sorting pupils by mark with a stable sort keeps pupils with equal marks in their previous order, for example alphabetical.',
              'A sort is **in place** if it needs only O(1) extra memory besides the list.',
              'An **inversion** is a pair of positions i < j with `a[i] > a[j]`. [3, 1, 2] has 2 inversions, (3, 1) and (3, 2). The count measures how unsorted a list is: 0 when sorted, n(n − 1)/2 when reversed.'
            ]
          },
          {
            t: 'p',
            text: '**Bubble sort** walks along the list comparing neighbours and swapping any pair in the wrong order. After the first pass the largest item has "bubbled" to the end; after the second, the second largest is in place, and so on. Pass k makes n − k comparisons, so a full run makes (n − 1) + (n − 2) + … + 1 = n(n − 1)/2 comparisons. A common improvement stops as soon as a pass makes no swaps, so a list that is already sorted takes only one pass of n − 1 comparisons.'
          },
          {
            t: 'p',
            text: '**Insertion sort** works the way many people sort a hand of cards. The left part of the list is kept sorted. Take the next item (the **key**), and compare it with the sorted items from right to left, shifting each bigger one one place to the right, until you meet an item that is not bigger; drop the key into the gap.'
          },
          {
            t: 'example',
            title: 'Tracing insertion sort',
            question: 'Sort [5, 2, 4, 6, 1, 3] by insertion sort. Count the comparisons and the shifts.',
            steps: [
              'Key 2: compare with 5 (bigger, shift). Front reached. List [2, 5, 4, 6, 1, 3]: 1 comparison, 1 shift.',
              'Key 4: compare with 5 (shift), then 2 (not bigger, stop). List [2, 4, 5, 6, 1, 3]: 2 comparisons, 1 shift.',
              'Key 6: compare with 5 (stop). Nothing moves: 1 comparison, 0 shifts.',
              'Key 1: compare with 6, 5, 4, 2, all bigger, all shift. List [1, 2, 4, 5, 6, 3]: 4 comparisons, 4 shifts.',
              'Key 3: compare with 6, 5, 4 (shift each), then 2 (stop). List [1, 2, 3, 4, 5, 6]: 4 comparisons, 3 shifts.',
              'Totals: 1 + 2 + 1 + 4 + 4 = 12 comparisons and 1 + 1 + 0 + 4 + 3 = 9 shifts. The list had 9 inversions: (5,2), (5,4), (5,1), (5,3), (2,1), (4,1), (4,3), (6,1), (6,3).'
            ],
            answer: 'Sorted after 12 comparisons and 9 shifts, and the number of shifts equals the number of inversions.'
          },
          {
            t: 'p',
            text: 'That last fact is no accident. Each shift moves a bigger item past a smaller one, which removes exactly one inversion and creates none. So insertion sort makes exactly as many shifts as the list has inversions: 0 for a sorted list (the best case, n − 1 comparisons), n(n − 1)/2 for a reversed one (the worst case). A shuffled list has on average half of all pairs inverted, n(n − 1)/4, so the average case is O(n²) too. The same argument limits **any** algorithm that only swaps neighbours, bubble sort included: to beat n², items must jump long distances.'
          },
          {
            t: 'code',
            title: 'Bubble sort and insertion sort, counted',
            code: `import random

def bubble_sort(items):
    a = list(items)
    comparisons = 0
    for end in range(len(a) - 1, 0, -1):     # a[end+1:] is finished
        swapped = False
        for i in range(end):
            comparisons += 1
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swapped = True
        if not swapped:                      # no swaps: already sorted
            break
    return a, comparisons

def insertion_sort(items):
    a = list(items)
    comparisons = 0
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0:
            comparisons += 1
            if a[j] <= key:
                break
            a[j + 1] = a[j]                  # shift the bigger item right
            j -= 1
        a[j + 1] = key
    return a, comparisons

random.seed(1)
n = 100
shuffled = list(range(n))
random.shuffle(shuffled)
inputs = {'in order': list(range(n)), 'shuffled': shuffled,
          'reversed': list(range(n - 1, -1, -1))}
print(f"{'input':>9} {'bubble':>7} {'insertion':>10}")
for name, data in inputs.items():
    b, cb = bubble_sort(data)
    s, ci = insertion_sort(data)
    assert b == s == sorted(data)
    print(f'{name:>9} {cb:>7} {ci:>10}')`,
            output: `    input  bubble  insertion
 in order      99         99
 shuffled    4895       2636
 reversed    4950       4950`,
            explain: [
              'Both functions copy the list first (`list(items)`), so each input can be sorted again by the other algorithm. The `assert` checks both answers against Python’s own `sorted`.',
              'In order: both make n − 1 = 99 comparisons. Reversed: both make n(n − 1)/2 = 4950, the worst case.',
              'Shuffled: bubble sort still makes 4895, because a small item near the end moves only one place left per pass, so the early stop comes late. Insertion sort makes 2636, close to its average of about n(n − 1)/4 + n ≈ 2575.'
            ]
          },
          {
            t: 'check',
            q: 'How many comparisons does insertion sort make on a list of 1000 items that is already sorted? And bubble sort without the early stop, on any list of 1000?',
            a: 'Insertion sort: each key is compared once with its left neighbour and stays put, so 999 comparisons. Bubble sort without the early stop always makes every pass: 999 + 998 + … + 1 = 1000 × 999 / 2 = 499 500 comparisons.'
          },
          {
            t: 'p',
            text: '**Merge sort** beats n² by **divide and conquer**: split the list into two halves, sort each half (by the same method, recursively), then **merge** the two sorted halves. A list of 0 or 1 items is already sorted, which stops the recursion. Merging is the key step: look at the front item of each half, move the smaller one to the output, and repeat. Every comparison sends one item to the output, so merging lists with m items in total takes at most m − 1 comparisons.'
          },
          {
            t: 'example',
            title: 'Merging, and counting merge sort’s comparisons',
            question: 'Merge [2, 5, 9] with [1, 3, 4, 8], counting comparisons. Then find the worst-case number of comparisons for merge sort on 8 items.',
            steps: [
              'Compare 2 and 1: output 1. Compare 2 and 3: output 2. Compare 5 and 3: output 3. Compare 5 and 4: output 4. Compare 5 and 8: output 5. Compare 9 and 8: output 8.',
              'The right list is now empty, so 9 is copied without a comparison. Result [1, 2, 3, 4, 5, 8, 9] after 6 comparisons, which is m − 1 for m = 7.',
              'Let T(n) be the worst case. T(1) = 0, and sorting n items means sorting two halves and merging them: T(n) = 2T(n/2) + (n − 1).',
              'T(2) = 2 × 0 + 1 = 1. T(4) = 2 × 1 + 3 = 5. T(8) = 2 × 5 + 7 = 17.',
              'Check against the formula T(n) = n log₂ n − n + 1 for powers of 2: 8 × 3 − 8 + 1 = 17 ✓.'
            ],
            answer: 'The merge takes 6 comparisons, and merge sort on 8 items takes at most 17.'
          },
          {
            t: 'p',
            text: 'Why n log₂ n? Picture the recursion as a tree: one list of n items at the top, then two of n/2, four of n/4, and so on down to size 1. Halving n down to 1 takes log₂ n levels, and on each level the merges together handle all n items with at most n comparisons. So the total is at most n log₂ n, even in the worst case. In exchange, merge sort needs O(n) extra memory for the merged lists; it is stable as long as ties take the left item first.'
          },
          {
            t: 'code',
            title: 'Merge sort with a comparison counter',
            code: `import random

def merge(left, right):
    out, i, j, comparisons = [], 0, 0, 0
    while i < len(left) and j < len(right):
        comparisons += 1
        if left[i] <= right[j]:              # <= keeps the sort stable
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    out += left[i:] + right[j:]              # one side is used up
    return out, comparisons

def merge_sort(items):
    if len(items) <= 1:
        return list(items), 0
    mid = len(items) // 2
    left, c1 = merge_sort(items[:mid])
    right, c2 = merge_sort(items[mid:])
    merged, c3 = merge(left, right)
    return merged, c1 + c2 + c3

print(merge([2, 5, 9], [1, 3, 4, 8]))
random.seed(1)
for k in [3, 6, 9, 12]:
    n = 2 ** k
    data = list(range(n))
    random.shuffle(data)
    result, count = merge_sort(data)
    assert result == sorted(data)
    print(f'n = {n:>4}: {count:>5} comparisons,'
          f' n log2 n - n + 1 = {n * k - n + 1:>5}, n log2 n = {n * k:>5}')`,
            output: `([1, 2, 3, 4, 5, 8, 9], 6)
n =    8:    17 comparisons, n log2 n - n + 1 =    17, n log2 n =    24
n =   64:   299 comparisons, n log2 n - n + 1 =   321, n log2 n =   384
n =  512:  3961 comparisons, n log2 n - n + 1 =  4097, n log2 n =  4608
n = 4096: 43921 comparisons, n log2 n - n + 1 = 45057, n log2 n = 49152`,
            explain: [
              '`merge` moves two position markers i and j instead of removing items from the front, since `pop(0)` shifts every item and would quietly make each merge quadratic.',
              '`merge_sort` calls itself on each half and adds up the comparisons from the two halves and the merge, exactly like the recurrence T(n) = 2T(n/2) + (n − 1).',
              'On shuffled data the counts sit at or just under the worst case n log₂ n − n + 1, and with 4096 items it needs about 44 000 comparisons, where insertion sort would need around 4 million.'
            ]
          },
          {
            t: 'p',
            text: '**Quick sort** also divides and conquers, but does the work before recursing instead of after. Choose one item as the **pivot**, **partition** the other items into those smaller than the pivot and those not smaller, sort the two parts recursively and put them either side of the pivot. Partitioning n items makes n − 1 comparisons. If the pivot usually lands near the middle there are about log₂ n levels, and on average quick sort makes about 1.39 n log₂ n comparisons.'
          },
          {
            t: 'p',
            text: 'If the pivot is always the smallest or largest item, though, one part is empty and the total is (n − 1) + (n − 2) + … + 1 = n(n − 1)/2: quadratic. Taking the first item as the pivot does exactly that on an already sorted list, a common input in real life. The cure is to pick the middle item, a random item, or the median of the first, middle and last. Real implementations partition **in place** by swapping items, which makes quick sort very fast in practice; the version below builds new lists to keep the idea clear.'
          },
          {
            t: 'code',
            title: 'Quick sort and the danger of a bad pivot',
            code: `import random

def quick_sort(items, middle_pivot=False):
    """Return (sorted list, comparisons)."""
    if len(items) <= 1:
        return list(items), 0
    k = len(items) // 2 if middle_pivot else 0
    pivot = items[k]
    rest = items[:k] + items[k + 1:]
    smaller, larger = [], []
    for x in rest:                     # one comparison per item
        if x < pivot:
            smaller.append(x)
        else:
            larger.append(x)
    s, c1 = quick_sort(smaller, middle_pivot)
    g, c2 = quick_sort(larger, middle_pivot)
    return s + [pivot] + g, len(rest) + c1 + c2

random.seed(1)
n = 100
shuffled = list(range(n))
random.shuffle(shuffled)
in_order = list(range(n))
print('first pivot, shuffled: ', quick_sort(shuffled)[1])
print('first pivot, in order: ', quick_sort(in_order)[1])
print('middle pivot, in order:', quick_sort(in_order, True)[1])
print('middle pivot, shuffled:', quick_sort(shuffled, True)[1])
print('sorted correctly:', quick_sort(shuffled)[0] == in_order)`,
            output: `first pivot, shuffled:  613
first pivot, in order:  4950
middle pivot, in order: 480
middle pivot, shuffled: 609
sorted correctly: True`,
            explain: [
              'Each item other than the pivot is compared with the pivot once and goes into `smaller` or `larger`, so a partition of m items adds m − 1 comparisons.',
              'With the first item as pivot, the in-order list gives the worst case 99 + 98 + … + 1 = 4950, the same as bubble sort. On the shuffled list it needs only 613.',
              'Choosing the middle item fixes the in-order case completely (480 comparisons, every split perfect) and makes no real difference on shuffled data.'
            ]
          },
          {
            t: 'p',
            text: 'Can a cleverer comparison sort beat n log₂ n? No, and the proof is a lovely counting argument. Draw any comparison sort as a **decision tree**: the first comparison is the root, its two outcomes lead to the next comparison, and each leaf is a finished answer. The n items can arrive in n! different orders, and each needs its own leaf, otherwise two different inputs would be rearranged the same way and one would come out wrong.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The lower bound for comparison sorting',
            text: [
              'Every comparison sort needs at least ⌈log₂(n!)⌉ comparisons in the worst case.',
              'Proof: the decision tree needs at least n! leaves, and a tree of height h has at most 2ʰ leaves, so 2ʰ ≥ n! and h ≥ log₂(n!).',
              'Since log₂(n!) ≈ n log₂ n − 1.44n for large n (Stirling’s formula), no comparison sort is better than O(n log n) in the worst case. Merge sort reaches this bound, so it is **optimal** up to a constant factor.',
              'For small n: 3 items have 6 orders, so 3 comparisons are needed; 4 items have 24 orders, so 5 are needed (2⁴ = 16 < 24 ≤ 32 = 2⁵).'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Comparisons to sort n shuffled items',
              xlabel: 'number of items n',
              ylabel: 'comparisons',
              series: [
                {
                  kind: 'line',
                  x: [40, 80, 120, 160, 200, 240, 280, 320, 360, 400],
                  y: [765, 3124, 7112, 12642, 19624, 28449, 38829, 50662, 64449, 79170],
                  label: 'bubble sort'
                },
                {
                  kind: 'line',
                  x: [40, 80, 120, 160, 200, 240, 280, 320, 360, 400],
                  y: [436, 1514, 4188, 6307, 10330, 14499, 19507, 26026, 30272, 40687],
                  label: 'insertion sort'
                },
                {
                  kind: 'line',
                  x: [40, 80, 120, 160, 200, 240, 280, 320, 360, 400],
                  y: [165, 452, 927, 1133, 1501, 1845, 2151, 2809, 3032, 3713],
                  label: 'quick sort'
                },
                {
                  kind: 'line',
                  x: [40, 80, 120, 160, 200, 240, 280, 320, 360, 400],
                  y: [170, 417, 688, 980, 1276, 1596, 1918, 2261, 2611, 2963],
                  label: 'merge sort'
                },
                {
                  kind: 'line',
                  x: [40, 80, 120, 160, 200, 240, 280, 320, 360, 400],
                  y: [160, 395, 661, 946, 1246, 1557, 1878, 2207, 2544, 2887],
                  label: 'lower bound ⌈log₂(n!)⌉',
                  dashed: true
                }
              ],
              marks: [
                { x: 400, y: 79170, label: 'bubble: 79 170' },
                { x: 400, y: 2963, label: 'merge: 2963' }
              ]
            }
          },
          {
            t: 'p',
            text: 'On shuffled lists of 40 to 400 items, bubble and insertion sort curve upwards like parabolas, while quick sort and merge sort stay close to the dashed lower bound. At 400 items merge sort makes 2963 comparisons against bubble sort’s 79 170.'
          },
          {
            t: 'code',
            title: 'Chart the comparisons against the lower bound',
            code: `import math
import random
from bedrock import plot, show

def insertion_count(a):
    a, count = list(a), 0
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0:
            count += 1
            if a[j] <= key:
                break
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return count

def merge_count(a):
    if len(a) <= 1:
        return list(a), 0
    left, c1 = merge_count(a[:len(a) // 2])
    right, c2 = merge_count(a[len(a) // 2:])
    out, i, j, count = [], 0, 0, c1 + c2
    while i < len(left) and j < len(right):
        count += 1
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    return out + left[i:] + right[j:], count

random.seed(1)
ns, ins, mer, low = [], [], [], []
print('    n  insertion  merge  lower bound')
for n in range(40, 401, 40):
    data = list(range(n))
    random.shuffle(data)
    ns.append(n)
    ins.append(insertion_count(data))
    mer.append(merge_count(data)[1])
    low.append((math.factorial(n) - 1).bit_length())   # ceil(log2 n!)
    print(f'{n:>5} {ins[-1]:>10} {mer[-1]:>6} {low[-1]:>12}')
plot(ns, ins, label='insertion sort')
plot(ns, mer, label='merge sort')
plot(ns, low, label='lower bound')
show(title='Comparisons to sort n shuffled items', xlabel='n',
     ylabel='comparisons')`,
            output: `    n  insertion  merge  lower bound
   40        436    170          160
   80       1514    417          395
  120       4188    688          661
  160       6307    980          946
  200      10330   1276         1246
  240      14499   1596         1557
  280      19507   1918         1878
  320      26026   2261         2207
  360      30272   2611         2544
  400      40687   2963         2887`,
            explain: [
              '`(math.factorial(n) - 1).bit_length()` computes ⌈log₂(n!)⌉ exactly with whole numbers: for N ≥ 2, the number of bits in N − 1 is exactly ⌈log₂ N⌉, so no rounding error can creep in.',
              'Merge sort stays within about 6% of the lower bound, and within 3% from 200 items on: it is close to the best possible comparison sort.',
              'Insertion sort’s count roughly quadruples each time n doubles (from 1514 at n = 80 to 6307 at n = 160), the quadratic signature from the doubling test.'
            ]
          },
          {
            t: 'table',
            caption: 'Searching and sorting at a glance',
            head: ['Algorithm', 'Best', 'Average', 'Worst', 'Extra memory', 'Stable'],
            rows: [
              ['Linear search', '`O(1)`', '`O(n)`', '`O(n)`', '`O(1)`', '–'],
              ['Binary search', '`O(1)`', '`O(log n)`', '`O(log n)`', '`O(1)`', '–'],
              ['Bubble sort (early stop)', '`O(n)`', '`O(n²)`', '`O(n²)`', '`O(1)`', 'yes'],
              ['Insertion sort', '`O(n)`', '`O(n²)`', '`O(n²)`', '`O(1)`', 'yes'],
              ['Merge sort', '`O(n log n)`', '`O(n log n)`', '`O(n log n)`', '`O(n)`', 'yes'],
              [
                'Quick sort (in place)',
                '`O(n log n)`',
                '`O(n log n)`',
                '`O(n²)`',
                '`O(log n)`',
                'no'
              ]
            ]
          },
          {
            t: 'p',
            text: 'Libraries mix these ideas. Python’s `sorted` uses **Timsort**, a stable hybrid that finds runs already in order, extends short ones with insertion sort and merges them: O(n log n) in the worst case and close to O(n) on nearly sorted data. And the lower bound only applies to **comparison** sorts: test marks from 0 to 100 can be sorted by counting how many of each mark there are, with no comparisons at all (counting sort, O(n + k) for k possible values).'
          }
        ],
        practice: [
          {
            q: 'The sorted list [2, 5, 9, 14, 20, 27, 33, 38, 41, 47, 52, 60, 66, 71, 80] has positions 0 to 14. Trace binary search for 66. What is the most probes a search in this list can take, and in a sorted list of a million items?',
            a: 'lo = 0, hi = 14: mid = 7, items[7] = 38 < 66, so lo = 8. lo = 8, hi = 14: mid = 11, items[11] = 60 < 66, so lo = 12. lo = 12, hi = 14: mid = 13, items[13] = 71 > 66, so hi = 12. lo = hi = 12: mid = 12, items[12] = 66, found after 4 probes. The maximum is ⌊log₂ 15⌋ + 1 = 3 + 1 = 4 probes. For a million items it is ⌊log₂ 1 000 000⌋ + 1 = 19 + 1 = 20, since 2¹⁹ = 524 288 ≤ 10⁶ < 2²⁰.'
          },
          {
            q: 'Bubble sort [4, 1, 3, 2] with the early stop. Write the list after each pass, and count comparisons and swaps. How many inversions did the list have?',
            a: 'Pass 1 (3 comparisons): (4, 1) swap → [1, 4, 3, 2]; (4, 3) swap → [1, 3, 4, 2]; (4, 2) swap → [1, 3, 2, 4]. Pass 2 (2 comparisons): (1, 3) no swap; (3, 2) swap → [1, 2, 3, 4]. Pass 3 (1 comparison): (1, 2) no swap, and with no swaps the sort stops. Total 6 comparisons and 4 swaps. The inversions were (4, 1), (4, 3), (4, 2) and (3, 2): 4, one removed by each swap.'
          },
          {
            q: 'Merge sort on 8 items makes at most 17 comparisons. What is the lower bound ⌈log₂(8!)⌉? How close is merge sort to the best possible?',
            a: '8! = 40 320. Since 2¹⁵ = 32 768 < 40 320 ≤ 65 536 = 2¹⁶, ⌈log₂(40 320)⌉ = 16. So no comparison sort can always sort 8 items in fewer than 16 comparisons, and merge sort needs at most 17: only one more than the bound.'
          },
          {
            q: 'Quick sort uses the first item as its pivot. How many comparisons does it make on [1, 2, 3, 4, 5, 6]? Which pivot would give a better split, and how many comparisons does the first partition then make?',
            a: 'The pivot 1 is the smallest item, so the partition makes 5 comparisons and leaves [2, 3, 4, 5, 6] on one side. The same happens at every level: 5 + 4 + 3 + 2 + 1 = 15 comparisons, which is n(n − 1)/2 for n = 6, the worst case. Choosing the middle item 4 (position 6 // 2 = 3) as the pivot splits the rest into [1, 2, 3] and [5, 6]; the first partition still makes 5 comparisons, but the parts are now balanced, so the recursion is only about log₂ n levels deep.'
          }
        ],
        exercises: [
          {
            task: 'Write `binary_search(items, target)` that returns a pair `(index, probes)`, with index −1 if the target is missing. Search the given sorted list for 66, 2, 80 and 50, printing one line each in the form `66: index 12, probes 4`.',
            starter: `items = [2, 5, 9, 14, 20, 27, 33, 38, 41, 47, 52, 60, 66, 71, 80]

def binary_search(items, target):
    lo, hi = 0, len(items) - 1
    probes = 0
    # loop while lo <= hi, probe the middle, move lo or hi
    return -1, probes

for t in [66, 2, 80, 50]:
    index, probes = binary_search(items, t)
    print(f'{t}: index {index}, probes {probes}')`,
            hint: 'Inside `while lo <= hi:` set `mid = (lo + hi) // 2` and add 1 to probes. Return `mid, probes` if it matches; otherwise move `lo = mid + 1` or `hi = mid - 1`. Searching for 50 should give index −1 after 4 probes.',
            solution: `items = [2, 5, 9, 14, 20, 27, 33, 38, 41, 47, 52, 60, 66, 71, 80]

def binary_search(items, target):
    lo, hi = 0, len(items) - 1
    probes = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        probes += 1
        if items[mid] == target:
            return mid, probes
        if items[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1, probes

for t in [66, 2, 80, 50]:
    index, probes = binary_search(items, t)
    print(f'{t}: index {index}, probes {probes}')`,
            output: `66: index 12, probes 4
2: index 0, probes 4
80: index 14, probes 4
50: index -1, probes 4`
          },
          {
            task: 'Write `insertion_sort(items)` that returns `(sorted_list, comparisons, shifts)`, where a comparison is each time the key is compared with an item to its left and a shift is each time an item moves one place right. Print the result for [5, 2, 4, 6, 1, 3], then for `list(range(10))` and for `list(range(9, -1, -1))`, one line each in the form `[1, 2, 3, 4, 5, 6] comparisons = 12, shifts = 9`.',
            starter: `def insertion_sort(items):
    a = list(items)
    comparisons = 0
    shifts = 0
    # for each position i from 1: take key = a[i], move bigger items
    # to the right, counting comparisons and shifts, then insert key
    return a, comparisons, shifts

for data in [[5, 2, 4, 6, 1, 3], list(range(10)), list(range(9, -1, -1))]:
    a, c, s = insertion_sort(data)
    print(f'{a} comparisons = {c}, shifts = {s}')`,
            hint: 'Use `while j >= 0:` with `comparisons += 1` first, then `break` if `a[j] <= key`, otherwise shift `a[j + 1] = a[j]`, add 1 to shifts and decrease j. The reversed list of 10 needs 45 of each.',
            solution: `def insertion_sort(items):
    a = list(items)
    comparisons = 0
    shifts = 0
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0:
            comparisons += 1
            if a[j] <= key:
                break
            a[j + 1] = a[j]
            shifts += 1
            j -= 1
        a[j + 1] = key
    return a, comparisons, shifts

for data in [[5, 2, 4, 6, 1, 3], list(range(10)), list(range(9, -1, -1))]:
    a, c, s = insertion_sort(data)
    print(f'{a} comparisons = {c}, shifts = {s}')`,
            output: `[1, 2, 3, 4, 5, 6] comparisons = 12, shifts = 9
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9] comparisons = 9, shifts = 0
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9] comparisons = 45, shifts = 45`
          },
          {
            task: 'Write `merge(left, right)` that merges two sorted lists and returns `(merged, comparisons)`. The `merge_sort` below already uses it. Print the merge of [1, 4, 7, 10] and [2, 3, 8], then the result of `merge_sort` on [38, 27, 43, 3, 9, 82, 10, 19], each as `[...] comparisons = 6`.',
            starter: `def merge(left, right):
    out = []
    comparisons = 0
    # compare the front items, move the smaller one, then copy the rest
    return out, comparisons

def merge_sort(items):
    if len(items) <= 1:
        return list(items), 0
    mid = len(items) // 2
    a, c1 = merge_sort(items[:mid])
    b, c2 = merge_sort(items[mid:])
    merged, c3 = merge(a, b)
    return merged, c1 + c2 + c3

m, c = merge([1, 4, 7, 10], [2, 3, 8])
print(f'{m} comparisons = {c}')
s, c = merge_sort([38, 27, 43, 3, 9, 82, 10, 19])
print(f'{s} comparisons = {c}')`,
            hint: 'Keep positions i and j. While both lists have items left, count a comparison and append the smaller front item, advancing its position. Finally add `left[i:] + right[j:]`.',
            solution: `def merge(left, right):
    out = []
    comparisons = 0
    i = j = 0
    while i < len(left) and j < len(right):
        comparisons += 1
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    out += left[i:] + right[j:]
    return out, comparisons

def merge_sort(items):
    if len(items) <= 1:
        return list(items), 0
    mid = len(items) // 2
    a, c1 = merge_sort(items[:mid])
    b, c2 = merge_sort(items[mid:])
    merged, c3 = merge(a, b)
    return merged, c1 + c2 + c3

m, c = merge([1, 4, 7, 10], [2, 3, 8])
print(f'{m} comparisons = {c}')
s, c = merge_sort([38, 27, 43, 3, 9, 82, 10, 19])
print(f'{s} comparisons = {c}')`,
            output: `[1, 2, 3, 4, 7, 8, 10] comparisons = 6
[3, 9, 10, 19, 27, 38, 43, 82] comparisons = 17`
          }
        ]
      },
      {
        id: 'cs-data-structures',
        title: 'Data structures',
        summary: 'Build arrays, stacks, queues, linked lists, hash tables and binary search trees from scratch, count the steps each operation takes, and choose the right structure for a job.',
        blocks: [
          {
            t: 'p',
            text: 'How data is laid out in memory decides how fast an algorithm can be: binary search needs a sorted list in which any position can be reached in one step. A **data structure** is a way of organising data in memory together with the operations it supports, such as adding, finding and removing an item.'
          },
          {
            t: 'p',
            text: 'It helps to separate **what** from **how**. An **abstract data type** says which operations exist and what they do; a data structure says how they are carried out in memory, which decides their step counts. The same abstract type can be built in several ways, with different speeds.'
          },
          {
            t: 'p',
            text: 'The simplest structure is the **array**: n items of the same size stored side by side in one block of memory. In the lesson on memory circuits you saw that RAM is a long row of numbered cells. If an array starts at address `base` and each item takes s bytes, item i lives at address `base + i × s`. One multiplication and one addition find any item, so **reading or writing a[i] is O(1)**, whether i is 3 or 3 million. This is called **random access**.'
          },
          {
            t: 'example',
            title: 'Array addresses and the work of shifting',
            question: 'An array of 4-byte whole numbers starts at address 1000. Where is item 7? An array holds 1000 items and we insert a new item at the front: how many items must move?',
            steps: [
              'Items are numbered from 0, so item 7 has 7 items before it, taking 7 × 4 = 28 bytes.',
              'Its address is 1000 + 7 × 4 = 1028. Item 0 is at 1000, item 1 at 1004, and so on.',
              'The block must stay in order with no gaps, so inserting at the front means moving every item one place along, starting from the last so that nothing is overwritten.',
              'That is 1000 moves for 1000 items: inserting (or deleting) at the front of an array is O(n), while adding at the end, if there is room, is O(1).'
            ],
            answer: 'Item 7 is at address 1028, found in one step. Inserting at the front takes 1000 moves, one per item.'
          },
          {
            t: 'p',
            text: 'A fixed block has a fixed size, yet Python lists grow as you append. A **dynamic array** keeps spare room; when the block is full it gets a bigger block and copies every item across. Copying is O(n), but if the capacity **doubles** each time, copies are rare. Appending n items in total copies at most 1 + 2 + 4 + … + (largest power of 2 below n) < 2n items, so the average work per append is constant: append is **O(1) amortised**, meaning averaged over a long run of operations. (CPython grows lists by about an eighth rather than doubling; any fixed growth factor gives the same result.)'
          },
          {
            t: 'code',
            title: 'A dynamic array that counts its copies',
            code: `class DynamicArray:
    """A growable array built on fixed-size blocks of cells."""
    def __init__(self):
        self.capacity = 1
        self.size = 0
        self.cells = [None]       # stands for one fixed block of memory
        self.copies = 0           # items moved when the block was full

    def append(self, value):
        if self.size == self.capacity:          # full: get a new block
            bigger = [None] * (2 * self.capacity)
            for i in range(self.size):
                bigger[i] = self.cells[i]
                self.copies += 1
            self.cells = bigger
            self.capacity *= 2
        self.cells[self.size] = value
        self.size += 1

    def get(self, i):
        return self.cells[i]      # one step for any i

for n in [10, 100, 1000, 10000]:
    a = DynamicArray()
    for k in range(n):
        a.append(k * k)
    print(f'n = {n:>5}: capacity {a.capacity:>5}, copies {a.copies:>5},'
          f' copies per append {a.copies / n:.2f}')
print('item 7 is', a.get(7))`,
            output: `n =    10: capacity    16, copies    15, copies per append 1.50
n =   100: capacity   128, copies   127, copies per append 1.27
n =  1000: capacity  1024, copies  1023, copies per append 1.02
n = 10000: capacity 16384, copies 16383, copies per append 1.64
item 7 is 49`,
            explain: [
              'The list `[None] * capacity` stands for a fixed block of memory: we only write into existing cells and never let Python grow it.',
              'When `size == capacity` the block is full: a block twice as big is made and every item is copied, which is the expensive moment. The counter records every copied item.',
              'Copies per append stay below 2 for every n: the rare big copies, spread over all the cheap appends, average out to a constant.'
            ]
          },
          {
            t: 'p',
            text: 'A **stack** is a pile: you can only add (**push**) or remove (**pop**) at the top, so the last item in is the first out (**LIFO**). Both operations are O(1) when the top is the end of a dynamic array. The undo button keeps your edits on a stack; when one function calls another, the computer pushes the place to return to onto the **call stack** and pops it when the function returns; and compilers use stacks to check brackets and evaluate expressions.'
          },
          {
            t: 'code',
            title: 'A stack that checks brackets',
            code: `class Stack:
    def __init__(self):
        self.items = []
    def push(self, x):            # O(1): add at the top (the end)
        self.items.append(x)
    def pop(self):                # O(1): remove from the top
        return self.items.pop()
    def is_empty(self):
        return len(self.items) == 0

OPENER = {')': '(', ']': '[', '}': '{'}

def balanced(text):
    s = Stack()
    for ch in text:
        if ch in '([{':
            s.push(ch)                    # remember what must be closed
        elif ch in OPENER:
            if s.is_empty() or s.pop() != OPENER[ch]:
                return False              # wrong or missing opener
    return s.is_empty()                   # nothing left unclosed

for t in ['(a + b) * [c - d]', '{[()()]}', '(]', '((x)', 'f(a[0)]']:
    print(f'{t:<18} balanced: {balanced(t)}')`,
            output: `(a + b) * [c - d]  balanced: True
{[()()]}           balanced: True
(]                 balanced: False
((x)               balanced: False
f(a[0)]            balanced: False`,
            explain: [
              'A closing bracket must match the most recent unclosed opener, which is exactly the top of the stack, so we pop and compare.',
              '`(]` fails on a mismatch, `((x)` fails because an opener is left on the stack at the end, and `f(a[0)]` fails because the `)` arrives while `[` is still open.',
              'Each character is pushed or popped at most once, so the check is O(n) for a text of n characters.'
            ]
          },
          {
            t: 'check',
            q: 'Evaluate the postfix expression `5 1 2 + 4 × + 3 −` with a stack. In postfix, each operator acts on the two values below it on the stack.',
            a: 'Push 5, 1, 2. "+" pops 2 and 1 and pushes 3: stack 5, 3. Push 4. "×" pops 4 and 3 and pushes 12: stack 5, 12. "+" pops 12 and 5 and pushes 17. Push 3. "−" pops 3 and 17 and pushes 17 − 3 = 14. The answer is **14**: the same as 5 + (1 + 2) × 4 − 3, with no brackets needed.'
          },
          {
            t: 'p',
            text: 'A **queue** is the opposite: items join at the back (**enqueue**) and leave from the front (**dequeue**), so the first in is the first out (**FIFO**), like a queue at a bus stop. The operating system queues processes waiting for their turn on the CPU (see the scheduler in the lesson on operating systems), and in the next lesson breadth-first search explores a map with a queue.'
          },
          {
            t: 'p',
            text: 'A tempting way to code a queue is a Python list with `pop(0)`, but removing the front item shifts all the others: O(n). The classic fix is a **ring buffer**: a fixed array of cells and a `head` position. Dequeue reads the cell at head and moves head on by one; enqueue writes just after the last item. Both wrap round to cell 0 using the remainder `% capacity`, so nothing ever shifts. (Python’s `collections.deque` gives the same O(1) behaviour ready-made.)'
          },
          {
            t: 'code',
            title: 'A ring-buffer queue running a round-robin scheduler',
            code: `class Queue:
    """A first-in, first-out queue in a fixed ring of cells."""
    def __init__(self, capacity):
        self.cells = [None] * capacity
        self.head = 0             # position of the front item
        self.size = 0

    def enqueue(self, x):         # O(1): write just after the last item
        if self.size == len(self.cells):
            raise OverflowError('queue is full')
        tail = (self.head + self.size) % len(self.cells)
        self.cells[tail] = x
        self.size += 1

    def dequeue(self):            # O(1): read the front, move head on
        if self.size == 0:
            raise IndexError('queue is empty')
        x = self.cells[self.head]
        self.cells[self.head] = None
        self.head = (self.head + 1) % len(self.cells)
        self.size -= 1
        return x

# Round-robin: each job runs for one time slice, then queues again
need = {'A': 3, 'B': 1, 'C': 2}       # slices each job still needs
q = Queue(4)
for job in need:
    q.enqueue(job)
order = []
while q.size > 0:
    job = q.dequeue()
    order.append(job)
    need[job] -= 1
    if need[job] > 0:
        q.enqueue(job)                # back of the queue
print('slices run in order:', ' '.join(order))
print('cells now:', q.cells, ' head =', q.head)`,
            output: `slices run in order: A B C A C A
cells now: [None, None, None, None]  head = 2`,
            explain: [
              '`(self.head + self.size) % len(self.cells)` is the cell just after the last item, wrapping from the end of the ring back to cell 0.',
              'Job A needs 3 slices, B needs 1 and C needs 2. Each dequeued job runs one slice and rejoins the back if it is not finished, giving the fair order A B C A C A.',
              'Six slices passed through only 4 cells: head ends at position 2, having gone round the ring, and no item was ever shifted.'
            ]
          },
          {
            t: 'p',
            text: 'Arrays keep items side by side. A **linked list** lets them live anywhere in memory: each item sits in a **node** that also holds a **reference** (in lower-level languages, a **pointer**: the memory address) to the next node. The list itself only remembers the first node, the **head**, and the last node points to nothing, `None`. To add a node at the front, make it point at the old head and make it the new head: two assignments, O(1), with no shifting at all. The catch is elsewhere: there is no `base + i × s` formula, so reaching item i means following i links, O(n).'
          },
          {
            t: 'code',
            title: 'A linked list of songs',
            code: `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next          # a reference to the next node, or None

class LinkedList:
    def __init__(self):
        self.head = None

    def push_front(self, value):  # O(1): new node points at old head
        self.head = Node(value, self.head)

    def find(self, value):        # O(n): follow the links one by one
        node, steps = self.head, 0
        while node is not None:
            steps += 1
            if node.value == value:
                return steps
            node = node.next
        return None

    def remove(self, value):      # unlink the first node holding value
        prev, node = None, self.head
        while node is not None and node.value != value:
            prev, node = node, node.next
        if node is None:
            return
        if prev is None:
            self.head = node.next
        else:
            prev.next = node.next     # skip over the node

    def __str__(self):
        parts, node = [], self.head
        while node is not None:
            parts.append(str(node.value))
            node = node.next
        return ' -> '.join(parts + ['None'])

songs = LinkedList()
for s in ['Rain', 'Echo', 'Tide', 'Moss']:
    songs.push_front(s)
print(songs)
print('Echo found after', songs.find('Echo'), 'steps')
songs.remove('Tide')
print(songs)`,
            output: `Moss -> Tide -> Echo -> Rain -> None
Echo found after 3 steps
Moss -> Echo -> Rain -> None`,
            explain: [
              'Each `push_front` puts the new song before the others, so the list comes out in reverse order of insertion: Moss was added last and is now the head.',
              '`find` has to walk from the head: Echo is the third node, so 3 steps. There is no shortcut to the middle of a linked list.',
              'Removing Tide only changes one reference: the node before it (Moss) now points past it to Echo. Nothing else moves, unlike deleting from the middle of an array.'
            ]
          },
          {
            t: 'p',
            text: 'Now the star of practical programming, the **hash table**, which finds an item by its key in O(1) steps on average. The idea: keep an array of m **buckets**, and use a **hash function** h to turn each key into a bucket number from 0 to m − 1. To store or look up the key, go straight to bucket h(key). Python’s `dict` and `set` are hash tables, which is why `word in my_set` is fast while `word in my_list` is O(n).'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Hash tables',
            text: [
              'A **hash function** turns a key into a whole number. It must be **deterministic** (same key, same number), quick to compute, and spread typical keys evenly over the buckets.',
              'A **collision** happens when two different keys land in the same bucket. Collisions cannot be avoided: there are far more possible keys than buckets.',
              '**Chaining** keeps a short list in each bucket and searches it. **Open addressing** stores one key per cell and, on a collision, tries the next cells in turn (**linear probing**: h, h + 1, h + 2, …, wrapping round).',
              'The **load factor** is α = n/m, keys per bucket. Keeping α below a limit, say 0.75, by doubling m and re-inserting everything (**rehashing**) keeps every operation O(1) on average, amortised just like a dynamic array.'
            ]
          },
          {
            t: 'example',
            title: 'A poor hash and a better one',
            question: 'Hash the words "cat", "act" and "dog" into m = 7 buckets, first with the sum of their character codes mod 7, then with the polynomial hash h = ((c₀ × 31 + c₁) × 31 + c₂) mod 7. The codes are c = 99, a = 97, t = 116, d = 100, o = 111, g = 103.',
            steps: [
              'Sum hash: "cat" gives 99 + 97 + 116 = 312, and 312 = 7 × 44 + 4, so bucket 4. "act" has the same letters, the same sum and the same bucket 4: every anagram collides. "dog" gives 314, bucket 6.',
              'Polynomial hash for "cat", taking the remainder after every step to keep numbers small: 99 mod 7 = 1; then (1 × 31 + 97) mod 7 = 128 mod 7 = 2; then (2 × 31 + 116) mod 7 = 178 mod 7 = 3. Bucket 3.',
              'For "act": 97 mod 7 = 6; (6 × 31 + 99) mod 7 = 285 mod 7 = 5; (5 × 31 + 116) mod 7 = 271 mod 7 = 5. Bucket 5.',
              'For "dog": 100 mod 7 = 2; (2 × 31 + 111) mod 7 = 173 mod 7 = 5; (5 × 31 + 103) mod 7 = 258 mod 7 = 6. Bucket 6.',
              'Taking the remainder at every step gives the same answer as computing the whole number first (98 262 for "cat", which is 3 more than a multiple of 7), because remainders respect addition and multiplication.'
            ],
            answer: 'The sum hash puts "cat" and "act" in the same bucket; the polynomial hash, which depends on the order of the letters, separates them (buckets 3, 5 and 6).'
          },
          {
            t: 'p',
            text: 'Collisions arrive sooner than you might expect: by the **birthday paradox**, among just 23 people there is a better than even chance (about 50.7%) that two share a birthday, even with 365 days to choose from. So every hash table must handle them.'
          },
          {
            t: 'code',
            title: 'A hash table with chaining counts the words in a newsletter',
            code: `def h(key, m):
    """Polynomial hash of a string, reduced to a bucket number 0..m-1."""
    code = 0
    for ch in key:
        code = (31 * code + ord(ch)) % m
    return code

class HashTable:
    def __init__(self, m=8):
        self.buckets = [[] for _ in range(m)]   # chaining: list per bucket
        self.count = 0

    def put(self, key, value):
        bucket = self.buckets[h(key, len(self.buckets))]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value                 # key already there
                return
        bucket.append([key, value])
        self.count += 1
        if self.count > 0.75 * len(self.buckets):
            self.grow()                         # keep the load factor low

    def get(self, key, default=0):
        for k, v in self.buckets[h(key, len(self.buckets))]:
            if k == key:
                return v
        return default

    def grow(self):
        pairs = [p for b in self.buckets for p in b]
        self.buckets = [[] for _ in range(2 * len(self.buckets))]
        for k, v in pairs:
            self.buckets[h(k, len(self.buckets))].append([k, v])

text = ('the club meets on friday and the club newsletter says the '
        'meeting starts at four and ends at six on friday')
counts = HashTable()
for word in text.split():
    counts.put(word, counts.get(word) + 1)
m = len(counts.buckets)
print(f'{counts.count} different words, {m} buckets,'
      f' load factor {counts.count / m:.2f}')
lengths = [len(b) for b in counts.buckets]
print('empty buckets:', lengths.count(0), ' longest chain:', max(lengths))
for i, b in enumerate(counts.buckets):
    if len(b) > 1:
        print(f'bucket {i} holds', [k for k, v in b])
print('the:', counts.get('the'), ' friday:', counts.get('friday'),
      ' tuesday:', counts.get('tuesday'))`,
            output: `14 different words, 32 buckets, load factor 0.44
empty buckets: 20  longest chain: 2
bucket 17 holds ['the', 'starts']
bucket 31 holds ['on', 'friday']
the: 3  friday: 2  tuesday: 0`,
            explain: [
              'We write our own hash function because Python’s built-in `hash` of a string changes every time Python starts. That randomness is a deliberate defence: it stops an attacker from choosing keys that all collide and slow a web server to a crawl.',
              'The table started with 8 buckets and doubled twice as words arrived, ending with 14 words in 32 buckets, a load factor of 0.44. Two buckets hold two words each; every other chain is 0 or 1 long.',
              'Each word needs one `get` and one `put`, each O(1) on average, so counting n words is O(n); with a plain list of pairs it would be O(n²).'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Average comparisons per search as the table fills',
              xlabel: 'load factor α = n/m',
              ylabel: 'comparisons',
              series: [
                {
                  kind: 'line',
                  x: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9],
                  y: [1, 1.025, 1.05, 1.075, 1.1, 1.125, 1.15, 1.175, 1.2, 1.225, 1.25, 1.275, 1.3, 1.325, 1.35, 1.375, 1.4, 1.425, 1.45],
                  label: 'chaining, found'
                },
                {
                  kind: 'line',
                  x: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9],
                  y: [1, 1.026, 1.056, 1.088, 1.125, 1.167, 1.214, 1.269, 1.333, 1.409, 1.5, 1.611, 1.75, 1.929, 2.167, 2.5, 3, 3.833, 5.5],
                  label: 'linear probing, found'
                },
                {
                  kind: 'line',
                  x: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85],
                  y: [1, 1.054, 1.117, 1.192, 1.281, 1.389, 1.52, 1.683, 1.889, 2.153, 2.5, 2.969, 3.625, 4.582, 6.056, 8.5, 13, 22.72],
                  label: 'linear probing, not found',
                  dashed: true
                }
              ],
              marks: [
                { x: 0.75, y: 2.5, label: 'α = 0.75: 2.5' },
                { x: 0.75, y: 8.5, label: 'α = 0.75: 8.5' }
              ]
            }
          },
          {
            t: 'p',
            text: 'The chart shows the classic estimates (due to Donald Knuth) for a hash function that spreads keys evenly. With chaining, a successful search makes about 1 + α/2 comparisons, cheap even when the table is full. With linear probing, keys bunch into **clusters** of filled cells: a search for a missing key averages ½(1 + 1/(1 − α)²) probes, 8.5 at α = 0.75 and 50.5 at α = 0.9. So open-addressing tables are rehashed well before they fill up.'
          },
          {
            t: 'p',
            text: 'Finally, **trees**: a hierarchy with one **root** node at the top, where every other node has exactly one **parent** and any number of **children**, and nodes with no children are **leaves**. You have met trees already: folders on a disk, the parse tree of an expression (the lesson on compilers and interpreters) and the decision tree for sorting. A **binary tree** gives each node at most two children, left and right; its **height** h is the number of levels on the longest path from the root to a leaf (some books count edges, one fewer).'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Binary search tree (BST)',
            text: [
              'A binary tree in which every node’s key is bigger than all keys in its left subtree and smaller than all keys in its right subtree.',
              '**Search**: start at the root; if the key is smaller go left, if bigger go right, until you find it or fall off the tree. **Insert**: search, and hang the new node where the search fell off.',
              'Both take at most h comparisons, one per level. A **balanced** tree has h ≈ log₂ n, giving O(log n); a tree built from keys arriving in sorted order is a chain with h = n, giving O(n).',
              'Visiting left subtree, node, right subtree (**in-order traversal**) lists the keys in sorted order.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'The BST built from 50, 30, 70, 20, 40, 60, 80',
              xlabel: 'keys in sorted order',
              ylabel: 'level',
              series: [
                {
                  kind: 'line',
                  x: [4, 2, 1, 2, 3, 2, 4, 6, 5, 6, 7],
                  y: [3, 2, 1, 2, 1, 2, 3, 2, 1, 2, 1],
                  label: 'tree edges'
                },
                { kind: 'scatter', x: [4, 2, 6, 1, 3, 5, 7], y: [3, 2, 2, 1, 1, 1, 1], label: 'nodes' },
                { kind: 'line', x: [4, 6, 5], y: [3, 2, 1], label: 'search for 65', dashed: true }
              ],
              marks: [
                { x: 4, y: 3, label: '50' },
                { x: 2, y: 2, label: '30' },
                { x: 6, y: 2, label: '70' },
                { x: 1, y: 1, label: '20' },
                { x: 3, y: 1, label: '40' },
                { x: 5, y: 1, label: '60' },
                { x: 7, y: 1, label: '80' }
              ]
            }
          },
          {
            t: 'example',
            title: 'Building and searching a BST',
            question: 'Insert 50, 30, 70, 20, 40, 60, 80 in that order into an empty BST. Then search for 60 and for 65, counting comparisons. What happens if the same keys arrive in sorted order?',
            steps: [
              '50 becomes the root. 30 < 50 goes left; 70 > 50 goes right. 20 < 50, then 20 < 30: left child of 30. 40 < 50, then 40 > 30: right child of 30.',
              '60 > 50, then 60 < 70: left child of 70. 80 > 50, then 80 > 70: right child of 70. The tree is perfectly balanced, with 3 levels for 7 keys (2³ − 1 = 7).',
              'Search 60: compare with 50 (go right), 70 (go left), 60 (found). 3 comparisons.',
              'Search 65: 50 (right), 70 (left), 60 (65 > 60, go right), and 60 has no right child, so 65 is not in the tree. 3 comparisons, the dashed path on the chart.',
              'Inserted as 20, 30, 40, 50, 60, 70, 80, every key is bigger than all before it and goes right: the tree is a chain of 7 levels, and a search may take 7 comparisons, no better than a linked list.'
            ],
            answer: 'Balanced: at most 3 comparisons. Built from sorted keys: up to 7. The shape, and so the speed, depends on the order of insertion.'
          },
          {
            t: 'code',
            title: 'A binary search tree, balanced and unbalanced',
            code: `import random

class TreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None          # smaller keys go left
        self.right = None         # bigger keys go right

def insert(root, key):
    if root is None:
        return TreeNode(key)
    if key < root.key:
        root.left = insert(root.left, key)
    elif key > root.key:
        root.right = insert(root.right, key)
    return root

def search(root, key):
    steps = 0
    while root is not None:
        steps += 1
        if key == root.key:
            return True, steps
        root = root.left if key < root.key else root.right
    return False, steps

def in_order(root, out):          # left subtree, node, right subtree
    if root is not None:
        in_order(root.left, out)
        out.append(root.key)
        in_order(root.right, out)
    return out

def levels(root):
    if root is None:
        return 0
    return 1 + max(levels(root.left), levels(root.right))

def build(keys):
    root = None
    for k in keys:
        root = insert(root, k)
    return root

root = build([50, 30, 70, 20, 40, 60, 80])
print('in order:', in_order(root, []))
print('find 60:', search(root, 60), ' find 65:', search(root, 65))

random.seed(1)
keys = list(range(500))
random.shuffle(keys)
print('500 shuffled keys: levels =', levels(build(keys)))
print('100 keys in order: levels =', levels(build(range(1, 101))))`,
            output: `in order: [20, 30, 40, 50, 60, 70, 80]
find 60: (True, 3)  find 65: (False, 3)
500 shuffled keys: levels = 18
100 keys in order: levels = 100`,
            explain: [
              '`insert` and `levels` are **recursive**: a tree is a node plus two smaller trees, so the code for a tree calls itself on the subtrees, stopping at an empty tree (`None`).',
              'The in-order traversal prints the keys sorted, and the searches match the worked example: 3 comparisons each.',
              '500 shuffled keys give 18 levels: twice the best possible 9 (2⁹ = 512), but nowhere near 500. 100 sorted keys give a 100-level chain. **Self-balancing** trees, such as AVL and red–black trees, rearrange nodes after each insert to keep the height O(log n).'
            ]
          },
          {
            t: 'table',
            caption: 'Step counts for the main operations',
            head: ['Structure', 'Get item i', 'Search for a value', 'Insert', 'Delete'],
            rows: [
              [
                'Array (dynamic)',
                '`O(1)`',
                '`O(n)`, or `O(log n)` if sorted',
                '`O(1)` amortised at the end, `O(n)` at the front',
                '`O(n)` (shifting)'
              ],
              ['Linked list', '`O(n)`', '`O(n)`', '`O(1)` at the head', '`O(1)` once found'],
              ['Stack', 'top only', '–', 'push `O(1)`', 'pop `O(1)`'],
              ['Queue (ring buffer)', 'front only', '–', 'enqueue `O(1)`', 'dequeue `O(1)`'],
              [
                'Hash table',
                '–',
                '`O(1)` average, `O(n)` worst',
                '`O(1)` average',
                '`O(1)` average'
              ],
              ['Balanced BST', '–', '`O(log n)`', '`O(log n)`', '`O(log n)`']
            ]
          },
          {
            t: 'note',
            text: 'Choosing a structure. Jump to position i? An array. Add and remove at one end only? A stack; first come, first served? A queue. Look things up by name? A hash table. Keys in sorted order, or the nearest key to a value? A balanced search tree. Pitfalls: `list.pop(0)` and `list.insert(0, x)` are O(n); a hash table is only as good as its hash function; a search tree fed sorted data becomes a linked list. In the next lesson graphs are stored with lists and dictionaries and explored with queues and stacks.'
          }
        ],
        practice: [
          {
            q: 'An array of 8-byte numbers starts at address 2000. What is the address of item 25? A dynamic array starts with capacity 1 and doubles when full: how many item copies happen during the first 33 appends, and what is the capacity at the end?',
            a: 'Item 25 is at 2000 + 25 × 8 = 2200. The array is full, and copies everything, when the 2nd, 3rd, 5th, 9th, 17th and 33rd items arrive, copying 1, 2, 4, 8, 16 and 32 items. The total is 1 + 2 + 4 + 8 + 16 + 32 = 63 copies, fewer than 2 × 33 = 66, and the capacity ends at 64.'
          },
          {
            q: 'A ring-buffer queue has capacity 5, head = 0 and size 0. Carry out: enqueue A, enqueue B, enqueue C, dequeue, dequeue, enqueue D, enqueue E, enqueue F. Give the cells, head and size at the end. Which item leaves next?',
            a: 'A, B, C go into cells 0, 1, 2 (size 3). The two dequeues return A then B, leaving head = 2, size 1. D goes to (2 + 1) mod 5 = 3, E to (2 + 2) mod 5 = 4 and F to (2 + 3) mod 5 = 0, wrapping round. The cells are [F, empty, C, D, E], head = 2, size = 4. The next to leave is C, the oldest item still waiting.'
          },
          {
            q: 'Insert the keys 12, 7, 3, 22, 18, 10 into a chained hash table with h(k) = k mod 5. Show the buckets and the load factor. How many comparisons does a search for 22 make? Repeat with h(k) = k mod 7.',
            a: 'mod 5: 12 → 2, 7 → 2, 3 → 3, 22 → 2, 18 → 3, 10 → 0. Bucket 0: [10]; bucket 2: [12, 7, 22]; bucket 3: [3, 18]; buckets 1 and 4 empty. Load factor 6/5 = 1.2. Searching for 22 compares with 12, 7 and 22: 3 comparisons. mod 7: 12 → 5, 7 → 0, 3 → 3, 22 → 1, 18 → 4, 10 → 3. Only 3 and 10 share bucket 3, so 22 is found in 1 comparison and the load factor is 6/7 ≈ 0.86. A prime number of buckets often spreads keys better.'
          },
          {
            q: 'Insert 15, 9, 22, 4, 12, 18, 30, 10 in that order into an empty BST. How many levels does it have? Which nodes are compared in a search for 11? Write the in-order traversal.',
            a: '15 is the root; 9 goes left, 22 right; 4 is the left child of 9 and 12 its right child; 18 is the left child of 22 and 30 its right child; 10 goes left of 15, right of 9, left of 12, so it is the left child of 12. The longest path is 15, 9, 12, 10: 4 levels. A search for 11 compares with 15 (go left), 9 (go right), 12 (go left), 10 (go right), finds no right child and stops: not found after 4 comparisons. In order: 4, 9, 10, 12, 15, 18, 22, 30.'
          }
        ],
        exercises: [
          {
            task: 'Write `evaluate(expression)` that evaluates a postfix expression of whole numbers and the operators `+`, `-` and `*`, separated by spaces, using a list as a stack. For each expression in the list, print a line such as `3 4 + 2 * = 14`.',
            starter: `def evaluate(expression):
    stack = []
    for token in expression.split():
        # a number: push it; an operator: pop two values, push the result
        pass
    return 0

tests = ['3 4 + 2 *', '5 1 2 + 4 * + 3 -', '9 2 3 * -',
         '4 2 5 * + 1 3 2 * + -']
for e in tests:
    print(f'{e} = {evaluate(e)}')`,
            hint: 'Pop the right-hand value first: `b = stack.pop()` then `a = stack.pop()`, so that `9 2 3 * -` computes 9 − 6 and not 6 − 9. Push `int(token)` for a number. At the end the answer is the one value left, `stack.pop()`.',
            solution: `def evaluate(expression):
    stack = []
    for token in expression.split():
        if token in ('+', '-', '*'):
            b = stack.pop()
            a = stack.pop()
            if token == '+':
                stack.append(a + b)
            elif token == '-':
                stack.append(a - b)
            else:
                stack.append(a * b)
        else:
            stack.append(int(token))
    return stack.pop()

tests = ['3 4 + 2 *', '5 1 2 + 4 * + 3 -', '9 2 3 * -',
         '4 2 5 * + 1 3 2 * + -']
for e in tests:
    print(f'{e} = {evaluate(e)}')`,
            output: `3 4 + 2 * = 14
5 1 2 + 4 * + 3 - = 14
9 2 3 * - = 3
4 2 5 * + 1 3 2 * + - = 7`
          },
          {
            task: 'Build a hash table with **linear probing**: `table` has 7 cells (None means empty) and h(k) = k mod 7. Write `insert(table, key)` that starts at cell h(k), moves to the next cell (wrapping from 6 to 0) while the cell is taken, stores the key, and returns the number of cells it looked at. Insert 10, 17, 24, 5, 3, 31 in that order, then print the table and the list of probe counts, as `[3, 31, None, 10, 17, 24, 5]` and `probes: [1, 2, 3, 2, 5, 6]`.',
            starter: `table = [None] * 7

def insert(table, key):
    i = key % len(table)
    probes = 1
    # move on while table[i] is taken, counting each cell you look at
    table[i] = key
    return probes

probes = [insert(table, k) for k in [10, 17, 24, 5, 3, 31]]
print(table)
print('probes:', probes)`,
            hint: 'Use `while table[i] is not None:` and inside it `i = (i + 1) % len(table)` and `probes += 1`. Notice how 10, 17 and 24 (all 3 mod 7) form a cluster that later keys have to walk past.',
            solution: `table = [None] * 7

def insert(table, key):
    i = key % len(table)
    probes = 1
    while table[i] is not None:
        i = (i + 1) % len(table)
        probes += 1
    table[i] = key
    return probes

probes = [insert(table, k) for k in [10, 17, 24, 5, 3, 31]]
print(table)
print('probes:', probes)`,
            output: `[3, 31, None, 10, 17, 24, 5]
probes: [1, 2, 3, 2, 5, 6]`
          },
          {
            task: 'Complete the binary search tree: write `insert(root, key)` (returning the root), `in_order(root, out)` and `levels(root)` (the number of levels, 0 for an empty tree). Insert 8, 3, 10, 1, 6, 14, 4, 7, 13 in that order, then print `in order: [1, 3, 4, 6, 7, 8, 10, 13, 14]` and `levels: 4`.',
            starter: `class TreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert(root, key):
    if root is None:
        return TreeNode(key)
    # go left or right and insert there
    return root

def in_order(root, out):
    return out

def levels(root):
    return 0

root = None
for k in [8, 3, 10, 1, 6, 14, 4, 7, 13]:
    root = insert(root, k)
print('in order:', in_order(root, []))
print('levels:', levels(root))`,
            hint: 'In `insert`, set `root.left = insert(root.left, key)` when the key is smaller, and similarly on the right. `in_order` visits left, appends `root.key`, then visits right. `levels` is 0 for `None`, otherwise 1 + the larger of the two subtrees’ levels.',
            solution: `class TreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert(root, key):
    if root is None:
        return TreeNode(key)
    if key < root.key:
        root.left = insert(root.left, key)
    elif key > root.key:
        root.right = insert(root.right, key)
    return root

def in_order(root, out):
    if root is not None:
        in_order(root.left, out)
        out.append(root.key)
        in_order(root.right, out)
    return out

def levels(root):
    if root is None:
        return 0
    return 1 + max(levels(root.left), levels(root.right))

root = None
for k in [8, 3, 10, 1, 6, 14, 4, 7, 13]:
    root = insert(root, k)
print('in order:', in_order(root, []))
print('levels:', levels(root))`,
            output: `in order: [1, 3, 4, 6, 7, 8, 10, 13, 14]
levels: 4`
          }
        ]
      },
      {
        id: 'cs-graphs',
        title: 'Graphs: searching networks and finding shortest paths',
        summary: 'Model maps and networks as graphs, store them as adjacency lists and matrices, explore them with breadth-first and depth-first search, and find shortest routes with Dijkstra’s algorithm.',
        blocks: [
          {
            t: 'p',
            text: 'Many problems are about **connections**: roads between towns, friendships between people, links between web pages, cables between computers, rules such as "this task must happen before that one". A **graph** captures exactly this: a set of things (**vertices**, also called nodes) and the connections between them (**edges**). Graph theory began in 1736, when Leonhard Euler proved that nobody could cross each of the seven bridges of Königsberg exactly once in a single walk; today the same ideas plan your route on a map app and carry this page across the internet.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Graphs',
            text: [
              'A **graph** G = (V, E) is a set V of **vertices** and a set E of **edges**, each joining two vertices. We write n for the number of vertices and m for the number of edges.',
              'In an **undirected** graph edges go both ways (a two-way road); in a **directed** graph each edge has a direction (a one-way street, a link from one web page to another). In a **weighted** graph each edge carries a number, such as a distance in km or a travel time.',
              'Two vertices joined by an edge are **neighbours**. The **degree** of a vertex is its number of edges. A **path** is a sequence of vertices, each joined to the next; a **cycle** is a path that returns to its start.',
              'A graph is **connected** if there is a path between every pair of vertices. A tree, from the previous lesson, is a connected graph with no cycles.'
            ]
          },
          {
            t: 'p',
            text: 'Our running example is a small map: six places A to F joined by eight two-way roads, with lengths in km. A has degree 2 (roads to B and C), B has degree 3, and so on. Add up all the degrees and you get 2 + 3 + 3 + 3 + 3 + 2 = 16, exactly twice the number of roads. This always happens, because every edge adds 1 to the degree of each of its two ends. This **handshake lemma**, sum of degrees = 2m, has a neat consequence: the number of vertices with odd degree is always even.'
          },
          {
            t: 'chart',
            chart: {
              title: 'The example map (not to scale): places A to F and road lengths',
              xlabel: 'west to east',
              ylabel: 'south to north',
              series: [
                {
                  kind: 'line',
                  x: [0, 2, 2, 0, 2, 4, 4, 2, 4, 6, 4],
                  y: [1, 2, 0, 1, 0, 0, 2, 2, 2, 1, 0],
                  label: 'roads'
                },
                { kind: 'scatter', x: [0, 2, 2, 4, 4, 6], y: [1, 2, 0, 2, 0, 1], label: 'places' },
                {
                  kind: 'line',
                  x: [0, 2, 2, 4, 4, 6],
                  y: [1, 0, 2, 2, 0, 1],
                  label: 'shortest route A to F',
                  dashed: true
                }
              ],
              marks: [
                { x: 0, y: 1, label: 'A' },
                { x: 2, y: 2, label: 'B' },
                { x: 2, y: 0, label: 'C' },
                { x: 4, y: 2, label: 'D' },
                { x: 4, y: 0, label: 'E' },
                { x: 6, y: 1, label: 'F' },
                { x: 1, y: 1.5, label: '4 km' },
                { x: 1, y: 0.5, label: '2 km' },
                { x: 2, y: 1, label: '1 km' },
                { x: 3, y: 2, label: '5 km' },
                { x: 3, y: 0, label: '10 km' },
                { x: 4, y: 1, label: '2 km' },
                { x: 5, y: 1.5, label: '6 km' },
                { x: 5, y: 0.5, label: '3 km' }
              ]
            }
          },
          {
            t: 'p',
            text: 'How do we store a graph in memory? There are two standard ways. An **adjacency matrix** is an n × n table M with M[i][j] = 1 if vertices i and j are joined and 0 if not (or the weight, for a weighted graph). Testing whether two vertices are neighbours takes one look, O(1), but the matrix always takes n² cells, and listing the neighbours of a vertex means scanning a whole row, O(n). The Matrix algebra class uses them too: there, the entries of the power Mᵏ count the walks of length k between two vertices.'
          },
          {
            t: 'matrix',
            label: 'M =',
            rows: [
              ['0', '1', '1', '0', '0', '0'],
              ['1', '0', '1', '1', '0', '0'],
              ['1', '1', '0', '0', '1', '0'],
              ['0', '1', '0', '0', '1', '1'],
              ['0', '0', '1', '1', '0', '1'],
              ['0', '0', '0', '1', '1', '0']
            ]
          },
          {
            t: 'p',
            text: 'An **adjacency list** stores, for each vertex, just the list of its neighbours: in Python, a dictionary that maps each vertex to a list, a hash table of dynamic arrays from the previous lesson. It takes O(n + m) memory, and listing the neighbours of v takes as many steps as v has neighbours. Most real graphs are **sparse**, with far fewer edges than the n² possible pairs (a town has a handful of roads, not roads to every other town), so adjacency lists are the usual choice. The matrix wins for **dense** graphs and for fast "is there an edge?" questions.'
          },
          {
            t: 'code',
            title: 'Store the map as an adjacency list and a matrix',
            code: `import numpy as np

roads = [('A', 'B', 4), ('A', 'C', 2), ('B', 'C', 1), ('B', 'D', 5),
         ('C', 'E', 10), ('D', 'E', 2), ('D', 'F', 6), ('E', 'F', 3)]
places = ['A', 'B', 'C', 'D', 'E', 'F']

# Adjacency list: each place maps to a list of (neighbour, km)
adj = {p: [] for p in places}
for u, v, km in roads:
    adj[u].append((v, km))
    adj[v].append((u, km))            # roads go both ways

# Adjacency matrix: M[i][j] = 1 when places i and j are joined
index = {p: i for i, p in enumerate(places)}
M = np.zeros((6, 6), dtype=int)
for u, v, km in roads:
    M[index[u], index[v]] = M[index[v], index[u]] = 1

for p in places:
    print(p, '->', ', '.join(f'{v} ({km} km)' for v, km in adj[p]))
degrees = [len(adj[p]) for p in places]
print('degrees:', degrees, ' sum =', sum(degrees), ' roads =', len(roads))
print('row A of M:', M[0].tolist())
M3 = np.linalg.matrix_power(M, 3)
print('walks of length 3 from A to F:', int(M3[0, 5]))`,
            output: `A -> B (4 km), C (2 km)
B -> A (4 km), C (1 km), D (5 km)
C -> A (2 km), B (1 km), E (10 km)
D -> B (5 km), E (2 km), F (6 km)
E -> C (10 km), D (2 km), F (3 km)
F -> D (6 km), E (3 km)
degrees: [2, 3, 3, 3, 3, 2]  sum = 16  roads = 8
row A of M: [0, 1, 1, 0, 0, 0]
walks of length 3 from A to F: 2`,
            explain: [
              'Each road is added to the lists of both its ends, because the roads are two-way. For a directed graph you would add only `adj[u].append(...)`.',
              'The degrees add up to 16 = 2 × 8, the handshake lemma. The matrix is symmetric, M = Mᵀ, which is true of every undirected graph.',
              'The (A, F) entry of M³ is 2: the walks A–B–D–F and A–C–E–F. No shorter walk exists (the entries of M and M² for A and F are 0), so F is 3 roads from A.'
            ]
          },
          {
            t: 'check',
            q: 'A graph has 1000 vertices and 3000 edges, undirected. How many cells does its adjacency matrix have, and how many entries do its adjacency lists hold in total?',
            a: 'The matrix has 1000 × 1000 = 1 000 000 cells, almost all of them 0. The lists hold 2 × 3000 = 6000 entries, since each edge appears in the lists of both its ends. For a sparse graph like this the lists need over 100 times less space, even counting one list per vertex.'
          },
          {
            t: 'p',
            text: 'Now, how do we explore a graph? **Breadth-first search (BFS)** spreads out from a start vertex like ripples on a pond: first all the neighbours of the start (1 edge away), then all their new neighbours (2 edges away), and so on, layer by layer. To visit vertices in the order they were discovered, BFS keeps them in a **queue**, the first-in, first-out structure from the previous lesson.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Breadth-first search from a start vertex s',
            text: [
              'Set dist[s] = 0 and put s in an empty queue.',
              'While the queue is not empty: take the vertex u from the front. For each neighbour v of u that has not been discovered yet, set dist[v] = dist[u] + 1, record parent[v] = u, and put v at the back of the queue.',
              'At the end, dist[v] is the smallest number of edges from s to v, and following parent links back from v to s gives such a path.'
            ]
          },
          {
            t: 'example',
            title: 'Tracing BFS on the map',
            question: 'Run BFS from A on the example map, taking neighbours in alphabetical order. Give the order of visits, the number of roads to each place and a route to F with the fewest roads.',
            steps: [
              'Start: dist[A] = 0, queue [A].',
              'Take A. Its neighbours B and C are new: dist 1, parent A. Queue [B, C].',
              'Take B. Neighbours A and C are already discovered; D is new: dist[D] = 2, parent B. Queue [C, D].',
              'Take C. A and B are known; E is new: dist[E] = 2, parent C. Queue [D, E].',
              'Take D. B and E are known; F is new: dist[F] = 3, parent D. Queue [E, F]. Taking E and then F discovers nothing new, and the queue empties.',
              'Visit order A, B, C, D, E, F. Following parents back from F: F ← D ← B ← A.'
            ],
            answer: 'Distances in roads: A 0, B 1, C 1, D 2, E 2, F 3. A route with the fewest roads is A → B → D → F (3 roads).'
          },
          {
            t: 'code',
            title: 'Breadth-first search with a queue',
            code: `from collections import deque

adj = {'A': ['B', 'C'], 'B': ['A', 'C', 'D'], 'C': ['A', 'B', 'E'],
       'D': ['B', 'E', 'F'], 'E': ['C', 'D', 'F'], 'F': ['D', 'E']}

def bfs(adj, start):
    dist = {start: 0}
    parent = {start: None}
    order = []
    queue = deque([start])
    while queue:
        u = queue.popleft()               # oldest discovery first
        order.append(u)
        for v in adj[u]:
            if v not in dist:             # first time we reach v
                dist[v] = dist[u] + 1
                parent[v] = u
                queue.append(v)
    return order, dist, parent

def path_to(parent, target):
    path = []
    while target is not None:             # walk back along parents
        path.append(target)
        target = parent[target]
    return path[::-1]

order, dist, parent = bfs(adj, 'A')
print('visit order:', ' '.join(order))
print('roads from A:', dist)
print('fewest roads to F:', ' -> '.join(path_to(parent, 'F')))`,
            output: `visit order: A B C D E F
roads from A: {'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 2, 'F': 3}
fewest roads to F: A -> B -> D -> F`,
            explain: [
              '`deque` is Python’s ready-made queue: `popleft` and `append` are both O(1), like the ring buffer of the previous lesson.',
              'The dictionary `dist` doubles as the record of discovered vertices: `v not in dist` is an O(1) hash-table lookup, so no vertex is ever queued twice.',
              'Every vertex enters and leaves the queue once, and every edge is looked at twice (once from each end), so BFS takes O(n + m) steps.'
            ]
          },
          {
            t: 'p',
            text: 'Why are the BFS distances the fewest possible? The queue always holds vertices at distance d followed by vertices at distance d + 1, never anything else, so vertices leave it in order of distance. A vertex v is discovered first from a neighbour u with the smallest possible distance, giving dist[v] = dist[u] + 1. Any shorter route to v would have to pass through a neighbour that left the queue earlier, and that neighbour would have discovered v first.'
          },
          {
            t: 'p',
            text: 'A grid maze is a graph in disguise: each open square is a vertex, and squares that touch (up, down, left, right) are joined by edges. BFS from the start therefore finds a route with the fewest moves, which is how many games move characters around a map.'
          },
          {
            t: 'code',
            title: 'Solve a maze with BFS',
            code: `from collections import deque

maze = ['S..#......',
        '.#.#.####.',
        '.#...#....',
        '.####.#.#.',
        '......#.#E']

def solve(maze):
    rows, cols = len(maze), len(maze[0])
    start = (0, 0)                        # S is in the top-left corner
    parent = {start: None}
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        if maze[r][c] == 'E':
            break                         # reached the exit
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if (0 <= nr < rows and 0 <= nc < cols
                    and maze[nr][nc] != '#' and (nr, nc) not in parent):
                parent[(nr, nc)] = (r, c)
                queue.append((nr, nc))
    grid = [list(row) for row in maze]
    cell, moves = parent[(r, c)], 1
    while cell != start:                  # mark the route back to S
        grid[cell[0]][cell[1]] = '*'
        cell, moves = parent[cell], moves + 1
    return [''.join(row) for row in grid], moves, len(parent)

picture, moves, reached = solve(maze)
print('\\n'.join(picture))
print(f'shortest route: {moves} moves, squares discovered: {reached}')`,
            output: `S**#******
.#*#*####*
.#***#...*
.####.#.#*
......#.#E
shortest route: 17 moves, squares discovered: 30`,
            explain: [
              'The vertices are (row, column) pairs and the edges are never stored: the four neighbours of a square are worked out when needed, skipping walls (#) and squares off the edge of the grid.',
              'BFS stops as soon as it takes the exit E from the queue. Walking back through `parent` marks the route with stars: 17 moves, the fewest possible.',
              '30 of the 33 open squares were discovered. BFS spreads equally in every direction, so it also searched the dead end down the left side and along the bottom, which a lucky guess would have skipped.'
            ]
          },
          {
            t: 'p',
            text: '**Depth-first search (DFS)** explores the other way round: from the current vertex it goes to an undiscovered neighbour, and from there to another, as deep as possible; only at a dead end does it **backtrack** to the most recent vertex with an unexplored edge. It is how you might explore a cave with a ball of string. DFS is naturally written with **recursion** (the call stack remembers the way back), or with an explicit stack. Like BFS it takes O(n + m) steps, but it does not find shortest paths. It is the tool for questions about structure: is the graph connected, and what are its separate pieces (**connected components**)? Does it contain a cycle? In what order can tasks with "must come before" rules be done (a **topological order**)?'
          },
          {
            t: 'code',
            title: 'Depth-first search and connected components',
            code: `adj = {'A': ['B', 'C'], 'B': ['A', 'C', 'D'], 'C': ['A', 'B', 'E'],
       'D': ['B', 'E', 'F'], 'E': ['C', 'D', 'F'], 'F': ['D', 'E']}

def dfs(adj, u, seen, order):
    seen.add(u)
    order.append(u)
    for v in adj[u]:
        if v not in seen:
            dfs(adj, v, seen, order)      # go deeper before going wider
    return order

print('DFS from A:', ' '.join(dfs(adj, 'A', set(), [])))

# Who is connected to whom in a small club?
friends = {'Ana': ['Bo'], 'Bo': ['Ana', 'Cy'], 'Cy': ['Bo'],
           'Dee': ['Eli'], 'Eli': ['Dee'], 'Fay': []}
seen, groups = set(), []
for person in friends:
    if person not in seen:                # a new component starts here
        groups.append(dfs(friends, person, seen, []))
print(len(groups), 'friend groups:', groups)`,
            output: `DFS from A: A B C E D F
3 friend groups: [['Ana', 'Bo', 'Cy'], ['Dee', 'Eli'], ['Fay']]`,
            explain: [
              'From A, DFS goes to B, then to C (B’s first new neighbour), then to E (C’s only new neighbour), then D, then F: order A B C E D F. BFS visited D before E because it works in layers.',
              'For components, start a new DFS from every person not yet seen. Each DFS marks one whole group, so the number of DFS calls from the loop is the number of groups: here 3, including Fay on her own.',
              'Recursion is elegant but each call uses a slot on the call stack, and Python stops at about 1000 nested calls, so for very large graphs an explicit stack is safer.'
            ]
          },
          {
            t: 'p',
            text: 'Now add the road lengths. BFS found A → B → D → F, only 3 roads but 4 + 5 + 6 = 15 km. Is there a shorter route in km? Counting edges is no longer enough; we need the path with the smallest **total weight**. In 1956 Edsger Dijkstra designed the classic method; by his own account he worked it out in about twenty minutes, sitting at a café.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Dijkstra’s algorithm (all weights ≥ 0)',
            text: [
              'Give every vertex a **tentative distance**: 0 for the start s and ∞ for all others. No vertex is finalised yet.',
              'Repeat until every vertex is finalised: choose the unfinalised vertex u with the smallest tentative distance, and **finalise** it, since its distance can no longer improve.',
              'Then **relax** each edge from u: for each neighbour v with an edge of weight w, if dist[u] + w < dist[v], set dist[v] = dist[u] + w and parent[v] = u.',
              'At the end dist[v] is the shortest distance from s to v, and the parent links trace the route back.'
            ]
          },
          {
            t: 'example',
            title: 'Tracing Dijkstra on the map',
            question: 'Find the shortest distances in km from A to every place on the example map, and the shortest route to F.',
            steps: [
              'Start: A = 0, the rest ∞. Finalise A (0). Relax: B = 0 + 4 = 4, C = 0 + 2 = 2.',
              'Smallest unfinalised: C (2). Finalise it. Relax: B = min(4, 2 + 1) = 3 (parent C); E = 2 + 10 = 12.',
              'Smallest: B (3). Finalise it. Relax: D = 3 + 5 = 8 (parent B). A and C are already final.',
              'Smallest: D (8). Finalise it. Relax: E = min(12, 8 + 2) = 10 (parent D); F = 8 + 6 = 14.',
              'Smallest: E (10). Finalise it. Relax: F = min(14, 10 + 3) = 13 (parent E). Finally finalise F (13).',
              'Route to F from the parents: F ← E ← D ← B ← C ← A, that is A → C → B → D → E → F: 2 + 1 + 5 + 2 + 3 = 13 km.'
            ],
            answer: 'Shortest distances: A 0, B 3, C 2, D 8, E 10, F 13 km. The best route to F uses 5 roads but is 2 km shorter than the 3-road route that BFS found.'
          },
          {
            t: 'table',
            caption: 'Tentative distances after each step (bold: just finalised)',
            head: ['Finalise', 'A', 'B', 'C', 'D', 'E', 'F'],
            rows: [
              ['(start)', '0', '∞', '∞', '∞', '∞', '∞'],
              ['A', '**0**', '4', '2', '∞', '∞', '∞'],
              ['C', '0', '3', '**2**', '∞', '12', '∞'],
              ['B', '0', '**3**', '2', '8', '12', '∞'],
              ['D', '0', '3', '2', '**8**', '10', '14'],
              ['E', '0', '3', '2', '8', '**10**', '13'],
              ['F', '0', '3', '2', '8', '10', '**13**']
            ]
          },
          {
            t: 'p',
            text: 'Why is it safe to finalise the closest unfinalised vertex u? Take any route from s to u, and let y be the first vertex on it that is not yet finalised. The route reaches y with length at least dist[y] (the edge into y was relaxed when its finalised neighbour was finalised), and dist[y] ≥ dist[u] because u was the closest. The rest of the route can only add length, as no weight is negative, so no route beats dist[u]. That argument breaks with negative weights, which is why Dijkstra’s algorithm requires weights ≥ 0. The slow part is choosing the closest vertex. Scanning all n vertices each time gives O(n²) steps in total; keeping the candidates in a **priority queue** built as a binary heap (Python’s `heapq`, a tree stored inside an array) gives O((n + m) log n), much faster on sparse graphs such as road maps.'
          },
          {
            t: 'code',
            title: 'Dijkstra’s algorithm with a priority queue',
            code: `import heapq

roads = [('A', 'B', 4), ('A', 'C', 2), ('B', 'C', 1), ('B', 'D', 5),
         ('C', 'E', 10), ('D', 'E', 2), ('D', 'F', 6), ('E', 'F', 3)]
adj = {}
for u, v, km in roads:
    adj.setdefault(u, []).append((v, km))
    adj.setdefault(v, []).append((u, km))

def dijkstra(adj, start):
    dist = {v: float('inf') for v in adj}
    dist[start] = 0
    parent = {start: None}
    done = {}                              # finalised places, in order
    heap = [(0, start)]                    # (distance so far, place)
    while heap:
        d, u = heapq.heappop(heap)         # nearest place not yet done
        if u in done:
            continue                       # an old, longer entry: skip it
        done[u] = d
        for v, km in adj[u]:
            if d + km < dist[v]:           # relax the road u -> v
                dist[v] = d + km
                parent[v] = u
                heapq.heappush(heap, (dist[v], v))
    return done, parent

done, parent = dijkstra(adj, 'A')
print('finalised in order:', ' '.join(f'{p}={d}' for p, d in done.items()))
path, p = [], 'F'
while p is not None:
    path.append(p)
    p = parent[p]
print('shortest A to F:', ' -> '.join(reversed(path)), f'= {done["F"]} km')`,
            output: `finalised in order: A=0 C=2 B=3 D=8 E=10 F=13
shortest A to F: A -> C -> B -> D -> E -> F = 13 km`,
            explain: [
              '`heapq.heappop` always returns the pair with the smallest distance, in O(log n) steps. Comparing pairs compares the distance first, so the nearest place comes out first.',
              'When a distance improves, a new pair is pushed and the old, longer pair is left in the heap. It is skipped later by the `if u in done` test, which is simpler than updating it in place.',
              'The places are finalised in the same order as in the table, A C B D E F, with the same distances, and the parent links give the 13 km route.'
            ]
          },
          {
            t: 'p',
            text: 'Graph search is everywhere. Route planners build on Dijkstra: A* search (“A star”) adds an estimate of the remaining distance (the straight-line distance to the destination) so that it heads towards the goal instead of spreading out in all directions. Inside the internet, routers running link-state routing protocols build a map of the network and run Dijkstra to fill in their routing tables (more in the lesson on networks and the internet). BFS finds friends of friends in a social network, and build tools use a topological order to decide which files to compile first. Not every graph problem is this easy, though: finding the shortest round trip that visits every place once, the travelling salesperson problem, has no known fast algorithm, as you will see in the lesson on complexity theory.'
          },
          {
            t: 'note',
            text: 'Pitfalls. Mark a vertex as discovered when you first reach it, not when you take it from the queue, or it may be queued many times. For an undirected graph add each edge in both directions. Dijkstra’s algorithm can give wrong answers with negative weights (the Bellman–Ford algorithm handles them, more slowly). BFS finds the fewest edges, not the smallest total weight. And deep recursion in DFS can hit Python’s recursion limit on big graphs.'
          }
        ],
        practice: [
          {
            q: 'A graph has vertices 1, 2, 3, 4 and edges 1–2, 1–3, 2–3 and 3–4. Write its adjacency list and adjacency matrix and check the handshake lemma. Could a graph have 5 vertices that all have degree 3?',
            a: 'Adjacency list: 1: [2, 3]; 2: [1, 3]; 3: [1, 2, 4]; 4: [3]. Matrix rows: (0, 1, 1, 0), (1, 0, 1, 0), (1, 1, 0, 1), (0, 0, 1, 0), which is symmetric. Degrees 2 + 2 + 3 + 1 = 8 = 2 × 4 edges ✓. Five vertices of degree 3 would give a degree sum of 15, which is odd, but the sum must be 2m, an even number. So no such graph exists.'
          },
          {
            q: 'Six places form a 2 × 3 grid: A, B, C on the top row and D, E, F below, with edges A–B, B–C, D–E, E–F, A–D, B–E and C–F. Taking neighbours in alphabetical order, give the BFS order and distances from A, and the recursive DFS order from A.',
            a: 'Neighbours: A: B, D; B: A, C, E; C: B, F; D: A, E; E: B, D, F; F: C, E. BFS: queue [A] → take A, add B, D → take B, add C, E → take D (A and E known) → take C, add F → take E → take F. Order A, B, D, C, E, F with distances A 0, B 1, D 1, C 2, E 2, F 3. DFS: A → B (first new neighbour of A) → C (B’s first new one) → F → E (F’s new neighbour) → D (E’s new neighbour), then everything backtracks. Order A, B, C, F, E, D.'
          },
          {
            q: 'Use Dijkstra’s algorithm to find the shortest distance from S to T in the graph with edges S–A 1, S–B 4, A–B 2, A–C 6, B–C 3, B–T 7, C–T 1 (all two-way). Show the order in which vertices are finalised.',
            a: 'Start S = 0. Finalise S: A = 1, B = 4. Finalise A (1): B = min(4, 1 + 2) = 3, C = 1 + 6 = 7. Finalise B (3): C = min(7, 3 + 3) = 6, T = 3 + 7 = 10. Finalise C (6): T = min(10, 6 + 1) = 7. Finalise T (7). Order S, A, B, C, T. The shortest distance is 7, by S → A → B → C → T (1 + 2 + 3 + 1).'
          },
          {
            q: 'A directed graph has edges A → B weight 2, A → C weight 3 and C → B weight −2. What does Dijkstra’s algorithm report as the distance from A to B, and what is the true shortest distance? Which step of the correctness argument fails?',
            a: 'Dijkstra finalises A (0), sets B = 2 and C = 3, then finalises B at 2 because it is the closest. It then finalises C (3) and relaxes C → B: 3 + (−2) = 1, but B is already final, so the answer stays 2. The true shortest distance is 1, by A → C → B. The argument "the rest of any other route can only add length" fails, because the edge C → B has negative weight and makes a longer-looking route shorter.'
          }
        ],
        exercises: [
          {
            task: 'In a club’s friendship network, the "degree of separation" between two members is the fewest friendship links between them. Write `bfs(adj, start)` that returns a dictionary of distances, with the members in the order BFS discovers them. Print one line per member for the distances from Ana, such as `Ana: 0` and `Bo: 1`.',
            starter: `from collections import deque

adj = {'Ana': ['Bo', 'Cy'], 'Bo': ['Ana', 'Dee'],
       'Cy': ['Ana', 'Dee', 'Eli'], 'Dee': ['Bo', 'Cy', 'Fay'],
       'Eli': ['Cy', 'Fay'], 'Fay': ['Dee', 'Eli', 'Gus'],
       'Gus': ['Fay']}

def bfs(adj, start):
    dist = {start: 0}
    queue = deque([start])
    # take members from the front, give new neighbours dist + 1
    return dist

for name, d in bfs(adj, 'Ana').items():
    print(f'{name}: {d}')`,
            hint: 'Use `while queue:` and `u = queue.popleft()`, then for each `v` in `adj[u]` that is not yet in `dist`, set `dist[v] = dist[u] + 1` and `queue.append(v)`. Gus should be 4 links from Ana.',
            solution: `from collections import deque

adj = {'Ana': ['Bo', 'Cy'], 'Bo': ['Ana', 'Dee'],
       'Cy': ['Ana', 'Dee', 'Eli'], 'Dee': ['Bo', 'Cy', 'Fay'],
       'Eli': ['Cy', 'Fay'], 'Fay': ['Dee', 'Eli', 'Gus'],
       'Gus': ['Fay']}

def bfs(adj, start):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                queue.append(v)
    return dist

for name, d in bfs(adj, 'Ana').items():
    print(f'{name}: {d}')`,
            output: `Ana: 0
Bo: 1
Cy: 1
Dee: 2
Eli: 2
Fay: 3
Gus: 4`
          },
          {
            task: 'A map is drawn as a grid of `#` (land) and `.` (water). An island is a group of land squares joined up, down, left or right. Write `count_islands(grid)` that uses depth-first search (with a stack or recursion) to return the number of islands and a list of their sizes in the order found (scanning rows top to bottom, left to right). Print `islands = 4` and `sizes = [3, 4, 1, 4]` for the given grid.',
            starter: `grid = ['##...#',
        '#..###',
        '......',
        '.#..##',
        '....##']

def count_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    sizes = []
    # for each land square not yet seen, explore its island with a stack
    return len(sizes), sizes

n, sizes = count_islands(grid)
print('islands =', n)
print('sizes =', sizes)`,
            hint: 'Loop over every (r, c). When `grid[r][c] == "#"` and (r, c) is not in `seen`, start a stack `[(r, c)]`, add it to `seen`, and pop squares one by one, pushing each land neighbour that is inside the grid and not yet seen. Count the squares you pop.',
            solution: `grid = ['##...#',
        '#..###',
        '......',
        '.#..##',
        '....##']

def count_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    sizes = []
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '#' and (r, c) not in seen:
                stack, size = [(r, c)], 0
                seen.add((r, c))
                while stack:
                    y, x = stack.pop()
                    size += 1
                    for ny, nx in [(y + 1, x), (y - 1, x),
                                   (y, x + 1), (y, x - 1)]:
                        if (0 <= ny < rows and 0 <= nx < cols
                                and grid[ny][nx] == '#'
                                and (ny, nx) not in seen):
                            seen.add((ny, nx))
                            stack.append((ny, nx))
                sizes.append(size)
    return len(sizes), sizes

n, sizes = count_islands(grid)
print('islands =', n)
print('sizes =', sizes)`,
            output: `islands = 4
sizes = [3, 4, 1, 4]`
          },
          {
            task: 'Paths around a town have walking times in minutes (all two-way). Write `dijkstra(adj, start)` returning `(dist, parent)` dictionaries, using `heapq`. Then print the quickest route from Home to School with its time, exactly as `Home -> Park -> Library -> Pool -> School: 9 minutes`.',
            starter: `import heapq

paths = [('Home', 'Park', 3), ('Home', 'Bridge', 1),
         ('Bridge', 'Library', 7), ('Park', 'Library', 3),
         ('Park', 'Pool', 6), ('Library', 'Pool', 1),
         ('Library', 'School', 5), ('Pool', 'School', 2),
         ('Bridge', 'School', 12)]
adj = {}
for u, v, t in paths:
    adj.setdefault(u, []).append((v, t))
    adj.setdefault(v, []).append((u, t))

def dijkstra(adj, start):
    dist = {v: float('inf') for v in adj}
    dist[start] = 0
    parent = {start: None}
    # pop the nearest place from a heap, relax its paths
    return dist, parent

dist, parent = dijkstra(adj, 'Home')
print(dist['School'])`,
            hint: 'Keep `heap = [(0, start)]` and a set `done`. Pop `(d, u)`, skip it if u is done, otherwise mark it done and relax each `(v, t)`: if `d + t < dist[v]`, update `dist[v]` and `parent[v]` and push `(dist[v], v)`. Rebuild the route by following `parent` from School back to Home, then reverse it.',
            solution: `import heapq

paths = [('Home', 'Park', 3), ('Home', 'Bridge', 1),
         ('Bridge', 'Library', 7), ('Park', 'Library', 3),
         ('Park', 'Pool', 6), ('Library', 'Pool', 1),
         ('Library', 'School', 5), ('Pool', 'School', 2),
         ('Bridge', 'School', 12)]
adj = {}
for u, v, t in paths:
    adj.setdefault(u, []).append((v, t))
    adj.setdefault(v, []).append((u, t))

def dijkstra(adj, start):
    dist = {v: float('inf') for v in adj}
    dist[start] = 0
    parent = {start: None}
    done = set()
    heap = [(0, start)]
    while heap:
        d, u = heapq.heappop(heap)
        if u in done:
            continue
        done.add(u)
        for v, t in adj[u]:
            if d + t < dist[v]:
                dist[v] = d + t
                parent[v] = u
                heapq.heappush(heap, (dist[v], v))
    return dist, parent

dist, parent = dijkstra(adj, 'Home')
route, p = [], 'School'
while p is not None:
    route.append(p)
    p = parent[p]
print(' -> '.join(reversed(route)) + f': {dist["School"]} minutes')`,
            output: `Home -> Park -> Library -> Pool -> School: 9 minutes`
          }
        ]
      }
    ]
  }
];
