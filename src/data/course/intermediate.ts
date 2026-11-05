import type { CourseUnit } from './types';

// Units 6–9: lists and dictionaries, the math module, NumPy and drawing charts.
// Every output below was produced by running the code (see the course checker).

const LISTS: CourseUnit = {
  id: 'lists',
  title: 'Lists and dictionaries',
  level: 'basics',
  summary: "Keep many values together in lists, tuples and dictionaries, pick them out by position or by name, and build new lists in one line.",
  lessons: [
    {
      id: 'lists-indexing-slicing',
      title: 'Lists: many values under one name',
      summary: "Store a sequence of values in a list, pick items out by their position and slice out runs of them.",
      blocks: [
        { t: 'p', text: "So far every variable has held one value. A week of rainfall readings would need seven variables, and a year would need 365. A **list** solves this: it keeps many values in order under one name. You write a list inside square brackets, with commas between the items." },
        { t: 'code', title: 'A week of rainfall', code: `rain = [4.2, 0.0, 11.5, 3.1, 0.0, 7.8, 2.4]   # mm each day
print(rain)
print(len(rain), 'readings')
print(f'Total: {sum(rain):.1f} mm')
print('Wettest day:', max(rain), 'mm')
print('Driest day:', min(rain), 'mm')`,
          output: `[4.2, 0.0, 11.5, 3.1, 0.0, 7.8, 2.4]
7 readings
Total: 29.0 mm
Wettest day: 11.5 mm
Driest day: 0.0 mm`,
          explain: [
            "`rain` is one name for seven numbers. Printing it shows the whole list, brackets and all.",
            "`len` counts the items. `sum`, `max` and `min` work on the whole list at once, so there is no loop to write.",
            "The mean is the total divided by the count. Add the line `print(sum(rain) / len(rain))` and run again: this is the mean from **Mean, median and mode** in the Learn tab.",
          ] },
        { t: 'p', text: "Each item has a position called its **index**. Python counts positions from **0**, so `rain[0]` is the first item and `rain[6]` is the seventh. A good way to remember it: the index says how many steps you move from the start. Negative indexes count back from the end, so `rain[-1]` is the last item and `rain[-2]` the one before it." },
        { t: 'code', title: 'Picking items by index', code: `days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
rain = [4.2, 0.0, 11.5, 3.1, 0.0, 7.8, 2.4]
print(days[0], rain[0])
print(days[2], rain[2])
print(days[-1], rain[-1])
rain[1] = 0.6        # Tuesday's reading was wrong
print(rain)`,
          output: `Mon 4.2
Wed 11.5
Sun 2.4
[4.2, 0.6, 11.5, 3.1, 0.0, 7.8, 2.4]`,
          explain: [
            "`days[2]` is the third day, Wednesday, because counting starts at 0.",
            "Two lists of the same length line up: index 2 in `days` and index 2 in `rain` describe the same day.",
            "`rain[1] = 0.6` replaces one item. Lists can be changed after they are made.",
            "Try `print(rain[7])`. There is no eighth item, so Python stops with `IndexError: list index out of range`.",
          ] },
        { t: 'p', text: "A **slice** takes a run of items. `rain[2:5]` gives the items at indexes 2, 3 and 4: the start is included and the stop is not, exactly like `range(2, 5)`. So the slice `[a:b]` holds b − a items. Leave out the start to begin at the beginning, leave out the stop to run to the end, and add a third number for a step." },
        { t: 'code', title: 'Slicing', code: `rain = [4.2, 0.0, 11.5, 3.1, 0.0, 7.8, 2.4]
print(rain[2:5])
print(rain[:3])     # the first three days
print(rain[-3:])    # the last three days
print(rain[::2])    # every second day
weekend = rain[5:]
print(f'Weekend total: {sum(weekend):.1f} mm')`,
          output: `[11.5, 3.1, 0.0]
[4.2, 0.0, 11.5]
[0.0, 7.8, 2.4]
[4.2, 11.5, 0.0, 2.4]
Weekend total: 10.2 mm`,
          explain: [
            "`rain[2:5]` has 5 − 2 = 3 items: Wednesday, Thursday and Friday.",
            "`rain[-3:]` starts three from the end and runs to the end, so it works for a list of any length.",
            "A slice is a new list, so you can hand it to `sum`, `max` or anything else that takes a list.",
            "Strings slice the same way. Add `print('Bedrock'[0:3])` and run again.",
          ] },
        { t: 'p', text: "To work through a list, loop over it. `for r in rain:` hands you each item in turn. When you also need the position, loop over the indexes with `range(len(rain))` and use `rain[i]`." },
        { t: 'code', title: 'Looping over a list', code: `days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
rain = [4.2, 0.0, 11.5, 3.1, 0.0, 7.8, 2.4]
dry = 0
for r in rain:
    if r == 0:
        dry += 1
print('Dry days:', dry)
for i in range(len(rain)):
    if rain[i] > 5:
        print(days[i], 'was wet:', rain[i], 'mm')`,
          output: `Dry days: 2
Wed was wet: 11.5 mm
Sat was wet: 7.8 mm`,
          explain: [
            "The first loop is the counting pattern from the loops unit, run over a list instead of a `range`. Testing with `==` is safe here because the zeros were typed in, not calculated.",
            "The second loop needs the index `i` to find the matching day, so it runs over `range(len(rain))`, which is 0 to 6.",
          ] },
      ],
      exercises: [
        {
          task: "A week of midday temperatures in °C is stored in `temps`. Print the first reading, the last reading and the mean to 1 decimal place, on three lines: `First: 12`, `Last: 16` and `Mean: 13.6`.",
          starter: `temps = [12, 15, 9, 14, 18, 11, 16]
# First: the item at index 0
# Last: the item at index -1
# Mean: the total divided by the number of readings`,
          hint: "The last item is at index −1. The mean is `sum(temps) / len(temps)`; format it with `:.1f` inside an f-string.",
          solution: `temps = [12, 15, 9, 14, 18, 11, 16]
print('First:', temps[0])
print('Last:', temps[-1])
print(f'Mean: {sum(temps) / len(temps):.1f}')`,
          output: `First: 12
Last: 16
Mean: 13.6`,
        },
        {
          task: "A seedling’s height in cm was measured every day for ten days. Print the slice of heights from index 2 to index 5, including both, then the growth from the first day to the last to 1 decimal place: `[2.9, 3.5, 4.0, 4.4]` and `Growth: 4.5 cm`.",
          starter: `h = [2.0, 2.4, 2.9, 3.5, 4.0, 4.4, 4.9, 5.6, 6.1, 6.5]
print(h[2:5])`,
          hint: "The stop of a slice is not included, so to include index 5 the slice must stop one later. The growth is the last item minus the first.",
          solution: `h = [2.0, 2.4, 2.9, 3.5, 4.0, 4.4, 4.9, 5.6, 6.1, 6.5]
print(h[2:6])
print(f'Growth: {h[-1] - h[0]:.1f} cm')`,
          output: `[2.9, 3.5, 4.0, 4.4]
Growth: 4.5 cm`,
        },
      ],
    },
    {
      id: 'list-methods-comprehensions',
      title: 'Growing lists and list comprehensions',
      summary: "Change lists with methods such as append and sort, and build whole lists in one line with a comprehension.",
      blocks: [
        { t: 'p', text: "Lists come with **methods**: functions that belong to the list and are called with a dot, like `rain.append(3.2)`. The most useful is `append`, which adds an item to the end. A very common pattern is to start with an empty list `[]` and append a result each time round a loop, collecting the answers as you go." },
        { t: 'code', title: 'Collecting results with append', code: `squares = []
for n in range(1, 11):
    squares.append(n * n)
print(squares)
print('Sum of the first ten squares:', sum(squares))
print('Formula:', 10 * 11 * 21 // 6)`,
          output: `[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
Sum of the first ten squares: 385
Formula: 385`,
          explain: [
            "`squares` starts empty. Each time round the loop, `append` adds one more square to the end.",
            "There is a formula for the sum of the first n squares, n(n + 1)(2n + 1) ÷ 6. With n = 10 it gives 10 × 11 × 21 ÷ 6 = 385, the same as `sum`.",
            "Change `range(1, 11)` to `range(1, 21)` and the formula to use n = 20. Do they still agree?",
          ] },
        { t: 'p', text: "Other methods change a list in place. `sort()` puts the items in order, `pop()` removes the last item and hands it back, `remove(v)` deletes the first item equal to v, and `count(v)` counts how often v appears. The function `sorted(xs)` is different: it leaves `xs` alone and gives back a new sorted list. The word `in` tests whether a value is in a list." },
        { t: 'code', title: 'Changing a list in place', code: `laps = [62.4, 59.8, 61.0, 59.8, 63.5]   # seconds per lap
laps.append(58.9)
print(laps)
print('Fastest lap:', min(laps))
print('Laps of 59.8 s:', laps.count(59.8))
print(sorted(laps))
print(laps)            # sorted() did not change laps
laps.sort()            # sort() does
print(laps)
slowest = laps.pop()
print('Removed', slowest, 'leaving', laps)
print(59.8 in laps, 70.0 in laps)`,
          output: `[62.4, 59.8, 61.0, 59.8, 63.5, 58.9]
Fastest lap: 58.9
Laps of 59.8 s: 2
[58.9, 59.8, 59.8, 61.0, 62.4, 63.5]
[62.4, 59.8, 61.0, 59.8, 63.5, 58.9]
[58.9, 59.8, 59.8, 61.0, 62.4, 63.5]
Removed 63.5 leaving [58.9, 59.8, 59.8, 61.0, 62.4]
True False`,
          explain: [
            "`sorted(laps)` makes a new list in order. Printing `laps` straight afterwards shows the original order is untouched.",
            "`laps.sort()` changes the list itself and gives back nothing, so write it on its own line, never `laps = laps.sort()`.",
            "Once a list is sorted, its middle item is the **median**. You will write a median function in the exercises.",
            "`pop()` takes the last item off the sorted list, the slowest lap, and hands it back to be stored in `slowest`.",
          ] },
        { t: 'p', text: "Building a list with a loop and `append` takes three lines. A **list comprehension** does it in one: `[n * n for n in range(1, 11)]` means ‘n × n for each n from 1 to 10’, which reads very like the way maths describes a set. Add an `if` at the end to keep only some of the items." },
        { t: 'code', title: 'List comprehensions', code: `squares = [n * n for n in range(1, 11)]
print(squares)
evens = [n for n in range(1, 21) if n % 2 == 0]
print(evens)
xs = [0, 1, 2, 3, 4, 5]
ys = [2 * x + 1 for x in xs]
print(ys)
big = [y for y in ys if y > 5]
print(big)`,
          output: `[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
[2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
[1, 3, 5, 7, 9, 11]
[7, 9, 11]`,
          explain: [
            "The first comprehension builds the same list as the loop with `append`, in one line.",
            "`if n % 2 == 0` keeps only the numbers that leave no remainder when divided by 2.",
            "`ys` is a table of values for the straight line y = 2x + 1, the kind of table you make in **Linear graphs**.",
            "A comprehension can run over any list, including one made by another comprehension, like `big`.",
          ] },
        { t: 'note', text: "A list name is a label, not a box. `b = a` puts a second label on the **same** list, so changing `b` changes `a` too. When you want an independent copy, use `a.copy()` or the slice `a[:]`." },
        { t: 'code', title: 'Two names, one list', code: `a = [1, 2, 3]
b = a            # b is another name for the same list
b.append(4)
print(a)
c = a.copy()     # c is a separate copy
c.append(5)
print(a)
print(c)`,
          output: `[1, 2, 3, 4]
[1, 2, 3, 4]
[1, 2, 3, 4, 5]`,
          explain: [
            "After `b = a`, appending to `b` also shows up in `a`, because there is only one list.",
            "`a.copy()` makes a new list holding the same items, so changing `c` leaves `a` alone.",
          ] },
      ],
      exercises: [
        {
          task: "Write a function `median(xs)` that returns the median of a list of numbers: sort a copy, then take the middle item, or the mean of the two middle items when the length is even. The two test lines should print `Median: 3` and `Median: 61.7`.",
          starter: `def median(xs):
    s = sorted(xs)
    n = len(s)
    return 0    # replace this

print(f'Median: {median([3, 1, 4, 1, 5])}')
print(f'Median: {median([62.4, 59.8, 61.0, 63.5])}')`,
          hint: "For a length n, the middle index is `n // 2`. When n is even, the two middle items are at `n // 2 - 1` and `n // 2`. Use `n % 2` to tell odd from even.",
          solution: `def median(xs):
    s = sorted(xs)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2

print(f'Median: {median([3, 1, 4, 1, 5])}')
print(f'Median: {median([62.4, 59.8, 61.0, 63.5])}')`,
          output: `Median: 3
Median: 61.7`,
        },
        {
          task: "Use a list comprehension to make the cubes of 1 to 6 and print the list. Then use a second comprehension with an `if` to print only the cubes that are even. The output is `[1, 8, 27, 64, 125, 216]` and then `[8, 64, 216]`.",
          starter: `cubes = []    # replace with a list comprehension
print(cubes)`,
          hint: "A cube is `n ** 3`, and `range(1, 7)` gives 1 to 6. A number c is even when `c % 2 == 0`.",
          solution: `cubes = [n ** 3 for n in range(1, 7)]
print(cubes)
print([c for c in cubes if c % 2 == 0])`,
          output: `[1, 8, 27, 64, 125, 216]
[8, 64, 216]`,
        },
      ],
    },
    {
      id: 'tuples-and-dictionaries',
      title: 'Tuples, unpacking and dictionaries',
      summary: "Bundle values into tuples and unpack them into names, then use dictionaries to look values up by key and to count how often things happen.",
      blocks: [
        { t: 'p', text: "A **tuple** is like a list written with round brackets, `(3, 4)`, except that it cannot be changed once it is made. Tuples suit values that belong together and have a fixed shape, such as the coordinates of a point. Their best trick is **unpacking**: `x, y = p` takes the tuple apart and puts each value into its own name." },
        { t: 'code', title: 'Tuples and unpacking', code: `p = (3, 4)
x, y = p
print('x =', x, 'and y =', y)
print('Distance from the origin:', (x**2 + y**2) ** 0.5)

a, b = 1, 2
a, b = b, a          # swap in one line
print(a, b)

def lowest_highest(xs):
    return min(xs), max(xs)

lo, hi = lowest_highest([7, 2, 9, 4])
print('Lowest', lo, 'highest', hi)`,
          output: `x = 3 and y = 4
Distance from the origin: 5.0
2 1
Lowest 2 highest 9`,
          explain: [
            "`x, y = p` unpacks the point. The distance uses **Pythagoras’ theorem**: √(3² + 4²) = √25 = 5.",
            "`a, b = b, a` builds the tuple `(2, 1)` on the right and unpacks it on the left, so the values swap without a spare variable.",
            "A function can return several values separated by commas. Python packs them into a tuple and the caller unpacks them.",
          ] },
        { t: 'p', text: "Two helpers make loops over lists neater. `enumerate(xs)` gives (index, item) pairs, and `zip(xs, ys)` walks along two lists side by side, giving pairs of matching items. Unpacking in the `for` line names both parts at once." },
        { t: 'code', title: 'enumerate and zip', code: `days = ['Mon', 'Tue', 'Wed']
rain = [4.2, 0.0, 11.5]
for i, day in enumerate(days):
    print(i, day)
for day, r in zip(days, rain):
    print(f'{day}: {r} mm')

points = [(0, 1), (1, 3), (2, 6), (3, 7)]
for x, y in points:
    if y == 2 * x + 1:
        print((x, y), 'is on the line y = 2x + 1')
    else:
        print((x, y), 'is not on the line')`,
          output: `0 Mon
1 Tue
2 Wed
Mon: 4.2 mm
Tue: 0.0 mm
Wed: 11.5 mm
(0, 1) is on the line y = 2x + 1
(1, 3) is on the line y = 2x + 1
(2, 6) is not on the line
(3, 7) is on the line y = 2x + 1`,
          explain: [
            "`enumerate` replaces `range(len(days))` when you want the index and the item together.",
            "`zip` pairs the first day with the first reading, the second with the second, and so on.",
            "`points` is a list of tuples. `for x, y in points` unpacks each one, so the test reads just like the equation of the line.",
          ] },
        { t: 'p', text: "A **dictionary** stores values under **keys** instead of positions. You write it in curly brackets as `key: value` pairs and look a value up with `d[key]`. Adding a new pair is just an assignment, `d[key] = value`. Use `in` to test whether a key exists, and `d.get(key, default)` to look something up without crashing when it is missing." },
        { t: 'code', title: 'A dictionary of boiling points', code: `boils = {'water': 100, 'ethanol': 78, 'nitrogen': -196}   # °C
print(boils['water'])
boils['iron'] = 2862
print(len(boils), 'substances')
print('oxygen' in boils)
print(boils.get('oxygen', 'not listed'))
for name, temp in boils.items():
    if temp < 20:
        print(name, 'boils below 20 °C, so it is a gas at room temperature')
    else:
        print(name, 'boils at', temp, '°C')`,
          output: `100
4 substances
False
not listed
water boils at 100 °C
ethanol boils at 78 °C
nitrogen boils below 20 °C, so it is a gas at room temperature
iron boils at 2862 °C`,
          explain: [
            "`boils['water']` looks a value up by name, not by position. Asking for a key that is not there, like `boils['oxygen']`, stops with a `KeyError`.",
            "`get` returns its second argument when the key is missing, which is often exactly what you want.",
            "`items()` gives (key, value) pairs, unpacked in the `for` line just as with `zip`.",
          ] },
        { t: 'p', text: "Dictionaries are perfect for **counting**. Start with an empty dictionary and, for each thing you see, add one to its count. `counts.get(d, 0) + 1` copes with the first time a key turns up, when it has no count yet. Here we count the last digits of the first 100 square numbers." },
        { t: 'code', title: 'Counting frequencies', code: `counts = {}
for n in range(1, 101):
    last = (n * n) % 10
    counts[last] = counts.get(last, 0) + 1
for digit in sorted(counts):
    print(digit, counts[digit])`,
          output: `0 10
1 20
4 20
5 10
6 20
9 20`,
          explain: [
            "`(n * n) % 10` is the last digit of n², the remainder after dividing by 10.",
            "`sorted(counts)` loops over the keys in order. The digits 2, 3, 7 and 8 never appear: no square number ends in them.",
            "The last digit of n² depends only on the last digit of n. Numbers ending in 1 and in 9 both give squares ending in 1, which is why that count is 20.",
          ] },
      ],
      exercises: [
        {
          task: "Count how many times each letter appears in `'mississippi'` using a dictionary, then print one line per letter in alphabetical order, the letter and then its count: `i 4`, `m 1`, `p 2` and `s 4`.",
          starter: `word = 'mississippi'
counts = {}
for letter in word:
    counts[letter] = 0    # change this to add one to the count
print(counts)`,
          hint: "Use the counting line from the square numbers example with `letter` as the key. Then loop over `sorted(counts)` to print in alphabetical order.",
          solution: `word = 'mississippi'
counts = {}
for letter in word:
    counts[letter] = counts.get(letter, 0) + 1
for letter in sorted(counts):
    print(letter, counts[letter])`,
          output: `i 4
m 1
p 2
s 4`,
        },
        {
          task: "The list `points` holds four (x, y) points. Find the point farthest from the origin and print it with its distance to 2 decimal places: `Farthest: (2, -7) at 7.28`.",
          starter: `points = [(3, 4), (-6, 1), (2, -7), (5, 5)]
best = points[0]
best_d = 0
for x, y in points:
    d = 0    # work out the distance from (0, 0)
print(f'Farthest: {best} at {best_d:.2f}')`,
          hint: "The distance from the origin is `(x**2 + y**2) ** 0.5`. Keep the best point so far, like the running maximum pattern from the loops unit, and store it as the tuple `(x, y)`.",
          solution: `points = [(3, 4), (-6, 1), (2, -7), (5, 5)]
best = points[0]
best_d = 0
for x, y in points:
    d = (x**2 + y**2) ** 0.5
    if d > best_d:
        best = (x, y)
        best_d = d
print(f'Farthest: {best} at {best_d:.2f}')`,
          output: `Farthest: (2, -7) at 7.28`,
        },
      ],
    },
  ],
};

