import type { TopicDeep } from './types';

// lineq, lingraph, area, mean.
export const DEEP_4: Record<string, TopicDeep> = {
  lineq: {
    lectures: [
      {
        title: 'Lecture 1: A balance with a mystery number',
        summary: 'Read an equation as a balance and solve a two-step equation by doing the same undoing step to both sides.',
        blocks: [
          { t: 'p', text: 'An **equation** says that two amounts are exactly equal. In `3x + 4 = 19` the letter x stands for one particular number that we do not know yet. **Solving** the equation means finding that number. Remember from “The equals sign as a balance” that = does not mean “the answer comes next”. It means both sides weigh the same.' },
          { t: 'visual', v: { kind: 'balance', left: '3x + 4', right: '19' } },
          { t: 'p', text: 'Picture the scales. On the left pan are three identical bags, each holding x marbles, plus 4 loose marbles. On the right pan are 19 loose marbles, and the pans are level. We cannot see inside the bags, but we can change what is on the scales as long as we keep them level. The one rule is: **whatever you do to one side, do to the other side as well**.' },
          { t: 'p', text: 'Only one number makes this balance. Try x = 4: the left side is 3 × 4 + 4 = 16, too light. Try x = 6: 3 × 6 + 4 = 22, too heavy. Guessing can find the answer, but it is slow, and almost hopeless when the answer is something like −1.5. The balance gives a method that always works.' },
          { t: 'p', text: 'Every operation has an **inverse**, an opposite that undoes it. Taking away undoes adding, and dividing undoes multiplying. To strip the left side back to a single x, use the inverse of each thing that was done to x.' },
          { t: 'example', title: 'Solving with the balance', question: 'Solve `3x + 4 = 19`.', steps: [
            'The 4 loose marbles are in the way. Undo the + 4 by taking 4 from both pans: `3x + 4 − 4 = 19 − 4`, so `3x = 15`.',
            'Now three equal bags balance 15 marbles. Undo the × 3 by sharing both sides into 3 equal groups: `3x ÷ 3 = 15 ÷ 3`, so `x = 5`.',
            'Check by putting 5 back into the original equation: 3 × 5 + 4 = 15 + 4 = 19. Both sides match.'
          ], answer: 'x = 5' },
          { t: 'note', text: 'Choose the operation that **undoes**, and do it to **both sides**. Then check by putting your answer back in.' },
          { t: 'p', text: 'A common slip is trying to “get rid of” the + 4 by adding 4. Adding 4 to both sides gives `3x + 8 = 23`. That is still a true balance, because both pans got 4 heavier, but it is further from a single x, not closer. To remove something, do its opposite.' },
          { t: 'check', q: 'Solve `5x + 2 = 37`, and check your answer.', a: 'Take 2 from both sides: 5x = 35. Divide both sides by 5: x = 7. Check: 5 × 7 + 2 = 35 + 2 = 37.' },
          { t: 'check', q: 'For `4x + 6 = 30`, which first step makes progress: adding 6 to both sides, taking 6 from both sides, or dividing only the 30 by 4?', a: 'Taking 6 from both sides, which gives 4x = 24 and then x = 6. Adding 6 makes the equation longer, and dividing only one side tips the balance.' }
        ]
      },
      {
        title: 'Lecture 2: Undo the last step first',
        summary: 'Work out the order in which x was built up, then undo the steps in reverse, with any mix of ×, ÷, + and −.',
        blocks: [
          { t: 'p', text: 'In Lecture 1 we took away before dividing. Why that order? Think of the left side as a **function machine** that builds a number from x: `x → × 3 → + 4 → 19`. The multiplying happens first, because in `3x + 4` multiplication comes before addition, just as in “Letters as numbers”. The + 4 is the last thing done: it is the outer layer.' },
          { t: 'p', text: 'To get back to x, run the machine backwards and undo each step with its inverse, **last step first**: `19 → − 4 → ÷ 3 → 5`. It is like getting dressed. Socks go on before shoes, so shoes come off first.' },
          { t: 'example', title: 'A subtraction inside', question: 'Solve `5x − 8 = 27`.', steps: [
            'Build-up order: x was multiplied by 5, then 8 was taken away. So the − 8 is undone first.',
            'Undo − 8 by adding 8 to both sides: `5x = 27 + 8 = 35`.',
            'Undo × 5 by dividing both sides by 5: `x = 35 ÷ 5 = 7`.',
            'Check: 5 × 7 − 8 = 35 − 8 = 27. ✓'
          ], answer: 'x = 7' },
          { t: 'example', title: 'A division inside', question: 'Solve `x ÷ 4 + 3 = 9`.', steps: [
            'Build-up order: x was divided by 4, then 3 was added. Undo the + 3 first.',
            'Take 3 from both sides: `x ÷ 4 = 6`.',
            'The inverse of ÷ 4 is × 4. Multiply both sides by 4: `x = 24`.',
            'Check: 24 ÷ 4 + 3 = 6 + 3 = 9. ✓'
          ], answer: 'x = 24' },
          { t: 'p', text: 'Can you divide first? Yes, but only if you divide **every part** of each side. Dividing all of `5x − 8 = 27` by 5 gives `x − 1.6 = 5.4`, and then x = 7 as before. The trap is dividing only the x term and leaving the 8 alone: `x − 8 = 5.4` gives x = 13.4, and the check fails, because 5 × 13.4 − 8 = 59, not 27. Undoing the last step first avoids both the decimals and the trap.' },
          { t: 'p', text: 'The unknown does not have to be on the left. `20 = 4x + 8` is the same kind of balance seen from the other side. Take 8 from both sides to get `12 = 4x`, then divide by 4: x = 3. A balance has no “answer side”.' },
          { t: 'note', text: 'Say the order in which x was built up, then undo it backwards. The check at the end catches any slip.' },
          { t: 'check', q: 'Solve `2x − 9 = 15`.', a: 'Undo − 9 first by adding 9 to both sides: 2x = 24. Then divide by 2: x = 12. Check: 2 × 12 − 9 = 24 − 9 = 15.' },
          { t: 'check', q: 'Solve `x ÷ 3 − 5 = 2`.', a: 'Add 5 to both sides: x ÷ 3 = 7. Multiply both sides by 3: x = 21. Check: 21 ÷ 3 − 5 = 7 − 5 = 2.' }
        ]
      },
      {
        title: 'Lecture 3: Negative answers, subtracted x and brackets',
        summary: 'Solve equations whose answers are negative or not whole, where x is taken away, or where a bracket changes the order of the steps.',
        blocks: [
          { t: 'p', text: 'Nothing says the answer has to be a whole number, or even positive. An equation can have any number as its solution. The method does not change: undo the last step first, and keep the balance.' },
          { t: 'example', title: 'A negative answer', question: 'Solve `4x + 9 = 3`.', steps: [
            'Take 9 from both sides: `4x = 3 − 9 = −6`.',
            'Divide both sides by 4: `x = −6 ÷ 4 = −1.5`.',
            'Check: 4 × (−1.5) + 9 = −6 + 9 = 3. ✓ The whole left side came to less than 9, so 4x had to be negative.'
          ], answer: 'x = −1.5' },
          { t: 'p', text: 'Sometimes x is being **taken away**, as in `20 − 3x = 8`. Here 3x is subtracted from 20. A tidy way in is to add 3x to both sides, so the x term becomes positive: `20 = 8 + 3x`. Now it is an ordinary two-step equation. Take 8 from both sides, `12 = 3x`, so x = 4. Check: 20 − 3 × 4 = 20 − 12 = 8.' },
          { t: 'p', text: 'You could instead take 20 from both sides to get `−3x = −12`, then divide by −3 to get x = 4. Both routes are correct. The first one avoids dividing by a negative number, which is where sign slips tend to happen.' },
          { t: 'example', title: 'A bracket', question: 'Solve `3(x + 2) = 21`.', steps: [
            'The bracket changes the order. First 2 was added to x, then the whole bracket was multiplied by 3. So the × 3 is the last step, and it comes off first.',
            'Divide both sides by 3: `x + 2 = 7`.',
            'Take 2 from both sides: `x = 5`.',
            'Another route: expand the bracket first, `3x + 6 = 21`, then `3x = 15` and `x = 5`. Same answer.',
            'Check: 3 × (5 + 2) = 3 × 7 = 21. ✓'
          ], answer: 'x = 5' },
          { t: 'note', text: '“Undo the last step first” still holds with brackets. What changes is which step was last: a bracket is worked out first, so anything outside it happened later.' },
          { t: 'p', text: 'A bracket can also sit in front of a division. In `(x + 1) ÷ 4 = 2.5`, 1 was added before dividing by 4. Multiply both sides by 4 to get `x + 1 = 10`, then x = 9. Check: (9 + 1) ÷ 4 = 10 ÷ 4 = 2.5.' },
          { t: 'check', q: 'Solve `2(x − 3) = 11`.', a: 'Divide both sides by 2: x − 3 = 5.5. Add 3 to both sides: x = 8.5. Check: 2 × (8.5 − 3) = 2 × 5.5 = 11.' },
          { t: 'check', q: 'Solve `15 − 2x = 21`.', a: 'Add 2x to both sides: 15 = 21 + 2x. Take 21 from both sides: −6 = 2x, so x = −3. Check: 15 − 2 × (−3) = 15 + 6 = 21.' }
        ]
      },
      {
        title: 'Lecture 4: Turning a story into an equation',
        summary: 'Write an equation for a real situation, solve it, and decide whether the answer makes sense.',
        blocks: [
          { t: 'p', text: 'In real problems nobody hands you the equation: you build it, then solve it. Five steps work almost every time. **Name the unknown**, with its units. Write the situation as an equation. Solve it. Check it. Then answer the question in words.' },
          { t: 'example', title: 'A draining battery', question: 'A tablet starts fully charged at 100% and loses 8% for every hour of video. After how many hours of video will it be down to 28%?', steps: [
            'Name the unknown: let h be the number of hours of video.',
            'Each hour takes away 8%, so after h hours the battery shows `100 − 8h`. The equation is `100 − 8h = 28`.',
            'The 8h is being taken away, so add 8h to both sides: `100 = 28 + 8h`. Take 28 from both sides: `72 = 8h`.',
            'Divide both sides by 8: `h = 9`.',
            'Check: 100 − 8 × 9 = 100 − 72 = 28. ✓'
          ], answer: 'After 9 hours of video the battery is at 28%' },
          { t: 'example', title: 'A vegetable bed', question: 'A rectangular vegetable bed is 3 m longer than it is wide, and its perimeter is 26 m. How wide and how long is it?', steps: [
            'Let the width be w metres. Then the length is w + 3 metres.',
            'The perimeter is width + length + width + length: `w + (w + 3) + w + (w + 3) = 26`.',
            'Collect the like terms. Four lots of w and two lots of 3 give `4w + 6 = 26`.',
            'Take 6 from both sides: `4w = 20`. Divide by 4: `w = 5`. So the length is 5 + 3 = 8 m.',
            'Check: 5 + 8 + 5 + 8 = 26. ✓'
          ], answer: 'The bed is 5 m wide and 8 m long' },
          { t: 'p', text: 'Always ask whether the answer makes sense in the story. A plant is 3 cm tall and grows 4 cm a week. When does it first pass 36 cm? The equation `4w + 3 = 36` gives w = 8.25. But the question is about whole weeks, and after 8 weeks the plant is only 35 cm tall, so the honest answer is 9 weeks. A negative number of hours, or a width bigger than the whole garden, tells you the equation was set up wrongly.' },
          { t: 'p', text: 'A look ahead: the battery level `100 − 8h` drops by the same amount every hour. Plot it against h and you get a straight line, and solving `100 − 8h = 28` is the same as finding where that line reaches 28. That is the next topic, linear graphs. Later, simultaneous equations ask where two such lines meet.' },
          { t: 'check', q: 'I think of a number, multiply it by 4 and subtract 7. The answer is 33. What was my number?', a: 'Let the number be n, so 4n − 7 = 33. Add 7 to both sides: 4n = 40. Divide by 4: n = 10. Check: 4 × 10 − 7 = 33.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Will she reach the hostel before dark?',
        field: 'travel',
        setup: 'A walker on a coastal path has already covered 6 km when she stops for lunch. The youth hostel she is aiming for is 24 km from where she started that morning. She sets off again at 1:15 pm and walks at a steady 4.5 km/h. The sun sets at 6:10 pm. When will she arrive?',
        steps: [
          'Name the unknown: let t be the number of hours she walks after lunch. In t hours at 4.5 km/h she covers 4.5t km.',
          'Her distance from the morning’s start is the 6 km already done plus the new part: `6 + 4.5t`. She arrives when this equals 24, so `6 + 4.5t = 24`.',
          'Undo the + 6 by taking 6 from both sides: `4.5t = 18`.',
          'Undo the × 4.5 by dividing both sides by 4.5: `t = 18 ÷ 4.5 = 4`, because 4.5 × 4 = 18.',
          'Check: 6 + 4.5 × 4 = 6 + 18 = 24 km. ✓',
          'Four hours after 1:15 pm is 5:15 pm, which is 55 minutes before sunset.',
          'Suppose a hilly stretch slows her to 4 km/h for the whole afternoon. The equation becomes `6 + 4t = 24`, so 4t = 18 and t = 4.5 hours. She would arrive at 5:45 pm, still 25 minutes before sunset.'
        ],
        result: 'She reaches the hostel at 5:15 pm, with nearly an hour of daylight to spare. Even at a slower 4 km/h she arrives at 5:45 pm, before the sun sets.',
        insight: 'The classic slip is forgetting the starting value. Dividing the whole 24 km by 4.5 km/h gives 5 hours 20 minutes, which predicts arrival at 6:35 pm, after dark, and might make her turn back for no reason. The 6 km she had already walked is the + 6 in the equation, and it has to come off first.'
      },
      {
        title: 'Timing the Sunday roast',
        field: 'cooking',
        setup: 'A recipe book gives a rule for roasting a chicken: 45 minutes for each kilogram, plus an extra 20 minutes. After roasting, the chicken rests for 10 minutes before carving. The family wants to eat at 6:30 pm and the oven is free from 4:30 pm. What is the heaviest chicken that can be ready in time, and when should a 1.6 kg chicken go in?',
        steps: [
          'From 4:30 pm to 6:30 pm is 120 minutes. Take off the 10 minutes of resting, leaving 110 minutes of roasting time.',
          'Let m be the mass in kilograms. The roasting time in minutes is `45m + 20`, so the equation is `45m + 20 = 110`.',
          'Undo the + 20 by taking 20 from both sides: `45m = 90`.',
          'Undo the × 45 by dividing both sides by 45: `m = 2`.',
          'Check: 45 × 2 + 20 = 90 + 20 = 110 minutes. ✓',
          'Now the other way round. A 1.6 kg chicken needs 45 × 1.6 + 20 = 72 + 20 = 92 minutes.',
          'Work backwards from 6:30 pm: take off 10 minutes of resting to reach 6:20 pm, then 92 minutes, which is 1 hour 32 minutes. So it goes in at 4:48 pm.'
        ],
        result: 'Any chicken up to 2 kg can be ready by 6:30 pm. The 1.6 kg chicken should go in at 4:48 pm; it comes out at 6:20 pm and is carved at 6:30 pm.',
        insight: 'Undoing in the wrong order gives nonsense. Dividing first, 110 ÷ 45 ≈ 2.44, and then taking away 20 gives a negative mass. The rule builds the time by multiplying first and adding 20 last, so the 20 must come off first. The rule is only a guide: a cook still checks that the chicken is cooked right through before serving.'
      },
      {
        title: 'Reading a Fahrenheit weather report',
        field: 'science',
        setup: 'A school swaps weather readings with a partner school abroad that measures temperature in degrees Fahrenheit (°F). To change Celsius into Fahrenheit you multiply by 1.8 and then add 32: `F = 1.8C + 32`. The partner school sends three readings: a summer afternoon of 77 °F, a winter morning of 14 °F and, from a science lesson, a pupil’s body temperature of 98.6 °F. What are they in degrees Celsius?',
        steps: [
          'For 77 °F the equation is `1.8C + 32 = 77`. Undo the + 32 first: `1.8C = 45`.',
          'Undo the × 1.8: `C = 45 ÷ 1.8 = 25`. Check: 1.8 × 25 + 32 = 45 + 32 = 77. ✓',
          'For 14 °F: `1.8C + 32 = 14`, so `1.8C = 14 − 32 = −18` and `C = −18 ÷ 1.8 = −10`. Check: 1.8 × (−10) + 32 = −18 + 32 = 14. ✓',
          'For 98.6 °F: `1.8C = 98.6 − 32 = 66.6`, so `C = 66.6 ÷ 1.8 = 37`. Check: 1.8 × 37 + 32 = 66.6 + 32 = 98.6. ✓',
          'The undoing steps are the same every time, so they give a rule for going backwards: `C = (F − 32) ÷ 1.8`.'
        ],
        result: 'The summer afternoon was 25 °C, the winter morning was −10 °C, and the body temperature was 37 °C, which is normal.',
        insight: 'Undo in the wrong order and divide first, and 77 ÷ 1.8 − 32 comes out at about 10.8 °C, turning a warm summer afternoon into a chilly one. Solving the equation once in general also gives the reverse formula, which is exactly how conversion rules are made. A rough check helps too: take away 30 and halve, and 77 °F becomes about 23.5 °C, close to 25.'
      },
      {
        title: 'Building up to 1500 m',
        field: 'sport',
        setup: 'A swimmer can swim 14 lengths of a 25 m pool without stopping. Her coach adds 2 lengths to every training session. She trains 3 times a week, and her goal is to swim 1500 m in one go. How many sessions, and how many weeks, will it take?',
        steps: [
          'First put the goal into the same units as the plan. 1500 m in a 25 m pool is 1500 ÷ 25 = 60 lengths.',
          'Let n be the number of sessions from now. After n sessions she swims `14 + 2n` lengths, so the equation is `14 + 2n = 60`.',
          'Take 14 from both sides: `2n = 46`.',
          'Divide both sides by 2: `n = 23` sessions.',
          'Check: 14 + 2 × 23 = 14 + 46 = 60 lengths. ✓',
          'At 3 sessions a week, 23 sessions take 23 ÷ 3 ≈ 7.67 weeks. After 7 weeks she has done 21 sessions and swims 14 + 42 = 56 lengths, which is not yet enough. Session 23 falls in week 8.'
        ],
        result: 'She swims 60 lengths (1500 m) at her 23rd session, which is in the 8th week of the plan.',
        insight: 'Two things go wrong easily. Writing `14 + 2n = 1500` mixes lengths with metres and gives 743 sessions, which is clearly silly. And 7.67 weeks has to be rounded **up**, because after 7 weeks she is not there yet. The equation gives a number; the situation decides what to do with it.'
      }
    ],
    python: {
      intro: 'Python can do the undoing for you, but its real strength is the check: a computer can test an answer in an instant. These examples solve an equation step by step, find a solution by reading a table and a graph, and catch the classic wrong-order mistake.',
      examples: [
        {
          title: 'Undo the steps, then check',
          explain: [
            'The variables `a`, `b` and `c` hold the numbers in the equation a × x + b = c. Change them and the same code solves a different equation.',
            '`right = c - b` is the first undoing step. Taking `b` from both sides leaves `a` lots of x on the left and `c - b` on the right.',
            '`x = right / a` undoes the multiplying. The `:g` in the f-string prints the number without a pointless `.0` on the end.',
            'The last lines put `x` back into the left side and compare it with `c`, exactly the check you do on paper. `==` asks “are these equal?” and gives `True` or `False`.'
          ],
          code: `# Solve a × x + b = c by undoing the steps
a = 3
b = 4
c = 19
print(f'Solve {a}x + {b} = {c}')

right = c - b      # undo + b: take b from both sides
print(f'Take {b} from both sides:  {a}x = {right}')

x = right / a      # undo × a: divide both sides by a
print(f'Divide both sides by {a}:  x = {x:g}')

left = a * x + b   # put x back in to check
print(f'Check: {a} × {x:g} + {b} = {left:g}')
print('Both sides match:', left == c)`,
          output: `Solve 3x + 4 = 19
Take 4 from both sides:  3x = 15
Divide both sides by 3:  x = 5
Check: 3 × 5 + 4 = 19
Both sides match: True`,
          tryThis: [
            'Change the numbers to solve 5x + 2 = 37. Do you get x = 7?',
            'Set `b = 9` and `c = 3`. The answer is negative: does the check still match?',
            'Change the code so it solves a × x − b = c instead. Which lines have to change, and what does undoing − b become?'
          ]
        },
        {
          title: 'Find the answer in a table and on a graph',
          explain: [
            'The loop runs `h` through 0, 1, 2, … 12. For each hour it works out the battery level `100 - 8 * h`, the left side of the equation 100 − 8h = 28.',
            'The `if` prints a marker on the row where the level equals 28, so you can see the solution sitting in the table.',
            'The lists `hours` and `levels` collect the points as the loop goes. `plot` draws the battery line, and a second `plot` draws a flat line at 28. Where the two lines cross is the answer to the equation.'
          ],
          code: `from bedrock import plot, show

hours = []
levels = []
for h in range(13):
    level = 100 - 8 * h      # battery after h hours
    hours.append(h)
    levels.append(level)
    if level == 28:
        print(f'{h:2} hours: {level:3}%  <-- solves 100 - 8h = 28')
    else:
        print(f'{h:2} hours: {level:3}%')

plot(hours, levels, label='battery = 100 - 8h')
plot(hours, [28] * 13, label='28%')
show(title='When is the battery at 28%?', xlabel='hours of video',
     ylabel='battery (%)')`,
          output: ` 0 hours: 100%
 1 hours:  92%
 2 hours:  84%
 3 hours:  76%
 4 hours:  68%
 5 hours:  60%
 6 hours:  52%
 7 hours:  44%
 8 hours:  36%
 9 hours:  28%  <-- solves 100 - 8h = 28
10 hours:  20%
11 hours:  12%
12 hours:   4%`,
          tryThis: [
            'Change the target 28 to 60 everywhere it appears. Which hour gets the marker, and does it match solving 100 − 8h = 60 by hand?',
            'Try a target of 50%. No row gets a marker. Solve 100 − 8h = 50 on paper: what is h, and where does the crossing sit on the chart?',
            'Make the battery drop 6% an hour instead of 8%. How does the line change, and which row gets the marker now?'
          ]
        },
        {
          title: 'Right order, wrong order',
          explain: [
            'Pupil A follows the rule: add 8 to both sides to get 35, then divide by 5. The brackets in `(27 + 8) / 5` make Python do the adding before the dividing.',
            'Pupil B divides 27 by 5 but leaves the 8 alone, the classic slip. Pupil C also divides first, but divides the 8 as well (8 ÷ 5 = 1.6), so the balance is kept.',
            'The loop takes each pupil’s name and answer in turn and checks the answer by putting it back into 5x − 8. `round(left, 9)` ignores the tiny rounding errors computers make with decimals.'
          ],
          code: `# Three pupils solve 5x - 8 = 27

# Pupil A: undo the - 8 first, then the × 5
a = (27 + 8) / 5

# Pupil B: divides by 5 first but forgets the 8
b = 27 / 5 + 8

# Pupil C: divides by 5 first, and divides the 8 too
c = 27 / 5 + 8 / 5

for name, x in [('A', a), ('B', b), ('C', c)]:
    left = 5 * x - 8              # the check
    if round(left, 9) == 27:
        verdict = 'correct'
    else:
        verdict = 'wrong'
    print(f'Pupil {name}: x = {x:g}, 5 × {x:g} − 8 = {left:g}, {verdict}')`,
          output: `Pupil A: x = 7, 5 × 7 − 8 = 27, correct
Pupil B: x = 13.4, 5 × 13.4 − 8 = 59, wrong
Pupil C: x = 7, 5 × 7 − 8 = 27, correct`,
          tryThis: [
            'Add a Pupil D who takes 8 away instead of adding it: `d = (27 - 8) / 5`. Put `(\'D\', d)` in the list. What does the check say?',
            'Change all three pupils to solve 4x + 6 = 30. Remember that undoing + 6 means subtracting 6.',
            'Pupil C’s answer is right but came by a harder route. Which numbers along the way were decimals, and why did Pupil A avoid them?'
          ]
        }
      ]
    }
  },

  lingraph: {
    lectures: [
      {
        title: 'Lecture 1: From a rule to a straight line',
        summary: 'Turn a rule like y = 2x + 1 into a table of coordinates, plot it, and explain why the points always lie on a straight line.',
        blocks: [
          { t: 'p', text: 'A rule such as `y = 2x + 1` links two numbers: choose any x, and the rule tells you y. Each pair is a **coordinate** (x, y), a point on a grid: go x across, then y up. Plotting lots of pairs shows the whole rule at once, as a picture.' },
          { t: 'p', text: 'Start with a table. For x = −1, 0, 1, 2 and 3 the rule gives y = −1, 1, 3, 5 and 7. So the points are (−1, −1), (0, 1), (1, 3), (2, 5) and (3, 7).' },
          { t: 'visual', v: { kind: 'graph', plot: 'line' } },
          { t: 'p', text: 'The points sit on a straight line, and the reason is in the table. Every time x goes up by 1, y goes up by exactly 2, because the rule adds another 2 for each extra 1 of x. The climb never speeds up or slows down, so the line cannot bend. The orange step in the picture shows it: across 1, up 2. A rule where y changes by the same amount for every step in x is called **linear**.' },
          { t: 'p', text: 'The line also holds every point between the ones you plotted. At x = 1.5 the rule gives y = 2 × 1.5 + 1 = 4, and (1.5, 4) sits on the line exactly halfway between (1, 3) and (2, 5). That is why you join the points with a ruler instead of leaving separate dots.' },
          { t: 'example', title: 'Table, then line', question: 'Make a table for `y = 3x − 2` with x from −1 to 3. What do you notice about the y values?', steps: [
            'x = −1: y = 3 × (−1) − 2 = −3 − 2 = −5.',
            'x = 0: y = 0 − 2 = −2. x = 1: y = 3 − 2 = 1.',
            'x = 2: y = 6 − 2 = 4. x = 3: y = 9 − 2 = 7.',
            'The y values −5, −2, 1, 4, 7 go up by 3 every time, so the points lie on a straight line that climbs 3 for each 1 across.',
            'At x = 0 the value is −2, so the line crosses the y-axis at (0, −2).'
          ], answer: 'The points (−1, −5), (0, −2), (1, 1), (2, 4) and (3, 7), climbing 3 for every step across' },
          { t: 'note', text: 'A point is on a line if its coordinates make the rule true. Put the x into the rule and see whether you get the y.' },
          { t: 'check', q: 'Is the point (4, 9) on the line `y = 2x + 1`? What about (5, 10)?', a: '(4, 9) is on it, because 2 × 4 + 1 = 9. (5, 10) is not, because 2 × 5 + 1 = 11, not 10.' },
          { t: 'check', q: 'A rule gives y = 4, 7, 10, 13 for x = 0, 1, 2, 3. Is it linear?', a: 'Yes. y goes up by 3 every time x goes up by 1, so the points lie on a straight line. The rule is y = 3x + 4.' }
        ]
      },
      {
        title: 'Lecture 2: Gradient, the climb per step',
        summary: 'Find the gradient of a line from any two points, including downhill and flat lines, and explain what it means as a rate.',
        blocks: [
          { t: 'p', text: 'The **gradient** measures how steep a line is: how much y changes for each 1 that x increases. Between any two points on the line, `gradient = change in y ÷ change in x`. People often call it “rise over run”.' },
          { t: 'p', text: 'On `y = 2x + 1`, take the points (1, 3) and (3, 7). From the first to the second, x goes up by 3 − 1 = 2 and y goes up by 7 − 3 = 4. The gradient is 4 ÷ 2 = 2. Any two points on the line give the same answer, and that is exactly what makes it straight. This is ratio thinking: the rise and the run are always in the same ratio, here 2 : 1.' },
          { t: 'p', text: 'The sign tells you the direction. A **positive** gradient goes uphill from left to right. A **negative** gradient goes downhill: y falls as x grows. A gradient of **0** is flat, with y the same everywhere. The bigger the number, ignoring its sign, the steeper the line: a gradient of 5 is steeper than 2, and −5 is steeper than −2.' },
          { t: 'example', title: 'A downhill line', question: 'Find the gradient of the line through (−1, 7) and (3, −1).', steps: [
            'Change in y: from 7 to −1 is `−1 − 7 = −8`. y went down by 8.',
            'Change in x: from −1 to 3 is `3 − (−1) = 4`. x went up by 4.',
            'Gradient: `−8 ÷ 4 = −2`. The line falls 2 for every 1 across.',
            'Sense check: the second point is further right and lower down, so a negative gradient is right.'
          ], answer: 'The gradient is −2' },
          { t: 'p', text: 'Two slips are common. One is putting the change in x on top, which here gives 4 ÷ (−8) = −0.5, a different and wrong number. The other is subtracting in a different order on the top and the bottom. If you start from the point (3, −1) on top, `−1 − 7`, you must start from it underneath too, `3 − (−1)`.' },
          { t: 'p', text: 'On real graphs the gradient is a **rate**, and it has units. If the water in a bath is 4 cm deep after 2 minutes and 16 cm deep after 6 minutes, the gradient is (16 − 4) ÷ (6 − 2) = 12 ÷ 4 = 3 cm per minute. The units are always the y unit “per” x unit.' },
          { t: 'note', text: 'Gradient = change in y ÷ change in x. Take the same point first on top and bottom, then check the sign against the picture.' },
          { t: 'check', q: 'Find the gradient between (2, 1) and (6, 3).', a: 'Change in y = 3 − 1 = 2. Change in x = 6 − 2 = 4. Gradient = 2 ÷ 4 = 0.5, so the line climbs half a unit for every 1 across.' },
          { t: 'check', q: 'A line passes through (0, 5) and (4, 5). What is its gradient?', a: 'Change in y = 5 − 5 = 0, so the gradient is 0 ÷ 4 = 0. The line is flat.' }
        ]
      },
      {
        title: 'Lecture 3: Reading and writing y = mx + c',
        summary: 'Read the gradient and y-intercept from y = mx + c, rearrange equations into that form, and find the equation of a line through two points.',
        blocks: [
          { t: 'p', text: 'Every straight line except a vertical one can be written as `y = mx + c`. The number **m** multiplying x is the gradient. The number **c** added on is the **y-intercept**, where the line crosses the y-axis. Why? At x = 0 the mx part is zero, so y = c. And each extra 1 of x adds another m.' },
          { t: 'p', text: 'So `y = 3x + 5` climbs 3 per step and crosses the y-axis at (0, 5). It is easy to swap them and read it as “starts at 3 and climbs 5”. Ask yourself: which number is attached to the x? That one is the climb.' },
          { t: 'p', text: 'Watch out for equations in a different order or shape. `y = 5 − 3x` is `y = −3x + 5`: gradient −3, intercept 5. `y = x ÷ 2` is `y = 0.5x + 0`: gradient 0.5, through the origin. And `2y − 6x = 8` must be rearranged first, using the balance from “Solving two-step equations”: add 6x to both sides to get `2y = 6x + 8`, then divide every term by 2 to get `y = 3x + 4`.' },
          { t: 'example', title: 'The line through two points', question: 'Find the equation of the line through (1, 4) and (4, −2).', steps: [
            'Gradient first: `(−2 − 4) ÷ (4 − 1) = −6 ÷ 3 = −2`. So m = −2 and the equation is `y = −2x + c`.',
            'Put one point in to find c. Using (1, 4): `4 = −2 × 1 + c`, so `4 = −2 + c`.',
            'Add 2 to both sides: `c = 6`.',
            'Check with the other point: −2 × 4 + 6 = −8 + 6 = −2. ✓'
          ], answer: '`y = −2x + 6`' },
          { t: 'p', text: '**Parallel** lines have the same gradient. `y = 2x + 1` and `y = 2x − 4` climb at the same rate, always 5 units apart vertically, and never meet. Lines with the same intercept but different gradients fan out from the same point on the y-axis.' },
          { t: 'note', text: 'm is attached to x and tells you the climb. c stands alone and tells you where the line crosses the y-axis.' },
          { t: 'check', q: 'Give the gradient and y-intercept of `y = 7 − 4x`.', a: 'Rewrite it as y = −4x + 7. The gradient is −4 and the y-intercept is 7, at the point (0, 7).' },
          { t: 'check', q: 'Find the equation of the line parallel to `y = 3x − 1` that passes through (2, 10).', a: 'Parallel means gradient 3, so y = 3x + c. Put in (2, 10): 10 = 6 + c, so c = 4. The line is y = 3x + 4.' }
        ]
      },
      {
        title: 'Lecture 4: Lines as models',
        summary: 'Use straight-line graphs to model real situations, say what the gradient and intercept mean in context, and find where two lines meet.',
        blocks: [
          { t: 'p', text: 'Linear graphs are useful because so many things change at a steady rate: a bath filling, a candle burning down, a car on a motorway. In a model, the gradient is the **rate** (cm per minute, km per hour) and the intercept is the **starting value**, the amount when the clock reads zero.' },
          { t: 'visual', v: { kind: 'graph', plot: 'through-origin' } },
          { t: 'p', text: 'When the starting value is 0, the line passes through the origin and the equation is `y = kx`. That is **direct proportion**: double x and y doubles too. The solid line goes through (0, 0), (2, 4) and (4, 8), so here k = 2. The dashed line starts at 2 instead, so it is not proportional: it gives 6 at x = 2, and doubling x to 4 gives 10, not 12.' },
          { t: 'example', title: 'Two candles', question: 'Candle A is 20 cm tall and burns down 2 cm per hour. Candle B is 14 cm tall and burns down 0.5 cm per hour. Both are lit at the same moment. When are they the same height?', steps: [
            'Model each candle as a line, with h the height in cm and t the time in hours. A: `h = 20 − 2t`. B: `h = 14 − 0.5t`.',
            'A starts taller but has the steeper downhill gradient, so it comes down to meet B. They are level when `20 − 2t = 14 − 0.5t`.',
            'Add 2t to both sides: `20 = 14 + 1.5t`. Take 14 from both sides: `6 = 1.5t`, so `t = 4` hours.',
            'Heights then: 20 − 2 × 4 = 12 cm and 14 − 0.5 × 4 = 12 cm. ✓'
          ], answer: 'After 4 hours, when both are 12 cm tall' },
          { t: 'visual', v: { kind: 'graph', plot: 'two-lines' } },
          { t: 'p', text: 'Where two lines cross is the one point that fits both rules at once. This graph shows `x + y = 10` and `x − y = 2` crossing at (6, 4): check that 6 + 4 = 10 and 6 − 4 = 2. Finding that point with algebra instead of a drawing is called solving **simultaneous equations**, which comes later in the course. A drawing is quick but only as accurate as your pencil; algebra gives the exact answer.' },
          { t: 'p', text: 'A model also has limits. Candle A is used up when 20 − 2t = 0, at t = 10 hours, and after that the line would give negative heights, which is impossible. Always ask over which values the straight line makes sense.' },
          { t: 'check', q: 'A bath has 12 cm of water in it when the plug is pulled, and the depth falls 1.5 cm per minute. Write an equation and say when the bath is empty.', a: 'd = 12 − 1.5t. It is empty when 12 − 1.5t = 0, so 1.5t = 12 and t = 8 minutes. The gradient −1.5 is the draining rate and the intercept 12 is the starting depth.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Bike or bus to the pool?',
        field: 'travel',
        setup: 'Ana and Ben are going to a swimming pool 12 km away along one road. At 9:00 Ana sets off by bike at a steady 15 km/h. Ben waits at the bus stop outside their house; the bus leaves at 9:12 and averages 30 km/h along the same road. Who arrives first, and where does the bus pass Ana?',
        steps: [
          'Use minutes for time, since the bus leaves 12 minutes late. 15 km/h is 15 ÷ 60 = 0.25 km per minute, and 30 km/h is 0.5 km per minute.',
          'Ana’s distance after t minutes is `d = 0.25t`: gradient 0.25 (her speed), intercept 0 (she starts at home at 9:00).',
          'The bus sits at 0 km until t = 12, then travels at 0.5 km per minute: `d = 0.5(t − 12)`, which is `d = 0.5t − 6`. Its line is twice as steep as Ana’s.',
          'Ana arrives when `0.25t = 12`, so t = 48 minutes, at 9:48.',
          'The bus arrives when `0.5t − 6 = 12`, so 0.5t = 18 and t = 36 minutes, at 9:36.',
          'The lines cross when `0.25t = 0.5t − 6`. Take 0.25t from both sides: `0 = 0.25t − 6`, so 0.25t = 6 and t = 24. Then d = 0.25 × 24 = 6 km.'
        ],
        result: 'The bus passes Ana at 9:24, 6 km from home, exactly halfway. Ben arrives at 9:36, 12 minutes before Ana.',
        insight: 'The gradient is the speed, so the steeper line wins in the end, but only if its late start is not too big. If the bus left at 9:30, its equation would be d = 0.5(t − 30) and it would arrive at t = 54, 9:54, after Ana. The −6 in `0.5t − 6` is not a real position either: it is where the line would be at 9:00 if you drew it backwards, and the model only applies from 9:12.'
      },
      {
        title: 'Calibrating a spring',
        field: 'physics',
        setup: 'In a science lesson a class hangs masses on a spring and measures its length. With 200 g the spring is 17.0 cm long; with 500 g it is 24.5 cm long, and the other readings fall on the same straight line. They want the spring’s natural length, how much it stretches for each 100 g, and the mass that would make it 30 cm long.',
        steps: [
          'Put mass m (in g) across and length L (in cm) up. The two readings are the points (200, 17) and (500, 24.5).',
          'Gradient: `(24.5 − 17) ÷ (500 − 200) = 7.5 ÷ 300 = 0.025` cm per gram, which is 2.5 cm for every 100 g.',
          'Intercept: put (200, 17) into `L = 0.025m + c`. 17 = 0.025 × 200 + c = 5 + c, so c = 12. The line is `L = 0.025m + 12`.',
          'The intercept means: with nothing hanging on it, the spring is 12 cm long. That is its natural length.',
          'Check with the other reading: 0.025 × 500 + 12 = 12.5 + 12 = 24.5. ✓',
          'For a length of 30 cm: `0.025m + 12 = 30`, so 0.025m = 18 and m = 18 ÷ 0.025 = 720 g.'
        ],
        result: 'The spring is 12 cm long with no load and stretches 2.5 cm per 100 g. A 720 g mass would stretch it to 30 cm, so the spring can work as a simple balance: measure the length and read the mass off the line.',
        insight: 'It is the stretch, not the length, that is proportional to the mass. The extension L − 12 = 0.025m is a line through the origin (this is Hooke’s law). The length itself is not proportional, because of the 12 cm intercept: 400 g gives 22 cm, not double the 17 cm from 200 g. A real spring only behaves like this up to its elastic limit; overload it and the points stop lying on the line.'
      },
      {
        title: 'When will the reservoir reach the warning level?',
        field: 'environment',
        setup: 'During a long dry spell the managers of a reservoir record how full it is every week. In week 0 it is at 84% of its capacity; in week 6 it is at 66%, and the readings in between lie close to a straight line. A hosepipe ban is planned if the level falls to 45%. When might that happen?',
        steps: [
          'Let w be the number of weeks and L the level in %. The two readings are (0, 84) and (6, 66).',
          'Gradient: `(66 − 84) ÷ (6 − 0) = −18 ÷ 6 = −3`. The level falls by 3 percentage points (3% of the full capacity) every week.',
          'The intercept is the week-0 level, 84, so the model is `L = 84 − 3w`.',
          'Warning level: `84 − 3w = 45`. Add 3w to both sides: 84 = 45 + 3w. Take 45 from both sides: 39 = 3w, so w = 13.',
          'Check: 84 − 3 × 13 = 84 − 39 = 45. ✓ Week 13 is 7 weeks after the latest reading.',
          'If a heatwave makes the fall 4 points a week from week 6 onwards, then starting from 66%: 66 − 4n = 45, so 4n = 21 and n = 5.25 weeks.'
        ],
        result: 'At the present rate the reservoir reaches 45% in week 13, about 7 weeks after the last reading. A faster fall of 4 points a week would bring the warning forward to just over 5 weeks.',
        insight: 'The gradient is the key number: it turns a list of readings into a prediction. But a straight line is only a model. Rain would flatten it and a heatwave would steepen it, so the managers redraw the line every week instead of trusting one forecast made months ahead.'
      },
      {
        title: 'Why the tablet took longer to charge',
        field: 'technology',
        setup: 'A tablet is plugged in at 20% charge. After 30 minutes it shows 65%. The charging looks steady, so its owner uses a straight line to predict when it will be full. In fact it takes noticeably longer. Why?',
        steps: [
          'Time t in minutes and battery B in %. The readings are (0, 20) and (30, 65).',
          'Gradient: `(65 − 20) ÷ (30 − 0) = 45 ÷ 30 = 1.5`% per minute. The intercept is 20, so the line is `B = 1.5t + 20`.',
          'Full charge on this line: `1.5t + 20 = 100`, so 1.5t = 80 and t = 80 ÷ 1.5 ≈ 53.3 minutes.',
          'Many devices charge quickly at first and then slow down near full, to look after the battery. Suppose that above 80% the rate drops to 0.5% per minute.',
          'Reaching 80% still follows the first line: 1.5t + 20 = 80, so t = 40 minutes.',
          'The last 20% at 0.5% per minute takes 20 ÷ 0.5 = 40 minutes more, so the real total is 40 + 40 = 80 minutes.'
        ],
        result: 'The single straight line predicts a full battery after about 53 minutes, but with the slower final stage it takes about 80 minutes.',
        insight: 'A straight-line model is only as good as its assumption of a steady rate. Here the graph is really two straight pieces, a steep one up to 80% and a gentle one after it. Spotting where the gradient changes matters as much as finding it, and it is the first step towards curved graphs and rates of change in later topics.'
      }
    ],
    python: {
      intro: 'A straight line is a list of points that all obey one rule, so Python can build its table, measure its gradient and find where two lines meet. Functions keep each rule in one place, and `bedrock` draws the lines so you can see the gradient and intercept for yourself.',
      examples: [
        {
          title: 'Tables and lines from y = mx + c',
          explain: [
            '`line(m, c, xs)` turns the rule y = mx + c into a list of y values, one for each x. It is the table of values you would write by hand, built with a list comprehension.',
            '`steps` holds the change in y between each pair of neighbouring x values. The x values go up in 1s, so every step equals the gradient m. A `set` keeps one copy of each value, so seeing a single number proves the steps are all the same: that is what makes the graph straight.',
            '`name(m, c)` writes the equation neatly, with a minus sign when c is negative. Each `plot` adds one line: the first two share a gradient, so they are parallel, and the third slopes downhill.'
          ],
          code: `from bedrock import plot, show

def line(m, c, xs):
    """The y values of y = mx + c, one for each x."""
    return [m * x + c for x in xs]

def name(m, c):
    sign = '+' if c >= 0 else '-'
    return f'y = {m}x {sign} {abs(c)}'

xs = [-3, -2, -1, 0, 1, 2, 3, 4]
for m, c in [(2, 1), (2, -4), (-2, 6)]:
    ys = line(m, c, xs)
    steps = [ys[i + 1] - ys[i] for i in range(len(ys) - 1)]
    print(f'{name(m, c)}:  {ys}')
    print(f'    steps up: {set(steps)}')
    plot(xs, ys, label=name(m, c))

show(title='Three straight lines', xlabel='x', ylabel='y')`,
          output: `y = 2x + 1:  [-5, -3, -1, 1, 3, 5, 7, 9]
    steps up: {2}
y = 2x - 4:  [-10, -8, -6, -4, -2, 0, 2, 4]
    steps up: {2}
y = -2x + 6:  [12, 10, 8, 6, 4, 2, 0, -2]
    steps up: {-2}`,
          tryThis: [
            'Add the rule `(0.5, 3)` to the list. What are its steps, and how does its line compare with the others?',
            'Add `(0, 3)`. What does a gradient of 0 look like on the chart?',
            'Change `xs` to `[0, 2, 4, 6]`. The steps are now twice the gradient. Why?'
          ]
        },
        {
          title: 'The equation of a line through two points',
          explain: [
            '`line_through(p, q)` takes two points as pairs `(x, y)` and unpacks them into `x1, y1` and `x2, y2`.',
            '`m` is the change in y divided by the change in x, taking the same point first on top and bottom. Then `c` comes from rearranging y₁ = m × x₁ + c into c = y₁ − m × x₁, exactly as you would on paper.',
            'The loop uses each new equation to work out y at the second point. If that matches the second point’s y value, the equation is right. The last pair is the spring from the scenarios.'
          ],
          code: `def line_through(p, q):
    """Gradient m and intercept c of the line through p and q."""
    (x1, y1), (x2, y2) = p, q
    m = (y2 - y1) / (x2 - x1)     # change in y ÷ change in x
    c = y1 - m * x1               # from y1 = m × x1 + c
    return m, c

pairs = [((1, 4), (4, -2)), ((2, 5), (6, 13)), ((200, 17), (500, 24.5))]
for p, q in pairs:
    m, c = line_through(p, q)
    check = m * q[0] + c
    print(f'{p} and {q}: y = {m:g}x + {c:g}  (check: {check:g})')`,
          output: `(1, 4) and (4, -2): y = -2x + 6  (check: -2)
(2, 5) and (6, 13): y = 2x + 1  (check: 13)
(200, 17) and (500, 24.5): y = 0.025x + 12  (check: 24.5)`,
          tryThis: [
            'Add the pair `((0, 84), (6, 66))` from the reservoir scenario. Do you get y = −3x + 84?',
            'Try the points `(3, 1)` and `(3, 5)`. Python stops with a `ZeroDivisionError`. Why does a vertical line have no gradient, and what is its equation?',
            'Swap the two points in one pair. Does the equation change? Explain why not.'
          ]
        },
        {
          title: 'Where the bus overtakes the bike',
          explain: [
            'Each journey is a function of time t in minutes. `bike(t)` is the line d = 0.25t: gradient 0.25 km per minute, intercept 0. `min(..., 12)` stops each line at the pool, 12 km away.',
            '`bus(t)` is two straight pieces: flat at 0 while it waits, then d = 0.5(t − 12), twice as steep. The `if` inside the function chooses the piece.',
            'The loop steps through the times and stops (`break`) at the first one where the bus has caught up, which is where the two lines cross. The arrival times come from solving 0.25t = 12 and 0.5(t − 12) = 12.'
          ],
          code: `from bedrock import plot, show

def bike(t):
    return min(0.25 * t, 12)       # 15 km/h = 0.25 km per minute

def bus(t):
    if t < 12:
        return 0                   # still waiting at the stop
    return min(0.5 * (t - 12), 12) # 30 km/h = 0.5 km per minute

times = list(range(0, 51, 2))
for t in times:
    if t > 12 and bus(t) >= bike(t):
        print(f'The bus draws level at t = {t} min, {bike(t):g} km out')
        break

print(f'Bike arrives at t = {12 / 0.25:g} min')
print(f'Bus arrives at t = {12 + 12 / 0.5:g} min')

plot(times, [bike(t) for t in times], label='bike: d = 0.25t')
plot(times, [bus(t) for t in times], label='bus: d = 0.5(t - 12)')
show(title='Bike or bus?', xlabel='minutes after 9:00',
     ylabel='distance (km)')`,
          output: `The bus draws level at t = 24 min, 6 km out
Bike arrives at t = 48 min
Bus arrives at t = 36 min`,
          tryThis: [
            'Make the bike faster: 18 km/h is 0.3 km per minute. Where does the bus catch it now? Check by solving 0.3t = 0.5(t − 12).',
            'Make the bus leave at 9:30: inside `bus`, change `t < 12` and `t - 12` to use 30. Nothing prints about the bus drawing level. Why not, and what does the chart show?',
            'Solve 0.25t = 0.5(t − 12) on paper and check you get the same crossing as the loop.'
          ]
        }
      ]
    }
  },

  area: {
    lectures: [
      {
        title: 'Lecture 1: Counting squares',
        summary: 'Explain what area measures, find the area of a rectangle by counting rows of squares, and tell area apart from perimeter.',
        blocks: [
          { t: 'p', text: '**Area** is the amount of flat surface a shape covers. To measure it we need a unit, and the unit is a square. A square 1 cm long on each side has an area of **1 square centimetre**, written 1 cm². Measuring an area means counting how many of these unit squares fit inside the shape, with no gaps and no overlaps.' },
          { t: 'p', text: 'Why squares? They fit together in neat rows and leave no gaps, so counting them is easy. Circles would leave gaps between them, and odd shapes would be hard to count.' },
          { t: 'visual', v: { kind: 'area', w: 5, h: 3, shape: 'rectangle' } },
          { t: 'p', text: 'This rectangle is 5 squares long and 3 squares wide. It has 3 rows, and each row has 5 squares. Instead of counting all 15 one by one, use multiplication: 3 rows of 5 is `3 × 5 = 15`. So **area of a rectangle = length × width**. If each square is 1 cm by 1 cm, the area is 15 cm². Multiplying is simply a fast way of counting the rows.' },
          { t: 'example', title: 'A patio', question: 'A rectangular patio is 7 m long and 4 m wide. What is its area?', steps: [
            'Imagine it covered in squares 1 m by 1 m. Along the length, each row holds 7 squares.',
            'The patio is 4 m wide, so there are 4 rows.',
            '4 rows of 7 squares: `7 × 4 = 28` squares.',
            'Each square is 1 m², so the area is 28 m².'
          ], answer: '28 m²' },
          { t: 'p', text: 'The units matter. Lengths are measured in cm or m. Areas are measured in **square** units, cm² or m², because they count squares. A page of a book is a few hundred cm²; a classroom floor is a few dozen m².' },
          { t: 'p', text: '**Perimeter** is a different idea: the distance all the way round the edge, measured in ordinary cm or m. The 7 m by 4 m patio has a perimeter of 7 + 4 + 7 + 4 = 22 m, and an area of 28 m². The perimeter tells you how much edging to lay round it; the area tells you how much surface there is to cover. Mixing the two up is the most common area mistake.' },
          { t: 'note', text: 'Area: the squares inside, length × width, in cm² or m². Perimeter: the distance round the edge, add up the sides, in cm or m.' },
          { t: 'check', q: 'One rectangle is 12 cm by 2 cm and another is 6 cm by 4 cm. Which has the bigger area, and which has the bigger perimeter?', a: 'They have the same area, 24 cm², because 12 × 2 = 24 and 6 × 4 = 24. The perimeters are different: 12 + 2 + 12 + 2 = 28 cm and 6 + 4 + 6 + 4 = 20 cm. The same area can have very different perimeters.' }
        ]
      },
      {
        title: 'Lecture 2: Shapes made of rectangles',
        summary: 'Find the area of L-shapes and other shapes built from rectangles, by splitting or by subtracting, and convert between cm² and m².',
        blocks: [
          { t: 'p', text: 'Many real shapes, such as rooms, gardens and swimming pools, are rectangles joined together. To find their area you can **split** the shape into rectangles, find each area and add them up. Or you can draw the big rectangle around the whole shape and **subtract** the piece that is missing. Both ways give the same answer, so doing it both ways is a good check.' },
          { t: 'example', title: 'An L-shaped room', question: 'An L-shaped room fits inside a rectangle 8 m long and 6 m wide, but one corner, 3 m long and 2 m wide, is missing. Find the area of the floor.', steps: [
            'Subtract: the big rectangle is `8 × 6 = 48` m². The missing corner is `3 × 2 = 6` m². The floor is 48 − 6 = 42 m².',
            'Split: cut the room into two rectangles. One strip runs the full 8 m length and is 6 − 2 = 4 m wide: `8 × 4 = 32` m².',
            'The other piece is the remaining 2 m of width, but only 8 − 3 = 5 m long: `5 × 2 = 10` m².',
            'Add the parts: 32 + 10 = 42 m². Both methods agree.'
          ], answer: '42 m²' },
          { t: 'p', text: 'Missing lengths often have to be worked out first from the ones you are given. In the room, the 4 m came from 6 − 2 and the 5 m from 8 − 3. Label every side before you start. On a shape made of rectangles, the short edges along one side always add up to the long edge opposite them.' },
          { t: 'p', text: 'Watch the units. All lengths must be in the same unit before you multiply: 2 m by 50 cm is 2 m by 0.5 m, which is 1 m². Converting an area is a trap too. A square 1 m by 1 m is 100 cm by 100 cm, so `1 m² = 100 × 100 = 10 000 cm²`, not 100 cm². Both lengths are 100 times bigger, and two lengths are multiplied together.' },
          { t: 'example', title: 'A rug in two units', question: 'A rug is 150 cm long and 80 cm wide. What is its area in cm², and in m²?', steps: [
            'In centimetres: `150 × 80 = 12 000` cm².',
            'In metres: 150 cm = 1.5 m and 80 cm = 0.8 m, so the area is `1.5 × 0.8 = 1.2` m².',
            'Check the link: 1.2 m² × 10 000 = 12 000 cm². ✓'
          ], answer: '12 000 cm², which is 1.2 m²' },
          { t: 'note', text: '1 m² = 10 000 cm². Put every length into the same unit **before** you multiply.' },
          { t: 'check', q: 'A garden is a 10 m by 7 m rectangle with a 4 m by 3 m pond in it. How much lawn is there?', a: 'Whole garden: 10 × 7 = 70 m². Pond: 4 × 3 = 12 m². Lawn: 70 − 12 = 58 m².' }
        ]
      },
      {
        title: 'Lecture 3: A triangle is half a rectangle',
        summary: 'Explain why the area of a triangle is base × height ÷ 2, and use the height at a right angle to the base, not a sloping side.',
        blocks: [
          { t: 'p', text: 'Cut a rectangle along its diagonal and you get two identical right-angled triangles. Each one is exactly half of the rectangle. So a right-angled triangle whose two shorter sides are 6 cm and 4 cm has an area of `6 × 4 ÷ 2 = 12` cm².' },
          { t: 'p', text: 'What about a triangle with no right angle? Draw a line from the top corner straight down to the base, meeting it at a right angle. This **height** splits the triangle into two right-angled triangles. Now draw a rectangle around the whole triangle, using its base and height. The height line splits the rectangle into two smaller rectangles, and each right-angled piece of the triangle is half of one of them. So the whole triangle is half of the whole rectangle.' },
          { t: 'visual', v: { kind: 'area', w: 8, h: 5, shape: 'triangle' } },
          { t: 'p', text: 'In the picture the base is 8 and the height, the dashed line, is 5. The rectangle around it holds 8 × 5 = 40 squares, and the triangle covers half of them: 20 squares. This gives a rule for **every** triangle: `area of a triangle = base × height ÷ 2`, often written `½ × base × height`.' },
          { t: 'example', title: 'A triangular sail', question: 'A triangular sail has a base of 3 m and a height of 5 m. What is its area?', steps: [
            'The rectangle around it would be `3 × 5 = 15` m².',
            'The sail is half of that: 15 ÷ 2 = 7.5 m².'
          ], answer: '7.5 m²' },
          { t: 'p', text: 'The height must be measured **at a right angle** to the base, straight up, the way you measure how tall someone is. A sloping side is longer than the height, so using it gives an answer that is too big. For a triangle that leans right over, the height can even fall outside it: extend the base and measure straight up from that line. The rule still works.' },
          { t: 'example', title: 'Height, not the slope', question: 'A triangle has sides 5 cm, 5 cm and 6 cm. Its height from the 6 cm base up to the top corner is 4 cm. Find its area.', steps: [
            'Use the 6 cm base and the 4 cm height, which meets the base at a right angle.',
            '`6 × 4 ÷ 2 = 12` cm².',
            'Using the sloping 5 cm side instead would give 6 × 5 ÷ 2 = 15 cm², which is wrong: the top corner is only 4 cm above the base, not 5.'
          ], answer: '12 cm²' },
          { t: 'note', text: 'Two classic slips: forgetting to halve, which gives the rectangle instead of the triangle, and using a sloping side as the height. In “Pythagoras’ theorem” you will see how the 4 cm height can be worked out from the 5 cm side.' },
          { t: 'check', q: 'A triangle has a base of 10 cm and a height of 7 cm. A pupil writes 70 cm². What went wrong, and what is the right answer?', a: 'They forgot to halve. 10 × 7 = 70 cm² is the rectangle around the triangle. The triangle is half of it: 35 cm².' }
        ]
      },
      {
        title: 'Lecture 4: Working backwards, and how area grows',
        summary: 'Find a missing length from an area, find the area of a parallelogram, and predict what happens to an area when a shape is scaled up.',
        blocks: [
          { t: 'p', text: 'If you know an area and one length, you can find the other length by dividing, because dividing undoes multiplying. A rectangle with an area of 36 cm² and a width of 4 cm has length 36 ÷ 4 = 9 cm. Written as an equation, that is `4 × L = 36`, the kind of equation you will solve in “Solving two-step equations”.' },
          { t: 'example', title: 'A missing height', question: 'A triangular flower bed has an area of 24 m² and a base of 8 m. What is its height?', steps: [
            'Write the rule with what you know: `8 × h ÷ 2 = 24`.',
            'Undo the ÷ 2 by multiplying both sides by 2: `8 × h = 48`.',
            'Undo the × 8 by dividing both sides by 8: `h = 6`.',
            'Check: 8 × 6 ÷ 2 = 48 ÷ 2 = 24. ✓'
          ], answer: 'The height is 6 m' },
          { t: 'p', text: 'A **parallelogram** is like a rectangle pushed over sideways. Cut the triangle off one end and slide it to the other end, and you get a rectangle with the same base and the same height. So `area of a parallelogram = base × height`, again using the height straight up, not the slanted side. A parallelogram with base 9 cm and height 4 cm has an area of 36 cm².' },
          { t: 'visual', v: { kind: 'area', w: 6, h: 4, shape: 'rectangle' } },
          { t: 'p', text: 'What happens to area when you scale a shape up? Double both sides of a 3 by 2 rectangle and you get the 6 by 4 rectangle above. Its area is 24 squares, not 12: it is **four** times the original 6 squares, because four copies of the 3 by 2 rectangle fit inside it, two across and two up. Both lengths doubled, and 2 × 2 = 4. Triple both sides and the area grows 3 × 3 = 9 times. That is why a photo printed at half the width and half the height needs only a quarter of the paper.' },
          { t: 'note', text: 'Multiply every length by a number k and the area is multiplied by k × k. Double the sides, four times the area.' },
          { t: 'check', q: 'A square has an area of 49 cm². How long is each side, and what is its perimeter?', a: 'The side times itself is 49, and 7 × 7 = 49, so each side is 7 cm. The perimeter is 4 × 7 = 28 cm.' },
          { t: 'check', q: 'A poster is 30 cm by 40 cm. A copy is made with every length three times as long. How many times bigger is its area, and what is the new area?', a: 'The area is multiplied by 3 × 3 = 9. The original is 30 × 40 = 1200 cm², so the copy is 9 × 1200 = 10 800 cm². Check: 90 × 120 = 10 800.' },
          { t: 'p', text: 'Area keeps coming back in maths. Pythagoras’ theorem is really a fact about the areas of squares drawn on the sides of a triangle. Expanding brackets can be drawn as a rectangle split into pieces. And much later, integration finds the area under a curve by adding up lots of thin rectangles.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'How much paint for the bedroom wall?',
        field: 'everyday',
        setup: 'A family is repainting one bedroom wall. The wall is 4.2 m wide and 2.5 m high, with a window 1.2 m wide and 1.0 m high. The tin says one litre covers about 12 m² for one coat, and the wall needs two coats. How much paint do they need?',
        steps: [
          'Whole wall: `4.2 × 2.5 = 10.5` m².',
          'Window: `1.2 × 1.0 = 1.2` m². The glass is not painted, so subtract it.',
          'Area to paint: 10.5 − 1.2 = 9.3 m².',
          'Two coats means covering that area twice: 9.3 × 2 = 18.6 m².',
          'Each litre covers about 12 m², so they need 18.6 ÷ 12 = 1.55 litres.',
          'Paint often comes in 1 litre and 2.5 litre tins. One 1 litre tin is not enough, so they need two 1 litre tins, or one 2.5 litre tin, which leaves about 2.5 − 1.55 = 0.95 litres for touching up later.'
        ],
        result: 'The wall needs about 1.55 litres of paint for two coats, so two 1 litre tins or one 2.5 litre tin will do the job.',
        insight: 'Adding the sides instead of multiplying gives the perimeter, 4.2 + 2.5 + 4.2 + 2.5 = 13.4 m. That is the length of masking tape round the edge of the wall, not the surface to cover. Forgetting the second coat would leave them with only half the paint they need.'
      },
      {
        title: 'Sowing a wildflower corner',
        field: 'nature',
        setup: 'A school is turning a corner of its field into a wildflower meadow for bees and butterflies. Two fences meet there at a right angle, and the meadow is the triangle between them: it runs 12 m along one fence and 9 m along the other. The seed should be sown at about 4 g per square metre. How much seed is needed, and how much rope will mark the edge?',
        steps: [
          'The meadow is a right-angled triangle. The two fences meet at a right angle, so one fence can be the base (12 m) and the other is then the height (9 m).',
          'The rectangle around it would be `12 × 9 = 108` m².',
          'The triangle is half of that: 108 ÷ 2 = 54 m².',
          'Seed needed: 54 × 4 = 216 g.',
          'Marking the edge needs the perimeter. The third side is the sloping one across the field, and it is 15 m long (you will see why in “Pythagoras’ theorem”). The perimeter is 12 + 9 + 15 = 36 m.'
        ],
        result: 'The meadow covers 54 m² and needs about 216 g of seed, with 36 m of rope to mark it out.',
        insight: 'Forgetting to halve would give 108 m² and twice the seed, 432 g, so half of it would be wasted. Using the sloping 15 m side as the height would give 12 × 15 ÷ 2 = 90 m², also far too much. In a right-angled triangle the two sides that meet at the right angle are the base and the height; the longest side never is.'
      },
      {
        title: 'Lines and grass on a five-a-side pitch',
        field: 'sport',
        setup: 'A groundskeeper looks after a five-a-side pitch 40 m long and 20 m wide. Before the season she paints the boundary lines, and her line marker holds enough paint for about 80 m of line. She also feeds the grass with fertiliser at 35 g per square metre. How much line, and how much fertiliser?',
        steps: [
          'The lines go round the edge, so they are the perimeter: 40 + 20 + 40 + 20 = 120 m.',
          'At about 80 m per fill of the line marker, that is 120 ÷ 80 = 1.5 fills.',
          'The grass is the surface inside, so it is the area: `40 × 20 = 800` m².',
          'Fertiliser: 800 × 35 = 28 000 g, which is 28 kg.',
          'A halfway line across the middle adds another 20 m of paint but no extra grass. The lines become 140 m, which is 140 ÷ 80 = 1.75 fills.'
        ],
        result: 'She needs 120 m of boundary line (140 m with the halfway line), so about 1.75 fills of the line marker, and 28 kg of fertiliser for 800 m² of grass.',
        insight: 'The two jobs need two different measurements of the same rectangle. Using the area for the paint would mean planning for 800 m of line. Using the perimeter for the fertiliser would give only 120 × 35 = 4200 g, less than a sixth of what the grass needs. Ask “edge or surface?” before you calculate.'
      },
      {
        title: 'Fabric for the bunting',
        field: 'art',
        setup: 'A class is making bunting for the school’s summer celebration. Each flag is a triangle with a base of 20 cm along the string and a height of 25 cm, with its point in the middle. They need 30 flags, cut from fabric on a roll 1 m wide. How much fabric do the flags use?',
        steps: [
          'Area of one flag: `20 × 25 ÷ 2 = 250` cm².',
          'Thirty flags: 30 × 250 = 7500 cm².',
          'Change to m². 1 m² is 100 cm by 100 cm, which is 10 000 cm². So 7500 cm² = 7500 ÷ 10 000 = 0.75 m².',
          'Now the cutting. Flags pointing up and down in turn fit together in a strip 25 cm deep with no gaps between them, and 100 ÷ 25 = 4 strips fit across the 1 m roll.',
          'Each flag after the first adds only 10 cm of length to a strip, so 8 flags need 20 + 7 × 10 = 90 cm. A piece of fabric 1 m wide and 90 cm long gives 4 × 8 = 32 flags.',
          'That piece is 100 × 90 = 9000 cm². The 32 flags use 32 × 250 = 8000 cm², so only 1000 cm² is left over, as small triangles at the ends of the strips.'
        ],
        result: 'The 30 flags use 7500 cm² (0.75 m²) of fabric. Cut in strips across the roll, a 90 cm length of fabric gives 32 flags, two to spare.',
        insight: 'The unit change is where this usually goes wrong. Dividing 7500 by 100, as if 1 m² were 100 cm², gives 75 m², enough fabric to cover a whole classroom floor. A square metre is 100 cm in **both** directions. And the total area is only the least fabric you could use: real cutting always leaves a few offcuts.'
      }
    ],
    python: {
      intro: 'Area is multiplication, which makes it a good first program: store the lengths in variables, multiply them and print the answer. These examples draw a rectangle out of squares, search for every rectangle with the same area, and show what goes wrong when a triangle is not halved.',
      examples: [
        {
          title: 'A rectangle made of squares',
          explain: [
            '`length` and `width` are **variables**: names that hold numbers. Change them at the top and every later line uses the new values.',
            '`area = length * width` is the rule length × width. In Python `*` means multiply.',
            'The `for` loop runs once for each row. `\'■ \' * length` repeats the square `length` times, so the picture really is `width` rows of `length` squares.',
            'The perimeter line adds the four sides. Notice the different units: cm² for the squares inside, cm for the distance round the edge.'
          ],
          code: `length = 5
width = 3

area = length * width
perimeter = length + width + length + width

print(f'A {length} cm by {width} cm rectangle:')
for row in range(width):
    print('■ ' * length)
print(f'Area: {width} rows of {length} = {area} cm²')
print(f'Perimeter: {length} + {width} + {length} + {width} = {perimeter} cm')`,
          output: `A 5 cm by 3 cm rectangle:
■ ■ ■ ■ ■
■ ■ ■ ■ ■
■ ■ ■ ■ ■
Area: 3 rows of 5 = 15 cm²
Perimeter: 5 + 3 + 5 + 3 = 16 cm`,
          tryThis: [
            'Make the rectangle 12 by 2, then 6 by 4. Both have an area of 24 cm². Are the perimeters the same?',
            'Make a square by setting `width = length`. What are the area and perimeter of a 7 by 7 square?',
            'Change the perimeter line to `perimeter = 2 * (length + width)`. Why does it give the same answer?'
          ]
        },
        {
          title: 'Same area, different perimeters',
          explain: [
            'The loop tries every whole-number width from 1 to 24. `area % width` is the remainder after dividing: when it is 0, the width fits exactly and gives a whole-number length.',
            '`area // width` divides and keeps the whole number, so `24 // 3` is 8. This is working backwards from an area to a length, as in Lecture 4.',
            '`if width <= length` skips repeats, so 3 by 8 is not listed again after 8 by 3. Each rectangle’s name and perimeter are saved in two lists for the chart.',
            'The bar chart shows the pattern: the long thin rectangle has by far the longest edge, and the one closest to a square has the shortest.'
          ],
          code: `from bedrock import bar, show

area = 24
labels = []
perimeters = []
for width in range(1, area + 1):
    if area % width == 0:          # width fits exactly
        length = area // width
        if width <= length:        # skip repeats like 3 by 8
            p = 2 * (length + width)
            print(f'{length:2} by {width}: perimeter {p} cm')
            labels.append(f'{length} by {width}')
            perimeters.append(p)

bar(labels, perimeters, label='perimeter (cm)')
show(title='Rectangles with an area of 24 cm²', xlabel='rectangle',
     ylabel='perimeter (cm)')`,
          output: `24 by 1: perimeter 50 cm
12 by 2: perimeter 28 cm
 8 by 3: perimeter 22 cm
 6 by 4: perimeter 20 cm`,
          tryThis: [
            'Change `area` to 36. Which rectangle has the smallest perimeter now, and what shape is it?',
            'Try `area = 13`. Why is there only one rectangle?',
            'Print the area as well, using `length * width`, to check that every rectangle really is 24 cm².'
          ]
        },
        {
          title: 'Triangles: halve the rectangle',
          explain: [
            'Each triangle is stored as three numbers in brackets: its base, its height and one sloping side. `for base, height, slope in triangles` takes out one triangle at a time and names its three numbers.',
            '`rectangle = base * height` is the rectangle drawn around the triangle, and the triangle is half of it, so the next line divides by 2.',
            '`wrong` uses the sloping side in place of the height, the classic mistake. It always comes out too big, because a sloping side is longer than the height.'
          ],
          code: `# Each triangle: (base, height, a sloping side), all in cm
triangles = [(6, 4, 5), (10, 7, 8), (12, 9, 15)]

for base, height, slope in triangles:
    rectangle = base * height       # the rectangle drawn round it
    triangle = rectangle / 2        # the triangle is half of it
    wrong = base * slope / 2        # using the sloping side by mistake
    print(f'Base {base}, height {height}:')
    print(f'  rectangle {rectangle} cm², triangle {triangle:g} cm²')
    print(f'  with the sloping side: {wrong:g} cm² (too big)')`,
          output: `Base 6, height 4:
  rectangle 24 cm², triangle 12 cm²
  with the sloping side: 15 cm² (too big)
Base 10, height 7:
  rectangle 70 cm², triangle 35 cm²
  with the sloping side: 40 cm² (too big)
Base 12, height 9:
  rectangle 108 cm², triangle 54 cm²
  with the sloping side: 90 cm² (too big)`,
          tryThis: [
            'Add the triangle `(8, 5, 6)` to the list. Predict its area before you run the code.',
            'Add a line that prints how much too big the wrong answer is, using `wrong - triangle`.',
            'In the last triangle the 12 cm base and the 9 cm height are both sides of the triangle. What kind of triangle must it be? (It is the wildflower meadow from the scenarios.)'
          ]
        }
      ]
    }
  },

  mean: {
    lectures: [
      {
        title: 'Lecture 1: The mean, sharing out fairly',
        summary: 'Find the mean of a set of values and explain it as the equal share each value would get if the total were spread out evenly.',
        blocks: [
          { t: 'p', text: 'An **average** is one number that sums up a whole set of values. There are three common kinds, and each answers a slightly different question. This lecture is about the **mean**, the one most people have in mind when they say “the average”.' },
          { t: 'p', text: 'Imagine four towers of cubes, 3, 7, 2 and 8 cubes tall. Move cubes from the tall towers onto the short ones until every tower is the same height. Nothing is added or lost, so there are still 3 + 7 + 2 + 8 = 20 cubes, now shared equally between 4 towers: each tower is 20 ÷ 4 = 5 cubes tall. That level height is the mean.' },
          { t: 'p', text: 'So the rule is: **mean = total of the values ÷ number of values**. Adding finds the total, and dividing shares it out equally.' },
          { t: 'visual', v: { kind: 'numberline', from: 0, to: 10, step: 1, points: [{ at: 2 }, { at: 3 }, { at: 7 }, { at: 8 }, { at: 5, label: 'mean' }] } },
          { t: 'p', text: 'The number line shows the four towers, 2, 3, 7 and 8, with the mean at 5. The mean is the **balance point**. The two values below it are 3 + 2 = 5 short of it altogether, and the two values above it are 2 + 3 = 5 over it. The shortfalls and the extras always cancel out exactly.' },
          { t: 'example', title: 'Goals per match', question: 'A football team scores 2, 0, 3, 1, 4 and 2 goals in six matches. What is the mean number of goals per match?', steps: [
            'Total: 2 + 0 + 3 + 1 + 4 + 2 = 12 goals.',
            'There are 6 matches. The 0 was still a match, so it still counts as a value.',
            'Mean: 12 ÷ 6 = 2 goals per match.'
          ], answer: '2 goals per match' },
          { t: 'p', text: 'The mean does not have to be one of the values, or even a whole number. If a hockey team scores 1, 3 and 4 goals in three matches, the mean is 8 ÷ 3 ≈ 2.67 goals per match. Nobody scores two-thirds of a goal; the mean is a fair share, not a real match.' },
          { t: 'p', text: 'The most common slip is stopping at the total. 12 goals is what the team scored altogether, not per match. Always ask: have I shared it out yet? A quick sense check helps too, because the mean must lie between the smallest and the largest value.' },
          { t: 'note', text: 'Mean = total ÷ how many values. It always lies between the smallest and the largest value.' },
          { t: 'check', q: 'Find the mean of 4, 7, 7 and 10.', a: 'The total is 4 + 7 + 7 + 10 = 28. There are 4 values, so the mean is 28 ÷ 4 = 7.' },
          { t: 'check', q: 'Five friends have 0, 0, 3, 5 and 12 stickers. What is the mean?', a: 'The total is 0 + 0 + 3 + 5 + 12 = 20. There are 5 friends, including the two with none, so the mean is 20 ÷ 5 = 4 stickers.' }
        ]
      },
      {
        title: 'Lecture 2: The median and the mode',
        summary: 'Find the median of an odd or even number of values and the mode of numbers or categories, and spot when there are two modes or none.',
        blocks: [
          { t: 'p', text: 'The **median** is the middle value once the values are in order, smallest to largest. Half the values are at or below it, and half are at or above it. Sorting first is essential: the middle of a jumbled list tells you nothing.' },
          { t: 'example', title: 'An odd number of values', question: 'In a ruler-drop reaction test, seven pupils’ times were 0.21, 0.18, 0.25, 0.19, 0.30, 0.22 and 0.20 seconds. Find the median.', steps: [
            'Put them in order: 0.18, 0.19, 0.20, 0.21, 0.22, 0.25, 0.30.',
            'There are 7 values. The middle one has 3 values on each side of it, so it is the 4th.',
            'The 4th value is 0.21.'
          ], answer: 'The median is 0.21 seconds' },
          { t: 'p', text: 'With an even number of values there are two in the middle, and the median is **halfway between them**: add the two and divide by 2. For 3, 5, 8, 10, 11, 14 the middle two are 8 and 10, so the median is (8 + 10) ÷ 2 = 9. Like the mean, the median does not have to be one of the values.' },
          { t: 'p', text: 'A handy rule for finding the middle: with n values in order, the median is at position (n + 1) ÷ 2. For 7 values that is position 4. For 6 values it is position 3.5, which means halfway between the 3rd and the 4th.' },
          { t: 'p', text: 'The **mode** is the value that appears most often. In 2, 3, 3, 5, 3, 7, 5 the 3 appears three times, more than any other value, so the mode is 3. A set can have **two modes**: 1, 1, 4, 6, 6 has modes 1 and 6. It can also have **no mode**, if every value appears just once. The mode is the only average that works for things that are not numbers, such as the most common eye colour in a class.' },
          { t: 'example', title: 'The mode of categories', question: 'Ten pupils say how they travel to school: walk, car, bus, walk, bike, walk, car, bus, walk, car. What is the most common way?', steps: [
            'Count each one: walk 4, car 3, bus 2, bike 1. That makes 10, so nobody was missed.',
            'Walking has the biggest count, so it is the mode.',
            'There is no mean or median here: you cannot add “bus” to “bike”, or put them in order of size.'
          ], answer: 'The mode is walking' },
          { t: 'note', text: 'Median: sort first, then take the middle value, or halfway between the middle two. Mode: the most common. “Mode” and “most” both begin with “mo”.' },
          { t: 'check', q: 'Find the median of 12, 4, 9, 15, 7 and 10.', a: 'In order: 4, 7, 9, 10, 12, 15. There are 6 values, so the middle two are the 3rd and 4th, which are 9 and 10. The median is (9 + 10) ÷ 2 = 9.5.' },
          { t: 'check', q: 'What is the mode of 5, 8, 2, 8, 5, 9, 8?', a: '8 appears three times, 5 appears twice and the others once each, so the mode is 8.' }
        ]
      },
      {
        title: 'Lecture 3: Choosing an average, and the range',
        summary: 'Decide which average best describes a set of data, see how one extreme value affects each average, and use the range to describe spread.',
        blocks: [
          { t: 'p', text: 'The three averages often roughly agree, but not always, and when they disagree the choice matters. The key question is: are there any values far away from all the rest? Such a value is called an **outlier**.' },
          { t: 'example', title: 'A day with roadworks', question: 'Sam’s bus journeys to school on five days took 12, 13, 12, 14 and 41 minutes. The 41 was the day of the roadworks. Find the mean, median and mode. Which best describes a typical journey?', steps: [
            'Mean: the total is 12 + 13 + 12 + 14 + 41 = 92, and 92 ÷ 5 = 18.4 minutes.',
            'Median: in order the times are 12, 12, 13, 14, 41. The middle (3rd) value is 13 minutes.',
            'Mode: 12 appears twice, so the mode is 12 minutes.',
            'On four of the five days the journey took 12 to 14 minutes. The mean of 18.4 is longer than every one of those days, because the single 41 drags it up.'
          ], answer: 'Mean 18.4 minutes, median 13 minutes, mode 12 minutes. The median best describes a typical day' },
          { t: 'p', text: 'Why is the mean pulled so far? Every value goes into the total, so one very big value adds a lot. The median only cares which value is in the middle. Change the 41 to 410 and the median is still 13, while the mean leaps to 92.2 minutes. That is why the median is often used for data with a few very large values, such as the populations of the towns in a country.' },
          { t: 'p', text: 'The mean is still the right tool when every value matters equally and there are no wild ones, such as the midday temperatures over a week, or when you need the total back again, because mean × number of values = total. The mode is best for categories, or for the most common size, such as which shoe size to keep most spare wellies in.' },
          { t: 'p', text: 'An average on its own also hides how spread out the data are. The **range** is the largest value minus the smallest. Two pupils both average 7 out of 10 in their weekly spelling tests. One scored 6, 7, 7, 8 and the other 2, 10, 6, 10. The first has a range of 8 − 6 = 2, the second 10 − 2 = 8. Same mean, very different consistency.' },
          { t: 'note', text: 'An outlier pulls the mean towards it but hardly moves the median. Give an average **and** the range to tell the full story.' },
          { t: 'check', q: 'Weekly rainfall over five weeks was 4, 6, 5, 7 and 48 mm. Which average would you use to describe a typical week, and what is the range?', a: 'The 48 is an outlier, so use the median. In order the values are 4, 5, 6, 7, 48, so the median is 6 mm. (The mean is 70 ÷ 5 = 14 mm, more than four of the five weeks.) The range is 48 − 4 = 44 mm.' }
        ]
      },
      {
        title: 'Lecture 4: Working backwards with the mean',
        summary: 'Use total = mean × number of values to find a missing value, predict how a new value changes the mean, and combine the means of two groups.',
        blocks: [
          { t: 'p', text: 'The rule mean = total ÷ number of values can be turned round: **total = mean × number of values**. This is the balance idea from equations again. If 5 values have a mean of 8, they must add up to 5 × 8 = 40, whatever the separate values are.' },
          { t: 'example', title: 'The score she needs', question: 'Priya’s first four quiz scores, each out of 20, have a mean of 15. What must she score in the fifth quiz to raise her mean to 16?', steps: [
            'Total so far: 4 × 15 = 60.',
            'Total needed for a mean of 16 over five quizzes: 5 × 16 = 80.',
            'The fifth score must make up the difference: 80 − 60 = 20.',
            'Check: (60 + 20) ÷ 5 = 80 ÷ 5 = 16. ✓ She needs full marks.'
          ], answer: 'She needs 20 out of 20 in the fifth quiz' },
          { t: 'example', title: 'A missing value', question: 'The mean of five numbers is 9. Four of them are 6, 11, 8 and 12. What is the fifth?', steps: [
            'Total of all five: 5 × 9 = 45.',
            'Total of the four you know: 6 + 11 + 8 + 12 = 37.',
            'The fifth number makes up the rest: 45 − 37 = 8.'
          ], answer: 'The fifth number is 8' },
          { t: 'p', text: 'A new value pulls the mean towards itself. Six plants have a mean height of 30 cm, so their total is 180 cm. Add a seventh plant 37 cm tall: the total becomes 217 cm and the mean is 217 ÷ 7 = 31 cm. The new plant was 7 cm above the old mean, and that extra 7 cm is shared between all 7 plants, raising the mean by 1 cm.' },
          { t: 'p', text: 'Combining two groups is a trap. Class A has 20 pupils with a mean test score of 60, and class B has 30 pupils with a mean of 70. The mean of everyone is **not** (60 + 70) ÷ 2 = 65, because B has more pupils. Go back to totals. A totals 20 × 60 = 1200 and B totals 30 × 70 = 2100, so all 50 pupils total 3300, and the mean is 3300 ÷ 50 = 66.' },
          { t: 'note', text: 'When a mean question feels stuck, turn the means into totals. Totals can be added and subtracted; means cannot.' },
          { t: 'check', q: 'Four pumpkins at a show have a mean mass of 6 kg. A fifth pumpkin of 11 kg joins them. What is the new mean?', a: 'Old total: 4 × 6 = 24 kg. New total: 24 + 11 = 35 kg. New mean: 35 ÷ 5 = 7 kg. The new pumpkin was 5 kg above the old mean, and sharing that 5 kg between 5 pumpkins raises the mean by 1 kg.' },
          { t: 'p', text: 'Averages lead on to bigger ideas. In the normal distribution the mean marks the centre of the bell-shaped curve, and spread is measured more carefully than with the range. In linear regression, the line of best fit always passes through the point made from the mean of the x values and the mean of the y values.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Picking the relay runner',
        field: 'sport',
        setup: 'A school needs one more runner for its 4 × 100 m relay team. Two pupils have each run five timed 100 m trials. Jo ran 13.2, 13.4, 13.1, 13.3 and 13.5 seconds. Alex ran 12.8, 12.9, 15.6, 12.7 and 13.0 seconds, but slipped at the start of the third trial. Who should be picked?',
        steps: [
          'Jo’s mean: the total is 13.2 + 13.4 + 13.1 + 13.3 + 13.5 = 66.5, and 66.5 ÷ 5 = 13.3 s.',
          'Alex’s mean: the total is 12.8 + 12.9 + 15.6 + 12.7 + 13.0 = 67.0, and 67.0 ÷ 5 = 13.4 s. On the mean alone, Jo looks faster.',
          'Medians: Jo’s times in order are 13.1, 13.2, 13.3, 13.4, 13.5, so the median is 13.3 s. Alex’s in order are 12.7, 12.8, 12.9, 13.0, 15.6, so the median is 12.9 s.',
          'Ranges: Jo’s is 13.5 − 13.1 = 0.4 s. Alex’s is 15.6 − 12.7 = 2.9 s, but without the slip it is only 13.0 − 12.7 = 0.3 s.',
          'Leaving out the slipped trial, Alex’s mean is (12.8 + 12.9 + 12.7 + 13.0) ÷ 4 = 51.4 ÷ 4 = 12.85 s.'
        ],
        result: 'Alex is the faster runner. A typical Alex run is about 12.9 s against Jo’s 13.3 s, and in every trial except the slip Alex beat Jo’s best time of 13.1 s. Alex should be picked, with some practice at starts.',
        insight: 'The mean was dragged up by one outlier, 15.6 s, and on its own it would have picked the slower runner. The median ignored the slip, because it only looks at the middle value. When one value has an obvious one-off cause, the median, or the mean with that value left out and the reason written down, tells the truer story.'
      },
      {
        title: 'Timing a pendulum',
        field: 'science',
        setup: 'In a science investigation a group times 10 swings of a pendulum 0.50 m long, and repeats the timing five times. The stopwatch readings are 14.1, 14.3, 14.2, 15.6 and 14.2 seconds. One pupil thinks they may have miscounted the swings on one try. How long does one swing take?',
        steps: [
          'Look for anything odd first. Four readings are between 14.1 and 14.3 s, but 15.6 s is about 1.4 s longer, roughly the time of one extra swing. That fits counting 11 swings instead of 10, so it is left out, and the reason goes in the write-up.',
          'For comparison, the mean of all five: the total is 14.1 + 14.3 + 14.2 + 15.6 + 14.2 = 72.4, and 72.4 ÷ 5 = 14.48 s.',
          'Mean of the four good readings: 14.1 + 14.3 + 14.2 + 14.2 = 56.8, and 56.8 ÷ 4 = 14.2 s for 10 swings.',
          'One swing: 14.2 ÷ 10 = 1.42 s.',
          'Physics predicts that a 0.50 m pendulum swings in about `2π × √(0.50 ÷ 9.81) ≈ 1.42` s, so the result agrees well. With the miscount left in, the answer would have been 1.448 s.'
        ],
        result: 'Each swing takes about 1.42 s, which matches the prediction for a 0.50 m pendulum.',
        insight: 'Scientists repeat readings and take the mean because every timing has small random errors, mostly from reaction time when starting and stopping the watch, and these partly cancel out when averaged. Timing 10 swings at once also makes the error in each single swing 10 times smaller. But averaging only helps with small random errors: a big mistake such as a miscount should be spotted and left out, and reported, not averaged in.'
      },
      {
        title: 'Which welly sizes to keep?',
        field: 'everyday',
        setup: 'A forest school keeps a box of 10 pairs of spare wellies for pupils who forget theirs. The leader asks a class of 30 for their UK shoe sizes. Size 1: 2 pupils. Size 2: 4. Size 3: 7. Size 4: 8. Size 5: 6. Size 6: 3. Which sizes should the box hold?',
        steps: [
          'Mode: size 4 has the most pupils, 8, so the mode is size 4.',
          'Mean: multiply each size by the number of pupils who wear it and add up: 1 × 2 + 2 × 4 + 3 × 7 + 4 × 8 + 5 × 6 + 6 × 3 = 2 + 8 + 21 + 32 + 30 + 18 = 111. Divide by 30 pupils: 111 ÷ 30 = 3.7.',
          'Median: with 30 pupils in order, the middle is halfway between the 15th and the 16th. Sizes 1 to 3 cover 2 + 4 + 7 = 13 pupils, and size 4 covers the 14th to the 21st, so both middle pupils wear size 4. The median is size 4.',
          '10 pairs for 30 pupils is one pair per 3 pupils. Rounding each count ÷ 3: size 4 gets 8 ÷ 3 ≈ 2.7, so 3 pairs; size 3 gets 7 ÷ 3 ≈ 2.3, so 2; size 5 gets 6 ÷ 3 = 2; sizes 1, 2 and 6 get about 0.7, 1.3 and 1, so 1 each. That is 10 pairs in all.'
        ],
        result: 'The box should hold the most of size 4, the mode: 3 pairs of size 4, 2 each of sizes 3 and 5, and 1 each of sizes 1, 2 and 6.',
        insight: 'The mean, 3.7, is not a shoe size anyone wears, and rounding it to 4 only gives the right answer by luck. When the answer must be one of the categories, the mode answers the real question: which one is most common? The mean is the right tool for totals, not for picking sizes.'
      },
      {
        title: 'Steps needed on Sunday',
        field: 'health',
        setup: 'A family sets a goal: a mean of 8000 steps a day over a week, counted by a pedometer. By Saturday evening one of them has recorded 6200, 8400, 7100, 9800, 5600 and 10 300 steps on the first six days. How many steps are needed on Sunday?',
        steps: [
          'Turn the goal into a total: a mean of 8000 over 7 days means 7 × 8000 = 56 000 steps in the week.',
          'Total so far: 6200 + 8400 + 7100 + 9800 + 5600 + 10 300 = 47 400 steps.',
          'Sunday needs the rest: 56 000 − 47 400 = 8600 steps.',
          'Check: (47 400 + 8600) ÷ 7 = 56 000 ÷ 7 = 8000. ✓',
          'The mean of the six days so far is 47 400 ÷ 6 = 7900, just 100 below the goal, yet Sunday needs 600 more than 8000. The 100-step shortfall on each of 6 days, 600 in all, has to be made up on one day.',
          'Brisk walking is roughly 100 steps a minute, so 8600 steps is about 86 minutes of walking spread through the day.'
        ],
        result: 'Sunday needs 8600 steps to bring the mean for the week up to exactly 8000 a day.',
        insight: 'A common mistake is to think Sunday just needs 8000, “the average”. The mean is a fair share of the total, so any shortfall earlier in the week has to be added on. Working with totals instead of means, as in Lecture 4, makes this clear straight away.'
      }
    ],
    python: {
      intro: 'Averages suit a computer perfectly: adding up a long list and dividing takes no time at all. The first example works everything out by hand with loops, so you can see each step. The others use Python’s `statistics` module to show what an outlier does to the mean and the median, and work backwards from a mean to a total.',
      examples: [
        {
          title: 'Mean, median and mode by hand',
          explain: [
            'The first loop adds each value to `total`, which starts at 0, exactly as you would on paper. `len(values)` counts the values, and dividing the total by the count gives the mean.',
            '`sorted(values)` puts the list in order. Python numbers positions from 0, so with 7 values the middle one is at position `7 // 2 = 3`, which is the 4th value.',
            '`values.count(v)` counts how many times `v` appears in the list. The last loop keeps whichever value has the biggest count so far, and that is the mode.',
            'Here the three averages all differ: the mean is 6, the median 5 and the mode 3.'
          ],
          code: `values = [3, 8, 4, 3, 10, 9, 5]

total = 0
for v in values:
    total = total + v           # add each value on
count = len(values)
mean = total / count
print(f'Total {total}, count {count}, mean {total} ÷ {count} = {mean:g}')

ordered = sorted(values)
middle = ordered[count // 2]    # the middle one (count is odd)
print(f'In order: {ordered}, median {middle}')

mode = values[0]
for v in values:
    if values.count(v) > values.count(mode):
        mode = v                # v appears more often: keep it
print(f'Mode {mode}, which appears {values.count(mode)} times')`,
          output: `Total 42, count 7, mean 42 ÷ 7 = 6
In order: [3, 3, 4, 5, 8, 9, 10], median 5
Mode 3, which appears 2 times`,
          tryThis: [
            'Add an eighth value, 6. The median line now gives 6, but the true median is halfway between the 4th and 5th values. Change it to `(ordered[3] + ordered[4]) / 2` and check you get 5.5.',
            'Change the 10 to 100. How much does the mean change, and how much does the median change?',
            'Change the second 3 to 7, so that every value appears once. What does the mode line print, and is it really a mode?'
          ]
        },
        {
          title: 'What one slow journey does',
          explain: [
            '`times` holds five ordinary journeys. The loop adds a sixth journey, `last`, that gets slower each time round: 14, 16, 18 and so on up to 60 minutes.',
            '`times + [last]` makes a new list with the extra value on the end. `mean` and `median` come from Python’s `statistics` module and do the adding, sorting and dividing for you.',
            'The chart shows the mean climbing in a straight line as the last journey gets longer, while the median stays flat at 13. Each extra 2 minutes adds 2 to the total, so it adds 2 ÷ 6 ≈ 0.33 minutes to the mean. This is the outlier effect from Lecture 3.'
          ],
          code: `from statistics import mean, median
from bedrock import plot, show

times = [12, 13, 12, 14, 13]     # five ordinary journeys (minutes)
lasts = []
means = []
medians = []
for last in range(14, 61, 2):    # a sixth journey, slower each time
    data = times + [last]
    lasts.append(last)
    means.append(mean(data))
    medians.append(median(data))

for i in [0, 8, 23]:
    print(f'6th journey {lasts[i]} min: mean {means[i]:.1f}, '
          f'median {medians[i]:g}')

plot(lasts, means, label='mean')
plot(lasts, medians, label='median')
show(title='What one slow journey does', xlabel='6th journey (min)',
     ylabel='average (min)')`,
          output: `6th journey 14 min: mean 13.0, median 13
6th journey 30 min: mean 15.7, median 13
6th journey 60 min: mean 20.7, median 13`,
          tryThis: [
            'Make the extra journey very short instead: change the loop to `range(0, 13, 6)` and the print list to `[0, 1, 2]`. Which way does the mean move now, and does the median move at all?',
            'Print `means[1] - means[0]`. Explain the answer, about 0.33, using total ÷ 6.',
            'Remove one ordinary journey, so `times = [12, 13, 12, 14]`. Does the slow journey now pull the mean up more or less than before? Why?'
          ]
        },
        {
          title: 'Turning a mean into a total',
          explain: [
            'The key line is `goal_total = goal_mean * days`. A mean of 8000 over 7 days means a total of 56 000 steps: total = mean × number of values.',
            '`sum(steps)` adds up the list. The steps still needed are the difference between the two totals.',
            '`steps.append(needed)` adds the missing day to the end of the list, and the last line checks that the mean of all seven days really is 8000.'
          ],
          code: `# Steps on six days, and a goal of a mean of 8000 a day over 7 days
steps = [6200, 8400, 7100, 9800, 5600, 10300]
goal_mean = 8000
days = 7

goal_total = goal_mean * days     # total = mean × number of values
so_far = sum(steps)
needed = goal_total - so_far

print(f'Goal for the week: {goal_mean} × {days} = {goal_total}')
print(f'Steps so far: {so_far} (mean so far {so_far / len(steps):g})')
print(f'Needed on day 7: {goal_total} − {so_far} = {needed}')

steps.append(needed)
print(f'Check: mean of all {days} days = {sum(steps) / days:g}')`,
          output: `Goal for the week: 8000 × 7 = 56000
Steps so far: 47400 (mean so far 7900)
Needed on day 7: 56000 − 47400 = 8600
Check: mean of all 7 days = 8000`,
          tryThis: [
            'Raise the goal to a mean of 9000. How many steps are needed on day 7, and is that realistic for one day?',
            'Use it for Priya’s quizzes from Lecture 4: set `steps = [14, 16, 13, 17]` (mean 15), `goal_mean = 16` and `days = 5`. Do you get 20?',
            'Try a goal mean of 6000. Explain what the negative answer means.'
          ]
        }
      ]
    }
  }
};
