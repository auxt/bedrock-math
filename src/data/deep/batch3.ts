import type { TopicDeep } from './types';

// expr, pct, fadd, ratio.
export const DEEP_3: Record<string, TopicDeep> = {
  expr: {
    lectures: [
      {
        title: 'Lecture 1: A letter is a number you have not been told yet',
        summary: 'Explain what a letter stands for in algebra, and write simple expressions such as 5b and b − 2 from words.',
        blocks: [
          { t: 'p', text: 'You already know sums with a gap in them, like `☐ + 4 = 10`. Algebra does the same job with a letter instead of a box. A letter such as n stands for **a number**: either a number we have not been told yet, or a number that can change from one situation to the next.' },
          { t: 'p', text: 'Suppose each table in a dining hall seats 6 people. With 2 tables, 12 people can sit. With 5 tables, 30 can. To describe every case at once, call the number of tables t. Then the number of seats is 6 × t. In algebra we write this as `6t`. A number written right in front of a letter means **multiply**: the × sign is hidden, not missing.' },
          { t: 'visual', v: { kind: 'balance', left: 'n + n + n + n', right: '4n' } },
          { t: 'p', text: 'Why does `n + n + n + n` balance `4n`? Four lots of any number added together make 4 times that number, whatever the number is. If n = 7, both sides are 28. If n = 100, both sides are 400. The scales balance for every value of n, which is exactly what the equals sign means: both sides are the same amount.' },
          { t: 'p', text: 'A common slip is to think a letter is short for a thing. If a is the number of apples in a crate, then 3a is not “3 apples”. It is 3 times the number of apples. A letter always stands for a **number** of something. Asking “what number could this letter be?” keeps you on track.' },
          { t: 'example', title: 'Turning words into an expression', question: 'A bag holds b marbles. Write an expression for the number of marbles in (a) 5 bags, (b) 5 bags and 3 loose marbles, (c) one bag with 2 marbles taken out.', steps: [
            'Each bag holds b marbles, so 5 bags hold 5 lots of b. That is 5 × b, written `5b`.',
            'Three loose marbles are added on to the bags: `5b + 3`.',
            'Taking 2 out of one bag leaves `b − 2`.',
            'Test with a number. If b = 10: 5b = 50, 5b + 3 = 53 and b − 2 = 8. Each one matches what you would count by hand.'
          ], answer: '(a) 5b, (b) 5b + 3, (c) b − 2' },
          { t: 'note', text: 'An **expression** is a recipe for a number, like `5b + 3`. It has no equals sign. You cannot “solve” it: you can only work out its value once you know what b is.' },
          { t: 'p', text: 'Order matters with taking away and sharing. “2 less than b” is `b − 2`, not `2 − b`: with b = 10 the first is 8 and the second is −8. “b shared between 4” is `b ÷ 4`, which is often written as the fraction b/4.' },
          { t: 'check', q: 'A pencil case holds p pencils. Write an expression for the pencils in 3 full cases after 4 pencils are lost. How many is that if p = 12?', a: '3p − 4. Three cases hold 3 × p pencils, then 4 are taken away. With p = 12 that is 36 − 4 = 32 pencils.' }
        ]
      },
      {
        title: 'Lecture 2: Substitution: putting the number in',
        summary: 'Work out the value of an expression for any given number, reading 3n as 3 × n and multiplying before adding.',
        blocks: [
          { t: 'p', text: 'To **substitute** means to swap the letter for its number. A safe method has three moves: write the expression again with the number in place of the letter, put the hidden × signs back in, then work it out using the usual order of operations.' },
          { t: 'example', title: 'Substituting step by step', question: 'Find the value of 4n + 7 when n = 5, and when n = 0.5.', steps: [
            'Put back the hidden ×: `4n + 7` means `4 × n + 7`.',
            'With n = 5: 4 × 5 + 7 = 20 + 7 = 27.',
            'With n = 0.5: 4 × 0.5 + 7 = 2 + 7 = 9.',
            'Multiply first, then add. Adding first would give 4 × 12 = 48 when n = 5, which is wrong.'
          ], answer: '27 when n = 5, and 9 when n = 0.5' },
          { t: 'p', text: 'The most common mistake is to write the number next to the letter instead of multiplying. With n = 4, `3n` is 3 × 4 = 12. Writing 34 treats 3n like the digits of a two-digit number, but in algebra two things written side by side are **multiplied**. Computers agree: in Python you have to type `3 * n`, because it will not guess what you meant.' },
          { t: 'p', text: 'Squares need care too. `n²` means n × n, while `2n` means n + n. With n = 5, n² = 25 but 2n = 10. The two only give the same answer when n is 0 or 2, which is why trying n = 2 is a poor test of whether you have them right.' },
          { t: 'note', text: 'Brackets first, then powers, then × and ÷, then + and −. In `2(n + 3)` the bracket is worked out first, so with n = 4 it is 2 × 7 = 14. Without the bracket, 2n + 3 with n = 4 is 8 + 3 = 11.' },
          { t: 'p', text: 'Expressions can have more than one letter. If a = 3 and b = 5, then `2a + b = 2 × 3 + 5 = 11` and `ab = 3 × 5 = 15`. Each letter gets its own number, and the same letter has the same number everywhere it appears in one expression. Two different letters are allowed to have the same value, though: nothing stops a and b both being 3.' },
          { t: 'check', q: 'If x = 6 and y = 2, find 5x − 3y and x².', a: '5x − 3y = 5 × 6 − 3 × 2 = 30 − 6 = 24. x² = 6 × 6 = 36, not 12 (that would be 2x).' },
          { t: 'check', q: 'With n = 4, a friend says 3n + 2 = 32. What has gone wrong?', a: 'They wrote 3 next to 4 to get 34, then took away 2. In fact 3n means 3 × 4 = 12, so 3n + 2 = 12 + 2 = 14.' }
        ]
      },
      {
        title: 'Lecture 3: Finding the rule in a pattern',
        summary: 'Write an expression for a pattern that grows by the same amount each step, and use it for steps you could never draw.',
        blocks: [
          { t: 'p', text: 'Expressions are powerful because one short rule can describe a whole pattern. Make a row of squares from matchsticks. One square needs 4 matches. Two squares side by side share a side, so they need 7. Three squares need 10.' },
          { t: 'p', text: 'Each new square adds 3 more matches: one on top, one underneath and one at the far end. So the counts go 4, 7, 10, 13 and so on, up by 3 each time. A pattern that goes up by 3 at every step has `3n` in its rule, where n is the number of squares.' },
          { t: 'visual', v: { kind: 'numberline', from: 0, to: 16, step: 1, points: [{ at: 4, label: '4' }, { at: 7, label: '7' }, { at: 10, label: '10' }, { at: 13, label: '13' }], jumps: [{ from: 4, to: 7, label: '+3' }, { from: 7, to: 10, label: '+3' }, { from: 10, to: 13, label: '+3' }] } },
          { t: 'example', title: 'Building the matchstick rule', question: 'Find an expression for the number of matches in a row of n squares, then use it for 50 squares.', steps: [
            'The pattern goes up by 3, so start with 3n. For n = 1, 3n is 3, but the real count is 4.',
            'Compare all the way along: 3n gives 3, 6, 9, 12 and the real counts are 4, 7, 10, 13. Each count is 1 more, so the rule is `3n + 1`.',
            'It makes sense: the 1 is the match at the left-hand end, and then each square adds 3.',
            'For 50 squares substitute n = 50: 3 × 50 + 1 = 150 + 1 = 151.'
          ], answer: '3n + 1 matches, which is 151 matches for 50 squares' },
          { t: 'p', text: 'The rule lets you jump straight to any step. Counting up to the 50th square by adding 3 each time would take 49 additions, but the rule takes one multiplication and one addition. This is why spreadsheet formulas and computer programs use letters: one rule, any number.' },
          { t: 'note', text: 'If a pattern goes up by the same amount each step, that amount is the number in front of n. Then compare to find what to add or take away. Later, on straight-line graphs, the number in front becomes the **gradient**.' },
          { t: 'p', text: 'Keep the step number and the value apart. n says **which** square you are on: the 1st, 2nd, 3rd and so on. `3n + 1` says **how many matches** that needs. A question such as “which pattern has 61 matches?” is asking for n, not for the matches: 3n + 1 = 61 when n = 20.' },
          { t: 'check', q: 'A pattern goes 5, 9, 13, 17 and so on. Write a rule for the nth term and find the 20th term.', a: 'It goes up by 4, so start with 4n. That gives 4, 8, 12, 16, which is 1 less each time, so the rule is 4n + 1. The 20th term is 4 × 20 + 1 = 81.' }
        ]
      },
      {
        title: 'Lecture 4: Simplifying, and why the answer is “it depends”',
        summary: 'Collect like terms to simplify an expression, test a simplification by substituting, and explain why comparing two expressions depends on the value of the letter.',
        blocks: [
          { t: 'p', text: 'Because letters are numbers, they follow the same rules as numbers. 2 lots of a number plus 3 lots of the same number is 5 lots of it: `2a + 3a = 5a`. Terms with the same letter are called **like terms**, and you can collect them together into one.' },
          { t: 'visual', v: { kind: 'balance', left: '2a + 3a', right: '5a' } },
          { t: 'p', text: 'Different letters cannot be combined. `2a + 3b` stays as it is, because a and b can be different numbers. It is like 2 metres plus 3 seconds: you cannot add them into 5 of anything. In the same way, `x + 3` cannot become `3x`. With x = 10, x + 3 = 13 but 3x = 30.' },
          { t: 'example', title: 'Collecting like terms', question: 'Simplify 4x + 3y + 2x − y, then check your answer with x = 3 and y = 5.', steps: [
            'Gather the x terms: 4x + 2x = 6x.',
            'Gather the y terms: 3y − y = 2y. A lone y means 1y.',
            'So `4x + 3y + 2x − y = 6x + 2y`.',
            'Check the original with x = 3 and y = 5: 12 + 15 + 6 − 5 = 28.',
            'Check the answer: 6 × 3 + 2 × 5 = 18 + 10 = 28. They agree.'
          ], answer: '6x + 2y' },
          { t: 'note', text: 'Substituting the same numbers into both versions is a quick test of any simplification. Avoid 0, 1 and 2 as test numbers: they can make a wrong answer look right. For example a + a and a × a both give 4 when a = 2, yet they are different expressions.' },
          { t: 'p', text: 'Is `2n` bigger than `n + 2`? With n = 1 it is 2 against 3, so n + 2 is bigger. With n = 2 it is 4 against 4, equal. With n = 5 it is 10 against 7, so 2n is bigger. There is no single answer, because n can be any number. When two expressions are compared, the honest answer is often “it depends on the value of the letter”, and trying several values is how you find out.' },
          { t: 'p', text: 'When you set an expression equal to a number, as in `3n + 1 = 31`, it becomes an **equation**: a balance that only one value of n makes true. Here n = 10, because 3 × 10 + 1 = 31. Finding that value without guessing is the next topic, solving two-step equations.' },
          { t: 'check', q: 'Simplify a + a + a + b + b. Can a + a be written as a²?', a: 'a + a + a + b + b = 3a + 2b. No: a + a = 2a, while a² = a × a. With a = 5, 2a = 10 but a² = 25.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Two rules for levelling up',
        field: 'games',
        setup: 'A student is designing a puzzle game with 10 levels and needs a rule for how many points a player must collect to complete level L. Rule A is `60L + 40`: a starting hurdle of 40 points, then 60 more for each level. Rule B is `80L`: 80 points for each level, with no starting hurdle. Which rule asks more of the player?',
        steps: [
          'Substitute L = 1. Rule A: 60 × 1 + 40 = 100 points. Rule B: 80 × 1 = 80 points. Rule A is harder at the start.',
          'Substitute L = 2. Rule A: 60 × 2 + 40 = 120 + 40 = 160. Rule B: 80 × 2 = 160. The two rules give the same target.',
          'Substitute L = 5. Rule A: 300 + 40 = 340. Rule B: 400. Now Rule B is harder.',
          'Substitute L = 10. Rule A: 600 + 40 = 640. Rule B: 800, which is 160 points more.',
          'Why does B overtake? Each level adds 80 points in Rule B but only 60 in Rule A, so B gains 20 points on A per level. A starts 40 points ahead, so B catches up after 40 ÷ 20 = 2 levels.'
        ],
        result: 'Rule A is harder for level 1, the rules match at level 2, and Rule B is harder for every level from 3 to 10, ending 160 points higher at the final level.',
        insight: 'Asking “which rule is bigger?” has no single answer, because L changes. The number in front of L (60 or 80) says how fast the target grows, and the number added on (40) says where it starts. A designer who only tested level 1 would wrongly conclude that Rule A is always tougher. The same two ideas, the rate and the starting value, become the gradient and the y-intercept of a straight-line graph.'
      },
      {
        title: 'When does the chicken go in?',
        field: 'cooking',
        setup: 'One common guide for roasting a whole chicken is 40 minutes for each kilogram, plus an extra 20 minutes. As an expression, the roasting time in minutes is `40m + 20`, where m is the mass in kilograms. A family wants lunch on the table at 1:00 pm. Their chicken has a mass of 1.8 kg, and it needs to rest for 15 minutes after it comes out of the oven.',
        steps: [
          'Here m = 1.8, so substitute: 40m + 20 = 40 × 1.8 + 20.',
          'Multiply first: 40 × 1.8 = 72, because 40 × 1 = 40 and 40 × 0.8 = 32, which make 72.',
          'Then add: 72 + 20 = 92 minutes of roasting, which is 1 hour 32 minutes.',
          'Add the 15 minutes of resting: 92 + 15 = 107 minutes, which is 1 hour 47 minutes from oven to table.',
          'Count back from 1:00 pm: 1 hour earlier is 12:00 noon, and 47 minutes before that is 11:13 am.'
        ],
        result: 'The chicken should go into the hot oven at about 11:13 am. It comes out at 12:45 pm, rests for 15 minutes and is ready at 1:00 pm.',
        insight: 'The classic slip is to add before multiplying: 40 × (1.8 + 20) = 40 × 21.8 = 872 minutes, which is more than 14 hours. A sense check catches it at once. The rule also shows why a chicken twice the size does not take twice as long: a 3.6 kg bird needs 40 × 3.6 + 20 = 164 minutes, not 2 × 92 = 184, because the extra 20 minutes is added only once. A guide like this is a starting point: the cook still checks that the meat is cooked all the way through.'
      },
      {
        title: 'Tables for the village lunch',
        field: 'everyday',
        setup: 'For a village lunch, square tables are pushed together in one long row. A table on its own seats 4 people, one on each side. When two tables are joined, the sides that touch cannot be used. The organisers expect 46 people. How many tables do they need?',
        steps: [
          'Count small cases. 1 table seats 4. 2 joined tables seat 6: 2 along each long side and 1 at each end. 3 tables seat 8.',
          'Each extra table adds 2 seats, one on each long side, so the rule contains 2t, where t is the number of tables.',
          '2t gives 2, 4, 6 for t = 1, 2, 3, but the real counts are 4, 6, 8, which is always 2 more. The 2 extra are the two end seats, so the number of seats is `2t + 2`.',
          'Try values: t = 20 gives 2 × 20 + 2 = 42, which is too few. t = 22 gives 44 + 2 = 46, exactly right.',
          'Check that 21 tables is not enough: 2 × 21 + 2 = 44, which would leave 2 people standing.'
        ],
        result: 'A single row of 22 tables seats exactly 46 people. If the hall is too short and they use two rows of 11 instead, each row seats 2 × 11 + 2 = 24, so the same 22 tables seat 48.',
        insight: 'The rule `2t + 2` turns a long counting job into a quick calculation, and trying values is a fair way to find t. Writing 2t + 2 = 46 makes an equation you will soon solve directly: take 2 from both sides to get 2t = 44, then halve to get t = 22. The two-row check is a warning too: a rule only describes the situation it was built for. Two rows have four ends, not two, so the rule changes.'
      },
      {
        title: 'The spreadsheet thermometer',
        field: 'science',
        setup: 'A school weather station logs the temperature in degrees Celsius. A partner school abroad wants the readings in degrees Fahrenheit. The conversion is `F = 1.8C + 32`, where C is the Celsius temperature. In a spreadsheet, with C in cell A2, the formula is typed as `=1.8*A2+32`. This week’s readings were 20 °C, 0 °C, −5 °C and 15 °C.',
        steps: [
          'For 20 °C, substitute C = 20. Multiply first: 1.8 × 20 = 36. Then add: 36 + 32 = 68 °F.',
          'For 0 °C: 1.8 × 0 = 0, so F = 0 + 32 = 32 °F. This is why water freezes at 32 °F.',
          'For −5 °C: 1.8 × (−5) = −9, and −9 + 32 = 23 °F. A temperature below zero in Celsius can still be above zero in Fahrenheit.',
          'For 15 °C: 1.8 × 15 = 27, and 27 + 32 = 59 °F.',
          'Test the formula with a value you already know: water boils at 100 °C, and 1.8 × 100 + 32 = 180 + 32 = 212 °F, which is correct.'
        ],
        result: 'The readings convert to 68 °F, 32 °F, 23 °F and 59 °F. The one formula, copied down the spreadsheet column, converts every reading at once.',
        insight: 'The letter C stands for whichever reading is in that row, which is exactly what a spreadsheet cell reference does. If someone types `=1.8*(A2+32)` by mistake, the bracket forces the adding first, and 20 °C comes out as 1.8 × 52 = 93.6 °F: a heatwave instead of a mild day. Testing one value you know, such as 0 °C = 32 °F, catches the error straight away.'
      }
    ],
    python: {
      intro: 'In Python a **variable** is a name that stands for a number, just like a letter in algebra. One difference matters a lot: Python never hides the ×. You must type `3 * n`, because `3n` is not allowed. These examples substitute into an expression, compare two expressions and check a pattern rule.',
      examples: [
        {
          title: 'Substitute into 3n + 2',
          explain: [
            '`for n in range(1, 7):` gives n the values 1, 2, 3, 4, 5 and 6 in turn, one for each pass of the loop. Inside the loop, `3 * n + 2` substitutes the current n into the expression and stores the result in `value`.',
            'Python uses the same order of operations as maths: `*` is done before `+`. Brackets force the adding first, which is why `3 * (n + 2)` gives a different, wrong answer.',
            '`str(3) + str(n)` glues the digits together as text. It shows the mistake of reading 3n as “3 next to n”: 34 instead of 12.'
          ],
          code: `for n in range(1, 7):
    value = 3 * n + 2        # multiply first, then add
    print(f'n = {n}: 3 × {n} + 2 = {value}')

print()
n = 4
right = 3 * n + 2
wrong = 3 * (n + 2)          # adding first
print('n = 4, multiply first:', right)
print('n = 4, adding first:  ', wrong)
print('3n means 3 * n =', 3 * n, 'and not', str(3) + str(n))`,
          output: `n = 1: 3 × 1 + 2 = 5
n = 2: 3 × 2 + 2 = 8
n = 3: 3 × 3 + 2 = 11
n = 4: 3 × 4 + 2 = 14
n = 5: 3 × 5 + 2 = 17
n = 6: 3 × 6 + 2 = 20

n = 4, multiply first: 14
n = 4, adding first:   18
3n means 3 * n = 12 and not 34`,
          tryThis: [
            'Change the expression to `5 * n + 3` (and the printed text to match) and the loop to `range(1, 8)`. Does n = 7 give 38?',
            'Type `3n` instead of `3 * n` and run it. Read the error message: Python refuses to guess what you mean.',
            'Start the loop at 0 with `range(0, 7)`. What does 3n + 2 give when n = 0, and why?'
          ]
        },
        {
          title: 'Which is bigger: 2n or n + 2?',
          explain: [
            'The loop tries every n from 0 to 6. `a` holds the value of 2n and `b` the value of n + 2 for that n.',
            '`if`, `elif` and `else` compare the two values and pick the right message, so the program answers “which is bigger?” separately for each n.',
            'Each value is added to a list with `append`. Then `plot` draws one line for each expression, and `show` draws the chart. The lines cross at n = 2, the one value where the two expressions are equal.'
          ],
          code: `from bedrock import plot, show

ns = []
doubles = []
plus_twos = []
for n in range(0, 7):
    a = 2 * n
    b = n + 2
    if a > b:
        winner = '2n is bigger'
    elif a < b:
        winner = 'n + 2 is bigger'
    else:
        winner = 'equal'
    print(f'n = {n}: 2n = {a}, n + 2 = {b}, {winner}')
    ns.append(n)
    doubles.append(a)
    plus_twos.append(b)

plot(ns, doubles, label='2n')
plot(ns, plus_twos, label='n + 2')
show(title='It depends on n', xlabel='n', ylabel='value')`,
          output: `n = 0: 2n = 0, n + 2 = 2, n + 2 is bigger
n = 1: 2n = 2, n + 2 = 3, n + 2 is bigger
n = 2: 2n = 4, n + 2 = 4, equal
n = 3: 2n = 6, n + 2 = 5, 2n is bigger
n = 4: 2n = 8, n + 2 = 6, 2n is bigger
n = 5: 2n = 10, n + 2 = 7, 2n is bigger
n = 6: 2n = 12, n + 2 = 8, 2n is bigger`,
          tryThis: [
            'Compare `3 * n` with `n + 6` instead. Where do the lines cross now?',
            'Compare `n * n` (which is n²) with `2 * n`. For which values of n are they equal?',
            'Use `range(-3, 7)` to try negative numbers too. Which expression is bigger when n = −1?'
          ]
        },
        {
          title: 'Check a pattern rule',
          explain: [
            '`matches` starts at 4 because one square needs 4 matchsticks. At the end of each pass, `matches = matches + 3` adds the 3 matches a new square needs, which is counting the slow way.',
            '`rule = 3 * n + 1` works out the same count straight from the expression. Printing both side by side shows the rule agrees with the counting for every row.',
            'The rule can jump to 50 squares in one line, with no loop at all. The bar chart shows the counts going up by the same amount each time.'
          ],
          code: `from bedrock import bar, show

matches = 4               # one square needs 4 matches
labels = []
counts = []
for n in range(1, 9):
    rule = 3 * n + 1
    print(f'{n} squares: counted {matches}, rule gives {rule}')
    labels.append(str(n))
    counts.append(matches)
    matches = matches + 3     # each new square adds 3

print('50 squares need', 3 * 50 + 1, 'matches')
bar(labels, counts, label='matches')
show(title='Matchstick squares', xlabel='squares', ylabel='matches')`,
          output: `1 squares: counted 4, rule gives 4
2 squares: counted 7, rule gives 7
3 squares: counted 10, rule gives 10
4 squares: counted 13, rule gives 13
5 squares: counted 16, rule gives 16
6 squares: counted 19, rule gives 19
7 squares: counted 22, rule gives 22
8 squares: counted 25, rule gives 25
50 squares need 151 matches`,
          tryThis: [
            'Triangles in a row need 3, 5, 7 and so on matches. Start `matches` at 3, add 2 each time, and find a rule that agrees (try `2 * n + 1`).',
            'Predict how many matches 100 squares need, then change the last `print` to check.',
            'Change the rule to `3 * n` on purpose. Add a line inside the loop that prints a warning when `rule != matches`.'
          ]
        }
      ]
    }
  },

  pct: {
    lectures: [
      {
        title: 'Lecture 1: Per cent means out of a hundred',
        summary: 'Read a percentage as a number out of 100 and switch confidently between percentages, fractions and decimals.',
        blocks: [
          { t: 'p', text: 'The words **per cent** come from the Latin for “for each hundred”. So 45% means 45 for every 100. A percentage is a fraction whose bottom number is 100, given its own short way of writing. That is all it is, and everything else follows from it.' },
          { t: 'visual', v: { kind: 'blocks', groups: [{ count: 45, label: 'oak: 45%', tone: 'brand' }, { count: 30, label: 'ash: 30%', tone: 'amber' }, { count: 25, label: 'other trees: 25%', tone: 'fog' }] } },
          { t: 'p', text: 'Picture a small wood with exactly 100 trees, one square for each tree. 45 are oak, so 45% of the trees are oak. 30 are ash, so 30% are ash. The other 25 are other kinds, so 25% are other kinds. Together they make 45 + 30 + 25 = 100 trees, which is 100%: the whole wood.' },
          { t: 'p', text: 'Because a percentage is a fraction out of 100, it is also a decimal: `45% = 45/100 = 0.45`. Dividing by 100 moves every digit two places to the right, the same place value move you already know. So 7% = 7/100 = 0.07, not 0.7. And 0.7 is 70/100, which is 70%.' },
          { t: 'note', text: 'Percentage to decimal: divide by 100. Decimal to percentage: multiply by 100. So 3% = 0.03, and 0.45 = 45%.' },
          { t: 'example', title: 'From a fraction to a percentage', question: 'Write 3/5 and 7/20 as percentages.', steps: [
            'Make the bottom 100 with an equivalent fraction. Since 5 × 20 = 100, multiply the top and the bottom of 3/5 by 20.',
            '`3/5 = 60/100`, which is 60%.',
            'For 7/20: 20 × 5 = 100, so multiply the top and the bottom by 5. `7/20 = 35/100`, which is 35%.',
            'Check with decimals: 3 ÷ 5 = 0.6 = 60% and 7 ÷ 20 = 0.35 = 35%.'
          ], answer: '3/5 = 60% and 7/20 = 35%' },
          { t: 'p', text: 'Some percentages are worth knowing by heart, because they are friendly fractions: 50% = 1/2, 25% = 1/4, 75% = 3/4, 20% = 1/5, 10% = 1/10 and 1% = 1/100. Others do not come out neatly. 1/3 = 33.333…%, which is usually rounded to 33.3%.' },
          { t: 'p', text: 'And 100% is not a ceiling. A sunflower seedling that grows to twice its starting height has reached 200% of that height, and 150% means 1.5 times as much. Only when the percentage describes a part of a whole, like the trees in the wood, is it stuck between 0% and 100%.' },
          { t: 'check', q: 'Write 0.08, 0.8 and 1.25 as percentages.', a: '0.08 = 8%, 0.8 = 80% and 1.25 = 125%. Multiply each by 100: the digits move two places to the left.' }
        ]
      },
      {
        title: 'Lecture 2: Finding a percentage of an amount',
        summary: 'Find any percentage of an amount by building it from 10%, 5% and 1%, or in one step with a decimal multiplier.',
        blocks: [
          { t: 'p', text: 'To find 10% of something, divide it by 10, because 10% is one tenth. To find 1%, divide by 100. With these two building blocks you can make any percentage you like, the way you can make any length out of metres and centimetres.' },
          { t: 'example', title: 'Building 17% from pieces', question: 'A recycling centre collects 600 tonnes of glass in a year, and 17% of it is green glass. How many tonnes is that?', steps: [
            '10% of 600 is 600 ÷ 10 = 60 tonnes.',
            '5% is half of 10%: 60 ÷ 2 = 30 tonnes.',
            '1% of 600 is 600 ÷ 100 = 6 tonnes, so 2% is 12 tonnes.',
            '17% = 10% + 5% + 2%, so the green glass is 60 + 30 + 12 = 102 tonnes.'
          ], answer: '102 tonnes of green glass' },
          { t: 'p', text: 'There is also a one-step method. “Of” means multiply, and 17% is 0.17, so 17% of 600 is `0.17 × 600 = 102`. Multiplying by a number less than 1 gives an answer smaller than 600, which is just what you expect for a part of something. The building-block method is easier in your head, and the multiplier is quicker on a calculator.' },
          { t: 'p', text: 'A common mistake is to give the percentage itself as the answer: saying 30% of 80 is 30. The 30 tells you **which part** to take. 10% of 80 is 8, so 30% is 3 × 8 = 24. A sense check helps too: 30% is a little less than a third, and a third of 80 is about 27, so 24 is about right.' },
          { t: 'note', text: 'Benchmarks for checking any answer: 50% is half, 25% is half of a half, 10% divides by 10 and 1% divides by 100.' },
          { t: 'p', text: 'Here is a surprising shortcut. x% of y is always the same as y% of x. 8% of 25 looks awkward, but 25% of 8 is a quarter of 8, which is 2. So 8% of 25 is 2 as well. It works because both mean x × y ÷ 100, and multiplying gives the same answer in either order.' },
          { t: 'check', q: 'Find 35% of 260 and 12% of 450.', a: '10% of 260 is 26, so 30% is 78, and 5% is 13: 35% is 78 + 13 = 91. For 450: 10% is 45 and 1% is 4.5, so 2% is 9 and 12% is 45 + 9 = 54.' },
          { t: 'check', q: 'Which is easier to work out in your head, 4% of 75 or 75% of 4? Use it to find both.', a: '75% of 4 is three quarters of 4, which is 3. So 4% of 75 is also 3.' }
        ]
      },
      {
        title: 'Lecture 3: Writing one amount as a percentage of another',
        summary: 'Turn a result out of any total into a percentage, so that results out of different totals can be compared fairly.',
        blocks: [
          { t: 'p', text: 'Is 18 out of 25 better than 33 out of 40? It is hard to tell, because the totals are different. Percentages solve this by putting every result on the same scale, “out of 100”, in the same way that fractions with a common denominator can be compared directly.' },
          { t: 'p', text: 'The method: write the part as a fraction of the whole, divide, then multiply by 100. `18 out of 25 = 18 ÷ 25 = 0.72 = 72%`. When the whole divides neatly into 100, equivalent fractions work too: multiply the top and bottom of 18/25 by 4 to get 72/100.' },
          { t: 'note', text: '`percentage = part ÷ whole × 100`. The whole is whatever counts as 100%.' },
          { t: 'example', title: 'Comparing two results', question: 'Sam scored 33 out of 40 in a science test and 18 out of 25 in a maths test. Which was the better result?', steps: [
            'Science: 33 ÷ 40 = 0.825. Multiply by 100: 82.5%.',
            'Maths: 18 ÷ 25 = 0.72. Multiply by 100: 72%.',
            'Compare on the same scale: 82.5% is higher than 72%.',
            'Sense check: 33 out of 40 is 7 lost marks out of 40, and 18 out of 25 is 7 lost marks out of only 25, so losing 7 from the smaller total is worse.'
          ], answer: 'The science result: 82.5% against 72%' },
          { t: 'p', text: 'When the division does not end neatly, round at the end. 7 out of 12 is 7 ÷ 12 = 0.58333…, which is about 58.3%. Rounding too early causes errors: rounding 0.58333 to 0.6 first would give 60%, which is noticeably wrong.' },
          { t: 'p', text: 'Always ask: a percentage **of what**? If 12 of the 30 pupils in a class walk to school, the whole is the class, so 12 ÷ 30 = 0.4 = 40% walk. Dividing by the wrong whole, say the 18 who do not walk, gives 12 ÷ 18 ≈ 66.7%. That number compares walkers with non-walkers, which answers a different question.' },
          { t: 'check', q: 'A seed tray holds 40 seeds and 34 germinate. What percentage germinated, and what percentage did not?', a: '34 ÷ 40 = 0.85 = 85% germinated. The rest, 100% − 85% = 15%, did not. That is 6 seeds, and 6 ÷ 40 = 0.15 confirms it.' }
        ]
      },
      {
        title: 'Lecture 4: A percentage of what? When percentages pile up',
        summary: 'Work out one percentage taken after another by always asking what each percentage is of, and explain why such percentages do not simply add.',
        blocks: [
          { t: 'p', text: 'A percentage on its own is not an amount. 50% of a bucket of water and 50% of a swimming pool are very different amounts. Every percentage is a percentage **of something**, and when percentages are taken one after another, that something keeps changing.' },
          { t: 'p', text: 'A gardener plants a tray of 200 seedlings. A frost kills 50% of them, then slugs eat 50% of the ones that survived. It is tempting to say 50% + 50% = 100%, so none are left. But the second 50% is of the 100 survivors, not of the original 200. So 100 survive the frost and 50 survive the slugs: 25% of the tray is still growing.' },
          { t: 'example', title: 'The reservoir in a dry month', question: 'A reservoir is 80% full. During a dry month, 25% of the water in it is used. How full is it now, as a percentage of its capacity?', steps: [
            'The 25% is of the water in the reservoir, which is 80% of capacity. It is not 25% of the full capacity.',
            '25% of 80 is a quarter of 80, which is 20. So the water used is 20% of capacity.',
            'What remains: 80% − 20% = 60% of capacity.',
            'The tempting wrong answer is 80% − 25% = 55%, which treats the 25% as a percentage of a completely full reservoir.'
          ], answer: 'The reservoir is 60% full' },
          { t: 'visual', v: { kind: 'numberline', from: 0, to: 100, step: 10, points: [{ at: 80, label: 'before' }, { at: 60, label: 'after' }], jumps: [{ from: 80, to: 60, label: '25% of 80' }] } },
          { t: 'p', text: 'There is a neat way to see this. Keeping 75% of something means multiplying it by 0.75. So 80% × 0.75 = 60%. Losing 50% twice means multiplying by 0.5 twice, which is × 0.25, so 25% is kept. Percentages taken one after another **multiply**; they do not add. This idea grows into percentage change and exponential growth in the next tiers.' },
          { t: 'note', text: 'Before you add or subtract two percentages, check they are percentages of the same whole. 30% of a class plus 20% of the same class is 50% of that class. 30% of one thing plus 20% of another thing is not 50% of anything.' },
          { t: 'check', q: 'A school has 800 pupils. 45% walk to school, and 20% of the walkers walk with a younger brother or sister. How many pupils is that, and what percentage of the whole school?', a: '45% of 800 = 360 walkers. 20% of 360 = 72 pupils. As a percentage of the school, 72 ÷ 800 = 0.09 = 9%, which is also 0.45 × 0.2 = 0.09. It is not 45% − 20% = 25%.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'How much oxygen is in the classroom?',
        field: 'science',
        setup: 'A classroom is 8 m long, 7 m wide and 3 m high. Dry air is about 78% nitrogen, 21% oxygen and 0.9% argon by volume, with carbon dioxide making up about 0.04%. How much of each gas does the room hold? (The figures are rounded, and the people, furniture and water vapour are ignored.)',
        steps: [
          'Volume of the room: 8 × 7 × 3 = 168 m³. This is the 100%.',
          '1% of 168 m³ is 168 ÷ 100 = 1.68 m³. Every gas can be built from this.',
          'Nitrogen: 78% is 78 × 1.68 = 131.04 m³. Oxygen: 21% is 21 × 1.68 = 35.28 m³.',
          'Argon: 0.9% is less than 1%, so the answer is less than 1.68: 0.9 × 1.68 = 1.512 m³, about 1.5 m³.',
          'Carbon dioxide: 0.04% is 0.04 × 1.68 = 0.0672 m³. One cubic metre is 1000 litres, so that is about 67 litres, roughly the size of a large rucksack.',
          'Check: 131.04 + 35.28 + 1.512 + 0.0672 = 167.8992 m³. The last 0.1 m³ is made of rounding and small amounts of other gases, such as neon and helium.'
        ],
        result: 'The room holds about 131 m³ of nitrogen, 35 m³ of oxygen, 1.5 m³ of argon and only about 67 litres of carbon dioxide.',
        insight: 'Finding 1% first turns every other percentage into a single multiplication, even ones below 1%, such as 0.04%. A tiny percentage of a large amount is not necessarily tiny: 0.04% sounds like nothing, yet in one classroom it would fill a rucksack. When 30 people breathe out in a closed room, the carbon dioxide level can rise to several times the outdoor value, which is one reason classrooms need fresh air.'
      },
      {
        title: 'Who is the more accurate shooter?',
        field: 'sport',
        setup: 'Over a netball season, the goal shooter, Amira, scored 34 goals from 40 attempts. The goal attack, Bea, scored 54 goals from 72 attempts. In the final, the team will set up its last shot for the more accurate shooter. Who should it be?',
        steps: [
          'Amira: 34 ÷ 40 = 0.85, which is 85% of her attempts.',
          'Bea: 54 ÷ 72 = 0.75, which is 75% of her attempts.',
          'Bea scored more goals, 54 against 34, but she also took 32 more attempts. Raw totals out of different numbers of attempts cannot be compared fairly.',
          'Look at the misses as well: Amira missed 6 of 40, which is 15%, and Bea missed 18 of 72, which is 25%. Check: 85% + 15% = 100% and 75% + 25% = 100%.',
          'At those rates, out of 100 attempts Amira would expect to score about 85 and Bea about 75.'
        ],
        result: 'Amira is the more accurate shooter, scoring 85% of her attempts against Bea’s 75%, even though Bea scored 20 more goals in total. The last shot should go to Amira.',
        insight: 'Comparing totals instead of percentages is a classic trap: the player who shoots most often will usually score most, without being the best shot. Percentages put everyone on the same “out of 100” scale. They can mislead in the other direction too: a new player who scores 3 out of 3 has 100%, but three attempts are too few to say much. A good comparison needs a fair scale and enough attempts.'
      },
      {
        title: 'Will the new game fit?',
        field: 'technology',
        setup: 'A family tablet has 128 GB of storage. The settings screen says photos and videos use 35% of it, apps use 20% and the system uses 12%. A new game needs 5 GB to install, and the tablet warns when free space drops below 10%. Will the game fit without triggering the warning?',
        steps: [
          '1% of 128 GB is 128 ÷ 100 = 1.28 GB.',
          'Photos and videos: 35 × 1.28 = 44.8 GB. Apps: 20 × 1.28 = 25.6 GB. System: 12 × 1.28 = 15.36 GB.',
          'Used altogether: 35% + 20% + 12% = 67%. These can be added because all three are percentages of the same 128 GB. Check: 44.8 + 25.6 + 15.36 = 85.76 GB, and 67 × 1.28 = 85.76 GB too.',
          'Free space: 100% − 67% = 33%, which is 128 − 85.76 = 42.24 GB.',
          'After the 5 GB game: 42.24 − 5 = 37.24 GB free. As a percentage: 37.24 ÷ 128 × 100 ≈ 29.1%.',
          'The warning level is 10% of 128 GB, which is 12.8 GB.'
        ],
        result: 'The game fits easily. Afterwards about 37 GB, or 29% of the storage, is still free, well above the 12.8 GB at which the warning appears.',
        insight: 'Adding the percentages was fine here because they were all percentages of the same whole, the 128 GB. That is the test to apply every time. If one percentage were of the whole storage and another were of something else, such as “20% of the photos are videos”, adding them would mix up different wholes and give nonsense.'
      },
      {
        title: 'The school waste audit',
        field: 'environment',
        setup: 'An eco club weighs all of the school’s rubbish for one week: 320 kg in total. Food waste makes up 35% of it, paper and card 30% and plastic 15%. The rest is general waste that cannot be recycled. The school recycles all of its paper and card and 75% of its plastic. What percentage of the week’s waste is recycled?',
        steps: [
          'General waste: 100% − 35% − 30% − 15% = 20%.',
          '10% of 320 kg is 32 kg. So food is 3.5 × 32 = 112 kg, paper and card 3 × 32 = 96 kg, plastic 1.5 × 32 = 48 kg and general waste 2 × 32 = 64 kg. Check: 112 + 96 + 48 + 64 = 320 kg.',
          'Recycled plastic is 75% of the 48 kg of plastic, not of the 320 kg. A quarter of 48 is 12, so 75% is 3 × 12 = 36 kg.',
          'Total recycled: 96 + 36 = 132 kg.',
          'As a percentage of all the waste: 132 ÷ 320 = 0.4125, which is 41.25%.',
          'If food scraps went into a compost bin too, 132 + 112 = 244 kg would stay out of the general bins: 244 ÷ 320 = 0.7625, which is 76.25%.'
        ],
        result: 'The school recycles 132 kg a week, about 41% of its waste. Composting food scraps as well would keep about 76% of it out of the general bins.',
        insight: 'The tempting mistake is to treat the 75% as 75% of all the waste. It is 75% of the plastic only, and plastic is 15% of the total, so recycling it adds just 75% of 15% = 11.25% of the total. Writing every amount in kilograms first, and only then turning back into percentages, keeps each percentage attached to its own whole.'
      }
    ],
    python: {
      intro: 'A percentage is a number divided by 100, so Python works with percentages using ordinary arithmetic: `35 / 100 * 260` finds 35% of 260. Computers store decimals in binary, so some answers come out a hair off, like `102.00000000000001`. Formatting the number inside an f-string, with `{x:g}` or `{x:.1f}`, keeps the output tidy.',
      examples: [
        {
          title: 'Build a percentage from 10%, 5% and 1%',
          explain: [
            '`amount / 10` divides by 10, which finds 10%. `ten / 2` halves that to give 5%, and `amount / 100` finds 1%. These are the three building blocks.',
            'The next two lines build bigger percentages out of the blocks, exactly as you would in your head: 35% is three lots of 10% plus 5%.',
            'The last line uses the one-step method instead: 35% as a decimal is 0.35, so multiply by 0.35. Both methods agree.',
            '`{x:g}` inside an f-string prints a number without unneeded zeros, so 91.0 shows as 91.'
          ],
          code: `amount = 260
ten = amount / 10          # 10% is a tenth
five = ten / 2             # 5% is half of 10%
one = amount / 100         # 1% is a hundredth

print(f'10% of {amount} = {ten:g}')
print(f' 5% of {amount} = {five:g}')
print(f' 1% of {amount} = {one:g}')
print()
print(f'35% = 3 lots of 10% + 5%      = {3 * ten + five:g}')
print(f'17% = 10% + 5% + 2 lots of 1% = {ten + five + 2 * one:g}')
print(f'One step: 0.35 × {amount} = {0.35 * amount:g}')`,
          output: `10% of 260 = 26
 5% of 260 = 13
 1% of 260 = 2.6

35% = 3 lots of 10% + 5%      = 91
17% = 10% + 5% + 2 lots of 1% = 44.2
One step: 0.35 × 260 = 91`,
          tryThis: [
            'Change `amount` to 600. Does 17% now give 102, as in the glass example?',
            'Add a line for 12.5%, which is 10% plus half of 5%. Compare it with `amount / 8`. Why do they agree?',
            'Add the line `print(0.17 * 600)`, with no f-string formatting. Why does it not print exactly 102?'
          ]
        },
        {
          title: 'Test results on a fair scale',
          explain: [
            'Three lists hold the tests, the marks scored and the marks available, in the same order. `range(len(names))` gives the positions 0, 1, 2 and 3, so `scores[i]` and `totals[i]` belong to the same test.',
            '`scores[i] / totals[i] * 100` is part ÷ whole × 100, the formula for writing one amount as a percentage of another. `{pc:.1f}` rounds it to one decimal place, but only when printing.',
            '`max(percents)` finds the highest percentage and `percents.index(best)` finds its position, so the matching name can be printed. Music has the lowest score but the best percentage.',
            '`bar` draws one bar per test, all on the same out-of-100 scale.'
          ],
          code: `from bedrock import bar, show

names = ['Science', 'Maths', 'French', 'Music']
scores = [33, 18, 41, 14]
totals = [40, 25, 60, 16]

percents = []
for i in range(len(names)):
    pc = scores[i] / totals[i] * 100     # part ÷ whole × 100
    percents.append(pc)
    print(f'{names[i]:<8} {scores[i]:>2} out of {totals[i]}: {pc:.1f}%')

best = max(percents)
print('Best result:', names[percents.index(best)])
bar(names, percents, label='percentage')
show(title='Every test out of 100', xlabel='test', ylabel='%')`,
          output: `Science  33 out of 40: 82.5%
Maths    18 out of 25: 72.0%
French   41 out of 60: 68.3%
Music    14 out of 16: 87.5%
Best result: Music`,
          tryThis: [
            'Add a fifth test, such as 45 out of 50, to all three lists. Where does it come in the ranking?',
            'Print the percentage of marks dropped on each test as well: it is `100 - pc`.',
            'Change `.1f` to `.0f` to round to whole percentages. Which results change, and is any information lost?'
          ]
        },
        {
          title: 'Each bounce keeps 60%',
          explain: [
            'A ball is dropped from 200 cm and each bounce reaches 60% of the height before it. `height = height * 0.6` keeps 60% of the current height, which is the same as losing 40% of it.',
            'Because `height` is updated each time round the loop, every 40% is taken from a smaller height than the last. `height / 200 * 100` turns each height back into a percentage of the original drop.',
            'The heights go 60%, 36%, 21.6% of the drop: each is 0.6 times the one before. Adding 40% three times would claim 120% has gone, which is impossible.',
            '`plot` draws the heights, and the curve flattens out instead of hitting zero.'
          ],
          code: `from bedrock import plot, show

height = 200.0            # dropped from 200 cm
bounces = [0]
heights = [height]
for b in range(1, 7):
    height = height * 0.6     # keep 60%, lose 40%
    pc = height / 200 * 100   # as a percentage of the drop
    print(f'bounce {b}: {height:5.1f} cm, {pc:4.1f}% of the drop')
    bounces.append(b)
    heights.append(height)

print()
print('Adding 40% + 40% + 40% says 120% is lost by bounce 3.')
print('Impossible: each 40% is of a smaller height.')
plot(bounces, heights, label='height reached')
show(title='Each bounce keeps 60%', xlabel='bounce', ylabel='height (cm)')`,
          output: `bounce 1: 120.0 cm, 60.0% of the drop
bounce 2:  72.0 cm, 36.0% of the drop
bounce 3:  43.2 cm, 21.6% of the drop
bounce 4:  25.9 cm, 13.0% of the drop
bounce 5:  15.6 cm,  7.8% of the drop
bounce 6:   9.3 cm,  4.7% of the drop

Adding 40% + 40% + 40% says 120% is lost by bounce 3.
Impossible: each 40% is of a smaller height.`,
          tryThis: [
            'A tennis ball dropped on a hard floor bounces back to roughly 55% of its drop. Change `0.6` to `0.55` and compare.',
            'How many bounces until the ball reaches less than 1% of the drop? Change the loop to `range(1, 15)` and look.',
            'Work out `0.6 * 0.6 * 0.6` on its own. Which bounce does that match, and why?'
          ]
        }
      ]
    }
  },

  fadd: {
    lectures: [
      {
        title: 'Lecture 1: Same-size pieces add easily',
        summary: 'Add and subtract fractions that share a denominator, and explain why the denominator stays the same.',
        blocks: [
          { t: 'p', text: 'A fraction shares its job between its two numbers. The bottom number, the **denominator**, names the size of the pieces: sevenths, tenths, quarters. The top number, the **numerator**, counts how many of those pieces you have. Adding fractions is a matter of counting pieces, so the first question is always: are the pieces the same size?' },
          { t: 'visual', v: { kind: 'bars', rows: [{ parts: 7, shaded: 2, label: '2/7' }, { parts: 7, shaded: 3, label: '3/7' }, { parts: 7, shaded: 5, label: '2/7 + 3/7 = 5/7' }] } },
          { t: 'p', text: 'When they are, adding is just counting. In `2/7 + 3/7`, 2 sevenths and 3 sevenths make 5 sevenths, so the answer is `5/7`. The bottom stays 7, because putting pieces together does not change their size. It is like 2 metres plus 3 metres making 5 metres: the unit does not change when you add.' },
          { t: 'p', text: 'This is why adding the bottoms as well is wrong. If 2/7 + 3/7 were 5/14, the answer would be smaller than 3/7 on its own, since fourteenths are half the size of sevenths. Adding something to 3/7 cannot make it smaller. A quick size check like this catches most fraction mistakes.' },
          { t: 'example', title: 'Adding three fractions with the same bottom', question: 'Work out 3/10 + 4/10 + 1/10 and simplify the answer.', steps: [
            'All three are tenths, so count the tenths: 3 + 4 + 1 = 8.',
            'The answer is 8/10. The bottom stays 10.',
            'Both 8 and 10 divide by 2, so 8/10 simplifies to 4/5.',
            'Check with decimals: 0.3 + 0.4 + 0.1 = 0.8, and 4/5 = 0.8.'
          ], answer: '8/10, which simplifies to 4/5' },
          { t: 'p', text: 'Subtracting works in exactly the same way: take away the tops and keep the bottom. `7/9 − 4/9 = 3/9`, which simplifies to `1/3`. Again the bottom does not change: 4 ninths taken from 7 ninths leaves 3 ninths.' },
          { t: 'note', text: 'Same denominators: add or subtract the numerators and keep the denominator. Simplify at the end if you can.' },
          { t: 'p', text: 'When the tops add up to the bottom, you have exactly one whole: `3/8 + 5/8 = 8/8 = 1`. When they add up to more than the bottom, the answer is bigger than 1. That is perfectly allowed, and Lecture 4 shows how to write it.' },
          { t: 'check', q: 'Work out 5/12 + 4/12 and 11/15 − 6/15. Simplify both answers.', a: '5/12 + 4/12 = 9/12, which simplifies to 3/4 (divide top and bottom by 3). 11/15 − 6/15 = 5/15, which simplifies to 1/3 (divide top and bottom by 5).' }
        ]
      },
      {
        title: 'Lecture 2: Making the pieces match',
        summary: 'Add two fractions with different denominators by rewriting both as equivalent fractions with a common denominator.',
        blocks: [
          { t: 'p', text: 'Now try `1/2 + 1/3`. A half and a third are different-sized pieces, so you cannot just count them. Saying “1 piece plus 1 piece is 2 pieces” tells you nothing useful, in the same way that 1 metre plus 1 centimetre is not 2 of anything.' },
          { t: 'p', text: 'The fix is to cut both into smaller pieces of one shared size. Halves and thirds can both be cut into **sixths**: each half is 3 sixths and each third is 2 sixths. This is the equivalent fractions idea: `1/2 = 3/6` and `1/3 = 2/6`, because the top and bottom were multiplied by the same number. Now the pieces match and can be counted: `3/6 + 2/6 = 5/6`. The shared bottom number is called a **common denominator**.' },
          { t: 'example', title: 'Quarters and thirds', question: 'Work out 1/4 + 2/3.', steps: [
            'Quarters and thirds are different sizes. 4 and 3 both go into 12, so use twelfths.',
            'For 1/4, the bottom × 3 makes 12, so multiply the top by 3 too: `1/4 = 3/12`.',
            'For 2/3, the bottom × 4 makes 12, so multiply the top by 4 too: `2/3 = 8/12`.',
            'Add the twelfths: `3/12 + 8/12 = 11/12`.',
            'Size check: 1/4 = 0.25 and 2/3 ≈ 0.67, which add to about 0.92. And 11/12 ≈ 0.917.'
          ], answer: '11/12' },
          { t: 'visual', v: { kind: 'bars', rows: [{ parts: 12, shaded: 3, label: '1/4 = 3/12' }, { parts: 12, shaded: 8, label: '2/3 = 8/12' }, { parts: 12, shaded: 11, label: 'total: 11/12' }] } },
          { t: 'p', text: 'Why is `1/2 + 1/3 = 2/5` wrong? Because 2/5 is less than 1/2 (0.4 compared with 0.5), so it cannot be 1/2 plus something more. Adding tops and bottoms treats a fraction as two separate whole numbers, when it is really one number with one place on the number line.' },
          { t: 'note', text: 'Whatever you multiply the bottom by, multiply the top by the same number. Changing only the bottom, so that 1/4 becomes 1/12, makes the fraction three times smaller.' },
          { t: 'check', q: 'Work out 2/5 + 1/3.', a: '5 and 3 both go into 15. 2/5 = 6/15 and 1/3 = 5/15, so the total is 11/15. Check: 0.4 + 0.33 ≈ 0.73, and 11 ÷ 15 ≈ 0.73.' }
        ]
      },
      {
        title: 'Lecture 3: Choosing a good common denominator',
        summary: 'Find the lowest common denominator by listing multiples, and know when multiplying the two denominators is quicker or messier.',
        blocks: [
          { t: 'p', text: 'Any number that both denominators divide into will work as a common denominator. Multiplying the two denominators always gives one: for quarters and sixths, 4 × 6 = 24. But the smallest one, the **lowest common multiple**, keeps the numbers small and often saves simplifying at the end.' },
          { t: 'p', text: 'To find it, go up the multiples of the larger denominator until you reach one that the smaller denominator divides into. Multiples of 6 are 6, 12, 18 and so on. 4 does not go into 6, but it does go into 12. So 12 is the lowest common denominator for quarters and sixths.' },
          { t: 'example', title: 'Two routes to the same answer', question: 'Work out 1/4 + 1/6, first using 24 as the denominator and then using 12.', steps: [
            'Using 24: `1/4 = 6/24` and `1/6 = 4/24`, so the total is 10/24.',
            '10/24 is not in its simplest form. Divide the top and the bottom by 2 to get 5/12.',
            'Using 12: `1/4 = 3/12` and `1/6 = 2/12`, so the total is 5/12 straight away.',
            'Both routes give the same answer, because 10/24 and 5/12 are equivalent fractions.'
          ], answer: '5/12 either way; using 12 is simply less work' },
          { t: 'p', text: 'Sometimes one denominator already divides the other. For `1/2 + 3/8`, 2 goes into 8, so eighths will do: `1/2 = 4/8`, and `4/8 + 3/8 = 7/8`. There is no need to use 16.' },
          { t: 'p', text: 'When the two denominators have no common factor except 1, as with 3 and 5 or 4 and 9, their product is the lowest common multiple. So for `2/9 + 1/4` the common denominator is 36: `8/36 + 9/36 = 17/36`.' },
          { t: 'note', text: 'Look first: does one denominator go into the other? If not, list multiples of the larger one. Multiplying the two denominators always works as a back-up.' },
          { t: 'check', q: 'Work out 1/6 + 4/9 and 3/10 + 2/15.', a: 'For 6 and 9 the lowest common multiple is 18: 3/18 + 8/18 = 11/18. For 10 and 15 it is 30: 9/30 + 4/30 = 13/30.' }
        ]
      },
      {
        title: 'Lecture 4: Answers bigger than one, and subtracting',
        summary: 'Add fractions whose total is more than 1, write the answer as a mixed number, and subtract fractions with different denominators.',
        blocks: [
          { t: 'p', text: 'Fractions can add up to more than a whole. `2/3 + 3/4 = 8/12 + 9/12 = 17/12`. A fraction like 17/12, whose top is bigger than its bottom, is called an **improper fraction**. Despite the name there is nothing wrong with it: it is a perfectly good number, just bigger than 1.' },
          { t: 'visual', v: { kind: 'numberline', from: 0, to: 2, step: 1 / 12, points: [{ at: 17 / 12, label: '17/12' }], jumps: [{ from: 0, to: 2 / 3, label: '2/3' }, { from: 2 / 3, to: 17 / 12, label: '+ 3/4' }] } },
          { t: 'p', text: 'To see how big it is, take out the wholes. 12 twelfths make one whole, so 17 twelfths is 1 whole and 5 twelfths more: `17/12 = 1 5/12`. This is a **mixed number**, a whole number and a fraction together. On the number line, 17/12 sits just under halfway between 1 and 2.' },
          { t: 'example', title: 'Adding mixed numbers', question: 'Work out 1 1/2 + 2 2/3.', steps: [
            'Add the whole numbers: 1 + 2 = 3.',
            'Add the fractions using sixths: `1/2 + 2/3 = 3/6 + 4/6 = 7/6`.',
            '7/6 is more than 1. It is 1 whole and 1/6, so `7/6 = 1 1/6`.',
            'Put it together: 3 + 1 1/6 = 4 1/6.',
            'Check with decimals: 1.5 + 2.67 ≈ 4.17, and 4 1/6 ≈ 4.17.'
          ], answer: '4 1/6' },
          { t: 'p', text: 'Subtracting fractions with different bottoms follows the same plan: match the denominators, then subtract the tops. `3/4 − 1/3 = 9/12 − 4/12 = 5/12`. The same trap is waiting: subtracting tops and bottoms gives (3 − 1)/(4 − 3) = 2/1 = 2. But 3/4 is less than 1, so taking something away from it cannot possibly leave 2.' },
          { t: 'note', text: 'Estimate before you calculate. 2/3 is about 0.7 and 3/4 is 0.75, so their total should be a little under 1.5, and 17/12 ≈ 1.42 fits. An estimate cannot give the exact answer, but it quickly exposes an answer like 5/7 (from adding tops and bottoms), which is less than 1.' },
          { t: 'p', text: 'Adding fractions turns up all over maths. In probability, the chances of separate outcomes are added: rolling a 5 or a 6 on a fair dice has probability 1/6 + 1/6 = 2/6 = 1/3. In algebra, the same common-denominator method adds fractions with letters in them, such as `x/2 + x/3 = 3x/6 + 2x/6 = 5x/6`.' },
          { t: 'check', q: 'Work out 5/6 + 3/8 as a mixed number, and work out 7/8 − 1/6.', a: 'The lowest common multiple of 6 and 8 is 24. 5/6 + 3/8 = 20/24 + 9/24 = 29/24 = 1 5/24. 7/8 − 1/6 = 21/24 − 4/24 = 17/24.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Three days on the coast path',
        field: 'travel',
        setup: 'A family plans to walk a 45 km stretch of coast path over three days. On day 1 they cover 2/5 of the route, and on day 2 they cover 1/3 of it. What fraction of the route is left for day 3, and how far is that?',
        steps: [
          'Add the first two days. Fifths and thirds are different sizes, but 5 and 3 both go into 15, so use fifteenths.',
          '`2/5 = 6/15` (top and bottom × 3) and `1/3 = 5/15` (top and bottom × 5).',
          'Days 1 and 2 together: 6/15 + 5/15 = 11/15 of the route.',
          'The whole route is 15/15, so day 3 is 15/15 − 11/15 = 4/15 of the route.',
          'Turn the fractions into distances. 1/15 of 45 km is 45 ÷ 15 = 3 km. Day 1: 6 × 3 = 18 km. Day 2: 5 × 3 = 15 km. Day 3: 4 × 3 = 12 km.',
          'Check: 18 + 15 + 12 = 45 km.'
        ],
        result: 'Day 3 is 4/15 of the route, which is 12 km: the shortest of the three days, after 18 km and 15 km.',
        insight: 'Fifteenths made each day’s share a count of the same 3 km piece, so adding, subtracting and changing to kilometres all became easy. Adding tops and bottoms would give 2/5 + 1/3 = 3/8 for the first two days. That is less than half the route, even though day 1 alone was 2/5 and day 2 added more, and it would leave 5/8 of 45 km, about 28 km, for day 3 instead of 12 km.'
      },
      {
        title: 'Does the bar add up?',
        field: 'music',
        setup: 'In written music, each note lasts a fraction of a **semibreve**. A minim is 1/2, a crotchet 1/4 and a quaver 1/8. A dot after a note makes it half as long again, so a dotted crotchet is 1/4 + 1/8 = 3/8. In 4/4 time the notes in every bar must add up to 4 crotchets, which is one semibreve. A pupil writes two bars. Bar 1 has a minim, a dotted crotchet and a quaver. Bar 2 has a crotchet, a dotted crotchet and a minim. Are they right?',
        steps: [
          'Use eighths, since 2, 4 and 8 all go into 8. Minim = 1/2 = 4/8, crotchet = 1/4 = 2/8, quaver = 1/8 and dotted crotchet = 3/8.',
          'Bar 1: 4/8 + 3/8 + 1/8 = 8/8 = 1 semibreve. That is exactly 4 crotchets, so it fits 4/4 time.',
          'Bar 2: 2/8 + 3/8 + 4/8 = 9/8.',
          '9/8 is more than 8/8. It is 1 1/8, so bar 2 is one quaver too long.',
          'Fix: take the dot off the crotchet. Then 2/8 + 2/8 + 4/8 = 8/8, a full bar.'
        ],
        result: 'Bar 1 adds up to exactly one semibreve and fits 4/4 time. Bar 2 comes to 9/8, one quaver too long; removing the dot from the crotchet fixes it.',
        insight: 'Musicians add fractions every time they check a bar, usually by counting beats: in 4/4 a crotchet is 1 beat and a quaver is half a beat. Counting in eighths is the same idea as a common denominator. A time signature such as 3/4 is not exactly a fraction, but the notes in a bar of 3/4 do add up to 3/4 of a semibreve. Adding tops and bottoms would make a minim plus a crotchet 2/6, less than the minim alone.'
      },
      {
        title: 'Room for wildflowers',
        field: 'environment',
        setup: 'A farmer has 36 hectares of land to plan for next year. She will sow 1/3 of it with wheat, 1/4 with barley and 1/6 with beans, and leave the rest as wildflower strips for bees and other pollinators. What fraction is left for wildflowers, and how many hectares is that?',
        steps: [
          'Find a common denominator for 3, 4 and 6. Multiples of 6 are 6, 12 and so on, and 3 and 4 both go into 12, so use twelfths.',
          '`1/3 = 4/12`, `1/4 = 3/12` and `1/6 = 2/12`.',
          'Crops altogether: 4/12 + 3/12 + 2/12 = 9/12, which simplifies to 3/4.',
          'Wildflowers: the whole is 1, so 1 − 3/4 = 1/4 of the land.',
          '1/12 of 36 hectares is 36 ÷ 12 = 3 hectares. Wheat: 4 × 3 = 12 ha. Barley: 3 × 3 = 9 ha. Beans: 2 × 3 = 6 ha. Wildflowers: 3 × 3 = 9 ha.',
          'Check: 12 + 9 + 6 + 9 = 36 ha.'
        ],
        result: 'A quarter of the land, 9 hectares, is left for wildflowers: the same area as the barley.',
        insight: 'Twelfths turned three different fractions into one kind of piece, a 3-hectare block, so the plan could be checked by simple counting. Multiplying the denominators, 3 × 4 × 6 = 72, would also work, but the numbers grow: 24/72 + 18/72 + 12/72 = 54/72, which still simplifies to 3/4. Adding tops and bottoms instead would turn 1/3 + 1/4 + 1/6 into 3/13, less than the wheat’s 1/3 on its own, a clear sign of the mistake.'
      },
      {
        title: 'Starting the bread on time',
        field: 'cooking',
        setup: 'A family is baking a loaf to eat at 4:00 pm. The recipe gives each stage as a fraction of an hour: mixing and kneading 1/6, first rise 1 1/4, shaping and second rise 2/3, baking 1/2 and cooling 1/4. What time must they start?',
        steps: [
          'The denominators are 6, 4, 3, 2 and 4. Multiples of 6 are 6, 12 and so on, and 4, 3 and 2 all go into 12, so use twelfths.',
          'Write the mixed number as an improper fraction first: 1 1/4 = 4/4 + 1/4 = 5/4, which is 15/12.',
          'Then 1/6 = 2/12, 2/3 = 8/12, 1/2 = 6/12 and 1/4 = 3/12.',
          'Total: 2/12 + 15/12 + 8/12 + 6/12 + 3/12 = 34/12 hours.',
          '34/12 = 2 10/12 = 2 5/6 hours. 1/6 of an hour is 60 ÷ 6 = 10 minutes, so 5/6 is 50 minutes: 2 hours 50 minutes in all.',
          'Check in minutes: 10 + 75 + 40 + 30 + 15 = 170 minutes, which is 2 hours 50 minutes.',
          'Count back from 4:00 pm: 2 hours earlier is 2:00 pm, and 50 minutes before that is 1:10 pm.'
        ],
        result: 'They need to start at 1:10 pm. The loaf comes out of the oven at 3:45 pm and is cool enough to slice at 4:00 pm.',
        insight: 'Fractions of an hour are easy to check because 60 divides exactly by 2, 3, 4, 5, 6 and 12. Changing everything into minutes is the same move as a common denominator: 1/6 hour and 1/4 hour become 10 and 15 of the same small piece. Adding tops and bottoms gives nonsense: 1/6 + 2/3 would become 3/9 = 1/3 hour, only 20 minutes, which is shorter than the 40-minute second rise on its own.'
      }
    ],
    python: {
      intro: 'Python’s `fractions` module has a `Fraction` type that stores a fraction exactly, as a top and a bottom, and always simplifies it. That makes it perfect for checking fraction sums done by hand. The examples also find a common denominator with a simple loop, and add up 1/2 + 1/4 + 1/8 and so on to see where the total goes.',
      examples: [
        {
          title: 'Add fractions exactly with Fraction',
          explain: [
            '`Fraction(1, 2)` makes the fraction 1/2: the first number is the top and the second is the bottom. Adding two `Fraction` values finds the common denominator for you, so `a + b` prints 5/6.',
            '`float(total)` turns the fraction into a decimal for a size check, and `:.3f` shows it to 3 decimal places.',
            '`Fraction(1 + 1, 2 + 3)` builds the answer you get by adding tops and bottoms. Comparing it with `>` shows it is not even bigger than 1/2, so it cannot be right.',
            'Python simplifies every answer automatically: 8/10 prints as 4/5, and an answer bigger than 1 stays as an improper fraction, such as 17/12.'
          ],
          code: `from fractions import Fraction

a = Fraction(1, 2)            # one half
b = Fraction(1, 3)            # one third
total = a + b
print('1/2 + 1/3 =', total)
print(f'as a decimal: {float(total):.3f}')

wrong = Fraction(1 + 1, 2 + 3)    # adding tops and bottoms
print('adding tops and bottoms gives', wrong)
print('is that even bigger than 1/2?', wrong > a)

print()
tenths = Fraction(3, 10) + Fraction(4, 10) + Fraction(1, 10)
print('3/10 + 4/10 + 1/10 =', tenths)
x = Fraction(2, 3) + Fraction(3, 4)
print('2/3 + 3/4 =', x)
print('3/4 - 1/3 =', Fraction(3, 4) - Fraction(1, 3))`,
          output: `1/2 + 1/3 = 5/6
as a decimal: 0.833
adding tops and bottoms gives 2/5
is that even bigger than 1/2? False

3/10 + 4/10 + 1/10 = 4/5
2/3 + 3/4 = 17/12
3/4 - 1/3 = 5/12`,
          tryThis: [
            'Check the answers to the lecture questions, such as `Fraction(1, 6) + Fraction(4, 9)`.',
            'Print `x // 1` and `x % 1`. Together they give the mixed number for 17/12: 1 and 5/12.',
            'Is 1/2 + 1/3 + 1/6 more than 1, less than 1 or exactly 1? Predict, then check with `Fraction`.'
          ]
        },
        {
          title: 'Find the lowest common denominator',
          explain: [
            '`common % bottom1` is the remainder when `common` is divided by `bottom1`. While it is not 0, `bottom1` does not divide in exactly, so the `while` loop adds another `bottom2`. This walks up the multiples of 8 (8, 16, 24) and stops at 24, the first one that 6 divides.',
            '`common // bottom1` is the number the bottom was multiplied by. The top is multiplied by the same number, which is what keeps the fraction equivalent.',
            'The tops are added and the bottom is kept. `math.gcd` finds the biggest number that divides both, so dividing by it puts the answer in its simplest form.',
            'For an answer bigger than 1, `total // common` counts the wholes and `total % common` counts the twenty-fourths left over.'
          ],
          code: `import math

top1, bottom1 = 5, 6       # the fraction 5/6
top2, bottom2 = 3, 8       # the fraction 3/8

# go up the multiples of bottom2 until bottom1 divides exactly
common = bottom2
while common % bottom1 != 0:
    common = common + bottom2
print('lowest common denominator:', common)

new1 = top1 * (common // bottom1)    # same multiplier, top and bottom
new2 = top2 * (common // bottom2)
print(f'{top1}/{bottom1} = {new1}/{common}')
print(f'{top2}/{bottom2} = {new2}/{common}')

total = new1 + new2                  # add the tops, keep the bottom
g = math.gcd(total, common)          # biggest number dividing both
total = total // g
common = common // g
print(f'total: {total}/{common}')
if total > common:
    print(f'as a mixed number: {total // common} {total % common}/{common}')`,
          output: `lowest common denominator: 24
5/6 = 20/24
3/8 = 9/24
total: 29/24
as a mixed number: 1 5/24`,
          tryThis: [
            'Change the fractions to 1/4 and 1/6. Does the program find 12 and give 5/12?',
            'Try 1/4 and 3/4. The total starts as 4/4: what does `math.gcd` turn it into?',
            'Add a counter that goes up by 1 inside the `while` loop. How many times does it run for the bottoms 7 and 9, and why so many?'
          ]
        },
        {
          title: 'Halves of halves',
          explain: [
            '`2 ** k` means 2 to the power k, so `Fraction(1, 2 ** k)` gives 1/2, 1/4, 1/8 and so on: each piece is half the one before.',
            'Each pass adds the next piece to `total` exactly. `gap = 1 - total` shows how far the total is from one whole.',
            'The gap is always the same size as the last piece added, so the total gets closer and closer to 1 but never reaches it. It is like walking half of the remaining distance to a wall, again and again.',
            '`float(total)` turns each total into a decimal for the chart, and the second `plot` draws a flat line at 1 for comparison.'
          ],
          code: `from fractions import Fraction
from bedrock import plot, show

total = Fraction(0)
counts = []
totals = []
for k in range(1, 9):
    piece = Fraction(1, 2 ** k)      # 1/2, 1/4, 1/8, ...
    total = total + piece
    gap = 1 - total
    print(f'add {str(piece):>5}: total {str(total):>7}, short by {gap}')
    counts.append(k)
    totals.append(float(total))

plot(counts, totals, label='running total')
plot(counts, [1] * len(counts), label='one whole')
show(title='1/2 + 1/4 + 1/8 + ...', xlabel='pieces added', ylabel='total')`,
          output: `add   1/2: total     1/2, short by 1/2
add   1/4: total     3/4, short by 1/4
add   1/8: total     7/8, short by 1/8
add  1/16: total   15/16, short by 1/16
add  1/32: total   31/32, short by 1/32
add  1/64: total   63/64, short by 1/64
add 1/128: total 127/128, short by 1/128
add 1/256: total 255/256, short by 1/256`,
          tryThis: [
            'Use `Fraction(1, 3 ** k)` instead: 1/3 + 1/9 + 1/27 and so on. What number does the total creep towards now?',
            'Change the loop to `range(1, 21)`. How small is the gap after 20 pieces?',
            'Look at the tops of the totals: 1, 3, 7, 15, 31. How is each one linked to its bottom number?'
          ]
        }
      ]
    }
  },

  ratio: {
    lectures: [
      {
        title: 'Lecture 1: Comparing with a colon',
        summary: 'Read and write a ratio in the right order, and turn a ratio into the fraction of the whole that each part makes up.',
        blocks: [
          { t: 'p', text: 'A **ratio** compares amounts by saying how many of one thing there are for every so many of another. A bird-feeder mix with 3 scoops of sunflower seeds for every 5 scoops of millet is in the ratio `3 : 5`, read “3 to 5”. The colon separates the parts.' },
          { t: 'visual', v: { kind: 'blocks', groups: [{ count: 3, label: 'sunflower: 3 parts', tone: 'brand' }, { count: 5, label: 'millet: 5 parts', tone: 'amber' }] } },
          { t: 'p', text: 'Order matters. The numbers go in the same order as the words. Sunflower to millet is 3 : 5, but millet to sunflower is 5 : 3. Writing the parts the wrong way round describes a different mix, with more sunflower seeds than millet.' },
          { t: 'p', text: 'A ratio also tells you what fraction of the whole each part is. In a 3 : 5 mix there are 3 + 5 = 8 parts altogether. The sunflower seeds are 3 of the 8 parts, so they make up `3/8` of the mix, and the millet makes up `5/8`. Add the parts to find the whole; each part then goes over that total.' },
          { t: 'note', text: 'The ratio 3 : 5 is not the fraction 3/5. A ratio like 3 : 5 compares part with part. The fraction of the whole that is sunflower is 3/8, because the whole has 3 + 5 = 8 parts.' },
          { t: 'example', title: 'From a ratio to fractions and amounts', question: 'In a pond survey, the ratio of frogs to newts is 4 : 3. What fraction of the animals are newts? If 35 animals were counted, how many were newts?', steps: [
            'Add the parts: 4 + 3 = 7 parts altogether.',
            'Newts are 3 of the 7 parts, so 3/7 of the animals are newts.',
            '1/7 of 35 is 35 ÷ 7 = 5, so 3/7 of 35 is 3 × 5 = 15 newts.',
            'The other 4 × 5 = 20 are frogs. Check: 20 + 15 = 35, and dividing both parts of 20 : 15 by 5 gives back 4 : 3.'
          ], answer: '3/7 of the animals were newts: 15 of the 35' },
          { t: 'p', text: 'Ratios can have more than two parts. A compost mix for planters might be soil, compost and grit in the ratio `5 : 3 : 1`. There are 5 + 3 + 1 = 9 parts, so the grit is 1/9 of the mix and the soil is 5/9 of it.' },
          { t: 'p', text: 'Each number in a ratio counts **equal-sized parts**. The parts can be scoops, tins, litres or kilograms, but within one ratio they are all the same size. That is what lets you scale a ratio up and share amounts with it, as the next two lectures show.' },
          { t: 'check', q: 'A class has 12 girls and 15 boys. Write the ratio of boys to girls, and the fraction of the class who are girls.', a: 'Boys to girls is 15 : 12, with boys first because they are named first. There are 12 + 15 = 27 pupils, so 12/27 of the class are girls, which simplifies to 4/9.' }
        ]
      },
      {
        title: 'Lecture 2: Equivalent ratios and simplest form',
        summary: 'Scale a ratio up or down by multiplying or dividing every part by the same number, and simplify a ratio, including one with mixed units.',
        blocks: [
          { t: 'p', text: 'A ratio describes a mix, not an amount. 3 scoops of sunflower to 5 of millet makes the same mix as 6 to 10, or 30 to 50. Multiplying every part by the same number gives an **equivalent ratio**: the same mix in a different quantity. It is the same idea as equivalent fractions.' },
          { t: 'p', text: 'Dividing every part by the same number goes the other way and makes the numbers smaller. A ratio is in its **simplest form** when its parts are whole numbers with no common factor except 1. Dividing by the highest common factor gets there in one step.' },
          { t: 'example', title: 'Simplifying in one step', question: 'Write 45 : 60 in its simplest form.', steps: [
            'Find the highest common factor of 45 and 60. Both are in the 5 times table and the 3 times table, so both divide by 15.',
            '45 ÷ 15 = 3 and 60 ÷ 15 = 4.',
            'So 45 : 60 = 3 : 4. 3 and 4 have no common factor except 1, so this is the simplest form.',
            'Spotting one factor at a time works too: 45 : 60 = 9 : 12 (dividing by 5) = 3 : 4 (dividing by 3).'
          ], answer: '3 : 4' },
          { t: 'p', text: 'Adding the same number to every part does **not** keep the ratio. Orange paint mixed red to yellow 1 : 2 is one third red. Add 1 tin of each and you have 2 : 3, which is 2/5 red. Since 2/5 = 0.4 is more than 1/3 ≈ 0.33, the new mix is redder. Scaling means multiplying, never adding.' },
          { t: 'visual', v: { kind: 'graph', plot: 'through-origin' } },
          { t: 'p', text: 'A graph shows the difference. Plot one part across and the other part up. Equivalent ratios such as 1 : 2, 2 : 4 and 4 : 8 all lie on one straight line through (0, 0): double one part and the other doubles too. The dashed line is what adding 2 to the second part does. It misses (0, 0), and each point on it, such as 1 : 4 and 2 : 6, is a different ratio.' },
          { t: 'note', text: 'Before simplifying, put every part in the **same unit**. To compare 40 cm with 2 m, change 2 m to 200 cm. Then 40 : 200 = 1 : 5. Writing 40 : 2 = 20 : 1 would wrongly claim the 40 cm length is the longer one.' },
          { t: 'check', q: 'Is 4 : 6 the same ratio as 6 : 8?', a: 'No. 4 : 6 simplifies to 2 : 3 and 6 : 8 simplifies to 3 : 4. Going from 4 : 6 to 6 : 8 adds 2 to each part, which changes the ratio.' },
          { t: 'check', q: 'Simplify 750 g : 1.5 kg.', a: '1.5 kg = 1500 g, so the ratio is 750 : 1500. Dividing both parts by 750 gives 1 : 2.' }
        ]
      },
      {
        title: 'Lecture 3: Sharing in a ratio',
        summary: 'Share a total in a given ratio, and find the amounts when you know one part or the difference between two parts.',
        blocks: [
          { t: 'p', text: 'Many ratio questions give you a total and ask how it splits. The key fact is that every **part** is the same size. Find the size of one part, and everything else is multiplication.' },
          { t: 'example', title: 'Sharing a total', question: 'Soil, compost and grit are mixed in the ratio 5 : 3 : 1 to fill a 45-litre planter. How much of each is needed?', steps: [
            'Add the parts: 5 + 3 + 1 = 9 parts.',
            'One part is 45 ÷ 9 = 5 litres.',
            'Soil: 5 × 5 = 25 litres. Compost: 3 × 5 = 15 litres. Grit: 1 × 5 = 5 litres.',
            'Check: 25 + 15 + 5 = 45 litres.'
          ], answer: '25 litres of soil, 15 litres of compost and 5 litres of grit' },
          { t: 'p', text: 'The classic mistake is to divide by one of the numbers in the ratio instead of by the total number of parts. Working out 45 ÷ 5 = 9 makes “one part” 9 litres, and the mix would then need 9 × 9 = 81 litres, far more than the planter holds. Always add the parts first.' },
          { t: 'p', text: 'Sometimes you know one part, not the total. If soil and compost go in the ratio 5 : 3 and you have 18 litres of compost, then 3 parts are 18 litres, so one part is 6 litres. You need 5 × 6 = 30 litres of soil, and the mix will be 48 litres in all.' },
          { t: 'example', title: 'Knowing the difference', question: 'Two sunflowers have heights in the ratio 2 : 5. The taller one is 1.2 m taller than the shorter one. How tall is each?', steps: [
            'The difference between the parts is 5 − 2 = 3 parts.',
            'So 3 parts are 1.2 m, and one part is 1.2 ÷ 3 = 0.4 m.',
            'Shorter: 2 × 0.4 = 0.8 m. Taller: 5 × 0.4 = 2 m.',
            'Check: 2 − 0.8 = 1.2 m, and multiplying both parts of 0.8 : 2 by 2.5 gives 2 : 5.'
          ], answer: '0.8 m and 2 m' },
          { t: 'note', text: 'Picture the ratio as a row of equal boxes. Whatever you are told, a total, one part or a difference, tells you what some number of boxes is worth. Divide to find one box, then multiply.' },
          { t: 'check', q: 'A farmer shares 280 kg of feed between sheep and goats in the ratio 4 : 3. How much does each get?', a: 'There are 4 + 3 = 7 parts, so one part is 280 ÷ 7 = 40 kg. Sheep: 4 × 40 = 160 kg. Goats: 3 × 40 = 120 kg. Check: 160 + 120 = 280 kg.' }
        ]
      },
      {
        title: 'Lecture 4: Scale on maps and models',
        summary: 'Use a scale written as a ratio to turn map or model measurements into real sizes and back again, keeping the units straight.',
        blocks: [
          { t: 'p', text: 'Maps, plans and models are drawn to **scale**, written as a ratio such as `1 : 25 000`. It means 1 unit on the map stands for 25 000 of the same unit in real life: 1 cm on the map is 25 000 cm on the ground. Because both sides use the same unit, the scale itself has no units.' },
          { t: 'p', text: 'To go from the map to real life, multiply by the scale number. To go from real life to the map, divide. Then change into a sensible unit: 25 000 cm is 250 m, so on this map every centimetre stands for a quarter of a kilometre.' },
          { t: 'example', title: 'Reading a walking map', question: 'On a 1 : 25 000 map, a footpath measures 6.4 cm. How long is it in real life?', steps: [
            'Multiply by the scale: 6.4 × 25 000 = 160 000 cm.',
            'Change to metres by dividing by 100: 160 000 cm = 1600 m.',
            'Change to kilometres by dividing by 1000: 1600 m = 1.6 km.',
            'Sense check: each centimetre is 250 m, and 6.4 × 250 = 1600 m.'
          ], answer: '1.6 km' },
          { t: 'p', text: 'Models work the same way. Many model railways in Britain are built at a scale of about 1 : 76, so every real length is divided by 76. A real carriage 20 m long becomes 20 ÷ 76 ≈ 0.263 m, about 26 cm on the model. A doll’s house at 1 : 12 turns a real ceiling height of 2.4 m into 2.4 ÷ 12 = 0.2 m, which is 20 cm.' },
          { t: 'note', text: 'A scale is a ratio, so both sides are in the same unit. Change units at the end, not halfway through, and do a sense check: the real thing should be bigger than its map or model.' },
          { t: 'p', text: 'Scaling an object multiplies or divides every length by the same number, which is why a good model looks right. Areas do not scale the same way: in a 1 : 76 model of a field, the length and the width are both divided by 76, so the area is divided by 76 × 76 = 5776. That idea returns with similar shapes at GCSE. Ratio also leads straight to **direct proportion**, where two quantities keep the same ratio as they grow, and to trigonometry, which is built on the ratios of the sides of right-angled triangles.' },
          { t: 'check', q: 'A model sailing boat is built at 1 : 50 and is 24 cm long. How long is the real boat? On the model, how tall should a mast be that is 9 m tall in real life?', a: 'Real boat: 24 × 50 = 1200 cm, which is 12 m. Model mast: 9 m = 900 cm, and 900 ÷ 50 = 18 cm.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Mixing the sea for a mural',
        field: 'art',
        setup: 'Pupils are painting a sea mural. In a test pot, the teacher mixes 7 spoonfuls of white paint with 2 spoonfuls of blue, and everyone agrees it is the perfect sea blue. The first wall needs 4.5 litres of that colour, and a second, smaller wall needs another 1.8 litres. How much white and blue should go into each batch?',
        steps: [
          'The ratio white : blue is 7 : 2, so there are 7 + 2 = 9 parts.',
          'First wall: one part is 4.5 ÷ 9 = 0.5 litres. White: 7 × 0.5 = 3.5 litres. Blue: 2 × 0.5 = 1 litre. Check: 3.5 + 1 = 4.5 litres.',
          'The colour depends on the fraction of blue. In the test pot it is 2/9 ≈ 0.222, and in the big batch it is 1 ÷ 4.5 ≈ 0.222. They match.',
          'Second wall: one part is 1.8 ÷ 9 = 0.2 litres. White: 7 × 0.2 = 1.4 litres. Blue: 2 × 0.2 = 0.4 litres. Check: 1.4 + 0.4 = 1.8 litres.',
          'Both batches scale back to the test pot: multiply 3.5 : 1 by 2, or 1.4 : 0.4 by 5, and each becomes 7 : 2.'
        ],
        result: 'The first wall needs 3.5 litres of white and 1 litre of blue, and the second needs 1.4 litres of white and 0.4 litres of blue. Both match the test pot exactly, so the two walls will be the same colour.',
        insight: 'Colour depends on the ratio, not the amount, which is why a small test pot is a reliable guide. Scaling must multiply both parts by the same number: here spoonfuls became half-litres and then fifths of a litre. Adding the same to both parts changes the colour. Adding 2 to each part turns 7 : 2 into 9 : 4, and blue goes from 2/9 ≈ 22% of the paint to 4/13 ≈ 31%: a much darker sea that would not match the first wall.'
      },
      {
        title: 'Bread dough by ratio',
        field: 'cooking',
        setup: 'Bakers often think of bread dough as a ratio by mass. A simple white loaf might use flour and water in the ratio 5 : 3, with small amounts of salt and yeast added. The usual recipe uses 500 g of flour and 300 g of water. A family has 750 g of flour and wants to use all of it.',
        steps: [
          'Flour is 5 parts and is 750 g, so one part is 750 ÷ 5 = 150 g.',
          'Water is 3 parts: 3 × 150 = 450 g. One millilitre of water has a mass of 1 g, so measure 450 ml.',
          'The dough before salt and yeast: 750 + 450 = 1200 g, which is 8 parts of 150 g.',
          'Bakers also give the water as a percentage of the flour, called hydration: 450 ÷ 750 = 0.6, so this is a 60% dough. That matches the ratio, because 3/5 = 0.6.',
          'A wetter dough for a more open loaf might use flour to water 10 : 7, which is 70% hydration. With 750 g of flour, one part is 75 g and the water is 7 × 75 = 525 g.'
        ],
        result: 'With 750 g of flour the family needs 450 ml of water for a 5 : 3 dough, making 1.2 kg of dough before the salt and yeast. A wetter 10 : 7 dough would need 525 ml.',
        insight: 'Thinking in parts means one recipe works for any amount of flour. The common slip is to keep the same difference instead of the same ratio. The usual recipe has 200 g more flour than water, so someone might use 750 g of flour and 550 g of water. But 750 : 550 simplifies to 15 : 11, which is about 73% hydration, and the dough would be far stickier than intended.'
      },
      {
        title: 'How long is the hill walk?',
        field: 'travel',
        setup: 'A family plans a hill walk on a 1 : 25 000 map. They lay a piece of string along the winding route, then straighten it against a ruler: it measures 18.4 cm. They walk at about 4 km/h on the flat. A common rule of thumb for hill walking adds about 10 minutes for every 100 m of climbing, and this route climbs 350 m. How long should they allow?',
        steps: [
          'Map to real life: 18.4 cm × 25 000 = 460 000 cm.',
          'Change units: 460 000 cm ÷ 100 = 4600 m, and 4600 m ÷ 1000 = 4.6 km.',
          'Time on the flat: at 4 km each hour, 4.6 km takes 4.6 ÷ 4 = 1.15 hours. 0.15 of an hour is 0.15 × 60 = 9 minutes, so that is 1 hour 9 minutes.',
          'Climbing: 350 m is 3.5 lots of 100 m, so add 3.5 × 10 = 35 minutes.',
          'Total: 1 hour 9 minutes + 35 minutes = 1 hour 44 minutes, before any stops.'
        ],
        result: 'The route is 4.6 km long, and the family should allow about 1 hour 45 minutes of walking, plus extra time for rests and for the view.',
        insight: 'On a 1 : 25 000 map every centimetre is 250 m of ground, so 18.4 × 250 = 4600 m is a quick check. The scale only works because both sides are in the same unit: reading 18.4 cm × 25 000 as 460 000 metres would turn a morning stroll into a 460 km trek. The string matters too. A straight line from start to finish is shorter than the winding path, so measuring along the route is what gives the true distance.'
      },
      {
        title: 'Gears on a bike',
        field: 'engineering',
        setup: 'On a bicycle, the pedals turn a front chainring, and the chain turns a smaller sprocket fixed to the back wheel. One bike has a 48-tooth chainring. In top gear the rear sprocket has 16 teeth, and in the lowest gear it has 32 teeth. Each full turn of the wheel moves the bike about 2.1 m. How far does one turn of the pedals move the bike in each gear?',
        steps: [
          'The chain moves the same number of teeth past both gears. One turn of the pedals pulls 48 teeth of chain round.',
          'Top gear: the 16-tooth sprocket turns 48 ÷ 16 = 3 times. The gear ratio, chainring to sprocket, is 48 : 16 = 3 : 1.',
          'Distance per pedal turn in top gear: 3 × 2.1 = 6.3 m.',
          'Lowest gear: 48 : 32 simplifies to 3 : 2 (dividing by 16), so the wheel turns 1.5 times per pedal turn: 1.5 × 2.1 = 3.15 m.',
          'At a steady 80 pedal turns a minute, top gear gives 80 × 6.3 = 504 m a minute, about 30 km/h. The lowest gear gives 80 × 3.15 = 252 m a minute, about 15 km/h.'
        ],
        result: 'In top gear one turn of the pedals moves the bike 6.3 m. In the lowest gear it moves 3.15 m, exactly half as far.',
        insight: 'Doubling the sprocket from 16 to 32 teeth halved the distance per pedal turn: the wheel turns 48 ÷ (teeth on the sprocket) times, so a sprocket twice as big turns half as often. The lowest gear makes hills feel easier: each turn of the pedals needs less force, although the rider has to pedal more times to cover the same ground. Engineers choose gear ratios as a trade between speed and effort. Changing the sprocket by adding teeth gives less tidy ratios: an 18-tooth sprocket gives 48 : 18 = 8 : 3, about 2.67 wheel turns per pedal turn.'
      }
    ],
    python: {
      intro: 'A ratio is a set of numbers that all scale together, so in Python it fits neatly into a few variables or a list. These examples share a total in a ratio, simplify ratios with `math.gcd`, and draw a chart showing why scaling multiplies instead of adding.',
      examples: [
        {
          title: 'Share a total in a ratio',
          explain: [
            '`parts` is a list holding the ratio 5 : 3 : 1, and `sum(parts)` adds the parts to give 9. Dividing the total by that gives the size of one part.',
            'The loop goes through the parts in order. For each one, `parts[i] * one_part` multiplies the number of parts by the size of one part, and `check` keeps a running total to confirm the amounts add back up to 45.',
            'The last lines repeat the classic mistake of dividing by one number in the ratio instead of the total number of parts, and show it would need far more than 45 litres.',
            '`{x:g}` prints a number without a trailing `.0`, so 5.0 shows as 5.'
          ],
          code: `total = 45                  # litres needed to fill the planter
parts = [5, 3, 1]           # soil : compost : grit
names = ['soil', 'compost', 'grit']

how_many = sum(parts)       # 5 + 3 + 1 = 9 parts
one_part = total / how_many
print('parts altogether:', how_many)
print(f'one part is {one_part:g} litres')

check = 0
for i in range(len(parts)):
    amount = parts[i] * one_part
    check = check + amount
    print(f'{names[i]:<8} {parts[i]} × {one_part:g} = {amount:g} litres')
print(f'check: the amounts add up to {check:g} litres')

wrong = total / parts[0]    # the mistake: divide by one part
print(f'dividing by {parts[0]} instead makes a part {wrong:g} litres,')
print(f'and the mix would need {wrong * how_many:g} litres')`,
          output: `parts altogether: 9
one part is 5 litres
soil     5 × 5 = 25 litres
compost  3 × 5 = 15 litres
grit     1 × 5 = 5 litres
check: the amounts add up to 45 litres
dividing by 5 instead makes a part 9 litres,
and the mix would need 81 litres`,
          tryThis: [
            'Share 280 kg of feed in the ratio 4 : 3: set `total = 280`, `parts = [4, 3]` and `names = [\'sheep\', \'goats\']`.',
            'Use the paint mix from the mural: `total = 4.5` and `parts = [7, 2]`.',
            'Add a fourth ingredient to the planter mix, such as 1 part sand. What happens to the size of one part, and why?'
          ]
        },
        {
          title: 'Simplify and scale ratios',
          explain: [
            '`pairs` is a list of two-part ratios. `for a, b in pairs:` takes each pair apart, so `a` is the first part and `b` the second.',
            '`math.gcd(a, b)` finds the highest common factor of the two parts. `//` is whole-number division, so `a // h` and `b // h` divide both parts by it, giving the simplest form in one step.',
            'The second loop scales 2 : 3 up by multiplying both parts by `k` = 1, 2, 3 and 4. Every result is the same mix. The last line shows that adding 2 to each part gives 4 : 5, which is not in the list.'
          ],
          code: `import math

pairs = [(45, 60), (12, 18), (750, 1500), (4, 6), (6, 8), (48, 32)]
for a, b in pairs:
    h = math.gcd(a, b)          # highest common factor of a and b
    print(f'{a} : {b} = {a // h} : {b // h}   (divide both by {h})')

print()
a, b = 2, 3
for k in range(1, 5):
    print(f'2 : 3 times {k} = {a * k} : {b * k}')
print(f'adding 2 to each part gives {a + 2} : {b + 2}, a different mix')`,
          output: `45 : 60 = 3 : 4   (divide both by 15)
12 : 18 = 2 : 3   (divide both by 6)
750 : 1500 = 1 : 2   (divide both by 750)
4 : 6 = 2 : 3   (divide both by 2)
6 : 8 = 3 : 4   (divide both by 2)
48 : 32 = 3 : 2   (divide both by 16)

2 : 3 times 1 = 2 : 3
2 : 3 times 2 = 4 : 6
2 : 3 times 3 = 6 : 9
2 : 3 times 4 = 8 : 12
adding 2 to each part gives 4 : 5, a different mix`,
          tryThis: [
            'Add `(750, 550)` to the list. Does it simplify to 15 : 11, as in the bread scenario?',
            'What does the program print for a ratio already in its simplest form, such as `(7, 2)`?',
            'Two ratios a : b and c : d are the same when `a * d == b * c`. Check whether 4 : 6 and 6 : 9 pass this test, and whether 4 : 6 and 6 : 8 do.'
          ]
        },
        {
          title: 'Scaling keeps the mix, adding changes it',
          explain: [
            'Orange paint starts as red : yellow = 1 : 2. The first loop multiplies both parts by `k`, so it makes 1 : 2, 2 : 4, 3 : 6 and so on.',
            'The second loop adds `k` to both parts instead, making 1 : 2, 2 : 3, 3 : 4 and so on.',
            '`r / (r + y)` is the fraction of the paint that is red: one part over the whole. `:.0%` shows a fraction as a whole-number percentage, so 0.333 prints as 33%. Scaling keeps it at 33% every time; adding pushes it up.',
            '`plot` joins the scaled mixes, which lie on a straight line that would pass through (0, 0) if it carried on. `scatter` marks the added mixes, which drift off that line.'
          ],
          code: `from bedrock import plot, scatter, show

red, yel = 1, 2             # orange paint: red : yellow = 1 : 2

print('Multiply both parts by the same number:')
xs, ys = [], []
for k in range(1, 6):
    r, y = red * k, yel * k
    xs.append(r)
    ys.append(y)
    print(f'  {r} : {y:<2}  red is {r / (r + y):.0%} of the paint')

print('Add the same number to both parts:')
xa, ya = [], []
for k in range(0, 5):
    r, y = red + k, yel + k
    xa.append(r)
    ya.append(y)
    print(f'  {r} : {y:<2}  red is {r / (r + y):.0%} of the paint')

plot(xs, ys, label='multiply: same orange')
scatter(xa, ya, label='add: redder each time')
show(title='Tins of red and yellow', xlabel='red', ylabel='yellow')`,
          output: `Multiply both parts by the same number:
  1 : 2   red is 33% of the paint
  2 : 4   red is 33% of the paint
  3 : 6   red is 33% of the paint
  4 : 8   red is 33% of the paint
  5 : 10  red is 33% of the paint
Add the same number to both parts:
  1 : 2   red is 33% of the paint
  2 : 3   red is 40% of the paint
  3 : 4   red is 43% of the paint
  4 : 5   red is 44% of the paint
  5 : 6   red is 45% of the paint`,
          tryThis: [
            'Change the starting mix to `red, yel = 7, 2` (the mural’s white and blue). How fast does adding change the mix now?',
            'Make the second loop run to `range(0, 50)`. What percentage does the red creep towards, and why?',
            'Change `.0%` to `.1%` to see one more decimal place.'
          ]
        }
      ]
    }
  }
};