const MATHS: CourseUnit = {
  id: 'maths-module',
  title: 'Python’s maths library',
  level: 'intermediate',
  summary: "Use the `math` module for square roots, π, trigonometry, exponentials and logarithms, round results sensibly, and get exact answers with fractions and whole numbers.",
  lessons: [
    {
      id: 'roots-pi-trig',
      title: 'Square roots, π and trigonometry',
      summary: "Import the `math` module and use its square root, π and trigonometric functions, remembering that angles are measured in radians.",
      blocks: [
        { t: 'p', text: "Python’s operators handle + − × ÷ and powers, but not square roots, π or sines. Those live in the `math` module, a ready-made collection of maths functions that comes with Python. Write `import math` once at the top of a program, then use its functions with `math.` in front, like `math.sqrt(2)`. The prefix says which module a function comes from." },
        { t: 'code', title: 'Roots and π', code: `import math

print(math.sqrt(144))
print(math.sqrt(2))
print(math.pi)
r = 3
print(f'Area of a circle of radius {r}: {math.pi * r**2:.2f}')
print(f'Circumference: {2 * math.pi * r:.2f}')`,
          output: `12.0
1.4142135623730951
3.141592653589793
Area of a circle of radius 3: 28.27
Circumference: 18.85`,
          explain: [
            "`math.sqrt` always gives a float, even for a perfect square like 144, so it prints `12.0`.",
            "`math.pi` is a value, not a function, so it has no brackets. It holds π to about 16 significant figures.",
            "The area is πr² and the circumference is 2πr. Change `r` and run again.",
          ] },
        { t: 'p', text: "Square roots turn up most often through **Pythagoras’ theorem**: in a right-angled triangle the hypotenuse c satisfies c² = a² + b², so c = √(a² + b²). The `math` module even has a function for exactly this, `math.hypot(a, b)`. Working backwards, a shorter side is √(c² − a²)." },
        { t: 'code', title: 'Pythagoras', code: `import math

a, b = 6, 8
c = math.sqrt(a**2 + b**2)
print('Hypotenuse:', c)
print('Same with hypot:', math.hypot(a, b))

ladder, foot = 5, 1.5     # metres
height = math.sqrt(ladder**2 - foot**2)
print(f'The ladder reaches {height:.2f} m up the wall')`,
          output: `Hypotenuse: 10.0
Same with hypot: 10.0
The ladder reaches 4.77 m up the wall`,
          explain: [
            "With shorter sides 6 and 8 the hypotenuse is √(36 + 64) = √100 = 10.",
            "The ladder is the hypotenuse, so the height up the wall is √(5² − 1.5²) = √22.75 ≈ 4.77 m.",
          ] },
        { t: 'p', text: "The functions `math.sin`, `math.cos` and `math.tan` expect the angle in **radians**, not degrees. A full turn is 360° or 2π radians, so 180° is π radians and one radian is about 57.3°. Forgetting this is the most common trigonometry bug in any programming language: `math.sin(30)` is the sine of 30 radians. Convert with `math.radians` first, and use `math.degrees` to go back." },
        { t: 'code', title: 'Degrees and radians', code: `import math

print(math.sin(30))                 # 30 radians: not what you meant
print(math.sin(math.radians(30)))   # the sine of 30 degrees
print(math.cos(math.radians(60)))
print(math.degrees(math.pi))
print(math.radians(180))`,
          output: `-0.9880316240928618
0.49999999999999994
0.5000000000000001
180.0
3.141592653589793`,
          explain: [
            "sin 30° is 0.5, but the first line gives about −0.988, because 30 radians is nearly five whole turns.",
            "With `math.radians` the sine of 30° comes out as 0.49999999999999994, a hair under 0.5, and the cosine of 60° a hair over. Floats carry tiny rounding errors; the next lesson shows how to handle them.",
            "`math.degrees(math.pi)` is 180.0 and `math.radians(180)` is π: the two functions undo each other.",
          ] },
        { t: 'p', text: "Now the triangle problems from **Right-angled trigonometry** in the Learn tab take a few lines each. Since tan θ = opposite ÷ adjacent, the opposite side is adjacent × tan θ. To find an angle, use an inverse function such as `math.atan`, which returns radians, and convert the answer to degrees." },
        { t: 'code', title: 'Heights and angles', code: `import math

shadow = 12      # metres
sun = 35         # degrees above the horizon
tree = shadow * math.tan(math.radians(sun))
print(f'Tree height: {tree:.2f} m')

rise, along = 0.8, 6     # metres
angle = math.degrees(math.atan(rise / along))
print(f'Ramp angle: {angle:.1f}°')`,
          output: `Tree height: 8.40 m
Ramp angle: 7.6°`,
          explain: [
            "The shadow is the side adjacent to the sun’s angle and the tree is opposite it, so the tree is 12 × tan 35° ≈ 8.40 m tall.",
            "`math.atan` turns the gradient 0.8 ÷ 6 back into an angle in radians, and `math.degrees` makes it about 7.6°.",
            "There are also `math.asin` and `math.acos` for when you know the hypotenuse instead.",
          ] },
      ],
      exercises: [
        {
          task: "A circular pond is 4.6 m across. Print its area to 2 decimal places in the form `Area: 16.62 m²`.",
          starter: `import math

diameter = 4.6
# the radius is half the diameter; the area is pi times radius squared`,
          hint: "Halve the diameter to get the radius r, then the area is `math.pi * r**2`. Format it with `:.2f`.",
          solution: `import math

diameter = 4.6
r = diameter / 2
print(f'Area: {math.pi * r**2:.2f} m²')`,
          output: `Area: 16.62 m²`,
        },
        {
          task: "A 4 m ladder leans against a wall, making an angle of 70° with the ground. The starter has a bug. Fix it, then print how high up the wall the ladder reaches and how far its foot is from the wall, both to 2 decimal places: `Height: 3.76 m` and `Foot: 1.37 m`.",
          starter: `import math

ladder = 4
angle = 70
print('Height:', ladder * math.sin(angle))`,
          hint: "The ladder is the hypotenuse. The height is opposite the 70° angle, so it uses sine; the foot is adjacent, so it uses cosine. And what units does `math.sin` expect?",
          solution: `import math

ladder = 4
angle = math.radians(70)
print(f'Height: {ladder * math.sin(angle):.2f} m')
print(f'Foot: {ladder * math.cos(angle):.2f} m')`,
          output: `Height: 3.76 m
Foot: 1.37 m`,
        },
      ],
    },
    {
      id: 'exp-log-rounding',
      title: 'Exponentials, logarithms and rounding',
      summary: "Use `math.exp` and `math.log` for growth and its inverse, round results sensibly, and compare floats safely with `math.isclose`.",
      blocks: [
        { t: 'p', text: "The number e ≈ 2.718 is the natural base for growth, and `math.exp(x)` works out eˣ. Its inverse is the **natural logarithm**: `math.log(x)` answers ‘e to what power gives x?’, so `math.log(math.exp(2))` is 2. For other bases there are `math.log10`, `math.log2` and `math.log(x, base)`. These are the functions from **Exponentials and logarithms** in the Learn tab." },
        { t: 'code', title: 'e, exp and log', code: `import math

print(math.e)
print(math.exp(1))
print(math.exp(2))
print(math.log(math.exp(2)))
print(math.log10(1000))
print(math.log2(1024))`,
          output: `2.718281828459045
2.718281828459045
7.38905609893065
2.0
3.0
10.0`,
          explain: [
            "`math.exp(1)` is e itself, and `math.exp(2)` is e² ≈ 7.389.",
            "`math.log` undoes `math.exp`, so the fourth line gives back 2.0.",
            "10³ = 1000 and 2¹⁰ = 1024, so the logarithms are 3.0 and 10.0. A logarithm is the answer to the question ‘what power?’.",
          ] },
        { t: 'p', text: "That makes logarithms the tool for ‘how long until…?’ questions about **Exponential growth**. Suppose a colony of 100 bacteria doubles every 20 minutes. To grow by a factor F it needs log₂ F doublings. Below, the logarithm gives the exact crossing time, and a loop that steps forward 20 minutes at a time checks it." },
        { t: 'code', title: 'How long until a million?', code: `import math

start = 100
target = 1_000_000
doublings = math.log2(target / start)
print(f'Doublings needed: {doublings:.2f}')
print(f'Time: {doublings * 20:.1f} minutes')

n, t = start, 0
while n < target:
    n *= 2
    t += 20
print(f'Stepping: passes the target after {t} minutes, at {n}')`,
          output: `Doublings needed: 13.29
Time: 265.8 minutes
Stepping: passes the target after 280 minutes, at 1638400`,
          explain: [
            "`1_000_000` is just 1000000: Python ignores underscores in numbers, so big ones are easier to read.",
            "The colony must grow by a factor of 10 000, and log₂ 10 000 ≈ 13.29 doublings, which take about 265.8 minutes.",
            "The loop can only stop after whole doublings, so it overshoots: after 14 doublings, at 280 minutes, there are 1 638 400 bacteria.",
          ] },
        { t: 'p', text: "Results often need rounding for display. `round(x, 2)` rounds to 2 decimal places and `round(x)` to a whole number. `math.floor` always rounds down and `math.ceil` always rounds up, which is what you want for questions like ‘how many cars do 26 people need?’. One surprise: when a number is exactly halfway, `round` goes to the nearest **even** whole number, so `round(2.5)` is 2. This rule, round half to even, stops halves from always pushing totals upwards." },
        { t: 'code', title: 'Rounding', code: `import math

x = 7.38
print(round(x, 1), round(x))
print(math.floor(x), math.ceil(x))
print(math.floor(-x), math.trunc(-x))
print(round(2.5), round(3.5), round(-2.5))
people, seats = 26, 4
print('Cars needed:', math.ceil(people / seats))`,
          output: `7.4 7
7 8
-8 -7
2 4 -2
Cars needed: 7`,
          explain: [
            "`math.floor(-7.38)` is −8, because −8 is the next whole number **down**. `math.trunc` just chops off the decimals, giving −7.",
            "26 ÷ 4 = 6.5, but half a car is no use, so `math.ceil` gives 7.",
            "Round only when you display a result. Keep full precision while you are still calculating, and show fewer digits with f-strings such as `:.2f`.",
          ] },
        { t: 'p', text: "Floats are stored in binary, and most decimals, including 0.1, have no exact binary form, just as 1 ÷ 3 has no exact decimal form. So tiny errors creep in, and as you saw in the decisions unit, 0.1 + 0.2 is not quite 0.3. Never test floats with `==`. The ready-made test is `math.isclose(a, b)`, which allows a relative difference of about one part in a billion, much like the tolerance test you wrote by hand." },
        { t: 'code', title: 'Comparing floats safely', code: `import math

total = 0.1 + 0.2
print(total)
print(total == 0.3)
print(math.isclose(total, 0.3))
s = 0
for i in range(10):
    s += 0.1
print(s, math.isclose(s, 1.0))
print(math.isclose(1e-12, 0), math.isclose(1e-12, 0, abs_tol=1e-9))`,
          output: `0.30000000000000004
False
True
0.9999999999999999 True
False True`,
          explain: [
            "0.30000000000000004 is the closest float to the true sum, and it is a different float from 0.3, so `==` says `False`.",
            "Adding 0.1 ten times gives 0.9999999999999999, but `isclose` correctly treats it as 1.",
            "`1e-12` means 1 × 10⁻¹², as in **Standard form**. Near zero a relative tolerance is useless, since one part in a billion of 0 is 0, so give an absolute tolerance with `abs_tol`.",
          ] },
      ],
      exercises: [
        {
          task: "A deer population grows as `50 * math.exp(0.08 * t)` after t years. Print the population after 10 years to the nearest whole number, then use a logarithm to find when it reaches 500, to 1 decimal place: `After 10 years: 111` and `Reaches 500 after 28.8 years`.",
          starter: `import math

def population(t):
    return 50 * math.exp(0.08 * t)

print('After 10 years:', population(10))`,
          hint: "`round` gives the nearest whole number. For the second part, divide 500 by 50 to see that e to the power 0.08t must equal 10, so 0.08t = ln 10, and `math.log` is ln.",
          solution: `import math

def population(t):
    return 50 * math.exp(0.08 * t)

print('After 10 years:', round(population(10)))
t = math.log(500 / 50) / 0.08
print(f'Reaches 500 after {t:.1f} years')`,
          output: `After 10 years: 111
Reaches 500 after 28.8 years`,
        },
        {
          task: "Storage boxes 0.35 m wide go on shelves 2.4 m long. Print how many boxes fit on one shelf, then how many shelves 40 boxes need: `Boxes per shelf: 6` and `Shelves for 40 boxes: 7`.",
          starter: `import math

box = 0.35      # metres wide
shelf = 2.4     # metres long
print('Boxes per shelf:', shelf / box)`,
          hint: "Part of a box does not fit, so round the boxes per shelf **down**. A shelf that is only partly filled is still needed, so round the number of shelves **up**.",
          solution: `import math

box = 0.35
shelf = 2.4
per_shelf = math.floor(shelf / box)
print('Boxes per shelf:', per_shelf)
print('Shelves for 40 boxes:', math.ceil(40 / per_shelf))`,
          output: `Boxes per shelf: 6
Shelves for 40 boxes: 7`,
        },
      ],
    },
    {
      id: 'fractions-factorials-primes',
      title: 'Exact answers: fractions, factorials and primes',
      summary: "Do exact arithmetic with `Fraction`, and use `gcd`, `factorial`, `comb` and a prime test for whole-number maths.",
      blocks: [
        { t: 'p', text: "Floats are very good approximations, but only approximations. When an answer must be **exactly** right, the `fractions` module has a `Fraction` type that stores a numerator and a denominator as whole numbers. Arithmetic with fractions stays exact and is always simplified, just like the working in **Adding fractions** and **Equivalent fractions**." },
        { t: 'code', title: 'Exact fractions', code: `from fractions import Fraction

a = Fraction(1, 3)
b = Fraction(1, 6)
print(a + b)
print(a * b, a / b)
print(Fraction(6, 8))
x = Fraction(1, 10)
print(x + x + x == Fraction(3, 10))
print(float(Fraction(7, 8)))
print(Fraction(0.1))`,
          output: `1/2
1/18 2
3/4
True
0.875
3602879701896397/36028797018963968`,
          explain: [
            "`from fractions import Fraction` brings in just the name `Fraction`, so you write `Fraction(1, 3)` with no prefix.",
            "1/3 + 1/6 = 2/6 + 1/6 = 3/6, which `Fraction` simplifies to 1/2. In the same way 6/8 is stored as 3/4.",
            "With fractions, three tenths really do add up to 3/10, so `==` is safe. `float` converts back when you want a decimal.",
            "`Fraction(0.1)` shows the exact value of the float 0.1: a fraction with a huge power of 2 underneath. That is why float sums go very slightly wrong.",
          ] },
        { t: 'p', text: "Simplifying a fraction means dividing top and bottom by their **greatest common divisor**, the largest whole number that divides both (also called the highest common factor). `math.gcd` finds it, and `math.lcm` finds the lowest common multiple. The method inside `gcd` is over 2000 years old. **Euclid’s algorithm** keeps replacing the pair (a, b) by (b, the remainder of a ÷ b) until the remainder is 0." },
        { t: 'code', title: 'Greatest common divisor', code: `import math

print(math.gcd(84, 36), math.lcm(4, 6))

def my_gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print(my_gcd(84, 36))
top, bottom = 84, 36
g = math.gcd(top, bottom)
print(f'{top}/{bottom} simplifies to {top // g}/{bottom // g}')`,
          output: `12 12
12
84/36 simplifies to 7/3`,
          explain: [
            "gcd(84, 36) = 12, since 84 = 12 × 7 and 36 = 12 × 3. The lowest common multiple of 4 and 6 is also 12.",
            "Euclid’s algorithm goes (84, 36) → (36, 12) → (12, 0), and the last non-zero value, 12, is the answer. The tuple swap from the lists unit does each step in one line.",
            "Dividing top and bottom by 12 simplifies 84/36 to 7/3.",
          ] },
        { t: 'p', text: "Counting problems use factorials and combinations. n! (n factorial) is 1 × 2 × … × n, the number of different orders n things can go in. `math.comb(n, k)` counts the ways to **choose** k things from n when order does not matter, and `math.perm(n, k)` counts them when it does. The numbers `comb(n, k)` make Pascal’s triangle." },
        { t: 'code', title: 'Factorials and choosing', code: `import math

print(math.factorial(5))
print(math.comb(10, 3))
print(math.perm(10, 3))
for n in range(6):
    row = [math.comb(n, k) for k in range(n + 1)]
    print(row)`,
          output: `120
120
720
[1]
[1, 1]
[1, 2, 1]
[1, 3, 3, 1]
[1, 4, 6, 4, 1]
[1, 5, 10, 10, 5, 1]`,
          explain: [
            "Five runners can finish a race in 5! = 120 different orders.",
            "A team of 3 can be picked from 10 people in comb(10, 3) = 120 ways. If the 3 get different jobs, order matters and there are perm(10, 3) = 10 × 9 × 8 = 720 ways. Each team can be put in order in 3! = 6 ways, and 720 ÷ 6 = 120.",
            "Each row of Pascal’s triangle comes from a list comprehension. Every number inside is the sum of the two above it.",
          ] },
        { t: 'p', text: "A **prime** is a whole number above 1 whose only factors are 1 and itself. To test n you only need to try divisors up to √n: if n = a × b with a ≤ b, then a × a ≤ a × b = n, so a ≤ √n. `math.isqrt(n)` gives the whole-number part of √n exactly, with no float rounding." },
        { t: 'code', title: 'Testing for primes', code: `import math

def is_prime(n):
    if n < 2:
        return False
    for d in range(2, math.isqrt(n) + 1):
        if n % d == 0:
            return False
    return True

primes = [n for n in range(2, 60) if is_prime(n)]
print(primes)
print(len(primes), 'primes below 60')
print(is_prime(97), is_prime(91))`,
          output: `[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59]
17 primes below 60
True False`,
          explain: [
            "The function returns `False` the moment it finds a divisor, and `True` only when none of them divides n.",
            "For 97 it only tries 2 to 9, since √97 ≈ 9.8. 91 looks prime but is not: 91 = 7 × 13.",
            "The `+ 1` is needed because `range` stops before its end, and √n itself must be tried: think of 49 = 7 × 7.",
          ] },
      ],
      exercises: [
        {
          task: "Use `Fraction` to add 1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6 exactly. Print the result and then its decimal value: `Sum: 49/20` and `As a decimal: 2.45`.",
          starter: `from fractions import Fraction

total = Fraction(0)
for n in range(1, 7):
    total = total + 0    # add the fraction 1/n instead of 0
print('Sum:', total)`,
          hint: "`Fraction(1, n)` is the fraction 1/n. Convert the total with `float` to get the decimal.",
          solution: `from fractions import Fraction

total = Fraction(0)
for n in range(1, 7):
    total = total + Fraction(1, n)
print('Sum:', total)
print('As a decimal:', float(total))`,
          output: `Sum: 49/20
As a decimal: 2.45`,
        },
        {
          task: "Write `prime_factors(n)` that returns the list of prime factors of n in order, with repeats, by dividing out 2 as often as possible, then 3, and so on. Print the factors of 360 and of 1001: `[2, 2, 2, 3, 3, 5]` and `[7, 11, 13]`.",
          starter: `def prime_factors(n):
    factors = []
    d = 2
    # while n > 1: if d divides n, append d and divide n by d;
    # otherwise move on to the next d
    return factors

print(prime_factors(360))
print(prime_factors(1001))`,
          hint: "Use a `while n > 1:` loop. Only move d on when it no longer divides n; that is how 2 appears three times for 360. Use `//` so n stays a whole number.",
          solution: `def prime_factors(n):
    factors = []
    d = 2
    while n > 1:
        if n % d == 0:
            factors.append(d)
            n //= d
        else:
            d += 1
    return factors

print(prime_factors(360))
print(prime_factors(1001))`,
          output: `[2, 2, 2, 3, 3, 5]
[7, 11, 13]`,
        },
        {
          task: "In a group of 8 friends, everyone shakes hands with everyone else once. Print the number of handshakes using `math.comb`, then check it with the formula n(n − 1) ÷ 2: `Handshakes: 28` and `Formula: 28`.",
          starter: `import math

n = 8`,
          hint: "Each handshake is a choice of 2 people from the n, and the order of the two does not matter.",
          solution: `import math

n = 8
print('Handshakes:', math.comb(n, 2))
print('Formula:', n * (n - 1) // 2)`,
          output: `Handshakes: 28
Formula: 28`,
        },
      ],
    },
  ],
};

