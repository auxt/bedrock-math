import type { TopicDeep } from './types';

// neg, multdec, frac, equiv.
export const DEEP_2: Record<string, TopicDeep> = {
  neg: {
    lectures: [
      {
        title: 'Lecture 1: Numbers below zero',
        summary: 'Place negative numbers on a number line, read them on thermometers and lift panels, and explain what the minus sign tells you.',
        blocks: [
          { t: 'p', text: 'Counting numbers start at 1 and go up for ever. But lots of things in real life go **below** a starting point. On a frosty night the temperature drops below 0 °C. A lift goes down past the ground floor into an underground car park. A diver swims below the surface of the sea. To describe all of these we need **negative numbers**.' },
          { t: 'p', text: 'A negative number is a number less than zero. It is written with a **minus sign** in front: −4 is read “negative four” or “minus four”, and it means 4 steps below zero. Numbers above zero, like 4, are **positive**. You can write +4 to stress that a number is positive, but usually the plus sign is left out. Zero itself is neither positive nor negative: it is the dividing line between them.' },
          { t: 'visual', v: { kind: 'numberline', from: -6, to: 6, step: 1, points: [{ at: -4, label: '−4' }, { at: 4, label: '4' }] } },
          { t: 'p', text: 'The best picture is a **number line** that carries on to the left of zero. Each step to the right is one bigger, and each step to the left is one smaller. The left half is a mirror image of the right half: −4 is exactly as far from zero as 4, just on the other side. Pairs like 4 and −4 are called **opposites**.' },
          { t: 'example', title: 'Reading a thermometer', question: 'A garden thermometer is marked every 1 °C. The liquid stops 3 marks below the 0 mark. What temperature does it show? What would it show if the liquid stopped 3 marks above 0?', steps: [
            'Below zero means negative. The liquid is 3 marks, so 3 degrees, below 0.',
            'So the temperature is −3 °C, read as “minus three degrees Celsius”.',
            '3 marks above zero is the opposite number: +3 °C, usually just written 3 °C.',
            'Both readings are 3 degrees away from the freezing point of water, but on opposite sides of it.'
          ], answer: '−3 °C, or 3 °C if the liquid stopped 3 marks above 0' },
          { t: 'p', text: 'The minus sign is not decoration. It carries the most important information: **which side of zero** the number is on. −3 °C means ice on the puddles; 3 °C means a chilly but unfrozen morning. Leaving the sign off turns one into the other.' },
          { t: 'note', text: 'Zero on a number line is not “nothing”. It is a starting point, like sea level, the ground floor or the freezing point of water, and a negative number tells you how far below that starting point you are.' },
          { t: 'check', q: 'A lift panel shows the floors −2, −1, 0, 1, 2 and 3, where 0 is the ground floor. Which floor is two floors below the ground floor, and which floor is its opposite?', a: 'Floor −2 is two floors below the ground floor. Its opposite is floor 2, two floors above the ground floor.' }
        ]
      },
      {
        title: 'Lecture 2: Which is bigger? Ordering negative numbers',
        summary: 'Compare and order any mix of positive and negative numbers, and use the signs < and > correctly with them.',
        blocks: [
          { t: 'p', text: 'On a number line, numbers always get bigger as you move **right** and smaller as you move **left**. That rule does not change when you cross zero. So −2 is bigger than −5, because −2 is to the right of −5. We write `−2 > −5`, or the other way round, `−5 < −2`.' },
          { t: 'visual', v: { kind: 'numberline', from: -8, to: 2, step: 1, points: [{ at: -5, label: '−5' }, { at: -2, label: '−2' }] } },
          { t: 'p', text: 'This feels odd at first, because 5 is bigger than 2. The trick is to think about what the numbers mean. −5 °C is colder than −2 °C. Being 5 floors underground is deeper than being 2 floors underground. The further below zero you are, the **smaller** the number. A big number after a minus sign means a long way down.' },
          { t: 'p', text: 'It helps to keep two ideas apart. The **distance from zero** of −5 is 5 steps, which is more than the 2 steps of −2. But the size of a number is about its position on the line, not its distance from zero. −5 is further from zero, yet it is the smaller number, because it is further to the left.' },
          { t: 'note', text: 'Further left is smaller, always. Every negative number is smaller than zero, and every positive number is bigger than every negative number.' },
          { t: 'example', title: 'Ordering winter temperatures', question: 'At 7 a.m. five weather stations on a mountain report 2 °C, −6 °C, 0 °C, −1 °C and −9 °C. Put the readings in order from coldest to warmest.', steps: [
            'Coldest means smallest, so start with the number furthest left on the number line.',
            'The negative numbers come first. Among them, the one furthest from zero is furthest left: −9, then −6, then −1.',
            'Zero comes next, because it is bigger than every negative number.',
            'The only positive reading, 2, is the warmest.'
          ], answer: '−9 °C, −6 °C, −1 °C, 0 °C, 2 °C' },
          { t: 'p', text: 'A useful habit with a long list is to sort it into three groups first: negatives, zero and positives. Order the positives as usual. Order the negatives “backwards”: the bigger the number after the minus sign, the smaller its value. Then join the three groups together, negatives first.' },
          { t: 'check', q: 'Put the correct sign, < or >, between each pair: −3 ☐ −7,  −1 ☐ 1,  0 ☐ −4.', a: '−3 > −7, because −3 is further right. −1 < 1, because every negative number is smaller than every positive one. 0 > −4, because zero is bigger than any negative number.' },
          { t: 'check', q: 'Which is bigger, −1 or −100? Explain using a thermometer.', a: '−1 is bigger. −1 °C is just below freezing, while −100 °C is far colder, so it sits much further down the scale.' }
        ]
      },
      {
        title: 'Lecture 3: Moving along the line',
        summary: 'Add and take away across zero by splitting each jump at zero, and find the difference between two temperatures.',
        blocks: [
          { t: 'p', text: 'Adding a positive number moves you **right** along the number line, and taking away a positive number moves you **left**. That is exactly what you already do with whole numbers. Negative numbers simply let the line carry on past zero instead of stopping there.' },
          { t: 'p', text: 'Jumps that cross zero are easiest in two hops. First hop to zero, then carry on with whatever is left of the jump. Zero is a friendly stepping stone, because you always know how far away it is.' },
          { t: 'visual', v: { kind: 'numberline', from: -6, to: 6, step: 1, points: [{ at: -5, label: '−5' }, { at: 3, label: '3' }], jumps: [{ from: -5, to: 0, label: '+ 5' }, { from: 0, to: 3, label: '+ 3' }] } },
          { t: 'example', title: 'Warming up through zero', question: 'The air temperature in a park is −5 °C at dawn. By lunchtime it has risen by 8 degrees. What is the temperature now?', steps: [
            'Warming means moving up, which is to the right: `−5 + 8`.',
            'The first 5 of the 8 degrees take it from −5 up to 0. That is the first hop in the picture.',
            'That leaves 8 − 5 = 3 degrees, from 0 up to 3.'
          ], answer: '3 °C' },
          { t: 'example', title: 'Going down past the ground floor', question: 'A lift is on floor 2. It goes down 5 floors. Which floor does it stop at?', steps: [
            'Going down means taking away: `2 − 5`.',
            'The first 2 floors down take it to floor 0, the ground floor.',
            'That leaves 5 − 2 = 3 more floors down, to floor −3.'
          ], answer: 'Floor −3, three floors below the ground floor' },
          { t: 'p', text: 'The opposite question is just as common: **how far apart** are two numbers? Suppose the overnight low was −6 °C and the afternoon high was 5 °C. How much did it warm up? Count the gap in two parts: from −6 up to 0 is 6 degrees, and from 0 up to 5 is 5 more, so the rise was 6 + 5 = 11 degrees.' },
          { t: 'note', text: 'When two numbers are on the same side of zero, the gap is found by taking away: from −8 up to −3 is 5. When they are on opposite sides, add their distances from zero: from −8 up to 3 is 8 + 3 = 11.' },
          { t: 'p', text: 'Two slips are common. One is to drop the sign and treat −6 as 6, which makes the “rise” from 6 to 5 nonsense. The other is to move the wrong way: adding should always take you towards the bigger numbers on the right.' },
          { t: 'check', q: 'Work out −7 + 4 and 3 − 10. Then find the difference between −7 °C and 3 °C.', a: '−7 + 4 = −3, because 4 steps right from −7 does not reach zero. 3 − 10 = −7: 3 steps reach zero, then 7 more go below it. From −7 up to 3 is 7 + 3 = 10 degrees.' }
        ]
      },
      {
        title: 'Lecture 4: Adding and taking away negative numbers',
        summary: 'Explain why adding a negative number moves you left and taking away a negative number moves you right, and use both in real problems.',
        blocks: [
          { t: 'p', text: 'So far we have added and taken away positive amounts. But what do `5 + (−3)` and `5 − (−3)` mean? The brackets keep the two signs apart. The first sign is the **operation**, add or take away. The second sign belongs to the **number**.' },
          { t: 'p', text: 'Picture a game where you hold score cards, some positive and some negative, and your score is the total of your cards. If you are handed a −3 card, your score goes down by 3, so `5 + (−3) = 2`. **Adding a negative number is the same as taking away a positive one.**' },
          { t: 'p', text: 'Now suppose someone takes a −3 card away from you. You have lost a penalty, so your score goes **up** by 3: `5 − (−3) = 8`. **Taking away a negative number is the same as adding a positive one.** It is not a trick to memorise; it follows from what taking away means.' },
          { t: 'p', text: 'A pattern shows the same thing. Watch the answers as the number taken away drops by 1 each time: `5 − 2 = 3`, `5 − 1 = 4`, `5 − 0 = 5`. Each time we take away 1 less, the answer goes up by 1. Carry the pattern on: `5 − (−1) = 6` and `5 − (−2) = 7`. The pattern only stays steady if taking away a negative adds.' },
          { t: 'example', title: 'A penalty removed', question: 'In a quiz, a team’s score is −2 after losing points for wrong answers. The quizmaster finds a marking mistake and removes one penalty of −4 points. What is the team’s new score?', steps: [
            'Removing a penalty is taking away a negative: `−2 − (−4)`.',
            'Taking away a negative is the same as adding the positive: `−2 + 4`.',
            'Start at −2 and move 4 to the right: 2 steps reach 0, then 2 more.',
            'The new score is 2.'
          ], answer: '2 points' },
          { t: 'p', text: 'Taking away a negative also appears whenever you find a difference across zero. The gap from −6 up to 5 is `5 − (−6) = 5 + 6 = 11`, which matches the two-hop count from the last lecture. That is why “later minus earlier” or “higher minus lower” always gives the gap, even when one of the numbers is negative.' },
          { t: 'note', text: 'Two signs side by side: + (−) moves left, − (−) moves right. Keep the brackets until you are confident, so the two signs never blur into one.' },
          { t: 'p', text: 'These ideas come back again and again. Coordinate grids use negative numbers on both axes, a straight-line graph that slopes downhill has a negative gradient, and solving equations often gives negative answers. At GCSE you will multiply and divide negative numbers too.' },
          { t: 'check', q: 'Work out 4 + (−6), −3 − (−5) and −1 − 6.', a: '4 + (−6) = 4 − 6 = −2. −3 − (−5) = −3 + 5 = 2. −1 − 6 = −7, because taking away a positive moves left.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'A week of frosty nights',
        field: 'nature',
        setup: 'A school in a Highland village runs a weather station. The lowest temperature on each night of one January week was: Monday −3 °C, Tuesday −7 °C, Wednesday 1 °C, Thursday −11 °C, Friday −4 °C, Saturday 0 °C and Sunday −2 °C. The class wants the coldest and mildest nights, the range, and the biggest change from one night to the next.',
        steps: [
          'In number-line order the readings are −11, −7, −4, −3, −2, 0, 1. The coldest night was Thursday at −11 °C and the mildest was Wednesday at 1 °C.',
          'The range is the gap from the lowest reading to the highest. From −11 up to 0 is 11 degrees, and from 0 up to 1 is 1 more, so the range is 12 degrees. As one calculation, `1 − (−11) = 1 + 11 = 12`.',
          'Night-to-night changes: Monday to Tuesday, −3 to −7, is a fall of 4. Tuesday to Wednesday, −7 to 1, is a rise of 7 + 1 = 8. Wednesday to Thursday, 1 to −11, is a fall of 1 + 11 = 12.',
          'Thursday to Friday, −11 to −4, is a rise of 7. Friday to Saturday, −4 to 0, is a rise of 4. Saturday to Sunday, 0 to −2, is a fall of 2.',
          'The biggest change was the fall of 12 degrees from Wednesday to Thursday, and it crossed zero.',
          'Five nights were below freezing (Monday, Tuesday, Thursday, Friday and Sunday), one was exactly at freezing point and one was above it.'
        ],
        result: 'Thursday was the coldest night at −11 °C and Wednesday the mildest at 1 °C. The range was 12 degrees, and the sharpest swing was the 12-degree drop from Wednesday to Thursday.',
        insight: 'If you ignore the minus sign, the drop from 1 °C to −11 °C looks like a change of only 10 degrees (from 1 to 11), and in the wrong direction. A change that crosses zero is always the two distances from zero added together. Big drops through freezing point are when wet roads turn icy.'
      },
      {
        title: 'Goal difference decides the league',
        field: 'sport',
        setup: 'At the end of a junior football season, three teams finish level on 21 points. The league separates them by **goal difference**: goals scored minus goals let in. Rovers scored 28 and let in 31. United scored 25 and let in 22. Athletic scored 19 and let in 24.',
        steps: [
          'Rovers: `28 − 31`. Taking 31 away from 28: the first 28 steps reach 0, and 3 more go below it. Goal difference −3.',
          'United: `25 − 22 = 3`. Goal difference +3.',
          'Athletic: `19 − 24`. The first 19 steps reach 0, and 5 more go below it. Goal difference −5.',
          'Order from biggest to smallest. +3 is the biggest. Then −3, because −3 is to the right of −5 on the number line. Then −5.',
          'The gap between top and bottom of the three is from −5 up to 3: 5 + 3 = 8 goals, or `3 − (−5) = 8`.',
          'To draw level with Rovers on goal difference, Athletic needed to move from −5 to −3, which takes 2 more goals scored (or 2 fewer let in). A third goal would have lifted them above Rovers.'
        ],
        result: 'United finish top of the three with +3, Rovers second with −3 and Athletic third with −5. Athletic were just 3 goals short of overtaking Rovers.',
        insight: 'A team on −3 is ahead of a team on −5, even though 5 is the bigger number: letting in 3 more goals than you score is better than letting in 5 more. Reading −3 and −5 as plain 3 and 5 would put Athletic above Rovers, the wrong way round. A goal difference of zero means a team scored exactly as many goals as it let in.'
      },
      {
        title: 'Riding the lift in a tall building',
        field: 'everyday',
        setup: 'A building has floors from −3, the lowest level of its underground car park, up to 12. Floor 0 is the ground floor. One morning the lift goes from floor 0 up to 9, down to −3, up to 4, down to −1, then up to 12. The engineer who looks after it wants the change for each trip and the total number of floors travelled, because the motor is checked after a set number of floors.',
        steps: [
          'Write each trip as a change, with up as positive and down as negative. 0 to 9 is +9. 9 to −3 is 9 floors down to 0 and then 3 more, so −12.',
          '−3 to 4 is 3 floors up to 0 and then 4 more, so +7. 4 to −1 is 4 floors down to 0 and then 1 more, so −5. −1 to 12 is 1 floor up to 0 and then 12 more, so +13.',
          'Check the changes against where the lift ended: 9 − 12 + 7 − 5 + 13 = 12. Starting at floor 0 and adding all the changes lands on floor 12, which is right.',
          'The motor does not care about direction, so for distance travelled use the size of each change without its sign: 9 + 12 + 7 + 5 + 13 = 46 floors.',
          'If each floor is about 3.5 m high, the lift travelled about 46 × 3.5 = 161 m, even though it ended only 12 × 3.5 = 42 m above where it started.'
        ],
        result: 'The changes were +9, −12, +7, −5 and +13. The lift ended 12 floors up from where it started, but it travelled 46 floors, about 161 m, to get there.',
        insight: 'There are two different questions here. “Where did it end up?” uses the signs, so the downward trips cancel out some of the upward ones. “How far did it go?” ignores the signs. Mixing them up is a classic mistake: adding the signed changes would suggest the lift moved only 12 floors all morning.'
      },
      {
        title: 'Countdown to a model rocket launch',
        field: 'science',
        setup: 'A school rocket club times everything from the moment of lift-off, which is time 0. Events before lift-off get negative times. The checklist reads: safety check at −120 s, launch area cleared at −45 s, countdown starts at −10 s, lift-off at 0 s, motor burns out at 2 s, highest point at 6 s, parachute opens at 7 s and landing at 38 s.',
        steps: [
          'From the safety check to lift-off: from −120 up to 0 is 120 s, which is 2 minutes.',
          'From clearing the launch area to the parachute opening: from −45 up to 0 is 45 s and from 0 up to 7 is 7 s, so 45 + 7 = 52 s. As one calculation, `7 − (−45) = 7 + 45 = 52`.',
          'The flight itself, from lift-off to landing, lasts 38 − 0 = 38 s. The rocket coasts upwards from burnout to its highest point for 6 − 2 = 4 s.',
          'A camera records for 90 s. If it is started at −40 s, it stops at −40 + 90 = 50 s. That is after the landing at 38 s, so it catches the whole flight.',
          'The whole operation, from safety check to landing, takes `38 − (−120) = 38 + 120 = 158` s, which is 2 minutes 38 seconds.'
        ],
        result: 'The safety check is 2 minutes before lift-off, the parachute opens 52 s after the launch area is cleared, a camera started at −40 s catches the landing, and the whole launch takes 158 s.',
        insight: 'Putting lift-off at 0 makes the most important moment the starting point, with negative times before it. The time between two events is always later time minus earlier time, and when the earlier time is negative, taking it away adds. Forgetting the sign of −120 would give 38 − 120 = −82, a negative length of time, which is a sure sign that something has gone wrong.'
      }
    ],
    python: {
      intro: 'Python handles negative numbers exactly like the number line: `+` moves right, `-` moves left, and a minus sign in front of a number makes it negative. These examples follow a lift up and down through zero, summarise a week of frosty temperatures and draw them, and test the rule for taking away a negative number.',
      examples: [
        {
          title: 'Follow the lift along the number line',
          explain: [
            '`floor` holds where the lift is now, and starts at 0, the ground floor. `moves` is a list of changes: positive numbers mean up and negative numbers mean down.',
            'The `for` loop takes each move in turn. `floor + move` adds a signed number, so adding `-12` moves 12 floors down, straight past zero if it needs to.',
            'In the f-string, `:+4` always prints the sign, so ups and downs are easy to see, and `:>3` lines the floor numbers up in a column.',
            '`abs(move)` is the size of the move without its sign, which is its distance from zero. Adding these up in `travelled` counts how far the lift went, whichever way it was going.'
          ],
          code: `floor = 0
moves = [9, -12, 7, -5, 13]
travelled = 0

for move in moves:
    new_floor = floor + move
    print(f'floor {floor:>3} {move:+4}  ->  floor {new_floor:>3}')
    travelled = travelled + abs(move)
    floor = new_floor

print('Final floor:', floor)
print('Floors travelled:', travelled)`,
          output: `floor   0   +9  ->  floor   9
floor   9  -12  ->  floor  -3
floor  -3   +7  ->  floor   4
floor   4   -5  ->  floor  -1
floor  -1  +13  ->  floor  12
Final floor: 12
Floors travelled: 46`,
          tryThis: [
            'Add a move of `-15` to the end of the list. Which floor would that be, and does this building have it?',
            'Print `sum(moves)` and compare it with the final floor. Why are they the same number?',
            'Start the lift on floor `-3` instead of 0 and predict the final floor before you run it.'
          ]
        },
        {
          title: 'A week of frosty nights',
          explain: [
            '`temps` holds the seven night-time lows. `min` finds the smallest, which is the one furthest left on the number line, and `max` finds the biggest.',
            'The range is `mildest - coldest`. Taking away a negative number adds, so `1 - (-11)` gives 12.',
            'The first loop counts nights below freezing: `t < 0` is true only for negative numbers. The second loop works out each night minus the night before, and `:+` prints a plus sign for a rise.',
            '`plot` draws the temperatures as a line, and a second `plot` of seven zeros draws the freezing point, so you can see which nights dipped below it.'
          ],
          code: `from bedrock import plot, show

days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
temps = [-3, -7, 1, -11, -4, 0, -2]

coldest = min(temps)
mildest = max(temps)
print('Coldest night:', coldest, '°C')
print('Mildest night:', mildest, '°C')
print('Range:', mildest - coldest, 'degrees')

below = 0
for t in temps:
    if t < 0:
        below = below + 1
print('Nights below freezing:', below)

for i in range(1, 7):
    change = temps[i] - temps[i - 1]
    print(f'{days[i - 1]} to {days[i]}: {change:+} degrees')

xs = [1, 2, 3, 4, 5, 6, 7]
plot(xs, temps, label='night-time low')
plot(xs, [0, 0, 0, 0, 0, 0, 0], label='freezing point')
show(title='A frosty week', xlabel='day (1 = Monday)', ylabel='°C')`,
          output: `Coldest night: -11 °C
Mildest night: 1 °C
Range: 12 degrees
Nights below freezing: 5
Mon to Tue: -4 degrees
Tue to Wed: +8 degrees
Wed to Thu: -12 degrees
Thu to Fri: +7 degrees
Fri to Sat: +4 degrees
Sat to Sun: -2 degrees`,
          tryThis: [
            'Change Saturday to `-15` and predict the new range and the new biggest change before you run it.',
            'Count the nights that were at or above freezing by changing `t < 0` to `t >= 0`.',
            'Work out the mean temperature with `sum(temps) / 7`. Is it above or below zero?'
          ]
        },
        {
          title: 'Why taking away a negative adds',
          explain: [
            '`range(3, -4, -1)` counts down from 3 to −3, one step at a time, so `b` takes the values 3, 2, 1, 0, −1, −2, −3.',
            'The `if` puts brackets round negative numbers, so `5 - (-1)` is printed clearly instead of the confusing `5 - -1`.',
            'Each line prints `a - b` and `a + b`. Read down the columns: as `b` drops by 1, `a - b` goes up by 1 and `a + b` goes down by 1, even after `b` becomes negative.'
          ],
          code: `a = 5
for b in range(3, -4, -1):
    if b < 0:
        shown = '(' + str(b) + ')'
    else:
        shown = str(b)
    print(f'{a} - {shown:>4} = {a - b:<4} {a} + {shown:>4} = {a + b}')`,
          output: `5 -    3 = 2    5 +    3 = 8
5 -    2 = 3    5 +    2 = 7
5 -    1 = 4    5 +    1 = 6
5 -    0 = 5    5 +    0 = 5
5 - (-1) = 6    5 + (-1) = 4
5 - (-2) = 7    5 + (-2) = 3
5 - (-3) = 8    5 + (-3) = 2`,
          tryThis: [
            'Change `a` to `-2` and check the quiz example from Lecture 4: what is `-2 - (-4)`?',
            'Make the loop go further, down to −6, by changing `-4` to `-7`. Does the pattern keep going?',
            'Compare the rows for `5 - (-3)` and `5 + 3`. What do you notice, and why?'
          ]
        }
      ]
    }
  },

  multdec: {
    lectures: [
      {
        title: 'Lecture 1: Bigger, the same or smaller?',
        summary: 'Predict whether a multiplication will make a number bigger or smaller, just by asking whether the multiplier is more or less than 1.',
        blocks: [
          { t: 'p', text: 'Ever since you learned your tables, multiplying has made things bigger: 6 × 4 = 24 and 12 × 3 = 36. So it is tempting to believe that multiplying **always** makes a number bigger. It does not, and the reason is hiding in what the × sign means.' },
          { t: 'p', text: '`12 × 3` means 3 lots of 12. `12 × 2` means 2 lots of 12. `12 × 1` means 1 lot of 12, which is just 12. So what is `12 × 0.5`? It is **half a lot** of 12. You do not even get one whole lot, so the answer must be less than 12: half of 12 is 6.' },
          { t: 'visual', v: { kind: 'bars', rows: [{ parts: 1, shaded: 1, label: '12 × 1 = 12' }, { parts: 2, shaded: 1, label: '12 × 0.5 = 6' }, { parts: 4, shaded: 1, label: '12 × 0.25 = 3' }, { parts: 10, shaded: 1, label: '12 × 0.1 = 1.2' }] } },
          { t: 'p', text: 'Each bar in the picture stands for the whole 12, and the shaded part shows the answer. Read the pattern down the page: `12 × 1 = 12`, `12 × 0.5 = 6`, `12 × 0.25 = 3`, `12 × 0.1 = 1.2`. As the multiplier shrinks, so does the answer. The number 1 is the tipping point: it is the one multiplier that changes nothing.' },
          { t: 'note', text: 'Multiplier more than 1: the answer is bigger. Multiplier exactly 1: the answer is the same. Multiplier between 0 and 1: the answer is smaller. Multiplier 0: the answer is 0.' },
          { t: 'example', title: 'Predict before you calculate', question: 'Without working them out, say whether each answer is bigger or smaller than 40: 40 × 1.5, 40 × 0.9 and 40 × 0.05. Then work each one out.', steps: [
            '1.5 is more than 1, so 40 × 1.5 is bigger than 40. It is one lot of 40 and half a lot more: 40 + 20 = 60.',
            '0.9 is less than 1, so 40 × 0.9 is smaller than 40, but only a little, because 0.9 is close to 1. It is 9 tenths of 40: one tenth is 4, so nine tenths is 36.',
            '0.05 is much less than 1, so 40 × 0.05 is much smaller. It is 5 hundredths of 40: one hundredth is 0.4, so five hundredths is 2.',
            'All three match the predictions: 60 is bigger than 40, and 36 and 2 are smaller.'
          ], answer: '40 × 1.5 = 60 (bigger), 40 × 0.9 = 36 (a little smaller) and 40 × 0.05 = 2 (much smaller)' },
          { t: 'p', text: 'Notice that **how close** the multiplier is to 1 tells you how much the number changes. × 0.9 keeps nearly all of it; × 0.05 keeps only a small scrap. You can think of the multiplier as a dial that stretches or shrinks whatever it acts on. Making amounts bigger or smaller like this is called **scaling**.' },
          { t: 'check', q: 'Sam says “7 × 0.6 must be more than 7, because multiplying makes things bigger.” Is Sam right? What is the answer?', a: 'No. 0.6 is less than 1, so 7 × 0.6 is less than 7. It is 6 tenths of 7: one tenth of 7 is 0.7, so six tenths is 6 × 0.7 = 4.2.' }
        ]
      },
      {
        title: 'Lecture 2: Tenths and hundredths as multipliers',
        summary: 'Multiply any number by 0.1 and 0.01, and by decimals such as 0.3 or 0.06, using place value.',
        blocks: [
          { t: 'p', text: 'The most useful multiplier below 1 is 0.1, one tenth. `× 0.1` means “one tenth of”, and finding one tenth means splitting into 10 equal parts. So **multiplying by 0.1 is the same as dividing by 10**: every digit moves one place to the right. 350 × 0.1 = 35, and 4.2 × 0.1 = 0.42.' },
          { t: 'p', text: 'In the same way, 0.01 is one hundredth, so **multiplying by 0.01 is the same as dividing by 100**: every digit moves two places to the right. 350 × 0.01 = 3.5. You met these digit moves when you studied place value. Now you can see them as multiplications too.' },
          { t: 'p', text: 'Other decimal multipliers are built from these two. 0.3 is 3 tenths, so `× 0.3` means “find one tenth, then take 3 of them”. 0.06 is 6 hundredths, so `× 0.06` means “find one hundredth, then take 6 of them”.' },
          { t: 'example', title: 'Three tenths of a bike ride', question: 'A cycle route is 70 km long. A family has ridden 0.3 of it. How far have they ridden?', steps: [
            '0.3 of the route means 70 × 0.3.',
            'One tenth of 70 is 70 ÷ 10 = 7.',
            'Three tenths is 3 lots of that: 3 × 7 = 21.',
            'Check: 0.3 is less than 1, so the answer should be less than 70. It is, and 21 is a little under a third of 70, which fits because 0.3 is a little under a third.'
          ], answer: '21 km' },
          { t: 'example', title: 'Hundredths of a big number', question: 'Work out 2400 × 0.06.', steps: [
            '0.06 is 6 hundredths.',
            'One hundredth of 2400 is 2400 ÷ 100 = 24.',
            'Six hundredths is 6 × 24 = 144.'
          ], answer: '2400 × 0.06 = 144' },
          { t: 'p', text: 'Here is another way to see it. `70 × 0.3` is the same as `70 × 3 ÷ 10`, because 0.3 is 3 ÷ 10. Work out 70 × 3 = 210, then divide by 10 to get 21. Multiplying by the digits and then moving the digits by the right number of places always works.' },
          { t: 'note', text: 'To multiply by a decimal below 1, multiply by its digits as if it were a whole number, then divide by 10 for every decimal place it has. × 0.3 is × 3 ÷ 10. × 0.06 is × 6 ÷ 100.' },
          { t: 'p', text: 'Watch out for moving the digits the wrong way. 350 × 0.1 is not 3500: that would be multiplying by 10. The quick check is always the same question: is the multiplier more or less than 1?' },
          { t: 'check', q: 'Work out 90 × 0.4 and 500 × 0.03.', a: '90 × 0.4: one tenth of 90 is 9, so four tenths is 36. 500 × 0.03: one hundredth of 500 is 5, so three hundredths is 15.' }
        ]
      },
      {
        title: 'Lecture 3: When both numbers are below 1',
        summary: 'Multiply a decimal by a decimal, explain where the decimal point goes, and check the answer with an estimate.',
        blocks: [
          { t: 'p', text: 'What is `0.4 × 0.2`? Using “lots of”, it means 0.2 lots of 0.4: two tenths of four tenths. It must be smaller than 0.4, because 0.2 is less than 1. In fact it is smaller than **both** numbers.' },
          { t: 'p', text: 'A picture makes it clear. Take a square 1 unit long and 1 unit wide and split it into a 10 by 10 grid, so each small square is one hundredth of the whole. A rectangle 0.4 long and 0.2 wide covers 4 columns and 2 rows of small squares, which is 4 × 2 = 8 small squares. That is 8 hundredths, so `0.4 × 0.2 = 0.08`.' },
          { t: 'visual', v: { kind: 'blocks', groups: [{ count: 8, label: '0.4 × 0.2 = 8 hundredths', tone: 'brand' }, { count: 92, label: 'the rest of the whole square', tone: 'fog' }] } },
          { t: 'p', text: 'The grid above shows the whole square as 100 hundredths, with the 8 that the rectangle covers coloured in. There is a quicker way that always works. Ignore the points and multiply the digits: 4 × 2 = 8. Then put the places back. 0.4 is 4 ÷ 10 and 0.2 is 2 ÷ 10, so the answer must be divided by 10 and then by 10 again, which is ÷ 100: 8 ÷ 100 = 0.08. One decimal place in each number makes **two decimal places** in the answer.' },
          { t: 'example', title: 'Digits first, then places', question: 'Work out 0.6 × 0.07 and 1.5 × 0.3.', steps: [
            '0.6 × 0.07: multiply the digits, 6 × 7 = 42.',
            'There is one decimal place in 0.6 and two in 0.07, so three in all: divide by 1000. 42 ÷ 1000 = 0.042.',
            '1.5 × 0.3: multiply the digits, 15 × 3 = 45.',
            'There is one decimal place in 1.5 and one in 0.3, so two in all: 45 ÷ 100 = 0.45.',
            'Estimate to check: 0.3 is a little under a third, and a third of 1.5 is 0.5, so the answer should be a little under 0.5. 0.45 fits.'
          ], answer: '0.6 × 0.07 = 0.042 and 1.5 × 0.3 = 0.45' },
          { t: 'note', text: 'Count the decimal places in the question and give the answer the same number of places. If the digit answer ends in zero, place the point first and tidy up afterwards: 0.5 × 0.4 → 5 × 4 = 20 → 20 ÷ 100 = 0.20, which is 0.2.' },
          { t: 'p', text: 'A common mistake is to write `0.4 × 0.2 = 0.8`, keeping only one decimal place, as you would when adding. But 0.8 is bigger than both numbers, and multiplying by 0.2 should shrink 0.4. The estimate catches it straight away: 0.2 is a fifth, and a fifth of 0.4 is much less than 0.4.' },
          { t: 'check', q: 'Work out 0.3 × 0.3, and explain why the answer is smaller than 0.3.', a: '3 × 3 = 9, and two decimal places make it 0.09. It is smaller because 0.3 × 0.3 means three tenths of 0.3, and taking only part of something leaves less than you started with.' }
        ]
      },
      {
        title: 'Lecture 4: Scaling down, again and again',
        summary: 'Use multipliers below 1 to scale pictures, recipes and bounce heights, including scaling more than once.',
        blocks: [
          { t: 'p', text: 'Multiplying every measurement by the same number is called **scaling**, and the number is the **scale factor**. A scale factor bigger than 1 enlarges. A scale factor between 0 and 1 shrinks, and it shrinks every part in the same way, so a picture keeps its shape and a recipe keeps its balance.' },
          { t: 'example', title: 'Shrinking a picture', question: 'A drawing is 15 cm wide and 10 cm tall. It is reduced by a scale factor of 0.6 to fit in a project book. What are its new measurements?', steps: [
            'Multiply each length by 0.6, which is 6 tenths.',
            'Width: one tenth of 15 is 1.5, so six tenths is 6 × 1.5 = 9 cm.',
            'Height: one tenth of 10 is 1, so six tenths is 6 cm.',
            'Check the shape: the old width was 1.5 times the height (15 ÷ 10 = 1.5), and the new width still is (9 ÷ 6 = 1.5). The picture is smaller but not squashed.'
          ], answer: '9 cm wide and 6 cm tall' },
          { t: 'p', text: 'What happens if you scale twice? Halve a recipe, then halve it again. That is × 0.5 and then × 0.5, which is the same as multiplying once by `0.5 × 0.5 = 0.25`, a quarter. Two scalings combine by **multiplying** their scale factors, not by adding them.' },
          { t: 'p', text: 'A bouncing ball shows repeated scaling. Many balls bounce back to roughly the same fraction of the height they fell from. If a ball reaches 0.6 of its drop height each time and is dropped from 2 m, the bounces reach 2 × 0.6 = 1.2 m, then 1.2 × 0.6 = 0.72 m, then 0.72 × 0.6 = 0.432 m. Each bounce is smaller than the last. In this simple model the heights never reach exactly zero, but they soon get too small to see.' },
          { t: 'example', title: 'Three bounces in one go', question: 'For the ball above, what single multiplier takes the drop height straight to the height of the third bounce?', steps: [
            'Each bounce multiplies by 0.6, so three bounces multiply by 0.6 three times.',
            '0.6 × 0.6 = 0.36 (6 × 6 = 36, with two decimal places).',
            '0.36 × 0.6 = 0.216 (36 × 6 = 216, with three decimal places).',
            'Check: 2 × 0.216 = 0.432 m, which matches the third bounce.'
          ], answer: 'The single multiplier is 0.216' },
          { t: 'note', text: 'Scaling twice means multiplying the scale factors: × 0.5 then × 0.5 is × 0.25. Adding them would give × 1, which changes nothing, and that is the adding-instead-of-multiplying mistake in disguise.' },
          { t: 'p', text: 'Multipliers below 1 run through the topics ahead. **Percentages** use them: 20% of an amount is the amount × 0.2. **Percentage change** uses them: a fall of 15% is × 0.85. **Standard form** uses tiny ones, like × 0.001, for very small measurements. Each time, ask first: is the multiplier more or less than 1?' },
          { t: 'check', q: 'A recipe is scaled by 0.5 and then by 0.8. What single scale factor is that, and how much flour does the scaled recipe use if the original needs 500 g?', a: '0.5 × 0.8 = 0.4 (5 × 8 = 40, and two decimal places give 0.40). 500 g × 0.4: one tenth of 500 g is 50 g, so four tenths is 200 g.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Ten bread rolls down to four',
        field: 'cooking',
        setup: 'A bread roll recipe makes 10 rolls from 500 g of strong flour, 320 ml of warm water, 10 g of salt and 7 g of dried yeast. Only 4 rolls are wanted, so every amount has to be scaled down. The kitchen scales read to the nearest gram.',
        steps: [
          'The scale factor is the new number of rolls divided by the old: 4 ÷ 10 = 0.4. Because 0.4 is less than 1, every amount should get smaller.',
          'Flour: 500 × 0.4. One tenth of 500 is 50, so four tenths is 4 × 50 = 200 g.',
          'Water: 320 × 0.4. One tenth of 320 is 32, so four tenths is 4 × 32 = 128 ml.',
          'Salt: 10 × 0.4. One tenth of 10 is 1, so four tenths is 4 g.',
          'Yeast: 7 × 0.4. One tenth of 7 is 0.7, so four tenths is 4 × 0.7 = 2.8 g. The scales cannot show 2.8 g, so use 3 g, the nearest gram.',
          'Check one amount another way: each roll uses 500 ÷ 10 = 50 g of flour, so 4 rolls use 4 × 50 = 200 g. It matches.'
        ],
        result: '200 g of flour, 128 ml of water, 4 g of salt and about 3 g of yeast make 4 rolls, each the same size as in the original recipe.',
        insight: 'Someone who believes multiplying always makes bigger might “correct” 500 × 0.4 to 2000 g, four times the original amount and ten times what is needed. Another tempting mistake is to take 6 away from every amount, because 10 − 6 = 4. That leaves 494 g of flour, almost enough for all 10 rolls, but only 1 g of yeast, so the dough would hardly rise. Scaling multiplies every amount by the same factor, which is what keeps the recipe in balance.'
      },
      {
        title: 'Fitting a poster into a portfolio',
        field: 'art',
        setup: 'A student paints a poster 60 cm wide and 40 cm tall for an art project. A photo of it has to go into a portfolio book with pages 30 cm wide and 21 cm tall. The printer can scale the picture by any factor, and every length is multiplied by the same factor so the picture is not stretched.',
        steps: [
          'The poster must shrink, so the scale factor is below 1. Try 0.7 first: the width becomes 60 × 0.7 = 42 cm and the height 40 × 0.7 = 28 cm. 42 cm is wider than the 30 cm page, so 0.7 is not small enough.',
          'Find the factor that makes the width fit exactly: 60 × ☐ = 30, so the factor is 30 ÷ 60 = 0.5. The height becomes 40 × 0.5 = 20 cm, which fits inside 21 cm with 1 cm to spare.',
          'Check the height is not the tighter limit: making 40 cm fit into 21 cm needs a factor of 21 ÷ 40 = 0.525, which is bigger than 0.5. So the width is the real limit, and 0.5 is the largest factor that fits both ways.',
          'Now compare areas. The poster covers 60 × 40 = 2400 cm². The print covers 30 × 20 = 600 cm².',
          '600 ÷ 2400 = 0.25. The lengths were multiplied by 0.5, but the area was multiplied by 0.5 × 0.5 = 0.25, because the width and the height both shrank.'
        ],
        result: 'A scale factor of 0.5 gives a print 30 cm wide and 20 cm tall that fits the page. It has half the width and half the height of the poster, but only a quarter of its area.',
        insight: 'Multiplying by a number below 1 twice shrinks even more: half of a half is a quarter. This is why a picture reduced by a scale factor of 0.7 looks much smaller than you might expect: its area is multiplied by 0.7 × 0.7 = 0.49, so less than half of the original area is left. Area always scales by the length factor multiplied by itself.'
      },
      {
        title: 'How high does the ball bounce?',
        field: 'science',
        setup: 'In a science lesson, a class drops a rubber ball from 2 m onto a hard floor and films it against a metre stick. They find that each bounce reaches about 0.7 of the height the ball fell from. They want to predict the first five bounce heights and find the first bounce that is lower than 0.5 m.',
        steps: [
          'Bounce 1: 2 × 0.7. Seven tenths of 2 is 1.4, so 1.4 m.',
          'Bounce 2: 1.4 × 0.7. Multiply the digits, 14 × 7 = 98, then give two decimal places: 0.98 m.',
          'Bounce 3: 0.98 × 0.7. 98 × 7 = 686, with three decimal places: 0.686 m, about 0.69 m.',
          'Bounce 4: 0.686 × 0.7. 686 × 7 = 4802, with four decimal places: 0.4802 m, about 0.48 m. This is the first bounce below 0.5 m.',
          'Bounce 5: 0.4802 × 0.7 = 0.33614 m, about 0.34 m.',
          'One multiplier for four bounces: 0.7 × 0.7 × 0.7 × 0.7 = 0.2401, and 2 × 0.2401 = 0.4802 m, the same as bounce 4.'
        ],
        result: 'The ball should reach about 1.4 m, 0.98 m, 0.69 m, 0.48 m and 0.34 m. The fourth bounce is the first below half a metre.',
        insight: 'Each bounce loses 0.3 of the height before it, so the losses shrink as the ball gets lower: 0.6 m, then 0.42 m, then about 0.29 m. If you wrongly took 0.6 m off every time, the third bounce would be only 0.2 m and the fourth would be below the floor. Repeated multiplying by a number below 1 shrinks things quickly at first and then more and more gently. The 0.7 is a measured average, so predictions for later bounces are less reliable.'
      },
      {
        title: 'Shortening a guitar string',
        field: 'music',
        setup: 'On a guitar, the part of a string that vibrates runs from the nut to the bridge. On this guitar it is 64 cm long. Pressing the string down behind a fret makes the vibrating part shorter, and a shorter string plays a higher note. Musicians have known for more than 2000 years that some simple multipliers give notes that sound good together.',
        steps: [
          '× 0.5: half the length, 64 × 0.5 = 32 cm. This plays the same note one **octave** higher. On a guitar it is the 12th fret, exactly halfway along the string.',
          '× 0.75: three quarters of the length. One quarter of 64 is 16, so three quarters is 3 × 16 = 48 cm. This note is a **fourth** higher, and it is very close to the 5th fret, which leaves about 47.9 cm.',
          '× 0.8: one tenth of 64 is 6.4, so eight tenths is 8 × 6.4 = 51.2 cm. This is close to a **major third** higher, near the 4th fret, which leaves about 50.8 cm.',
          'Two octaves up: halve and halve again, 64 × 0.5 × 0.5 = 64 × 0.25 = 16 cm. That is the 24th fret, which only some guitars have.',
          'Every multiplier here is below 1, so every vibrating length is shorter than 64 cm and every note is higher than the open string.'
        ],
        result: 'Multiplying the 64 cm string by 0.5, 0.75 and 0.8 gives 32 cm, 48 cm and 51.2 cm: an octave, a fourth and roughly a major third above the open string.',
        insight: 'The smaller the multiplier, the shorter the string and the higher the note. Combining two steps means multiplying the multipliers: up an octave (× 0.5) and then a fourth (× 0.75) is × 0.375, and 64 × 0.375 = 24 cm. Adding 0.5 and 0.75 instead would give 1.25, a longer string and a lower note, which is the wrong direction entirely.'
      }
    ],
    python: {
      intro: 'Python makes it easy to test the big idea of this topic: multiply the same number by lots of different multipliers and watch what happens to the answer. These examples sort answers into bigger, the same or smaller, multiply decimals the digits-first way, and follow a bouncing ball as it is scaled by 0.7 again and again.',
      examples: [
        {
          title: 'Bigger, the same or smaller?',
          explain: [
            '`start` is the number being multiplied and `multipliers` is a list running from 2 down to 0.1. The loop takes each multiplier `m` in turn and works out `start * m`.',
            'The `if`, `elif` and `else` lines ask the key question: is the multiplier more than 1, exactly 1 or less than 1? That alone decides whether the answer is bigger, the same or smaller.',
            'In the f-string, `:<4` pads the multiplier to line the columns up, and `:<4g` prints the answer without a pointless `.0` on the end.',
            '`plot` draws the answers against the multipliers as a straight line through 0, and `scatter` marks the point where the multiplier is 1 and nothing changes.'
          ],
          code: `from bedrock import plot, scatter, show

start = 12
multipliers = [2, 1.5, 1, 0.75, 0.5, 0.25, 0.1]
answers = []

for m in multipliers:
    answer = start * m
    answers.append(answer)
    if m > 1:
        verdict = 'bigger'
    elif m == 1:
        verdict = 'the same'
    else:
        verdict = 'smaller'
    print(f'{start} x {m:<4} = {answer:<4g}  {verdict}')

plot(multipliers, answers, label='12 x multiplier')
scatter([1], [12], label='multiplier 1: no change')
show(title='Multiplying 12', xlabel='multiplier', ylabel='answer')`,
          output: `12 x 2    = 24    bigger
12 x 1.5  = 18    bigger
12 x 1    = 12    the same
12 x 0.75 = 9     smaller
12 x 0.5  = 6     smaller
12 x 0.25 = 3     smaller
12 x 0.1  = 1.2   smaller`,
          tryThis: [
            'Change `start` to 40 and add `0.05` to the list. Check the answers against the example in Lecture 1.',
            'Add a multiplier of `0` to the list. Which verdict does it get, and is that the whole story?',
            'Add `0.99` and `1.01`. How much do they change 12? What does that tell you about multipliers close to 1?'
          ]
        },
        {
          title: 'Digits first, then decimal places',
          explain: [
            'Each question is stored as text, like `\'0.4\'`, so the code can look at its digits. `a.replace(\'.\', \'\')` removes the point, turning `\'0.4\'` into `\'04\'`, and `int` turns that into the whole number 4.',
            '`a.split(\'.\')[1]` is the part after the point, and `len` counts its digits, which is the number of decimal places. Adding the places of both numbers says how many places the answer needs.',
            '`digits / 10**places` puts the point back: dividing by 100 for two places, by 1000 for three. This is exactly the method from Lecture 3.',
            'Python’s own `float(a) * float(b)` sometimes shows a tiny error such as `0.08000000000000002`, because computers store decimals in binary. Rounding with `round(..., 6)` tidies it up.'
          ],
          code: `questions = [('0.4', '0.2'), ('0.6', '0.07'), ('1.5', '0.3')]

for a, b in questions:
    digits = int(a.replace('.', '')) * int(b.replace('.', ''))
    places = len(a.split('.')[1]) + len(b.split('.')[1])
    answer = digits / 10**places
    print(f'{a} x {b}: digits {digits}, {places} places, answer {answer}')
    print('   Python works out:', float(a) * float(b))
    print('   rounded:', round(float(a) * float(b), 6))`,
          output: `0.4 x 0.2: digits 8, 2 places, answer 0.08
   Python works out: 0.08000000000000002
   rounded: 0.08
0.6 x 0.07: digits 42, 3 places, answer 0.042
   Python works out: 0.042
   rounded: 0.042
1.5 x 0.3: digits 45, 2 places, answer 0.45
   Python works out: 0.44999999999999996
   rounded: 0.45`,
          tryThis: [
            'Add the question `(\'0.3\', \'0.3\')` to the list and check it against the Lecture 3 check question.',
            'Try `(\'0.5\', \'0.4\')`. The digits give 20: does the answer still come out right?',
            'Add `(\'2.5\', \'0.04\')`. Predict the number of decimal places and the answer before you run it.'
          ]
        },
        {
          title: 'The bouncing ball',
          explain: [
            '`height` starts at the 2 m drop height. Each time round the `while` loop, `height = height * 0.7` scales it by 0.7 to give the next bounce.',
            'The loop keeps going `while height >= 0.1`, so it stops straight after the first bounce that is under 0.1 m, which is 10 cm. `bounce` counts how many times the loop has run.',
            '`:.3f` prints each height to 3 decimal places, the nearest millimetre. The lists `labels` and `heights` collect every value so `bar` can draw one bar per bounce.'
          ],
          code: `from bedrock import bar, show

height = 2.0
bounce = 0
labels = ['drop']
heights = [height]

while height >= 0.1:
    height = height * 0.7
    bounce = bounce + 1
    labels.append(str(bounce))
    heights.append(height)
    print(f'bounce {bounce}: {height:.3f} m')

print('First bounce under 10 cm: bounce', bounce)
bar(labels, heights, label='height (m)')
show(title='Each bounce is 0.7 of the one before', xlabel='bounce',
     ylabel='height (m)')`,
          output: `bounce 1: 1.400 m
bounce 2: 0.980 m
bounce 3: 0.686 m
bounce 4: 0.480 m
bounce 5: 0.336 m
bounce 6: 0.235 m
bounce 7: 0.165 m
bounce 8: 0.115 m
bounce 9: 0.081 m
First bounce under 10 cm: bounce 9`,
          tryThis: [
            'Change `0.7` to `0.6` to match the ball in Lecture 4. How many bounces does it take now to get under 10 cm?',
            'Try a very bouncy ball with `0.9`. Why does it take so many more bounces?',
            'Drop the ball from 5 m instead by changing `height = 2.0`. How many more bounces does it need to get under 10 cm?'
          ]
        }
      ]
    }
  },

  frac: {
    lectures: [
      {
        title: 'Lecture 1: Equal parts of one whole',
        summary: 'Name a fraction from a picture, explain what its top and bottom numbers mean, and see any fraction as a count of unit fractions.',
        blocks: [
          { t: 'p', text: 'Whole numbers count whole things: 3 apples, 7 metres. But much of life comes in pieces: half a pizza, a quarter of an hour, three fifths of the way up a hill. A **fraction** is a number for an amount that is part of a whole.' },
          { t: 'p', text: 'A fraction is written as two numbers with a line between them, like `3/4`. The bottom number, the **denominator**, tells you how many **equal parts** the whole has been cut into. The top number, the **numerator**, tells you how many of those parts you have. So 3/4 means: cut the whole into 4 equal parts and take 3 of them.' },
          { t: 'visual', v: { kind: 'bars', rows: [{ parts: 4, shaded: 3, label: '3/4' }, { parts: 5, shaded: 2, label: '2/5' }, { parts: 8, shaded: 5, label: '5/8' }] } },
          { t: 'p', text: 'In the picture, every bar is the same whole. The first is cut into 4 equal parts with 3 shaded, the second into 5 with 2 shaded, and the third into 8 with 5 shaded. Read each fraction as “shaded parts out of equal parts”.' },
          { t: 'p', text: 'The word **equal** matters most. If a bar is cut into one big piece and two little ones, the pieces are not thirds, even though there are three of them. Fractions only work when the parts are exactly the same size, which is why sharing fairly and fractions go together.' },
          { t: 'p', text: 'A fraction with 1 on top, like 1/4, is called a **unit fraction**: it is one single piece. Every other fraction is a count of unit fractions. 3/4 is three lots of 1/4, just as 3 metres is three lots of 1 metre. This links fractions straight back to multiplication: `3/4 = 3 × 1/4`.' },
          { t: 'example', title: 'Naming the parts', question: 'A chocolate bar has 12 equal squares. Jo eats 5 of them. What fraction of the bar has Jo eaten, and what fraction is left?', steps: [
            'The whole bar is cut into 12 equal squares, so the denominator is 12.',
            'Jo ate 5 of those squares, so Jo ate 5/12 of the bar.',
            'There are 12 − 5 = 7 squares left, so 7/12 of the bar is left.',
            'Check: 5 twelfths and 7 twelfths together make 12 twelfths, the whole bar.'
          ], answer: 'Jo ate 5/12 of the bar, and 7/12 is left' },
          { t: 'note', text: 'When the top and the bottom are the same, as in 12/12 or 4/4, you have every part, so the fraction is exactly 1 whole.' },
          { t: 'check', q: 'A pizza is cut into 3 pieces: one piece is half of the pizza and the other two are a quarter each. Is each piece a third? What fraction is the big piece?', a: 'No. Thirds must be equal, and these pieces are not. The big piece is 1/2 of the pizza and each small piece is 1/4.' }
        ]
      },
      {
        title: 'Lecture 2: Which fraction is bigger?',
        summary: 'Compare fractions with the same bottom or the same top, use one half as a benchmark, and recognise fractions bigger than 1.',
        blocks: [
          { t: 'p', text: 'When two fractions have the **same denominator**, they are cut into the same size pieces, so you just count the pieces. 5/8 is bigger than 3/8, because 5 eighths is more than 3 eighths. It is like comparing 5 metres with 3 metres: the unit is the same, so the bigger count wins.' },
          { t: 'p', text: 'When two fractions have the **same numerator**, things flip. Share a bar between 3 people and each gets 1/3. Share an identical bar between 8 people and each gets 1/8. More people sharing means a smaller piece each. So `1/8 < 1/3`, even though 8 is bigger than 3. The bigger the denominator, the smaller each piece.' },
          { t: 'visual', v: { kind: 'bars', rows: [{ parts: 3, shaded: 1, label: '1/3' }, { parts: 5, shaded: 1, label: '1/5' }, { parts: 8, shaded: 1, label: '1/8' }] } },
          { t: 'p', text: 'This is the most common fraction mistake: seeing the 8 and thinking “big”. The denominator is not an amount you have. It is the number of pieces the whole was cut into, and more cuts make smaller pieces. The same is true whatever the numerator is: 2/3 is bigger than 2/7, because two big pieces beat two small ones.' },
          { t: 'example', title: 'Same tops, different bottoms', question: 'Put 3/8, 3/4 and 3/5 in order, smallest first.', steps: [
            'All three have 3 pieces, so the size of each piece decides.',
            'Cutting a whole into 8 makes the smallest pieces, then cutting into 5, and cutting into 4 makes the biggest.',
            'So three eighths is the least, then three fifths, then three quarters.',
            'Check with decimals: 3/8 = 0.375, 3/5 = 0.6 and 3/4 = 0.75.'
          ], answer: '3/8, then 3/5, then 3/4' },
          { t: 'p', text: 'A third tool is to compare with **one half**. A fraction is more than a half when its top is more than half of its bottom. 5/8 is more than a half, because half of 8 is 4 and 5 is more than 4. 2/5 is less than a half, because half of 5 is 2.5 and 2 is less. So `5/8 > 2/5` without any further work.' },
          { t: 'p', text: 'Fractions can also be **bigger than 1**. 5/4 means five quarters: four of them make one whole, with one quarter more. It can be written as the **mixed number** `1 1/4`, read “one and a quarter”. A fraction whose top is bigger than its bottom is called an **improper fraction**, though there is nothing wrong with it.' },
          { t: 'check', q: 'Which is bigger in each pair? 7/10 or 9/10; 1/6 or 1/9; 4/9 or 3/5.', a: '9/10, because the pieces are the same size and there are more of them. 1/6, because sixths are bigger pieces than ninths. 3/5, because half of 5 is 2.5 and 3 is more, so 3/5 is more than a half, while half of 9 is 4.5 and 4 is less, so 4/9 is less than a half.' }
        ]
      },
      {
        title: 'Lecture 3: A fraction is one point on the number line',
        summary: 'Place fractions, including ones bigger than 1, on a number line, and turn a fraction into a decimal by dividing.',
        blocks: [
          { t: 'p', text: 'A fraction is not two numbers stacked up. It is **one number**, and like every number it has exactly one place on the number line. To find it, split the gap from 0 to 1 into as many equal steps as the denominator, then count along as many steps as the numerator.' },
          { t: 'visual', v: { kind: 'numberline', from: 0, to: 2, step: 0.25, points: [{ at: 0.75, label: '3/4' }, { at: 1.25, label: '5/4' }, { at: 1.5, label: '3/2' }] } },
          { t: 'p', text: 'On this line the gap from 0 to 1 is split into 4 equal steps, so each step is a quarter (the ticks show the quarters as decimals: 0.25, 0.5, 0.75). 3/4 is three steps along. Keep counting past 1 and you reach 5/4, five quarters, which is the same point as 1 1/4 or 1.25. Halfway between 1 and 2 is 3/2, three halves, which is 1.5.' },
          { t: 'p', text: 'Here is the key fact that turns fractions into decimals: **a fraction is a division**. `3/4` means 3 ÷ 4. If you share 3 identical pizzas equally between 4 people, each person gets 3/4 of a pizza. Working out 3 ÷ 4 gives 0.75, which is the same point on the line.' },
          { t: 'example', title: 'Fraction to decimal', question: 'Write 2/5 and 7/8 as decimals.', steps: [
            '2/5 means 2 ÷ 5. Think of 2 as 20 tenths. Sharing 20 tenths into 5 equal groups gives 4 tenths each, so 2/5 = 0.4.',
            '7/8 means 7 ÷ 8. A known fact helps: 1/8 = 0.125.',
            '7 eighths is 7 lots of 0.125: 7 × 0.125 = 0.875.',
            'Both answers are less than 1, as they should be, because each top is smaller than its bottom.'
          ], answer: '2/5 = 0.4 and 7/8 = 0.875' },
          { t: 'note', text: 'Fractions worth knowing as decimals: 1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75, 1/5 = 0.2, 1/10 = 0.1 and 1/8 = 0.125. Some never stop: 1/3 = 0.333…, with the 3s going on for ever.' },
          { t: 'p', text: 'Thinking of 3/4 as “a 3 and a 4” leads to strange mistakes, such as expecting 3/4 to be somewhere near 3 or 4, or adding 1/2 + 1/3 to get 2/5. Picture the point on the line instead: 3/4 is just to the left of 1, and nowhere near 3 or 4. And 2/5 cannot be right for 1/2 + 1/3, because 2/5 is less than 1/2 on its own.' },
          { t: 'check', q: 'Between which two whole numbers does 11/4 lie? Write it as a mixed number and as a decimal.', a: '11 quarters is 8 quarters (2 wholes) and 3 more quarters, so it lies between 2 and 3. As a mixed number it is 2 3/4, and as a decimal it is 2.75.' }
        ]
      },
      {
        title: 'Lecture 4: Finding a fraction of an amount',
        summary: 'Work out a fraction of any amount by dividing by the bottom and multiplying by the top, and explain why that works.',
        blocks: [
          { t: 'p', text: 'What is 3/4 of 20? The denominator says: cut 20 into 4 equal parts. Each part is 20 ÷ 4 = 5. The numerator says: take 3 of those parts, and 3 × 5 = 15. So 3/4 of 20 is 15. The rule is **divide by the bottom, multiply by the top**.' },
          { t: 'visual', v: { kind: 'blocks', groups: [{ count: 15, label: '3/4 of 20 = 15', tone: 'brand' }, { count: 5, label: 'the last quarter, 5', tone: 'fog' }] } },
          { t: 'p', text: 'Why does it work? Finding a unit fraction like 1/4 of an amount is exactly what division does: share it into 4 equal parts. And 3/4 is three lots of 1/4, so you multiply that one part by 3. These are the same two steps you use for decimals, where × 0.3 meant “find a tenth, then take 3”. In fact 3/4 of 20 is the same as `20 × 0.75`, because 3/4 = 0.75.' },
          { t: 'example', title: 'A fraction of a distance', question: 'A coastal path is 35 km long. A walking group plans to cover 2/5 of it on the first day. How far is that, and how far is left?', steps: [
            'Divide by the bottom: one fifth of 35 km is 35 ÷ 5 = 7 km.',
            'Multiply by the top: two fifths is 2 × 7 = 14 km.',
            'What is left is 3/5 of the path: 3 × 7 = 21 km. Check: 14 + 21 = 35.',
            'Sense check: 2/5 is less than a half, and 14 km is less than half of 35 km.'
          ], answer: '14 km on the first day, leaving 21 km' },
          { t: 'p', text: 'You can also do the two steps the other way round: multiply by the top, then divide by the bottom. For 3/4 of 20 that is 3 × 20 = 60, then 60 ÷ 4 = 15. The answer is the same. Dividing first usually keeps the numbers smaller, which is easier in your head.' },
          { t: 'note', text: 'A fraction less than 1 of an amount is always less than the amount. A fraction bigger than 1 gives more: 5/4 of 20 is 25. This is the same rule as multiplying by numbers below 1.' },
          { t: 'p', text: 'Fractions open the door to many of the topics ahead. **Equivalent fractions** show that 3/4 and 6/8 are the same point on the line. **Adding fractions** needs pieces of the same size. **Probability** describes how likely something is with a fraction from 0 to 1, like a 1/6 chance of rolling a six on a fair dice. And **ratio** compares parts of a whole in a similar way.' },
          { t: 'check', q: 'Work out 5/6 of 42 and 3/8 of 64.', a: 'One sixth of 42 is 42 ÷ 6 = 7, so five sixths is 5 × 7 = 35. One eighth of 64 is 8, so three eighths is 3 × 8 = 24.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Counting the beats in a bar',
        field: 'music',
        setup: 'In written music, note lengths are fractions of a **semibreve**, sometimes called a whole note. A minim is 1/2, a crotchet is 1/4, a quaver is 1/8 and a semiquaver is 1/16. A time signature of 3/4 means each bar holds 3 beats that are each a quarter of a semibreve: three crotchets. A student is checking the first three bars of a piece in 3/4 time before playing it at 120 crotchet beats per minute.',
        steps: [
          'Bar 1 has a minim and a crotchet. A minim is 1/2, which is 2 quarters, and a crotchet is 1 quarter. So the bar holds 2 + 1 = 3 quarters, exactly 3/4. Correct.',
          'Bar 2 has a crotchet and four quavers. Each quaver is 1/8, and 2 eighths make a quarter, so four quavers make 2 quarters. With the crotchet that is 3 quarters again. Correct.',
          'Bar 3 has three crotchets and a quaver. That is 3 quarters and an extra eighth, which is too much for a bar of 3/4. There is a mistake in the copy.',
          'Timing: 120 crotchets per minute is 120 beats in 60 seconds, so each crotchet lasts 60 ÷ 120 = 0.5 s. A bar of three crotchets lasts 3 × 0.5 = 1.5 s.',
          'A quaver is half a crotchet, so it lasts 0.25 s, and a minim is two crotchets, so it lasts 1 s. A piece of 32 bars lasts 32 × 1.5 = 48 s.'
        ],
        result: 'Bars 1 and 2 add up correctly, bar 3 has one quaver too many, and at 120 beats per minute each bar takes 1.5 seconds, so a 32-bar piece takes 48 seconds.',
        insight: 'A semibreve, minim, crotchet and quaver are 1, 1/2, 1/4 and 1/8 of a whole note: each is half the one before, so a bigger denominator means a shorter note. Musicians use unit fractions every time they read a bar, and a bar that does not add up sounds wrong as well as looking wrong.'
      },
      {
        title: 'Laps of the running track',
        field: 'sport',
        setup: 'An outdoor running track is 400 m once round lane 1. Every race finishes at the same finish line, so the start line for each race is placed by working backwards. The coach wants each race distance as a number of laps: 200 m, 800 m, 1500 m, 3000 m and 5000 m.',
        steps: [
          'A race of d metres is d/400 of a lap, which is d ÷ 400 laps. 200 m is 200/400 of a lap, and since 200 is half of 400, that is 1/2 lap.',
          '800 m is 800 ÷ 400 = 2 laps exactly, so the 800 m starts at the finish line.',
          '1500 m is 1500 ÷ 400 = 3.75 laps. Three laps make 1200 m, leaving 300 m, and 300/400 is 3/4 of a lap. So the 1500 m is 3 3/4 laps, and its start line is 300 m back round the track from the finish.',
          '3000 m is 3000 ÷ 400 = 7.5, so 7 1/2 laps. 5000 m is 5000 ÷ 400 = 12.5, so 12 1/2 laps. Both start half a lap from the finish, on the far side of the track.',
          'In the 1500 m, the bell rings when the leaders have one lap left. By then they have run 1500 − 400 = 1100 m, which is 1100 ÷ 400 = 2.75 laps, or 2 3/4.'
        ],
        result: '200 m is 1/2 lap, 800 m is 2 laps, 1500 m is 3 3/4 laps, 3000 m is 7 1/2 laps and 5000 m is 12 1/2 laps.',
        insight: 'Fractions bigger than 1 are natural here: the 1500 m is 15/4 laps, or 3 3/4 laps as a mixed number. Confusing 3 3/4 with 3.4 would put the start line in the wrong place: 3.4 laps is only 3.4 × 400 = 1360 m, which is 140 m short. Three quarters is 0.75, not 0.4.'
      },
      {
        title: 'Sharing pizzas at two tables',
        field: 'everyday',
        setup: 'At a party, 8 pizzas of the same size are put out. Table A has 4 people and gets 3 pizzas. Table B has 8 people and gets the other 5 pizzas. Each table shares its own pizzas equally. Table B says they did better, because they got more pizzas.',
        steps: [
          'Sharing is dividing, and a division is a fraction. At table A each person gets 3 ÷ 4 = 3/4 of a pizza.',
          'At table B each person gets 5 ÷ 8 = 5/8 of a pizza.',
          'Compare them as decimals: 3/4 = 0.75 and 5/8 = 0.625. Each person at table A gets more, by 0.75 − 0.625 = 0.125 of a pizza, which is 1/8.',
          'Picture it with slices. If every pizza is cut into 8 equal slices, table A has 24 slices for 4 people, so 6 each, and 6 eighths is the same as 3/4. Table B has 40 slices for 8 people, so 5 each.',
          'For a completely fair share, cut every pizza into 12 slices instead. That makes 96 slices for 12 people, so 96 ÷ 12 = 8 slices each, which is 8/12 of a pizza.',
          'Table A has 3 × 12 = 36 slices but needs only 4 × 8 = 32. Table B has 5 × 12 = 60 slices but needs 8 × 8 = 64. Passing 4 slices from A to B makes it fair.'
        ],
        result: 'Each person at table A gets 3/4 of a pizza and each person at table B gets 5/8, an eighth of a pizza less. Passing 4 of the twelfth-slices from table A to table B gives all 12 people 8/12 of a pizza.',
        insight: 'Table B had more pizzas (5 against 3), but the share each person gets depends on the division, not on the number of pizzas alone. Thinking “5/8 has a 5, which beats 3” is the two-separate-numbers mistake: a fraction is one number, the size of one share.'
      },
      {
        title: 'Planning a school garden',
        field: 'nature',
        setup: 'A school vegetable plot is a rectangle 12 m long and 8 m wide. The gardening club decides to use 1/4 of it for potatoes, 1/3 for beans and 1/6 for herbs, with the rest for flowers to attract bees. They need the area of each section, and the fraction of the plot left for flowers.',
        steps: [
          'Area of the whole plot: 12 × 8 = 96 m².',
          'Potatoes: 1/4 of 96. Divide by the bottom: 96 ÷ 4 = 24 m². The top is 1, so there is nothing more to multiply.',
          'Beans: 1/3 of 96 is 96 ÷ 3 = 32 m². Herbs: 1/6 of 96 is 96 ÷ 6 = 16 m².',
          'Planted so far: 24 + 32 + 16 = 72 m². Flowers get the rest: 96 − 72 = 24 m².',
          'As a fraction of the plot, flowers have 24 out of 96 square metres. Since 96 ÷ 4 = 24, that is 1/4 of the plot, the same as the potatoes.',
          'The beans have the biggest section even though 3 is the smallest denominator, and that is exactly why: thirds are bigger pieces than quarters or sixths.'
        ],
        result: 'Potatoes get 24 m², beans 32 m², herbs 16 m² and flowers 24 m², which is 1/4 of the plot.',
        insight: 'The bigger the denominator, the smaller the share: 1/3 gave the most ground and 1/6 the least. Treating the denominators as amounts, as if the beans got 3 m² and the herbs 6 m², is the separate-numbers mistake. Checking that all four areas add back up to 96 m² catches errors quickly.'
      }
    ],
    python: {
      intro: 'In Python, `3 / 4` really is a division, which is exactly what a fraction is, so it gives the decimal 0.75. Python also has a `fractions` module that stores fractions exactly, as a top and a bottom, and can compare and sort them. These examples draw unit fractions, compare fractions exactly, and find fractions of an amount.',
      examples: [
        {
          title: 'More pieces, smaller pieces',
          explain: [
            '`range(1, 11)` gives the denominators 1 to 10. For each one, `1 / d` is the size of one piece when a whole is cut into `d` equal parts.',
            '`\'1/\' + str(d)` builds a label such as `1/7`: `str` turns the number into text so it can be joined on.',
            '`:.4f` prints each size to 4 decimal places, so you can see that 1/3 keeps going (0.3333…) while 1/8 stops at 0.125.',
            '`bar` draws one bar per unit fraction. The bars get shorter as the denominator grows, which is the picture to remember: a bigger bottom means a smaller piece.'
          ],
          code: `from bedrock import bar, show

labels = []
sizes = []
for d in range(1, 11):
    size = 1 / d
    labels.append('1/' + str(d))
    sizes.append(size)
    print(f'1/{d:<2} = 1 ÷ {d:<2} = {size:.4f}')

bar(labels, sizes, label='size of one piece')
show(title='More pieces, smaller pieces', xlabel='unit fraction',
     ylabel='size (1 = one whole)')`,
          output: `1/1  = 1 ÷ 1  = 1.0000
1/2  = 1 ÷ 2  = 0.5000
1/3  = 1 ÷ 3  = 0.3333
1/4  = 1 ÷ 4  = 0.2500
1/5  = 1 ÷ 5  = 0.2000
1/6  = 1 ÷ 6  = 0.1667
1/7  = 1 ÷ 7  = 0.1429
1/8  = 1 ÷ 8  = 0.1250
1/9  = 1 ÷ 9  = 0.1111
1/10 = 1 ÷ 10 = 0.1000`,
          tryThis: [
            'Change `1 / d` to `3 / d` and the label to `\'3/\' + str(d)`. Does a bigger bottom still mean a smaller fraction when the top is 3?',
            'Which unit fractions stop after a few decimal places and which go on for ever? Print more places with `:.8f` to check.',
            'Change the range to `range(1, 21)`. Does the bar for 1/20 ever reach zero?'
          ]
        },
        {
          title: 'Exact fractions with the fractions module',
          explain: [
            '`Fraction(3, 4)` makes the exact fraction 3/4. `float(a)` turns it into a decimal by dividing, and `a > b` compares the two fractions as single numbers, giving `True` or `False`.',
            '`a - b` gives the exact difference, 1/8, with no rounding at all, which matches the pizza scenario.',
            '`Fraction(1500, 400)` prints as `15/4`. Python always writes a fraction with the smallest possible numbers: 1500/400 and 15/4 are the same amount, an idea you will meet in equivalent fractions.',
            '`//` is whole-number division and `%` is the remainder, so 15 quarters is 3 wholes with 3 quarters left: 3 3/4. `sorted` puts the fractions in order, and `\', \'.join(...)` prints them in one line separated by commas.'
          ],
          code: `from fractions import Fraction

a = Fraction(3, 4)
b = Fraction(5, 8)
print('3/4 as a decimal:', float(a))
print('5/8 as a decimal:', float(b))
print('Is 3/4 bigger than 5/8?', a > b)
print('How much bigger?', a - b)

laps = Fraction(1500, 400)
print('1500 m is', laps, 'laps of a 400 m track')
whole = laps.numerator // laps.denominator
left = laps.numerator % laps.denominator
print(f'As a mixed number: {whole} and {left}/{laps.denominator} laps')

mix = [Fraction(3, 8), Fraction(3, 4), Fraction(3, 5)]
order = sorted(mix)
print('Smallest first:', ', '.join(str(f) for f in order))`,
          output: `3/4 as a decimal: 0.75
5/8 as a decimal: 0.625
Is 3/4 bigger than 5/8? True
How much bigger? 1/8
1500 m is 15/4 laps of a 400 m track
As a mixed number: 3 and 3/4 laps
Smallest first: 3/8, 3/5, 3/4`,
          tryThis: [
            'Change the race to 5000 m. Predict the mixed number before you run it.',
            'Add `Fraction(2, 3)` and `Fraction(5, 4)` to the list `mix`. Where do they land in the order?',
            'Print `Fraction(1, 2) + Fraction(1, 3)`. Is the answer 2/5? Why not?'
          ]
        },
        {
          title: 'Fractions of the garden',
          explain: [
            '`plan` is a list of the sections, each written as a name, a top and a bottom. The loop unpacks each one into `name`, `top` and `bottom`.',
            '`total // bottom` divides the 96 m² by the denominator to find one part, and `one_part * top` takes as many parts as the numerator says: divide by the bottom, multiply by the top.',
            '`used` keeps a running total of the planted area, so the flowers get `total - used`. The last line checks that everything adds back up to the whole plot.'
          ],
          code: `total = 96
plan = [('potatoes', 1, 4), ('beans', 1, 3), ('herbs', 1, 6)]
used = 0

for name, top, bottom in plan:
    one_part = total // bottom
    area = one_part * top
    used = used + area
    print(f'{name:<9} {top}/{bottom} of {total} m² = {area} m²')

left = total - used
print(f'flowers   the rest     = {left} m²')
print(f'Check: {used} + {left} = {used + left} m²')`,
          output: `potatoes  1/4 of 96 m² = 24 m²
beans     1/3 of 96 m² = 32 m²
herbs     1/6 of 96 m² = 16 m²
flowers   the rest     = 24 m²
Check: 72 + 24 = 96 m²`,
          tryThis: [
            'Give the beans 2/3 instead of 1/3. What happens to the flowers, and what does a negative answer tell you about the plan?',
            'Change the herbs to 1/5. Why does `//` now give a slightly wrong area? Try `/` instead.',
            'Add a fourth section, `(\'strawberries\', 1, 8)`, and check that the areas still add up to 96 m².'
          ]
        }
      ]
    }
  },

  equiv: {
    lectures: [
      {
        title: 'Lecture 1: Same amount, different names',
        summary: 'Show with bars and the number line that two different-looking fractions can be exactly the same amount.',
        blocks: [
          { t: 'p', text: 'Take a bar and shade one half of it. Now draw a line through the middle of each half. The bar is cut into 4 equal pieces and 2 of them are shaded: 2/4. Nothing about the shading changed, only the number of cuts. So `1/2 = 2/4`. Cut every piece in two again and you get 4/8. All of these name the same amount.' },
          { t: 'visual', v: { kind: 'bars', rows: [{ parts: 2, shaded: 1, label: '1/2' }, { parts: 4, shaded: 2, label: '2/4' }, { parts: 6, shaded: 3, label: '3/6' }, { parts: 8, shaded: 4, label: '4/8' }] } },
          { t: 'p', text: 'Look down the bars in the picture: the shaded part always stops at exactly the same place, halfway along. Fractions that are the same amount are called **equivalent fractions**. It is a bit like 1 metre and 100 centimetres, two ways of writing the same length with different sized units. 1/2, 3/6 and 4/8 are one amount measured in halves, sixths and eighths.' },
          { t: 'p', text: 'On a number line, equivalent fractions land on **the same point**. 1/2, 2/4, 3/6 and 4/8 all sit exactly halfway between 0 and 1. Dividing gives the same decimal every time, too: 1 ÷ 2, 2 ÷ 4, 3 ÷ 6 and 4 ÷ 8 are all 0.5. A fraction is one number, and a number can have many names.' },
          { t: 'example', title: 'Spotting a family', question: 'Which of these are equal to 1/3: 2/6, 3/9, 2/5 and 4/12?', steps: [
            'In 1/3 the bottom is 3 times the top. Any fraction equal to 1/3 must keep that link.',
            '2/6: 6 is 3 × 2, so yes. 3/9: 9 is 3 × 3, so yes.',
            '2/5: 5 is not 3 × 2 (that would be 6), so no. As decimals, 2/5 is 0.4 but 1/3 is about 0.333.',
            '4/12: 12 is 3 × 4, so yes.'
          ], answer: '2/6, 3/9 and 4/12 are equivalent to 1/3, but 2/5 is not' },
          { t: 'note', text: 'Equivalent fractions are equal in value: different numbers on the top and bottom, but the same point on the number line and the same decimal.' },
          { t: 'p', text: 'Why does this matter? Recipes, rulers and measuring jugs do not always use the pieces you want. If a recipe asks for 3/4 of a cup and you only have a 1/8 cup scoop, you need to know that 3/4 is the same as 6/8, so you use 6 scoops. Equivalence lets you swap one name for another without changing the amount.' },
          { t: 'check', q: 'Each centimetre on a ruler is split into 10 millimetres. What fraction of a centimetre is 5 mm? Give two names for it.', a: '5 mm is 5/10 of a centimetre, which is the same as 1/2 of a centimetre. 5/10 and 1/2 are equivalent.' }
        ]
      },
      {
        title: 'Lecture 2: Multiply the top and the bottom by the same number',
        summary: 'Make as many equivalent fractions as you like, fill in missing numbers, and explain why adding to the top and bottom does not work.',
        blocks: [
          { t: 'p', text: 'Look at what happened to the numbers when we cut the bar. Going from 1/2 to 4/8, every piece was cut into 4. The whole now has 4 times as many pieces, so the bottom went from 2 to 8. The shaded part also has 4 times as many pieces, so the top went from 1 to 4. **Both** numbers were multiplied by 4.' },
          { t: 'p', text: 'That is the rule: to make an equivalent fraction, **multiply the top and the bottom by the same number**. Starting from 2/3, multiplying both numbers by 2 gives 4/6, by 5 gives 10/15 and by 10 gives 20/30. The list never ends: every whole number you multiply by gives a new name for the same amount.' },
          { t: 'example', title: 'Filling in the missing number', question: 'Fill the gaps: 5/6 = ☐/24 and 4/7 = 12/☐.', steps: [
            '5/6 = ☐/24: the bottom went from 6 to 24, and 6 × 4 = 24, so every sixth was cut into 4 pieces.',
            'The top must be multiplied by 4 too: 5 × 4 = 20. So 5/6 = 20/24.',
            '4/7 = 12/☐: this time the top went from 4 to 12, and 4 × 3 = 12.',
            'The bottom must be multiplied by 3 too: 7 × 3 = 21. So 4/7 = 12/21.'
          ], answer: '5/6 = 20/24 and 4/7 = 12/21' },
          { t: 'p', text: 'Why not **add** the same number to the top and the bottom? Try it: add 1 to both numbers in 1/2 and you get 2/3. But 1/2 is 0.5 and 2/3 is about 0.67, so the amount has grown. Keep adding 1 and you get 3/4, 4/5, 5/6: the fractions creep up towards 1. The top always stays just one piece short of the whole while the pieces get smaller, so less and less is missing.' },
          { t: 'note', text: 'Multiply (or divide) the top and the bottom by the same number. Never add or take away, and never change just one of them.' },
          { t: 'p', text: 'Changing only one number is the other trap. Turning 3/5 into 3/20 is not equivalent: the pieces became 4 times smaller, but you still have only 3 of them, so you now have a quarter of the amount you started with. If each piece is cut into 4, you need 4 times as many pieces: 3/5 = 12/20.' },
          { t: 'check', q: 'Which of these are equivalent to 3/4: 6/8, 4/5, 9/12, 3/8 and 15/20?', a: '6/8 (top and bottom × 2), 9/12 (× 3) and 15/20 (× 5). 4/5 comes from adding 1 to the top and bottom, and 3/8 changes only the bottom, so neither is equal to 3/4.' }
        ]
      },
      {
        title: 'Lecture 3: Simplifying: dividing the top and the bottom',
        summary: 'Write any fraction in its simplest form by dividing by common factors, step by step or all in one go.',
        blocks: [
          { t: 'p', text: 'The rule also runs backwards. If you can **divide** the top and the bottom by the same number, you get an equivalent fraction with smaller numbers. This is called **simplifying**. In 6/8, the top and the bottom both divide by 2, so 6/8 = 3/4. On a bar, it is like gluing pairs of eighths back together into quarters.' },
          { t: 'visual', v: { kind: 'bars', rows: [{ parts: 8, shaded: 6, label: '6/8' }, { parts: 4, shaded: 3, label: '3/4' }] } },
          { t: 'p', text: 'A number that divides exactly into both the top and the bottom is a **common factor**. When the only common factor left is 1, the fraction is in its **simplest form**. 3/4 is in simplest form, because nothing except 1 divides into both 3 and 4.' },
          { t: 'example', title: 'Simplifying in steps', question: 'Write 24/36 in its simplest form.', steps: [
            'Both numbers are even, so divide them by 2: 24/36 = 12/18.',
            'Both are still even: 12/18 = 6/9.',
            '6 and 9 are both in the 3 times table: 6/9 = 2/3.',
            '2 and 3 have no common factor except 1, so 2/3 is the simplest form.',
            'Shortcut: the biggest number that divides both 24 and 36 is 12. Dividing once by 12 gives 2/3 straight away.'
          ], answer: '24/36 = 2/3' },
          { t: 'p', text: 'The biggest number that divides both is called the **highest common factor**. Dividing by it reaches the simplest form in one step. If you do not spot it, any common factor will do: just keep going until there are none left. You always end up at the same simplest form.' },
          { t: 'note', text: 'Simplifying does not make the amount smaller. 24/36 and 2/3 are exactly the same amount; only the size and number of the pieces change.' },
          { t: 'p', text: 'Simplest form is useful because it is easy to picture. Is 45/60 of an hour a long time? Simplify it: 45 and 60 both divide by 15, giving 3/4, three quarters of an hour. That is why answers to fraction questions are usually given in simplest form.' },
          { t: 'check', q: 'Simplify 15/20, 18/27 and 14/49. Is 9/16 already in its simplest form?', a: '15/20 = 3/4 (÷ 5). 18/27 = 2/3 (÷ 9). 14/49 = 2/7 (÷ 7). 9/16 is already in simplest form: 9 = 3 × 3 and 16 = 2 × 2 × 2 × 2, so they share no factor except 1.' }
        ]
      },
      {
        title: 'Lecture 4: Equivalence at work: comparing and converting',
        summary: 'Use equivalent fractions to compare any two fractions, and to turn fractions into decimals and percentages.',
        blocks: [
          { t: 'p', text: 'Which is bigger, 2/3 or 5/8? The pieces are different sizes, so you cannot just compare the tops. The trick is to rename both fractions so that they use **the same size pieces**. Then it is like comparing 16 metres with 15 metres.' },
          { t: 'p', text: 'Find a denominator that both bottoms divide into: 3 and 8 both go into 24. Then `2/3 = 16/24` (top and bottom × 8) and `5/8 = 15/24` (top and bottom × 3). Now the pieces match: 16 twenty-fourths beats 15 twenty-fourths, so 2/3 is bigger, but only by 1/24. A denominator shared like this is called a **common denominator**.' },
          { t: 'example', title: 'Comparing with a common denominator', question: 'Which is bigger: 3/4 or 7/10?', steps: [
            'Find a number that both 4 and 10 divide into: 20 works, because 4 × 5 = 20 and 10 × 2 = 20.',
            '3/4 = 15/20 (top and bottom × 5).',
            '7/10 = 14/20 (top and bottom × 2).',
            '15/20 is more than 14/20, so 3/4 is bigger, by 1/20.'
          ], answer: '3/4 is bigger than 7/10, by 1/20' },
          { t: 'p', text: 'Equivalence also turns fractions into decimals without dividing. Decimals are really fractions with bottoms of 10, 100 or 1000. So if you can rename a fraction with one of those bottoms, you can read off the decimal: `3/5 = 6/10 = 0.6` and `7/20 = 35/100 = 0.35`. A percentage is a number of hundredths, so 7/20 is also 35%.' },
          { t: 'example', title: 'Fractions into hundredths', question: 'Write 3/25 and 9/20 as decimals and as percentages.', steps: [
            '3/25: since 25 × 4 = 100, multiply the top and the bottom by 4: 3/25 = 12/100 = 0.12, which is 12%.',
            '9/20: since 20 × 5 = 100, multiply the top and the bottom by 5: 9/20 = 45/100 = 0.45, which is 45%.'
          ], answer: '3/25 = 0.12 = 12% and 9/20 = 0.45 = 45%' },
          { t: 'note', text: 'To compare fractions, give them the same denominator first. To turn a fraction into a decimal, look for an equivalent fraction over 10, 100 or 1000.' },
          { t: 'p', text: 'This one idea runs through the next topics. **Adding fractions** needs a common denominator: 1/2 + 1/3 becomes 3/6 + 2/6 = 5/6. **Percentages** are fractions renamed as hundredths. **Ratio** works the same way: 2 : 3 is equivalent to 4 : 6, and scaling both parts by the same number keeps a mix the same.' },
          { t: 'check', q: 'Which is bigger, 5/6 or 7/9? Use a common denominator of 18.', a: '5/6 = 15/18 (× 3) and 7/9 = 14/18 (× 2), so 5/6 is bigger, by 1/18.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'One measuring scoop',
        field: 'cooking',
        setup: 'A muffin recipe from an American cookbook measures in cups: 1 1/2 cups of flour, 3/4 cup of milk, 1/2 cup of sugar and 2/3 cup of blueberries. The only clean measure in the drawer is a 1/4 cup scoop. How many scoops of each ingredient are needed?',
        steps: [
          'Flour: 1 1/2 cups. One whole cup is 4/4, and 1/2 = 2/4, so 1 1/2 cups is 4/4 + 2/4 = 6/4. That is 6 scoops.',
          'Milk: 3/4 cup is already written in quarters, so 3 scoops.',
          'Sugar: 1/2 cup. Multiply the top and the bottom by 2: 1/2 = 2/4, so 2 scoops.',
          'Blueberries: 2/3 cup. For a whole number of scoops we would need 2/3 = ☐/4, but 4 is not 3 times a whole number, so there is no such fraction. Compare in twelfths instead, since 3 and 4 both divide 12: 2/3 = 8/12, while 2/4 = 6/12 and 3/4 = 9/12.',
          'So 2/3 cup lies between 2 and 3 scoops, much nearer to 3. Blueberries need not be exact, so 3 scoops (3/4 cup) will do: that is just 1/12 cup more than the recipe asks for.',
          'Total: 6 + 3 + 2 + 3 = 14 scoops.'
        ],
        result: 'Use 6 scoops of flour, 3 of milk, 2 of sugar and 3 of blueberries (a little over the 2/3 cup asked for): 14 quarter-cup scoops in all.',
        insight: 'Equivalence lets one scoop measure many amounts, but only amounts that can be renamed in quarters. 1/2 = 2/4 works because 4 is 2 × 2; 2/3 cannot be written in quarters because 4 is not a multiple of 3. A common denominator, here twelfths, is how you compare fractions whose pieces do not fit into each other. For an exact 2/3 cup you would need a 1/3 cup measure, used twice.'
      },
      {
        title: 'Who takes the penalty?',
        field: 'sport',
        setup: 'A hockey coach has to choose a player to take penalty strokes in a cup final. Over the season, Amira scored 12 of her 15 penalties, Ben scored 15 of his 20, and Chloe scored 14 of her 20. Ben argues that he scored the most penalties, so it should be him.',
        steps: [
          'Counting goals alone is unfair, because the players took different numbers of penalties. The fair measure is the fraction scored: goals out of attempts.',
          'Amira: 12/15. Both numbers divide by 3, so 12/15 = 4/5.',
          'Ben: 15/20. Both divide by 5, so 15/20 = 3/4. Chloe: 14/20. Both divide by 2, so 14/20 = 7/10.',
          'To compare 4/5, 3/4 and 7/10, find a common denominator. 5, 4 and 10 all divide into 20: 4/5 = 16/20, 3/4 = 15/20 and 7/10 = 14/20.',
          'So Amira scores 16 in every 20, Ben 15 in every 20 and Chloe 14 in every 20. As decimals that is 0.8, 0.75 and 0.7.'
        ],
        result: 'Amira has the best record, scoring 4 out of every 5 penalties, even though she scored the fewest in total. Ben is second at 3 out of every 4, and Chloe third at 7 out of every 10.',
        insight: 'Bigger numbers do not mean a bigger fraction: 12/15 beats 15/20. Simplifying shows each record clearly, and a common denominator makes the comparison fair. With only 15 to 20 attempts each, though, the gap between the players is just one or two goals, so the coach might look at other evidence too, such as how each player does under pressure.'
      },
      {
        title: 'How much has downloaded?',
        field: 'technology',
        setup: 'A tablet is downloading a 512 MB map update. After one minute, 384 MB has arrived. The progress screen wants to show this as a fraction in its simplest form and as a percentage, and to estimate how long is left if the speed stays steady.',
        steps: [
          'The fraction downloaded is 384/512.',
          'Both numbers are even, so halve them again and again: 384/512 = 192/256 = 96/128 = 48/64 = 24/32 = 12/16 = 6/8 = 3/4. Now 3 is odd, so halving stops, and 3 and 4 have no other common factor.',
          'That took 7 halvings, so the highest common factor was 2 × 2 × 2 × 2 × 2 × 2 × 2 = 128. Check: 384 ÷ 128 = 3 and 512 ÷ 128 = 4.',
          'As hundredths: multiply the top and bottom of 3/4 by 25 to get 75/100, so the bar shows 75%. The amount still to come is 1/4 of 512 MB, which is 512 ÷ 4 = 128 MB.',
          'Three quarters arrived in 60 seconds, so each quarter took 60 ÷ 3 = 20 seconds. The last quarter should take about 20 seconds more.'
        ],
        result: '384/512 simplifies to 3/4, which is 75%. With 128 MB still to come at the same speed, the download should finish in about 20 more seconds.',
        insight: 'Computer sizes are often powers of 2: 512 is 2 doubled 8 times. That is why fractions of them simplify by halving over and over. A progress bar is an equivalent fraction drawn as a picture: the bar is the whole, and the filled part is 384/512, 3/4 or 75/100, whichever name you prefer. All three are the same amount.'
      },
      {
        title: 'Minutes as fractions of an hour',
        field: 'travel',
        setup: 'A family plan a day trip to an island. Their journey planner lists: walk to the station 15 minutes, wait for the train 5 minutes, train 40 minutes, ferry 50 minutes, and walk to the beach 20 minutes. They want each part as a fraction of an hour, and the total time.',
        steps: [
          'There are 60 minutes in an hour, so each time is a number of sixtieths: 15/60, 5/60, 40/60, 50/60 and 20/60.',
          'Simplify each one: 15/60 = 1/4 (÷ 15), 5/60 = 1/12 (÷ 5), 40/60 = 2/3 (÷ 20), 50/60 = 5/6 (÷ 10) and 20/60 = 1/3 (÷ 20).',
          'To add them, rename them all as twelfths, since 4, 3 and 6 all divide into 12: 3/12 + 1/12 + 8/12 + 10/12 + 4/12 = 26/12.',
          '12 twelfths make 1 hour, so 26/12 is 2 hours and 2/12 of an hour more. 2/12 simplifies to 1/6, and 1/6 of 60 minutes is 10 minutes. Check: 15 + 5 + 40 + 50 + 20 = 130 minutes, which is 2 hours 10 minutes.',
          'The train averages 72 km/h. In 2/3 of an hour it travels 2/3 of 72 km: 72 ÷ 3 = 24, then 2 × 24 = 48 km.'
        ],
        result: 'The journey takes 26/12 = 2 1/6 hours, which is 2 hours 10 minutes, and the train covers 48 km of it.',
        insight: 'Minutes are already fractions in disguise: every number of minutes is so many sixtieths of an hour, and simplifying turns 40/60 into the much clearer 2/3. A common mistake is to write 2 hours 10 minutes as 2.10 hours. But 10 minutes is 1/6 of an hour, about 0.17, while 0.1 of an hour is only 6 minutes.'
      }
    ],
    python: {
      intro: 'Equivalent fractions are easy to test in Python: divide the top by the bottom and see whether two fractions give the same decimal. `math.gcd` finds the highest common factor for simplifying, and the `fractions` module simplifies and compares fractions exactly. These examples compare multiplying with adding, simplify fractions, and compare fractions with a common denominator.',
      examples: [
        {
          title: 'Multiply or add? Test them both',
          explain: [
            'The loop runs `k` from 1 to 8. The “times” fraction multiplies the top and the bottom of 1/2 by `k`. The “plus” fraction adds the same amount, `k - 1`, to the top and the bottom instead.',
            '`times_top / times_bottom` divides to give each fraction’s value as a decimal, so the two methods can be compared fairly. `:.3f` shows 3 decimal places.',
            '`times_text` builds the fraction as text first, so `:<5` can pad it and keep the columns lined up even when the bottom has two digits.',
            'The two `plot` lines draw both sets of values: multiplying gives a flat line at 0.5, but adding gives a curve that keeps climbing towards 1.'
          ],
          code: `from bedrock import plot, show

ks = []
times_values = []
plus_values = []

for k in range(1, 9):
    times_top = 1 * k
    times_bottom = 2 * k
    plus_top = 1 + (k - 1)
    plus_bottom = 2 + (k - 1)
    times_value = times_top / times_bottom
    plus_value = plus_top / plus_bottom
    times_text = f'{times_top}/{times_bottom}'
    plus_text = f'{plus_top}/{plus_bottom}'
    print(f'x {k}: {times_text:<5} = {times_value:.3f}    '
          f'+ {k - 1}: {plus_text} = {plus_value:.3f}')
    ks.append(k)
    times_values.append(times_value)
    plus_values.append(plus_value)

plot(ks, times_values, label='multiply top and bottom by k')
plot(ks, plus_values, label='add k - 1 to top and bottom')
show(title='Starting from 1/2', xlabel='k', ylabel='value')`,
          output: `x 1: 1/2   = 0.500    + 0: 1/2 = 0.500
x 2: 2/4   = 0.500    + 1: 2/3 = 0.667
x 3: 3/6   = 0.500    + 2: 3/4 = 0.750
x 4: 4/8   = 0.500    + 3: 4/5 = 0.800
x 5: 5/10  = 0.500    + 4: 5/6 = 0.833
x 6: 6/12  = 0.500    + 5: 6/7 = 0.857
x 7: 7/14  = 0.500    + 6: 7/8 = 0.875
x 8: 8/16  = 0.500    + 7: 8/9 = 0.889`,
          tryThis: [
            'Start from 2/3 instead: in the four lines that build the fractions, change the starting top `1` to `2` and the starting bottom `2` to `3`, leaving `k - 1` alone. Is the “times” line still flat?',
            'Make the loop run up to 50. How close does the “plus” fraction get to 1? Does it ever reach it?',
            'Try multiplying only the bottom by `k`. What happens to the values, and which mistake from Lecture 2 is that?'
          ]
        },
        {
          title: 'Simplify with the highest common factor',
          explain: [
            '`math.gcd(top, bottom)` finds the greatest common divisor, which UK schools call the highest common factor (HCF): the biggest number that divides both exactly.',
            'Dividing the top and the bottom by the HCF with `//` (whole-number division) gives the simplest form in one step. When the HCF is 1, as for 9/16, the fraction is already simplest.',
            'The second part simplifies 384/512 the slow way. `top % 2 == 0` checks whether `top` is even (its remainder when divided by 2 is 0). While both numbers are even, the loop halves both and counts the halvings.',
            'Seven halvings means the HCF is 2 multiplied by itself 7 times, which is `2**7`, or 128.'
          ],
          code: `import math

pairs = [(6, 8), (24, 36), (45, 60), (14, 49), (9, 16)]
for top, bottom in pairs:
    hcf = math.gcd(top, bottom)
    print(f'{top}/{bottom}: divide both by {hcf} -> '
          f'{top // hcf}/{bottom // hcf}')

print()
top = 384
bottom = 512
halvings = 0
while top % 2 == 0 and bottom % 2 == 0:
    top = top // 2
    bottom = bottom // 2
    halvings = halvings + 1
    print(f'halve both: {top}/{bottom}')
print(f'{halvings} halvings, so the HCF is {2**halvings}')`,
          output: `6/8: divide both by 2 -> 3/4
24/36: divide both by 12 -> 2/3
45/60: divide both by 15 -> 3/4
14/49: divide both by 7 -> 2/7
9/16: divide both by 1 -> 9/16

halve both: 192/256
halve both: 96/128
halve both: 48/64
halve both: 24/32
halve both: 12/16
halve both: 6/8
halve both: 3/4
7 halvings, so the HCF is 128`,
          tryThis: [
            'Add the travel times `(40, 60)` and `(50, 60)` to `pairs` and check them against the journey scenario.',
            'Change 384/512 to 360/512. How many halvings now, and is the result in its simplest form?',
            'Change the halving loop to divide by 3 instead of 2, and try it on 54/81.'
          ]
        },
        {
          title: 'Compare two fractions with a common denominator',
          explain: [
            'Multiplying the two bottoms, `a_bottom * b_bottom`, always gives a common denominator: here 3 × 8 = 24.',
            'Each top is multiplied by the **other** fraction’s bottom, so `new_a` is 2 × 8 = 16 and `new_b` is 5 × 3 = 15. These are the same multipliers that turn each bottom into 24.',
            'With the same bottom, the bigger top wins. The `if`, `elif` and `else` lines pick the bigger fraction, or report that the two are equivalent.',
            'The `Fraction` lines show Python doing the same jobs exactly: `==` tests whether two fractions are equivalent, and a `Fraction` always simplifies itself.'
          ],
          code: `from fractions import Fraction

a_top = 2
a_bottom = 3
b_top = 5
b_bottom = 8

common = a_bottom * b_bottom
new_a = a_top * b_bottom
new_b = b_top * a_bottom
print(f'{a_top}/{a_bottom} = {new_a}/{common}')
print(f'{b_top}/{b_bottom} = {new_b}/{common}')
if new_a > new_b:
    print(f'{a_top}/{a_bottom} is bigger, by {new_a - new_b}/{common}')
elif new_a < new_b:
    print(f'{b_top}/{b_bottom} is bigger, by {new_b - new_a}/{common}')
else:
    print('They are equivalent')

print()
print('Is 4/6 equal to 2/3?', Fraction(4, 6) == Fraction(2, 3))
print('384/512 in simplest form:', Fraction(384, 512))
print('7/20 as hundredths:', Fraction(7, 20) * 100, 'hundredths')`,
          output: `2/3 = 16/24
5/8 = 15/24
2/3 is bigger, by 1/24

Is 4/6 equal to 2/3? True
384/512 in simplest form: 3/4
7/20 as hundredths: 35 hundredths`,
          tryThis: [
            'Compare 3/4 with 7/10 from Lecture 4. Is 40 the smallest common denominator, or would a smaller one do?',
            'Set the second fraction to 6/9. Which line prints now, and why?',
            'Use the `Fraction` lines to check the penalty records: is `Fraction(12, 15)` bigger than `Fraction(15, 20)`?'
          ]
        }
      ]
    }
  }
};