const NUMPY: CourseUnit = {
  id: 'numpy',
  title: 'NumPy: calculating with whole arrays',
  level: 'intermediate',
  summary: "Use NumPy arrays to do arithmetic on many numbers at once, summarise data, pick out values with masks, and multiply matrices.",
  lessons: [
    {
      id: 'numpy-arrays',
      title: 'Arrays and vectorised arithmetic',
      summary: "Make NumPy arrays, do arithmetic on every element at once, and build evenly spaced values with `arange` and `linspace`.",
      blocks: [
        { t: 'p', text: "**NumPy** is the library that scientists and engineers use for numbers in Python. It is not part of standard Python, but it is built into these Python windows. Everyone imports it as `import numpy as np`, so its functions are written `np.something`. Its key idea is the **array**: a sequence of numbers where arithmetic acts on every number at once." },
        { t: 'code', title: 'Lists and arrays behave differently', code: `import numpy as np

xs = [1, 2, 3, 4]
a = np.array(xs)
print(xs * 2)       # a list repeats itself
print(a * 2)        # an array doubles every number
print(a + 10)
print(a ** 2)
print(a + np.array([10, 20, 30, 40]))`,
          output: `[1, 2, 3, 4, 1, 2, 3, 4]
[2 4 6 8]
[11 12 13 14]
[ 1  4  9 16]
[11 22 33 44]`,
          explain: [
            "`np.array(xs)` turns a list into an array. Arrays print with spaces instead of commas.",
            "`xs * 2` repeats the list, but `a * 2` multiplies each element by 2. Doing arithmetic on every element at once like this is called **vectorised** arithmetic.",
            "Adding two arrays of the same length adds matching elements, just as you add **Vectors** component by component.",
          ] },
        { t: 'p', text: "Vectorised code replaces whole loops. NumPy also has its own `np.sqrt`, `np.sin`, `np.exp` and so on, which work on every element of an array; the versions in `math` only take a single number. Arrays index and slice just like lists, and `shape` tells you how many elements there are." },
        { t: 'code', title: 'A falling stone', code: `import numpy as np

t = np.array([0, 1, 2, 3, 4, 5])      # seconds
d = 0.5 * 9.8 * t**2                  # metres fallen
print(d)
print(f'After {t[3]} s it has fallen {d[3]:.1f} m')
print('Seconds 1 to 3:', d[1:4])
print('Shape:', d.shape)
print(np.sqrt(np.array([4, 9, 16, 2])))`,
          output: `[  0.    4.9  19.6  44.1  78.4 122.5]
After 3 s it has fallen 44.1 m
Seconds 1 to 3: [ 4.9 19.6 44.1]
Shape: (6,)
[2.         3.         4.         1.41421356]`,
          explain: [
            "`d = 0.5 * 9.8 * t**2` is the formula d = ½gt², with g = 9.8 m/s², applied to all six times in one line.",
            "`d[3]` and `d[1:4]` work just like list indexing and slicing. The shape `(6,)` means a single run of 6 elements, with no rows or columns yet.",
            "`np.sqrt` takes the square root of every element. Try `math.sqrt` on an array instead (after `import math`): it fails, because it only accepts one number.",
          ] },
        { t: 'p', text: "There are two tools for making evenly spaced values. `np.arange(start, stop, step)` is like `range` but allows decimal steps, and the stop is left out. `np.linspace(start, stop, n)` gives exactly n values from start to stop, **including both ends**. For decimals prefer `linspace`: you choose how many points you get, and rounding errors cannot change the count." },
        { t: 'code', title: 'arange and linspace', code: `import numpy as np

print(np.arange(0, 10, 2))
print(np.arange(0, 1, 0.25))
x = np.linspace(0, 1, 5)
print(x)
print(x**2 - x)
print(len(np.linspace(0, 2, 101)), 'points')
print(np.arange(1, 1.3, 0.1))`,
          output: `[0 2 4 6 8]
[0.   0.25 0.5  0.75]
[0.   0.25 0.5  0.75 1.  ]
[ 0.     -0.1875 -0.25   -0.1875  0.    ]
101 points
[1.  1.1 1.2 1.3]`,
          explain: [
            "`np.linspace(0, 1, 5)` splits 0 to 1 into 4 equal gaps, giving the 5 values 0, 0.25, 0.5, 0.75 and 1.",
            "`x**2 - x` works out f(x) = x² − x at all five points at once: a whole table of values in one line.",
            "101 points from 0 to 2 are 0.02 apart, a good spacing for drawing a smooth curve.",
            "The last line asks for steps of 0.1 up to but not including 1.3, yet 1.3 appears: a tiny rounding error in the step made the count come out one too big. This is why `linspace` is safer.",
          ] },
      ],
      exercises: [
        {
          task: "Use `np.linspace` to make the 6 values 0, 0.2, 0.4, 0.6, 0.8 and 1, and print the array. Then square every value with one vectorised line and print the sum of the squares to 2 decimal places: `Sum of squares: 2.20`.",
          starter: `import numpy as np

x = np.linspace(0, 1, 2)    # how many points do you need?
print(x)`,
          hint: "Six values with both ends included means asking `linspace` for 6 points. `x**2` squares every value at once, and `sum` adds up an array just as it adds up a list.",
          solution: `import numpy as np

x = np.linspace(0, 1, 6)
print(x)
squares = x**2
print(f'Sum of squares: {sum(squares):.2f}')`,
          output: `[0.  0.2 0.4 0.6 0.8 1. ]
Sum of squares: 2.20`,
        },
        {
          task: "A ball is thrown straight up at 20 m/s, so its height in metres after t seconds is 20t − 4.9t². With `t = np.linspace(0, 4, 9)`, work out all the heights in one line and print the array. Then use indexing to print `At t = 2.0 s: 20.4 m`.",
          starter: `import numpy as np

t = np.linspace(0, 4, 9)
print(t)`,
          hint: "Write the formula with the array in it: `20 * t - 4.9 * t**2`. The times go up in steps of 0.5, so t = 2.0 is at index 4.",
          solution: `import numpy as np

t = np.linspace(0, 4, 9)
h = 20 * t - 4.9 * t**2
print(h)
print(f'At t = {t[4]:.1f} s: {h[4]:.1f} m')`,
          output: `[ 0.     8.775 15.1   18.975 20.4   19.375 15.9    9.975  1.6  ]
At t = 2.0 s: 20.4 m`,
        },
      ],
    },
    {
      id: 'numpy-summaries-masks',
      title: 'Summaries, running totals and masks',
      summary: "Summarise data with mean, median and standard deviation, make running totals with `cumsum`, and pick out values that meet a condition with a boolean mask.",
      blocks: [
        { t: 'p', text: "Arrays have methods that summarise all their values: `a.sum()`, `a.mean()`, `a.min()`, `a.max()` and `a.std()`, and there is also `np.median(a)`. `a.argmax()` gives the **index** of the largest value, which tells you where the maximum is rather than what it is." },
        { t: 'code', title: 'A fortnight of temperatures', code: `import numpy as np

temps = np.array([14.2, 15.1, 13.8, 17.5, 19.0, 18.2, 16.4,
                  12.9, 13.5, 15.8, 20.1, 21.4, 19.7, 17.3])
print(f'Days: {len(temps)}')
print(f'Mean: {temps.mean():.2f} °C')
print(f'Median: {np.median(temps):.2f} °C')
print(f'Lowest {temps.min()} °C, highest {temps.max()} °C')
print(f'Warmest on day {temps.argmax() + 1}')
print(f'Standard deviation: {temps.std():.2f} °C')`,
          output: `Days: 14
Mean: 16.78 °C
Median: 16.85 °C
Lowest 12.9 °C, highest 21.4 °C
Warmest on day 12
Standard deviation: 2.59 °C`,
          explain: [
            "The mean and the median are the averages from **Mean, median and mode**. They are close here because the temperatures are spread fairly evenly.",
            "`argmax` counts from 0 like any index, so adding 1 turns it into a day number.",
            "The **standard deviation** measures spread: roughly how far a typical day is from the mean.",
          ] },
        { t: 'p', text: "Here is what `std` works out. Subtract the mean from every value to get the deviations, square them so that negatives do not cancel positives, take the mean of the squares, then the square root to get back to °C. With arrays each step is one short line." },
        { t: 'code', title: 'Standard deviation step by step', code: `import numpy as np

temps = np.array([14.2, 15.1, 13.8, 17.5, 19.0, 18.2, 16.4,
                  12.9, 13.5, 15.8, 20.1, 21.4, 19.7, 17.3])
dev = temps - temps.mean()
print(np.round(dev, 1))
variance = (dev**2).mean()
sd = np.sqrt(variance)
print(f'By hand: {sd:.2f} °C')
print(f'With std(): {temps.std():.2f} °C')`,
          output: `[-2.6 -1.7 -3.   0.7  2.2  1.4 -0.4 -3.9 -3.3 -1.   3.3  4.6  2.9  0.5]
By hand: 2.59 °C
With std(): 2.59 °C`,
          explain: [
            "`temps - temps.mean()` subtracts one number from every element: vectorised arithmetic again. `np.round(dev, 1)` rounds every deviation for printing.",
            "The mean of the squared deviations is called the **variance**, and its square root is the standard deviation.",
            "NumPy divides by n here. Some statistics books divide by n − 1 when the data are a sample; NumPy does that with `temps.std(ddof=1)`.",
          ] },
        { t: 'p', text: "`np.cumsum` gives **running totals**: each element is the sum of everything up to that point. It is the running-total loop from the loops unit in a single call. `np.diff` goes the other way, giving the differences between neighbouring elements." },
        { t: 'code', title: 'Running totals', code: `import numpy as np

rain = np.array([4.2, 0.0, 11.5, 3.1, 0.0, 7.8, 2.4])   # mm
total = np.cumsum(rain)
print(total)
print(f'Week total: {total[-1]:.1f} mm')
print(np.diff(total))`,
          output: `[ 4.2  4.2 15.7 18.8 18.8 26.6 29. ]
Week total: 29.0 mm
[ 0.  11.5  3.1  0.   7.8  2.4]`,
          explain: [
            "Each element of `total` is the rain so far: 4.2, then 4.2 + 0.0, then 4.2 + 0.0 + 11.5 = 15.7, and so on.",
            "`np.diff(total)` subtracts each total from the next one, giving back the daily readings from Tuesday on. Running totals and differences undo each other, rather like integration and differentiation.",
          ] },
        { t: 'p', text: "A comparison such as `temps > 18` is vectorised too: it gives an array of `True` and `False`, one per element. Put that **boolean mask** inside square brackets and you keep just the elements where it is `True`. Because `True` counts as 1, `mask.sum()` counts them. To combine conditions use `&` for and, `|` for or and `~` for not, with brackets round each comparison; the words `and` and `or` do not work on arrays." },
        { t: 'code', title: 'Boolean masks', code: `import numpy as np

temps = np.array([14.2, 15.1, 13.8, 17.5, 19.0, 18.2, 16.4,
                  12.9, 13.5, 15.8, 20.1, 21.4, 19.7, 17.3])
warm = temps > 18
print(warm)
print(temps[warm])
print(f'Warm days: {warm.sum()}, mean {temps[warm].mean():.2f} °C')
days = np.arange(1, 15)
print('Which days:', days[warm])
mild = temps[(temps >= 15) & (temps <= 18)]
print('From 15 to 18 °C:', mild)`,
          output: `[False False False False  True  True False False False False  True  True
  True False]
[19.  18.2 20.1 21.4 19.7]
Warm days: 5, mean 19.68 °C
Which days: [ 5  6 11 12 13]
From 15 to 18 °C: [15.1 17.5 16.4 15.8 17.3]`,
          explain: [
            "`warm` holds one `True` or `False` per day, and `temps[warm]` keeps just the warm days’ temperatures.",
            "The same mask can pick from any array of the same length: `days[warm]` gives the day numbers of the warm days.",
            "The brackets in `(temps >= 15) & (temps <= 18)` matter, because `&` is worked out before `>=`. Leave them out and Python stops with an error.",
          ] },
      ],
      exercises: [
        {
          task: "The heights of ten sunflowers are in `h`, in cm. Print the mean and the standard deviation to 1 decimal place, then use a mask to count how many are taller than 150 cm: `Mean: 154.6 cm`, `Std: 9.4 cm` and `Taller than 150 cm: 6`.",
          starter: `import numpy as np

h = np.array([148, 162, 155, 139, 171, 150, 158, 144, 166, 153])
print(f'Mean: {h.mean()} cm')`,
          hint: "Format with `:.1f`. The mask `h > 150` is `True` for each tall flower, and `.sum()` counts the `True` values.",
          solution: `import numpy as np

h = np.array([148, 162, 155, 139, 171, 150, 158, 144, 166, 153])
print(f'Mean: {h.mean():.1f} cm')
print(f'Std: {h.std():.1f} cm')
print(f'Taller than 150 cm: {(h > 150).sum()}')`,
          output: `Mean: 154.6 cm
Std: 9.4 cm
Taller than 150 cm: 6`,
        },
        {
          task: "A cyclist’s distance in each hour of a ride is in `km`. Print the running totals with `np.cumsum`, then use a mask to count the hours in which at least 18 km was covered: `[18.5 39.5 56.7 76.5 92. ]` and `Hours of at least 18 km: 3`.",
          starter: `import numpy as np

km = np.array([18.5, 21.0, 17.2, 19.8, 15.5])`,
          hint: "`np.cumsum(km)` gives the running totals. ‘At least 18’ means `km >= 18`.",
          solution: `import numpy as np

km = np.array([18.5, 21.0, 17.2, 19.8, 15.5])
print(np.cumsum(km))
print(f'Hours of at least 18 km: {(km >= 18).sum()}')`,
          output: `[18.5 39.5 56.7 76.5 92. ]
Hours of at least 18 km: 3`,
        },
      ],
    },
    {
      id: 'numpy-2d-matrices',
      title: '2-D arrays and matrix multiplication',
      summary: "Store tables of numbers in 2-D arrays, total them along rows and columns, and multiply matrices and vectors with `@`.",
      blocks: [
        { t: 'p', text: "A **2-D array** is a table of numbers: a list of rows, all the same length. Its `shape` is (rows, columns). Pick out one element with `a[row, column]`, a whole row with `a[row]`, and a whole column with `a[:, column]`, where the `:` means ‘every row’." },
        { t: 'code', title: 'A table of rainfall', code: `import numpy as np

rain = np.array([[12, 30, 8, 21],     # station A, weeks 1 to 4 (mm)
                 [15, 26, 11, 20],    # station B
                 [9, 34, 5, 25]])     # station C
print(rain.shape)
print(f'Station B, week 3: {rain[1, 2]} mm')
print('Station A:', rain[0])
print('Week 2:', rain[:, 1])`,
          output: `(3, 4)
Station B, week 3: 11 mm
Station A: [12 30  8 21]
Week 2: [30 26 34]`,
          explain: [
            "The shape `(3, 4)` means 3 rows, one per station, and 4 columns, one per week.",
            "Indexes count from 0 in both directions, so `rain[1, 2]` is the second row, third column.",
            "`rain[:, 1]` reads down column 1: the second week at all three stations.",
          ] },
        { t: 'code', title: 'Totals along rows and down columns', code: `import numpy as np

rain = np.array([[12, 30, 8, 21],
                 [15, 26, 11, 20],
                 [9, 34, 5, 25]])
print(f'All: {rain.sum()} mm')
print('Per station:', rain.sum(axis=1))
print('Per week:', rain.sum(axis=0))
print('Weekly mean:', rain.mean(axis=0))
print(rain.T)`,
          output: `All: 216 mm
Per station: [71 72 73]
Per week: [36 90 24 66]
Weekly mean: [12. 30.  8. 22.]
[[12 15  9]
 [30 26 34]
 [ 8 11  5]
 [21 20 25]]`,
          explain: [
            "`axis=1` adds along each row, giving one total per station. `axis=0` adds down each column, giving one total per week.",
            "A way to remember it: the axis you name is the one that disappears. The shape is (3, 4), so summing over axis 0 leaves 4 numbers and summing over axis 1 leaves 3.",
            "`rain.T` is the **transpose**: the rows become columns.",
          ] },
        { t: 'p', text: "A 2-D array can also be a **matrix**, and `@` multiplies matrices. Each entry of `A @ B` takes a row of A and a column of B, multiplies them term by term and adds up. A matrix times a vector transforms the vector, which is the idea in **Matrices as transformations**. Beware: `*` multiplies matching elements, which is a different thing altogether." },
        { t: 'code', title: 'Matrices and @', code: `import numpy as np

R = np.array([[0, -1],
              [1, 0]])        # a quarter turn anticlockwise
v = np.array([3, 1])
print(R @ v)
print(R @ (R @ v))
print(R @ R)

A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print(A @ B)
print(A * B)`,
          output: `[-1  3]
[-3 -1]
[[-1  0]
 [ 0 -1]]
[[19 22]
 [43 50]]
[[ 5 12]
 [21 32]]`,
          explain: [
            "`R @ v` is (0 × 3 + (−1) × 1, 1 × 3 + 0 × 1) = (−1, 3): the point (3, 1) turned a quarter turn about the origin.",
            "Two quarter turns make a half turn, and `R @ R` is its matrix: it sends every (x, y) to (−x, −y).",
            "The top-left entry of `A @ B` is 1 × 5 + 2 × 7 = 19, but `A * B` just multiplies matching entries, giving 1 × 5 = 5 there.",
          ] },
        { t: 'p', text: "Matrix times vector is also a neat way to total up resources. Below, each column of the table is a product and each row is a resource. Multiplying by the vector of how many of each product are made adds up everything needed in one step." },
        { t: 'code', title: 'What a workshop needs', code: `import numpy as np

# columns: birdhouse, planter
# rows: wood (m), screws, hours of work
per_item = np.array([[1.5, 2.0],
                     [12, 20],
                     [0.5, 0.75]])
made = np.array([10, 6])       # 10 birdhouses, 6 planters
need = per_item @ made
print(need)
print(f'Wood {need[0]:.1f} m, screws {need[1]:.0f}, work {need[2]:.1f} h')`,
          output: `[ 27.  240.    9.5]
Wood 27.0 m, screws 240, work 9.5 h`,
          explain: [
            "Each row of `per_item` times the vector `made` gives one total: the wood is 1.5 × 10 + 2.0 × 6 = 27 m.",
            "Change `made` and run again: the table stays the same and only the plan changes. The economics models later in the course use this same idea for whole industries.",
          ] },
      ],
      exercises: [
        {
          task: "Birds were counted at 3 feeders over 5 days. Print the total for each feeder, the total for each day, and the number of the busiest day: `Per feeder: [35 20 55]`, `Per day: [18 24 17 24 27]` and `Busiest day: 5`.",
          starter: `import numpy as np

birds = np.array([[5, 8, 6, 7, 9],        # feeder 1, days 1 to 5
                  [3, 4, 2, 6, 5],        # feeder 2
                  [10, 12, 9, 11, 13]])   # feeder 3
print(birds.shape)`,
          hint: "Each row is a feeder, so the feeder totals add along rows with `axis=1`; the day totals add down columns with `axis=0`. `argmax` on the day totals gives an index from 0.",
          solution: `import numpy as np

birds = np.array([[5, 8, 6, 7, 9],
                  [3, 4, 2, 6, 5],
                  [10, 12, 9, 11, 13]])
per_day = birds.sum(axis=0)
print('Per feeder:', birds.sum(axis=1))
print('Per day:', per_day)
print(f'Busiest day: {per_day.argmax() + 1}')`,
          output: `Per feeder: [35 20 55]
Per day: [18 24 17 24 27]
Busiest day: 5`,
        },
        {
          task: "The matrix that turns a point anticlockwise by θ about the origin has rows (cos θ, −sin θ) and (sin θ, cos θ). Build it in the starter, use it with `@` to turn the point (2, 0) by 30°, and print the new point to 3 decimal places: `(1.732, 1.000)`.",
          starter: `import numpy as np

theta = np.radians(30)
R = np.array([[1, 0],
              [0, 1]])     # replace with the turning matrix
p = np.array([2, 0])
q = R @ p
print(f'({q[0]:.3f}, {q[1]:.3f})')`,
          hint: "Use `np.cos(theta)` and `np.sin(theta)` as the entries. The new point should be (2 cos 30°, 2 sin 30°).",
          solution: `import numpy as np

theta = np.radians(30)
R = np.array([[np.cos(theta), -np.sin(theta)],
              [np.sin(theta), np.cos(theta)]])
p = np.array([2, 0])
q = R @ p
print(f'({q[0]:.3f}, {q[1]:.3f})')`,
          output: `(1.732, 1.000)`,
        },
      ],
    },
  ],
};

const CHARTS: CourseUnit = {
  id: 'charts',
  title: 'Charts with bedrock',
  level: 'intermediate',
  summary: "Draw line, scatter and bar charts with the bedrock helper, choose the right kind for your data, and use charts to explore how functions behave.",
  lessons: [
    {
      id: 'first-chart',
      title: 'Your first chart',
      summary: "Draw a line chart with `plot` and `show`, label it properly, and use NumPy to draw smooth curves of functions.",
      blocks: [
        { t: 'p', text: "A chart shows patterns that a column of numbers hides. These Python windows come with a small helper module called `bedrock` for drawing charts. `plot(xs, ys)` adds a line that joins the points (xs[0], ys[0]), (xs[1], ys[1]) and so on with straight segments. Nothing appears until you call `show()`, which draws the chart under the output." },
        { t: 'code', title: 'A first line chart', code: `from bedrock import plot, show

days = [1, 2, 3, 4, 5, 6, 7]
height = [2.0, 2.4, 2.9, 3.5, 4.0, 4.4, 4.9]   # cm
plot(days, height)
show(title='Seedling height', xlabel='day', ylabel='height (cm)')
print(f'Grew {height[-1] - height[0]:.1f} cm in a week')`,
          output: `Grew 2.9 cm in a week`,
          explain: [
            "`from bedrock import plot, show` brings in just the two functions this program needs.",
            "`plot` takes two lists of the same length, the x values and the y values, so point i is (days[i], height[i]).",
            "Always give a title and label both axes, with units. A chart without labels is a puzzle, not an answer.",
            "Charts and printed text work together: the chart shows the shape, and the print gives the exact number.",
          ] },
        { t: 'p', text: "Because a line chart joins points with straight segments, a smooth curve needs plenty of points. This is where `np.linspace` from the NumPy unit shines. Below, the height of a ball thrown upwards is drawn twice, first with 5 points and then with 81. Each `show()` draws a chart and starts a fresh one, so one program can draw several charts." },
        { t: 'code', title: 'More points, smoother curve', code: `import numpy as np
from bedrock import plot, show

t = np.linspace(0, 4, 5)
plot(t, 20 * t - 4.9 * t**2)
show(title='5 points', xlabel='time (s)', ylabel='height (m)')

t = np.linspace(0, 4, 81)
h = 20 * t - 4.9 * t**2
plot(t, h)
show(title='81 points', xlabel='time (s)', ylabel='height (m)')
i = h.argmax()
print(f'Highest point found: {h[i]:.2f} m at t = {t[i]:.2f} s')`,
          output: `Highest point found: 20.41 m at t = 2.05 s`,
          explain: [
            "With 5 points the curve looks like a tent made of straight poles. With 81 points, 0.05 s apart, it looks smooth.",
            "`h.argmax()` finds the index of the highest point, so `t[i]` is the time when it happens.",
            "Change 81 to 401 and run again. The time moves closer to the exact peak, which is at t = 20 ÷ 9.8 ≈ 2.04 s.",
          ] },
        { t: 'p', text: "Any function you write can be drawn. If its body only uses arithmetic, it works on a whole NumPy array at once, so `f(xs)` gives every y value in one go. This is how you will explore **Functions and graphs** from now on." },
        { t: 'code', title: 'Drawing your own function', code: `import numpy as np
from bedrock import plot, show

def f(x):
    return x**3 - 3 * x

xs = np.linspace(-2.5, 2.5, 101)
plot(xs, f(xs))
show(title='y = x³ − 3x', xlabel='x', ylabel='y')
print(f'f(-1) = {f(-1)}, f(1) = {f(1)}')`,
          output: `f(-1) = 2, f(1) = -2`,
          explain: [
            "`f` is an ordinary function, as in the functions unit. Given an array it returns an array, because `**`, `*` and `-` are all vectorised.",
            "The curve has a hill at x = −1, where y = 2, and a valley at x = 1, where y = −2. Change the formula and run again to see a new shape.",
          ] },
      ],
      exercises: [
        {
          task: "Draw the straight line y = 2x + 1 for the whole numbers x = 0 to 10, with a title and axis labels. Then print the last y value: `y at x = 10: 21`.",
          starter: `from bedrock import plot, show

xs = list(range(11))
ys = []    # make the y values with a list comprehension
print(xs)`,
          hint: "Build `ys` with a list comprehension like the ones in the lists unit; the last y value is `ys[-1]`. Nothing is drawn until you call `show()`.",
          solution: `from bedrock import plot, show

xs = list(range(11))
ys = [2 * x + 1 for x in xs]
plot(xs, ys)
show(title='y = 2x + 1', xlabel='x', ylabel='y')
print(f'y at x = 10: {ys[-1]}')`,
          output: `y at x = 10: 21`,
        },
        {
          task: "A cup of tea cools so that its temperature in °C after t minutes is `20 + 70 * np.exp(-0.05 * t)`. Plot it for t from 0 to 60 with 121 points and label the chart. Then print the temperature after 30 minutes to 1 decimal place: `After 30 minutes: 35.6 °C`.",
          starter: `import numpy as np
from bedrock import plot, show

t = np.linspace(0, 60, 121)`,
          hint: "Put the formula in a function so you can use it for the whole array and for t = 30. Use `np.exp`, not `math.exp`, so it works on arrays.",
          solution: `import numpy as np
from bedrock import plot, show

def temp(t):
    return 20 + 70 * np.exp(-0.05 * t)

t = np.linspace(0, 60, 121)
plot(t, temp(t))
show(title='A cooling cup of tea', xlabel='time (min)',
     ylabel='temperature (°C)')
print(f'After 30 minutes: {temp(30):.1f} °C')`,
          output: `After 30 minutes: 35.6 °C`,
        },
      ],
    },
    {
      id: 'chart-types-series',
      title: 'Several series: line, scatter and bar',
      summary: "Put several labelled series on one chart, and choose between a line, a scatter and a bar chart.",
      blocks: [
        { t: 'p', text: "To compare things, put them on the same chart. Call `plot` several times before `show()`, and give each series a `label`; the labels appear in a key so you can tell the lines apart." },
        { t: 'code', title: 'Comparing powers of x', code: `import numpy as np
from bedrock import plot, show

x = np.linspace(0, 2, 41)
plot(x, x, label='y = x')
plot(x, x**2, label='y = x²')
plot(x, x**3, label='y = x³')
show(title='Powers of x', xlabel='x', ylabel='y')
for v in [0.5, 1, 2]:
    print(f'x = {v}: {v}, {v**2}, {v**3}')`,
          output: `x = 0.5: 0.5, 0.25, 0.125
x = 1: 1, 1, 1
x = 2: 2, 4, 8`,
          explain: [
            "Each `plot` call adds one series. `show()` draws them all together, then starts afresh.",
            "All three curves pass through (0, 0) and (1, 1). Between 0 and 1 the higher powers are **smaller**; beyond 1 they are bigger and grow faster, as the printed table confirms.",
          ] },
        { t: 'p', text: "There are three kinds of chart, and choosing well is part of the maths. Use a **line** (`plot`) when x runs continuously and in order, like time or the input of a function, so values in between make sense. Use a **scatter** (`scatter`) for separate measurements: joining them up would claim you know values you never measured. Use a **bar** chart (`bar`) for categories or counts, where each x is a name rather than a point on a scale." },
        { t: 'code', title: 'Measurements and a model', code: `import numpy as np
from bedrock import scatter, plot, show

mass = np.array([0, 100, 200, 300, 400, 500])        # grams
stretch = np.array([0, 2.1, 3.9, 6.2, 7.9, 10.1])   # cm
model = 0.02 * mass
scatter(mass, stretch, label='measured')
plot(mass, model, label='model: 2 cm per 100 g')
show(title='Stretching a spring', xlabel='mass (g)',
     ylabel='stretch (cm)')
gap = np.abs(stretch - model)
print(f'Largest gap from the model: {gap.max():.1f} cm')`,
          output: `Largest gap from the model: 0.2 cm`,
          explain: [
            "The measurements are separate points, so they are a scatter. The model is a rule that works for any mass, so it is a line.",
            "The model says the stretch is in **Direct proportion** to the mass: double the mass, double the stretch. Hooke’s law for springs says exactly this.",
            "`np.abs(stretch - model)` is the size of each gap. No point is more than 0.2 cm from the line, so the model fits well.",
          ] },
        { t: 'p', text: "Bar charts suit counts. Here are the last digits of the square numbers from the dictionaries lesson again. `bar(labels, heights)` draws one bar per label." },
        { t: 'code', title: 'Counting with a bar chart', code: `from bedrock import bar, show

counts = {}
for n in range(1, 101):
    d = n * n % 10
    counts[d] = counts.get(d, 0) + 1
digits = list(range(10))
heights = [counts.get(d, 0) for d in digits]
bar(digits, heights, label='squares 1² to 100²')
show(title='Last digit of square numbers', xlabel='last digit',
     ylabel='how many')
print(heights)`,
          output: `[10, 20, 0, 0, 20, 10, 20, 0, 0, 20]`,
          explain: [
            "`counts.get(d, 0)` gives 0 for the digits that never appear, so every digit from 0 to 9 gets a bar, even an empty one.",
            "The digits are categories here. A line from the bar for 1 to the bar for 2 would suggest a count for ‘1.5’, which means nothing, so a line would be the wrong choice.",
            "The chart makes the pattern jump out: squares end in 1, 4, 6 or 9 twice as often as in 0 or 5, and never in 2, 3, 7 or 8.",
          ] },
      ],
      exercises: [
        {
          task: "Two cyclists ride along the same road. A starts 10 km ahead and rides at 15 km/h; B starts from 0 and rides at 20 km/h. Plot both distances as labelled lines, then use a mask to find the first time B is level with or ahead of A, and print `B catches A after 2.0 hours`.",
          starter: `import numpy as np
from bedrock import plot, show

t = np.linspace(0, 4, 41)    # hours
a = 10 + 15 * t              # km
b = 20 * t`,
          hint: "`b >= a` is a boolean mask over the times, so `t[b >= a]` keeps the times when B is level or ahead; its first element is the answer. Check with algebra by solving 10 + 15t = 20t.",
          solution: `import numpy as np
from bedrock import plot, show

t = np.linspace(0, 4, 41)
a = 10 + 15 * t
b = 20 * t
plot(t, a, label='A')
plot(t, b, label='B')
show(title='Two cyclists', xlabel='time (h)', ylabel='distance (km)')
caught = t[b >= a]
print(f'B catches A after {caught[0]:.1f} hours')`,
          output: `B catches A after 2.0 hours`,
        },
        {
          task: "Using the `is_prime` function in the starter, count the primes in each hundred: 1-100, 101-200 and so on up to 401-500. Draw a bar chart with those labels and print the list of counts: `[25, 21, 16, 16, 17]`.",
          starter: `import math
from bedrock import bar, show

def is_prime(n):
    if n < 2:
        return False
    for d in range(2, math.isqrt(n) + 1):
        if n % d == 0:
            return False
    return True

labels = []
counts = []
# for each block of 100, append a label and a count
print(counts)`,
          hint: "Loop `start` over `range(1, 501, 100)`; each block runs from `start` to `start + 99`. A list comprehension with `if is_prime(n)` collects the primes in a block, and `len` counts them.",
          solution: `import math
from bedrock import bar, show

def is_prime(n):
    if n < 2:
        return False
    for d in range(2, math.isqrt(n) + 1):
        if n % d == 0:
            return False
    return True

labels = []
counts = []
for start in range(1, 501, 100):
    end = start + 99
    labels.append(f'{start}-{end}')
    primes = [n for n in range(start, end + 1) if is_prime(n)]
    counts.append(len(primes))
bar(labels, counts, label='primes')
show(title='Primes in each hundred', xlabel='numbers', ylabel='primes')
print(counts)`,
          output: `[25, 21, 16, 16, 17]`,
        },
      ],
    },
    {
      id: 'exploring-functions',
      title: 'Exploring functions by plotting',
      summary: "Use charts to find roots and best values, change a parameter to see what it does, and check what you see with a calculation.",
      blocks: [
        { t: 'p', text: "A chart lets you ask questions of a function. Where is it zero? Where is it biggest? What happens if I change one of its numbers? The chart gives a quick picture, then a short calculation pins down the answer. Looking and checking go together." },
        { t: 'p', text: "Start with the **roots** of y = x² − 2x − 2, the x values where the curve crosses the x-axis. The chart shows two. To locate them from the arrays, look for a **sign change**: if y is negative at one point and positive at the next, or the other way round, the curve must cross zero in between. The quadratic formula from **Expanding brackets and quadratics** then gives the exact roots, 1 ± √3." },
        { t: 'code', title: 'Finding roots from a chart', code: `import numpy as np
from bedrock import plot, show

x = np.linspace(-2, 4, 61)
y = x**2 - 2 * x - 2
plot(x, y, label='y = x² − 2x − 2')
plot(x, 0 * x, label='y = 0')
show(title='Where does the curve cross zero?', xlabel='x', ylabel='y')
for i in range(len(x) - 1):
    if y[i] * y[i + 1] < 0:
        print(f'Root between {x[i]:.1f} and {x[i + 1]:.1f}')
print(f'Exact: {1 - 3**0.5:.4f} and {1 + 3**0.5:.4f}')`,
          output: `Root between -0.8 and -0.7
Root between 2.7 and 2.8
Exact: -0.7321 and 2.7321`,
          explain: [
            "`plot(x, 0 * x)` draws the x-axis as a line, so the crossings are easy to see.",
            "`y[i] * y[i + 1] < 0` is true only when the two values have opposite signs, so a root lies between `x[i]` and `x[i + 1]`.",
            "The points are 0.1 apart, so each root is pinned down to within 0.1. Later in the course, bisection homes in much further, but it starts from exactly this kind of sign change.",
          ] },
        { t: 'p', text: "Next, change a **parameter**. A loop can draw one curve per value, each with its own label. Here an amount decays as 100 × e to the power −kt, for three decay rates k. The **half-life**, the time to fall to half, is ln 2 ÷ k (see **Exponentials and logarithms**), so doubling k halves the half-life." },
        { t: 'code', title: 'One curve per parameter', code: `import numpy as np
from bedrock import plot, show

t = np.linspace(0, 20, 101)
for k in [0.1, 0.2, 0.4]:
    plot(t, 100 * np.exp(-k * t), label=f'k = {k}')
    print(f'k = {k}: half-life {np.log(2) / k:.2f}')
show(title='Exponential decay', xlabel='time', ylabel='amount')`,
          output: `k = 0.1: half-life 6.93
k = 0.2: half-life 3.47
k = 0.4: half-life 1.73`,
          explain: [
            "The label is an f-string, so each curve is named after its own k.",
            "All three start at 100, since e⁰ = 1, but fall at different speeds. Read off where each one crosses 50 and compare with the printed half-lives.",
            "Add `0.05` to the list and run again. Its half-life is about 13.86, so its curve should cross 50 near t = 14.",
          ] },
        { t: 'p', text: "Charts can also find the **best** value. Cut a square of side x from each corner of a 30 cm square sheet and fold up the sides to make an open box. Its volume is V = x(30 − 2x)². Plot V, then use `argmax` to find the best cut on the grid." },
        { t: 'code', title: 'The biggest box', code: `import numpy as np
from bedrock import plot, show

x = np.linspace(0, 15, 151)          # cut size (cm)
V = x * (30 - 2 * x)**2              # volume (cm³)
plot(x, V)
show(title='Open box from a 30 cm sheet', xlabel='cut x (cm)',
     ylabel='volume (cm³)')
i = V.argmax()
print(f'Best cut on the grid: x = {x[i]:.1f} cm, volume {V[i]:.0f} cm³')`,
          output: `Best cut on the grid: x = 5.0 cm, volume 2000 cm³`,
          explain: [
            "x can only run from 0 to 15: at 15 the cuts meet in the middle and there is no base left. Both ends give a volume of 0.",
            "The peak is at x = 5 cm, with a volume of 2000 cm³. Calculus agrees: **Differentiation** gives the gradient dV/dx = (30 − 2x)(30 − 6x), which is 0 at x = 5.",
            "Zoom in by changing the grid to `np.linspace(4, 6, 201)` and run again. The curve looks flat at its peak, which is exactly why the gradient there is zero.",
          ] },
      ],
      exercises: [
        {
          task: "y = x³ − 4x + 1 has three roots between −3 and 3. The starter plots it. Add a loop that prints one line for each sign change, in the form `Root between -2.2 and -2.1`.",
          starter: `import numpy as np
from bedrock import plot, show

x = np.linspace(-3, 3, 61)
y = x**3 - 4 * x + 1
plot(x, y)
show(title='y = x³ − 4x + 1', xlabel='x', ylabel='y')`,
          hint: "Loop `i` over `range(len(x) - 1)` and test `y[i] * y[i + 1] < 0`, as in the roots example. Format both ends with `:.1f`.",
          solution: `import numpy as np
from bedrock import plot, show

x = np.linspace(-3, 3, 61)
y = x**3 - 4 * x + 1
plot(x, y)
show(title='y = x³ − 4x + 1', xlabel='x', ylabel='y')
for i in range(len(x) - 1):
    if y[i] * y[i + 1] < 0:
        print(f'Root between {x[i]:.1f} and {x[i + 1]:.1f}')`,
          output: `Root between -2.2 and -2.1
Root between 0.2 and 0.3
Root between 1.8 and 1.9`,
        },
        {
          task: "A rectangular pen uses a wall as one side and 40 m of fencing for the other three. If the two sides that touch the wall are x m long, the area is x(40 − 2x) m². Plot the area for x from 0 to 20 with 201 points, then print the best x on the grid and its area: `Best x: 10.0 m, area 200 m²`.",
          starter: `import numpy as np
from bedrock import plot, show

x = np.linspace(0, 20, 201)`,
          hint: "Work out the areas for the whole array in one line, plot them, then `argmax` gives the index of the biggest area.",
          solution: `import numpy as np
from bedrock import plot, show

x = np.linspace(0, 20, 201)
A = x * (40 - 2 * x)
plot(x, A)
show(title='Area of the pen', xlabel='x (m)', ylabel='area (m²)')
i = A.argmax()
print(f'Best x: {x[i]:.1f} m, area {A[i]:.0f} m²')`,
          output: `Best x: 10.0 m, area 200 m²`,
        },
      ],
    },
  ],
};

export const UNITS_B: CourseUnit[] = [LISTS, MATHS, NUMPY, CHARTS];
