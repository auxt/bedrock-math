import type { TopicDeep } from './types';

// prob, sform, pctchange, proportion.
export const DEEP_5: Record<string, TopicDeep> = {
  prob: {
    lectures: [
      {
        title: 'Lecture 1: The probability scale',
        summary: 'Place any event on a scale from 0 to 1, and write its probability as a fraction, a decimal or a percentage.',
        blocks: [
          { t: 'p', text: 'Some things are sure to happen, some can never happen, and most sit somewhere in between. **Probability** is a number that says exactly where. Anything that might happen, like “it rains tomorrow” or “the dice shows a 6”, is called an **event**, and each possible result of an experiment, like rolling a 4, is an **outcome**.' },
          { t: 'p', text: 'Every probability lies on a scale from 0 to 1. A probability of **0** means **impossible**: an ordinary dice can never show a 7. A probability of **1** means **certain**: the dice is sure to show a number less than 7. Halfway, at 0.5, is an **even chance**, like a coin landing heads. Below 0.5 is **unlikely** and above 0.5 is **likely**.' },
          { t: 'visual', v: { kind: 'numberline', from: 0, to: 1, step: 0.1, points: [{ at: 0.167, label: 'roll a 6' }, { at: 0.5, label: 'heads' }, { at: 0.833, label: 'not a 6' }] } },
          { t: 'p', text: 'The same probability can be written three ways, and you met all three when you learned about fractions and percentages: `1/2 = 0.5 = 50%`. Rolling a 6 has probability `1/6`, which is about 0.17 or 17%. Fractions are often the most exact, because 1/6 as a decimal goes on for ever (0.1666…).' },
          { t: 'note', text: 'A probability can never be less than 0 or more than 1. If you work one out and get 1.2, or −0.3, or 8/3, something has gone wrong.' },
          { t: 'p', text: 'A very common mistake is to think that two possible outcomes must mean a 50% chance. “Either I roll a 6 or I don’t, so it is 50–50.” There are two outcomes in that sentence, but they are not **equally likely**: “not a 6” covers five faces of the dice and “a 6” covers only one. Counting the outcomes only tells you the probability when every outcome has the same chance, which is the subject of the next lecture.' },
          { t: 'example', title: 'Placing events on the scale', question: 'Give a probability for each event and place it on the scale: (a) picking a red counter from a bag that holds only red counters, (b) a fair coin landing tails, (c) rolling a number less than 3 on a fair dice, (d) today being 30 February.', steps: [
            '(a) Every counter is red, so a red one is certain: the probability is 1.',
            '(b) A fair coin has two equally likely sides, so tails has probability 1/2 = 0.5, an even chance.',
            '(c) The numbers less than 3 are 1 and 2: 2 of the 6 equally likely faces. That is 2/6 = 1/3 ≈ 0.33, so it is unlikely, but not very unlikely.',
            '(d) February never has a 30th day, so the probability is 0: impossible.'
          ], answer: '(a) 1, certain. (b) 0.5, even chance. (c) 1/3 ≈ 0.33, unlikely. (d) 0, impossible.' },
          { t: 'check', q: 'Event A has probability 0.4 and event B has probability 3/8. Which is more likely?', a: 'Change 3/8 to a decimal: 3 ÷ 8 = 0.375. Since 0.4 is bigger than 0.375, event A is (slightly) more likely.' }
        ]
      },
      {
        title: 'Lecture 2: Counting equally likely outcomes',
        summary: 'Work out a probability by counting outcomes, and explain why the bottom of the fraction is always the total.',
        blocks: [
          { t: 'p', text: 'When every outcome has the same chance, probability becomes a counting job: `P(event) = number of outcomes you want ÷ total number of outcomes`. Read `P(red)` as “the probability of red”. The outcomes you want are often called the **favourable** outcomes.' },
          { t: 'p', text: 'Why does this work? Certainty is worth 1, and if there are 12 equally likely counters in a bag, each one gets an equal share of that 1: one twelfth each. Four red counters get four of those shares, so `P(red) = 4/12`. Probability is a fraction of the whole, which is why you met fractions first.' },
          { t: 'visual', v: { kind: 'blocks', groups: [{ count: 4, label: '4 red', tone: 'flag' }, { count: 5, label: '5 blue', tone: 'brand' }, { count: 3, label: '3 yellow', tone: 'amber' }] } },
          { t: 'p', text: 'In this bag there are 4 + 5 + 3 = 12 counters. `P(red) = 4/12 = 1/3`, `P(blue) = 5/12` and `P(yellow) = 3/12 = 1/4`. The classic mistake is to compare **part to part**: “4 red against 8 others, so 4/8”. That compares the red counters with the rest, not with the whole bag. The bottom of a probability must always be the **total**.' },
          { t: 'example', title: 'Picking a letter', question: 'Each letter of the word STATISTICS is written on a card, and one card is picked at random. Find P(T) and P(a vowel).', steps: [
            'Count the cards: S, T, A, T, I, S, T, I, C, S is 10 cards, all equally likely to be picked.',
            'There are three T cards, so P(T) = 3/10 = 0.3.',
            'The vowels are A, I and I: three cards. So P(vowel) = 3/10 as well.',
            'Check the size: 3 out of 10 is under a half, so “unlikely” sounds right for both.'
          ], answer: 'P(T) = 3/10 and P(vowel) = 3/10' },
          { t: 'note', text: 'Counting only works when the outcomes are equally likely. On a spinner whose colours have different-sized sections, count angles instead: if red covers 180° of the 360°, then P(red) = 180/360 = 1/2, however many sections there are.' },
          { t: 'p', text: 'This is also how to judge whether a game is **fair**. If you win on a 6 and your friend wins on a 1 or a 2, your chance is 1/6 but theirs is 2/6. The game is not fair. Giving yourself the 5 and the 6 would make both chances 2/6.' },
          { t: 'check', q: 'A spinner has 10 equal sections numbered 1 to 10. What is the probability of landing on a prime number?', a: 'The primes from 1 to 10 are 2, 3, 5 and 7, which is 4 of the 10 equal sections (1 is not prime). P(prime) = 4/10 = 2/5 = 0.4.' }
        ]
      },
      {
        title: 'Lecture 3: Listing outcomes, and the chance of “not”',
        summary: 'List every outcome of a two-part experiment, use the fact that probabilities add up to 1, and find the chance that something does not happen.',
        blocks: [
          { t: 'p', text: 'Some experiments have two parts, like flipping two coins. To count outcomes you first need a complete list, and the safest way is to be **systematic**: fix the first coin, run through the second, then change the first. For two coins that gives HH, HT, TH, TT: four equally likely outcomes.' },
          { t: 'p', text: 'Now P(one head and one tail) is 2/4 = 1/2, because HT and TH are two different outcomes. Many people say “there are three results, no heads, one head or two heads, so each is 1/3”. But those three results are not equally likely: “one head” can happen in two ways and the others in only one.' },
          { t: 'example', title: 'A coin and a dice', question: 'You flip a coin and roll a dice. What is the probability of a head and an even number?', steps: [
            'List systematically. With a head: H1, H2, H3, H4, H5, H6. With a tail: T1, T2, T3, T4, T5, T6.',
            'That is 2 × 6 = 12 outcomes, all equally likely.',
            'The ones you want are H2, H4 and H6: 3 outcomes.',
            'P(head and even) = 3/12 = 1/4.'
          ], answer: '3/12 = 1/4' },
          { t: 'p', text: 'Either an event happens or it does not, and one of those is certain. So the two probabilities must add up to 1: `P(not A) = 1 − P(A)`. If P(rain) is 0.35, then P(no rain) is 1 − 0.35 = 0.65. This is often the quickest route: “not a 6” is 1 − 1/6 = 5/6, with no counting at all.' },
          { t: 'p', text: 'More generally, when a list of outcomes covers everything that can happen and no two can happen together, their probabilities add up to exactly 1. That lets you find a missing probability.' },
          { t: 'example', title: 'The missing probability', question: 'A spinner lands on red, blue, green or yellow. P(red) = 0.3, P(blue) = 0.25 and P(green) = 0.15. Find P(yellow) and P(not blue).', steps: [
            'The four colours cover every outcome, so their probabilities add up to 1.',
            'Red, blue and green together: 0.3 + 0.25 + 0.15 = 0.7.',
            'P(yellow) = 1 − 0.7 = 0.3.',
            'P(not blue) = 1 − 0.25 = 0.75.'
          ], answer: 'P(yellow) = 0.3 and P(not blue) = 0.75' },
          { t: 'check', q: 'A bag holds only red, white and black counters. P(red) = 1/4 and P(white) = 2/5. What is P(black)? If there are 40 counters, how many are black?', a: 'Use twentieths: 1/4 = 5/20 and 2/5 = 8/20. P(black) = 20/20 − 5/20 − 8/20 = 7/20. With 40 counters, 7/20 of 40 = 14 black counters.' }
        ]
      },
      {
        title: 'Lecture 4: Experiments and the long run',
        summary: 'Estimate a probability from an experiment, predict how often something should happen, and explain why a coin has no memory.',
        blocks: [
          { t: 'p', text: 'Many real events have no equally likely outcomes to count. Will a dropped drawing pin land point up? Will a seed sprout? Here you **experiment**: repeat the same thing many times and record what happens. The **relative frequency** is `number of times it happened ÷ number of trials`, and it is your estimate of the probability.' },
          { t: 'example', title: 'Dropping a drawing pin', question: 'A drawing pin is dropped 200 times and lands point up 124 times. Estimate the probability that it lands point up, and how many times it should land point up in the next 50 drops.', steps: [
            'Relative frequency = 124 ÷ 200 = 0.62.',
            'So P(point up) is estimated as 0.62, which is likely but far from certain.',
            'Expected number in 50 drops = 0.62 × 50 = 31.'
          ], answer: 'About 0.62, so expect roughly 31 point-up landings in 50 drops' },
          { t: 'p', text: 'That last step uses **expected frequency**: `probability × number of trials`. Roll a fair dice 300 times and you expect 1/6 × 300 = 50 sixes. “Expect” means “about, on average”. Getting 46 or 55 is completely normal; getting exactly 50 is not even especially likely.' },
          { t: 'p', text: 'The more trials you do, the closer the relative frequency tends to get to the true probability. Ten coin flips can easily give 7 heads (0.7). Ten thousand flips will almost always give a relative frequency between 0.48 and 0.52. A handful of trials is a rough guess; a big experiment is a good estimate.' },
          { t: 'note', text: 'A coin has no memory. After five heads in a row, the next flip still has P(head) = 1/2. Tails is never “due”. Long runs even out not because the coin makes up for the past, but because a few early heads are swamped by thousands of later flips.' },
          { t: 'p', text: 'Experiments also test fairness. If a dice is rolled 600 times you expect about 100 of each number. Seeing 104 sixes is nothing unusual, but 160 sixes would be strong evidence that the dice favours 6. Statisticians make this idea precise later, with the **normal distribution**, and **conditional probability** asks how a probability changes once you know something extra.' },
          { t: 'check', q: 'A seed packet says 85% of its seeds will sprout. You sow 40 seeds. How many do you expect to sprout, and would 31 sprouting mean the packet was wrong?', a: 'Expected number = 0.85 × 40 = 34. Getting 31 is a little below that, but it is well within normal ups and downs for only 40 seeds, so it does not show the packet is wrong.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Can a weather forecast be right when it stays dry?',
        field: 'science',
        setup: 'A school weather club spends a year checking a weather forecast. On 40 different days the forecast said “70% chance of rain”, and it actually rained on 27 of them. On 60 other days the forecast said “20% chance of rain”, and it rained on 14 of them. The club wants to know whether the percentages mean anything.',
        steps: [
          'A 70% forecast says P(rain) = 0.7: on days like this, it should rain on about 7 days in every 10.',
          'Expected rainy days among the 40: 0.7 × 40 = 28. The club saw 27.',
          'Relative frequency: 27 ÷ 40 = 0.675, which is 67.5%. That is very close to 70%.',
          'The same days also predict P(dry) = 1 − 0.7 = 0.3, so about 0.3 × 40 = 12 dry days were expected. There were 40 − 27 = 13, which is 32.5%.',
          'For the 20% days: expected rainy days = 0.2 × 60 = 12. There were 14, a relative frequency of 14 ÷ 60 ≈ 0.233, or about 23%.'
        ],
        result: 'On “70%” days it rained 67.5% of the time, and on “20%” days it rained about 23% of the time. The forecast’s probabilities match what happened closely, so they are well **calibrated**.',
        insight: 'A single dry day after a 70% forecast does not prove the forecast wrong: on 3 days in 10 it is expected to stay dry. A probability can only be judged over many days. Saying 100% or 0% every day would only work for a forecaster who could see the future; a good forecaster gives an honest chance, and the record shows whether it was honest.'
      },
      {
        title: 'How many seeds to sow?',
        field: 'nature',
        setup: 'A community garden wants 150 sunflower plants for a school border. The seed packet says 90% of seeds sprout. Last spring the gardeners tested a batch from the same supplier in their own soil: of 60 seeds sown, 48 sprouted and 12 did not.',
        steps: [
          'Relative frequency from the test: 48 ÷ 60 = 0.8. So the gardeners estimate P(sprout) = 0.8 in their soil.',
          'From n seeds they expect 0.8 × n plants. They need 0.8 × n = 150, so n = 150 ÷ 0.8 = 187.5.',
          'You cannot sow half a seed, and rounding down would give too few, so round up to 188 seeds. Check: 0.8 × 188 = 150.4 plants expected.',
          'Trusting the packet instead: 150 ÷ 0.9 ≈ 166.7, so 167 seeds. But if the true chance is 0.8, those 167 seeds give only 0.8 × 167 ≈ 134 plants, about 16 short.',
          '150 is an average, not a promise, so a small margin is sensible: 200 seeds would give about 0.8 × 200 = 160 plants.'
        ],
        result: 'The gardeners should sow at least 188 seeds, and about 200 to be safe, expecting roughly 160 plants.',
        insight: 'A relative frequency from a real trial in real conditions is usually a better estimate than a general claim. A tempting slip is to compare part to part: 48 sprouted against 12 that did not gives 48/12 = 4, which is not a probability at all. The probability compares the 48 with all 60 seeds.'
      },
      {
        title: 'Designing a fair shortcut square',
        field: 'games',
        setup: 'A class is designing a board game. On your turn you roll two ordinary dice and add the numbers. The designers want one total to unlock a shortcut, and they want that to happen on about 1 turn in 6. One pupil says it does not matter which total they choose, because the 11 totals from 2 to 12 are all equally likely.',
        steps: [
          'List the outcomes systematically: the first dice can show 1 to 6 and so can the second, giving 6 × 6 = 36 equally likely pairs, such as (1, 2) and (2, 1).',
          'Count the pairs for each total: 2 has 1 way, 3 has 2, 4 has 3, 5 has 4, 6 has 5, 7 has 6, 8 has 5, 9 has 4, 10 has 3, 11 has 2 and 12 has 1.',
          'Check the list is complete: 1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36. ✓',
          'P(7) = 6/36 = 1/6, exactly the chance the designers wanted. P(2) and P(12) are each only 1/36.',
          'P(not 7) = 1 − 1/6 = 5/6. In a game with 72 turns, expect a 7 about 1/6 × 72 = 12 times, but a 12 only about 1/36 × 72 = 2 times.'
        ],
        result: 'The shortcut should be on a total of 7. It comes up on about 1 turn in 6, while a total of 2 or 12 would unlock it only about once in 36 turns.',
        insight: 'The 11 totals are not equally likely, because a total is not an outcome: it is a group of outcomes. A 3 can be made as (1, 2) or (2, 1), but a 2 only as (1, 1). Assuming two results are equally likely just because they are both possible is one of the most common probability mistakes.'
      },
      {
        title: 'Who takes the last penalty?',
        field: 'sport',
        setup: 'A school football team keeps a record of every penalty taken in training this season. Amira has scored 63 of her 90 penalties. Ben has scored 34 of his 45. The team is in a penalty shoot-out, and the coach needs to choose one of them to take the fifth and final kick.',
        steps: [
          'Comparing the counts, 63 against 34, suggests Amira, but she has taken twice as many penalties, so the counts are not a fair comparison.',
          'Amira’s relative frequency: 63 ÷ 90 = 0.7, so she scores 70% of the time.',
          'Ben’s relative frequency: 34 ÷ 45 ≈ 0.756, so he scores about 76% of the time.',
          'Their chances of missing are 1 − 0.7 = 0.3 for Amira and about 1 − 0.756 = 0.244 for Ben.',
          'Over 10 penalties you would expect Amira to score 0.7 × 10 = 7 and Ben about 0.756 × 10 ≈ 7.6.'
        ],
        result: 'Ben has the higher relative frequency, about 76% against 70%, so on this evidence he is the better choice, though the gap is small.',
        insight: 'Always compare relative frequencies, not raw counts, when the numbers of trials differ. Remember too that Ben’s estimate comes from only 45 penalties, so it is less certain than Amira’s from 90. And a training record may not match a real shoot-out: a coach might also look at how each player does in matches, which is a question about a different, smaller set of kicks.'
      }
    ],
    python: {
      intro: 'Python is a good partner for probability in two ways. It can count outcomes exactly, using the `fractions` module so answers stay as fractions like 1/3 instead of 0.3333. And it can run an experiment thousands of times in a blink, using the `random` module, so you can watch the relative frequency settle down towards the true probability.',
      examples: [
        {
          title: 'Probabilities from a bag of counters',
          explain: [
            'The first lines store how many counters of each colour there are, and `total` adds them up. The total is the bottom of every probability.',
            '`Fraction(red, total)` makes the exact fraction red/total and simplifies it, so 4/12 prints as 1/3. `float(...)` turns it into a decimal and `round(..., 3)` keeps 3 decimal places.',
            '`1 - p_red` is the chance of “not red”. Adding the two gives exactly 1, because one of them is certain to happen.',
            'The last line shows the part-to-part mistake: red compared with the other counters (4 against 8) gives 1/2, which is not the probability of red.'
          ],
          code: `from fractions import Fraction

red = 4
blue = 5
yellow = 3
total = red + blue + yellow

p_red = Fraction(red, total)
p_not_red = 1 - p_red

print('Counters in the bag:', total)
print('P(red)     =', p_red, '=', round(float(p_red), 3))
print('P(not red) =', p_not_red, '=', round(float(p_not_red), 3))
print('Together:  ', p_red + p_not_red)
print(f'As a percentage, P(red) is {float(p_red) * 100:.1f}%')
print('Part to part (wrong):', Fraction(red, blue + yellow))`,
          output: `Counters in the bag: 12
P(red)     = 1/3 = 0.333
P(not red) = 2/3 = 0.667
Together:   1
As a percentage, P(red) is 33.3%
Part to part (wrong): 1/2`,
          tryThis: [
            'Add a line to work out `p_blue` and `p_yellow`, then check that all three colours add up to 1.',
            'Change the bag to 3 red, 3 blue and 3 yellow. What should every probability be before you run it?',
            'Set `red = 0`. What does Python say P(red) is, and what word on the probability scale goes with it?'
          ]
        },
        {
          title: 'Rolling a dice 2000 times',
          explain: [
            '`random.seed(1)` fixes the starting point of the random numbers, so the “random” rolls are the same every time you run it. `random.randint(1, 6)` gives a whole number from 1 to 6, each equally likely, just like a fair dice.',
            'The loop runs 2000 times. Each time it rolls, adds 1 to `sixes` if the roll was a 6, and stores the relative frequency so far, `sixes / roll`, in a list for the chart.',
            'After 10, 100, 1000 and 2000 rolls it prints the relative frequency. Early on it jumps around (0.1, then 0.2); later it settles near the true probability, 1/6 ≈ 0.167.',
            '`plot` draws the relative frequency after every roll, and a flat line at 1/6 for comparison. `show` draws the chart.'
          ],
          code: `import random
from bedrock import plot, show

random.seed(1)
sixes = 0
rolls = []
fractions = []
for roll in range(1, 2001):
    face = random.randint(1, 6)
    if face == 6:
        sixes = sixes + 1
    rolls.append(roll)
    fractions.append(sixes / roll)
    if roll in (10, 100, 1000, 2000):
        print(f'{roll:>4} rolls, sixes so far: {sixes:>3}, '
              f'relative frequency {sixes / roll:.3f}')

print(f'Theory: 1/6 = {1 / 6:.3f}')
plot(rolls, fractions, label='fraction of rolls that were sixes')
plot([1, 2000], [1 / 6, 1 / 6], label='1/6')
show(title='Rolling a dice 2000 times', xlabel='number of rolls',
     ylabel='relative frequency of a six')`,
          output: `  10 rolls, sixes so far:   1, relative frequency 0.100
 100 rolls, sixes so far:  20, relative frequency 0.200
1000 rolls, sixes so far: 163, relative frequency 0.163
2000 rolls, sixes so far: 340, relative frequency 0.170
Theory: 1/6 = 0.167`,
          tryThis: [
            'Change the seed to `random.seed(7)`. The early numbers change a lot; do the later ones?',
            'Count rolls greater than 4 instead of sixes (use `if face > 4:`). What should the line settle near?',
            'Roll 20 000 times instead (and print at 20 000 too). How close to 0.167 does it get?'
          ]
        },
        {
          title: 'Every way to add two dice',
          explain: [
            '`[0] * 13` makes a list of thirteen zeros, numbered 0 to 12, so `ways[7]` can count the ways to make a total of 7. (Places 0 and 1 are never used, since the smallest total is 2.)',
            'The two loops, one inside the other, visit all 6 × 6 = 36 pairs, from (1, 1) to (6, 6). For each pair it adds 1 to the count for that total. This is the systematic list from Lecture 3, done by the computer.',
            'The second loop prints each total’s count and its probability out of 36, and builds the labels and heights for the bar chart.',
            'The bars make a tent shape: 7 is the most likely total, with 6 of the 36 outcomes, and 2 and 12 are the least likely.'
          ],
          code: `from bedrock import bar, show

ways = [0] * 13    # ways[t] counts the ways to make total t (0 to 12)
for first in range(1, 7):
    for second in range(1, 7):
        total = first + second
        ways[total] = ways[total] + 1

labels = []
values = []
for t in range(2, 13):
    print(f'Total {t:>2}: {ways[t]} of the 36 outcomes, '
          f'P = {ways[t] / 36:.3f}')
    labels.append(str(t))
    values.append(ways[t])

print('All the outcomes added up:', sum(ways))
bar(labels, values, label='ways to make the total')
show(title='Adding two dice', xlabel='total',
     ylabel='number of ways (out of 36)')`,
          output: `Total  2: 1 of the 36 outcomes, P = 0.028
Total  3: 2 of the 36 outcomes, P = 0.056
Total  4: 3 of the 36 outcomes, P = 0.083
Total  5: 4 of the 36 outcomes, P = 0.111
Total  6: 5 of the 36 outcomes, P = 0.139
Total  7: 6 of the 36 outcomes, P = 0.167
Total  8: 5 of the 36 outcomes, P = 0.139
Total  9: 4 of the 36 outcomes, P = 0.111
Total 10: 3 of the 36 outcomes, P = 0.083
Total 11: 2 of the 36 outcomes, P = 0.056
Total 12: 1 of the 36 outcomes, P = 0.028
All the outcomes added up: 36`,
          tryThis: [
            'Multiply the two dice instead of adding them (`first * second`, with a list of 37 zeros). Which product is most likely?',
            'Add up the probabilities of all the totals. Why must the answer be 1?',
            'Work out P(total is 10 or more) from the counts: is it the same as P(total is 4 or less)? Why?'
          ]
        }
      ]
    }
  },

  sform: {
    lectures: [
      {
        title: 'Lecture 1: Powers of ten',
        summary: 'Write powers of ten, including 10⁰ and negative powers, as ordinary numbers, and explain what the power counts.',
        blocks: [
          { t: 'p', text: 'You already know that each place in a number is worth ten times the place to its right: ones, tens, hundreds, thousands. Those place values are made by multiplying tens together, and there is a short way to write that. `10³` means `10 × 10 × 10 = 1000`. The small raised number is the **power** (or **index**), and it counts how many tens are multiplied.' },
          { t: 'p', text: 'So `10¹ = 10`, `10² = 100`, `10³ = 1000` and `10⁶ = 1 000 000`, a million. For whole powers of ten the power is also the number of zeros after the 1. Each time the power goes up by 1, the number becomes ten times bigger, which is exactly one place to the left.' },
          { t: 'p', text: 'Now run the pattern backwards. Each step down divides by 10: `10³ = 1000`, `10² = 100`, `10¹ = 10`. One more step gives `10⁰ = 10 ÷ 10 = 1`. Keep going and you cross into decimals: `10⁻¹ = 0.1`, `10⁻² = 0.01`, `10⁻³ = 0.001`. A **negative power** means dividing by ten that many times.' },
          { t: 'note', text: 'A negative power does not make a negative number. `10⁻³ = 0.001` is positive, just small. The minus sign in the power means “divide by 10”, not “below zero”.' },
          { t: 'example', title: 'Powers of ten as ordinary numbers', question: 'Write 10⁵, 10⁻⁴ and 7 × 10³ as ordinary numbers.', steps: [
            '10⁵ is five tens multiplied together: a 1 followed by five zeros, 100 000.',
            '10⁻⁴ is 1 divided by 10 four times: 1 → 0.1 → 0.01 → 0.001 → 0.0001.',
            '7 × 10³ means 7 × 1000. Multiplying by 1000 moves every digit three places left: 7000.'
          ], answer: '10⁵ = 100 000, 10⁻⁴ = 0.0001 and 7 × 10³ = 7000' },
          { t: 'p', text: 'Why bother? Science is full of numbers that are hard to write out. The mass of the Earth is about 5 970 000 000 000 000 000 000 000 kg, and a red blood cell is about 0.000 008 m across. Counting all those zeros is slow and easy to get wrong, and a single missed zero makes a number ten times too big or too small. Powers of ten let you write the size of a number in one small figure. That is the idea behind **standard form**, which the next lecture builds.' },
          { t: 'check', q: 'Which is bigger, 10⁻² or 10⁻⁵, and how many times bigger?', a: '10⁻² = 0.01 and 10⁻⁵ = 0.000 01. The first is bigger. Going from 10⁻⁵ up to 10⁻² is three steps of × 10, so it is 10 × 10 × 10 = 1000 times bigger.' }
        ]
      },
      {
        title: 'Lecture 2: Large numbers in standard form',
        summary: 'Write any large number in standard form and back again, and avoid the two classic mistakes with the power and the front number.',
        blocks: [
          { t: 'p', text: 'A number in **standard form** is written as `A × 10ⁿ`, where the front number A is **at least 1 and less than 10**, and n is a whole number. So `4.5 × 10⁴` is in standard form, but `45 × 10³` is not, even though both equal 45 000.' },
          { t: 'p', text: 'Why insist on A being between 1 and 10? Because then every number has exactly one standard form, and the power alone tells you roughly how big it is. Any number with power 4 is somewhere from 10 000 up to just under 100 000. Comparing two numbers starts with a glance at the powers.' },
          { t: 'visual', v: { kind: 'placevalue', number: '40075' } },
          { t: 'example', title: 'Round the Earth', question: 'The distance around the Earth at the equator is about 40 075 km. Write this in standard form.', steps: [
            'Put the decimal point after the first non-zero digit to make the front number: A = 4.0075, which is between 1 and 10.',
            'Count how many places the point must move right to get from 4.0075 back to 40 075: 40.075, 400.75, 4007.5, 40 075. That is 4 places.',
            'The first digit, 4, sits in the ten-thousands place, and 10 000 = 10⁴, which agrees.'
          ], answer: '40 075 km = 4.0075 × 10⁴ km, often rounded to about 4.0 × 10⁴ km' },
          { t: 'p', text: 'Mistake one is getting the power **off by one** by counting zeros. 45 000 has three zeros, but its standard form is `4.5 × 10⁴`. Counting zeros only works when A is a single digit, as in `3 000 000 = 3 × 10⁶`. Counting how far the point moves always works.' },
          { t: 'p', text: 'Mistake two is leaving the front number **outside 1 to 10**. If a calculation gives `45 × 10³`, rewrite the 45 itself: `45 = 4.5 × 10`, so `45 × 10³ = 4.5 × 10 × 10³ = 4.5 × 10⁴`. Making A ten times smaller means making the power one bigger, so the value does not change.' },
          { t: 'example', title: 'Back to an ordinary number', question: 'The population of the UK is about 6.8 × 10⁷. Write this as an ordinary number.', steps: [
            '× 10⁷ means the point moves 7 places to the right.',
            'The first move gives 68. The other 6 moves each add a zero: 68 000 000.',
            'Sense check: 10⁷ is ten million, and 6.8 lots of ten million is 68 million.'
          ], answer: 'About 68 000 000 people (68 million)' },
          { t: 'check', q: 'Write 2 500 000 and 93 × 10⁶ in standard form.', a: '2 500 000 = 2.5 × 10⁶ (the point moves 6 places). 93 × 10⁶ has a front number above 10: 93 = 9.3 × 10, so it is 9.3 × 10⁷.' }
        ]
      },
      {
        title: 'Lecture 3: Small numbers and negative powers',
        summary: 'Write numbers smaller than 1 in standard form with negative powers, and put numbers in standard form in order of size.',
        blocks: [
          { t: 'p', text: 'For a number smaller than 1, the decimal point has to move **right** to reach a front number between 1 and 10. Undoing that means dividing by ten that many times, so the power is **negative**. For example, from 0.0045 the point moves 3 places right to make 4.5, so `0.0045 = 4.5 × 10⁻³`.' },
          { t: 'visual', v: { kind: 'placevalue', number: '0.0045' } },
          { t: 'p', text: 'There is a quick way to see the power. In 0.0045 the first non-zero digit, 4, sits in the **thousandths** place, the third place after the point, and a thousandth is `10⁻³`. So the power is −3. The zeros between the point and the 4 are placeholders: they are what make the number small.' },
          { t: 'example', title: 'A hair and a blood cell', question: 'A human hair is roughly 0.000 08 m thick and a red blood cell is about 0.000 008 m across. Write both in standard form and compare them.', steps: [
            'Hair: the 8 is in the fifth place after the point, so 0.000 08 = 8 × 10⁻⁵ m.',
            'Blood cell: the 8 is in the sixth place, so 0.000 008 = 8 × 10⁻⁶ m.',
            'The front numbers are the same and the powers differ by 1, so the hair is 10 times as thick as the cell is wide.'
          ], answer: 'Hair ≈ 8 × 10⁻⁵ m, blood cell ≈ 8 × 10⁻⁶ m: about ten blood cells would fit across one hair' },
          { t: 'p', text: 'To **compare** numbers in standard form, look at the powers first. A bigger power means a bigger number, and with negative powers “bigger” means closer to zero: −3 is bigger than −5, so `2 × 10⁻³` (0.002) is bigger than `9 × 10⁻⁵` (0.000 09), even though 9 is bigger than 2. Only when the powers are equal do you compare the front numbers.' },
          { t: 'note', text: 'Positive powers make big numbers and negative powers make small ones. Writing 0.003 as 3 × 10³ is a common slip: 3 × 10³ is 3000. The correct form is 3 × 10⁻³.' },
          { t: 'check', q: 'Put these in order, smallest first: 3.2 × 10⁻⁴, 8.1 × 10⁻⁵, 1.5 × 10⁻⁴, 9 × 10⁻³.', a: 'The smallest power is −5, so 8.1 × 10⁻⁵ comes first. Next the two with power −4, smaller front number first: 1.5 × 10⁻⁴ then 3.2 × 10⁻⁴. Last is 9 × 10⁻³. As decimals: 0.000 081, 0.000 15, 0.000 32, 0.009.' }
        ]
      },
      {
        title: 'Lecture 4: Calculating in standard form',
        summary: 'Multiply and divide numbers in standard form without writing them out, add them safely, and read a calculator’s E notation.',
        blocks: [
          { t: 'p', text: 'Standard form makes multiplying very large and very small numbers quick. Because you can multiply in any order, `(a × 10ᵐ) × (b × 10ⁿ) = (a × b) × (10ᵐ × 10ⁿ)`. And `10ᵐ × 10ⁿ` is m tens multiplied and then n more tens, which is `10ᵐ⁺ⁿ`. So: **multiply the front numbers and add the powers**.' },
          { t: 'example', title: 'Multiplying', question: 'Work out (6 × 10⁴) × (5 × 10³) and give the answer in standard form.', steps: [
            'Multiply the front numbers: 6 × 5 = 30.',
            'Add the powers: 4 + 3 = 7. So far that is 30 × 10⁷.',
            '30 is not between 1 and 10, so tidy it: 30 = 3 × 10, which makes the answer 3 × 10⁸.'
          ], answer: '3 × 10⁸' },
          { t: 'p', text: 'Dividing works the same way in reverse: **divide the front numbers and subtract the powers**. Take care with negative powers, because subtracting a negative adds: `−2 − (−6) = −2 + 6 = 4`.' },
          { t: 'example', title: 'How many blood cells across a centimetre?', question: 'A red blood cell is about 8 × 10⁻⁶ m across, and 1 cm is 1 × 10⁻² m. How many cells would fit side by side across 1 cm?', steps: [
            'Divide the length by the size of one cell: (1 × 10⁻²) ÷ (8 × 10⁻⁶).',
            'Front numbers: 1 ÷ 8 = 0.125. Powers: −2 − (−6) = 4. That gives 0.125 × 10⁴.',
            '0.125 is less than 1, so tidy it: 0.125 = 1.25 × 10⁻¹, making 1.25 × 10³.',
            'As an ordinary number, 1.25 × 10³ = 1250.'
          ], answer: 'About 1.25 × 10³, which is 1250 cells' },
          { t: 'p', text: '**Adding** is different: you cannot just add the front numbers unless the powers match. `3 × 10⁴ + 5 × 10³` is not 8 of anything. Rewrite one so the powers agree, `5 × 10³ = 0.5 × 10⁴`, then add: `3.5 × 10⁴`. Or write both out: 30 000 + 5000 = 35 000.' },
          { t: 'p', text: 'Calculators and computers show standard form with an E: `3.5E4` or `3.5e+04` means `3.5 × 10⁴`, and `8e-06` means `8 × 10⁻⁶`. The rule “add the powers when you multiply” is a law of indices, and it works for powers of any number, not just 10. That is the next topic.' },
          { t: 'check', q: 'Work out (4 × 10⁵) × (3 × 10⁻²) in standard form.', a: 'Front numbers: 4 × 3 = 12. Powers: 5 + (−2) = 3. That is 12 × 10³, which tidies to 1.2 × 10⁴ (12 000).' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Sending a message to Mars',
        field: 'physics',
        setup: 'Mars and the Earth both orbit the Sun, so the distance between them keeps changing: from about 5.5 × 10⁷ km when they are closest to about 4.0 × 10⁸ km when they are on opposite sides of the Sun. Radio signals travel at the speed of light, about 3.0 × 10⁸ m/s. How long does a message to a rover on Mars take?',
        steps: [
          'The speed is in metres per second, so change the distances to metres. 1 km = 10³ m, so add 3 to each power: 5.5 × 10⁷ km = 5.5 × 10¹⁰ m and 4.0 × 10⁸ km = 4.0 × 10¹¹ m.',
          'Time = distance ÷ speed. Closest: (5.5 × 10¹⁰) ÷ (3.0 × 10⁸) = (5.5 ÷ 3.0) × 10¹⁰⁻⁸ ≈ 1.83 × 10² s, about 183 s or just over 3 minutes.',
          'Farthest: (4.0 × 10¹¹) ÷ (3.0 × 10⁸) = (4.0 ÷ 3.0) × 10³ ≈ 1.33 × 10³ s, about 1333 s or 22 minutes.',
          'A question and its reply must cross twice: at the farthest that is 2 × 1333 ≈ 2667 s, about 44 minutes.',
          'Compare the two distances: (4.0 × 10¹¹) ÷ (5.5 × 10¹⁰) = 0.727 × 10¹ ≈ 7.3, so the farthest is about 7 times the closest.'
        ],
        result: 'A one-way message takes from about 3 minutes up to about 22 minutes, so a reply can take up to three quarters of an hour.',
        insight: 'Nobody can steer a Mars rover live with a joystick: by the time a picture of a rock arrives, the rover might already have hit it. Rovers have to make many decisions on their own. Notice too how much the kilometre-to-metre step matters: forgetting it would give times 10³ times too small, about 0.18 s, which is clearly nonsense.'
      },
      {
        title: 'Counting the molecules in a glass of water',
        field: 'science',
        setup: 'Chemists know that 18 g of water contains about 6.02 × 10²³ water molecules. A glass holds 250 ml of water, and 1 ml of water has a mass of about 1 g, so the glass holds about 250 g. How many molecules is that, and how heavy is one molecule?',
        steps: [
          'Molecules in 1 g: (6.02 × 10²³) ÷ 18. Front: 6.02 ÷ 18 ≈ 0.334, so this is 0.334 × 10²³, which tidies to 3.34 × 10²² molecules per gram.',
          'Write 250 in standard form: 2.5 × 10². Then multiply: (3.34 × 10²²) × (2.5 × 10²) = 8.35 × 10²⁴. With the unrounded figures it is 8.36 × 10²⁴.',
          'Mass of one molecule: 18 g ÷ (6.02 × 10²³). As standard form, 18 = 1.8 × 10¹, and 1.8 ÷ 6.02 ≈ 0.299, with power 1 − 23 = −22. So 0.299 × 10⁻²², which is 2.99 × 10⁻²³ g.',
          'For a sense of scale, share the glass out between about 8.1 × 10⁹ people on Earth: (8.36 × 10²⁴) ÷ (8.1 × 10⁹) ≈ 1.03 × 10¹⁵ molecules each.'
        ],
        result: 'One glass holds about 8.4 × 10²⁴ water molecules, each with a mass of about 3 × 10⁻²³ g. Shared among everyone alive, each person would still get about 10¹⁵, a thousand million million.',
        insight: 'Written out, 8.36 × 10²⁴ is 8 360 000 000 000 000 000 000 000, and losing one zero would make the answer ten times too small without anyone noticing. In standard form the size of the number is the power, in plain sight. Tiny things come in astronomical numbers, which is why chemistry needs standard form at both ends of the scale.'
      },
      {
        title: 'One millimetre of rain over the UK',
        field: 'environment',
        setup: 'The UK covers about 2.4 × 10⁵ km² of land. On a day when 1 mm of rain falls everywhere, how much water lands? An Olympic swimming pool is 50 m long, 25 m wide and at least 2 m deep, which is about 2500 m³. A typical year in the UK brings about 1150 mm of rain.',
        steps: [
          'Change the area to square metres. 1 km² is 1000 m × 1000 m = 10⁶ m², so 2.4 × 10⁵ km² = 2.4 × 10⁵⁺⁶ = 2.4 × 10¹¹ m².',
          'Change the depth to metres: 1 mm = 1 × 10⁻³ m.',
          'Volume = area × depth = (2.4 × 10¹¹) × (1 × 10⁻³) = 2.4 × 10¹¹⁻³ = 2.4 × 10⁸ m³.',
          'In pools: (2.4 × 10⁸) ÷ (2.5 × 10³) = 0.96 × 10⁵ = 9.6 × 10⁴, which is 96 000 pools.',
          'A whole year brings about 1150 mm, which is 1150 = 1.15 × 10³ times the one-millimetre volume: (2.4 × 10⁸) × (1.15 × 10³) ≈ 2.76 × 10¹¹ m³.'
        ],
        result: 'One millimetre of rain over the UK is about 2.4 × 10⁸ m³ of water, roughly 96 000 Olympic pools, and a year’s rain is about 2.8 × 10¹¹ m³.',
        insight: 'The step people get wrong is the area. Because 1 km = 10³ m, it is tempting to say 1 km² = 10³ m², but a square kilometre is 10³ m long and 10³ m wide, so it is 10³ × 10³ = 10⁶ m². Using 10³ would make the answer a thousand times too small. Rain that “only” measures a millimetre adds up to an enormous volume, which is why a wet week can fill reservoirs.'
      },
      {
        title: 'How many photos fit on a drive?',
        field: 'technology',
        setup: 'A phone photo takes about 3.5 MB of storage, which is 3.5 × 10⁶ bytes. A drive is labelled 1 TB, which manufacturers count as 10¹² bytes. The prefixes go up in steps of 10³: a kilobyte is 10³ bytes, a megabyte 10⁶, a gigabyte 10⁹ and a terabyte 10¹². Video recorded in very high detail uses roughly 6 × 10⁶ bytes every second.',
        steps: [
          'Photos: 10¹² ÷ (3.5 × 10⁶). Front numbers: 1 ÷ 3.5 ≈ 0.2857. Powers: 12 − 6 = 6. So 0.2857 × 10⁶.',
          'Tidy the front number, which is below 1: 0.2857 × 10⁶ = 2.857 × 10⁵, about 286 000 photos.',
          'Video: 10¹² ÷ (6 × 10⁶) ≈ 0.1667 × 10⁶ = 1.667 × 10⁵ seconds of video.',
          'Change to hours: there are 3600 = 3.6 × 10³ seconds in an hour, and (1.667 × 10⁵) ÷ (3.6 × 10³) ≈ 0.463 × 10², which is about 46 hours.',
          'A computer that counts in 1024s rather than 1000s calls 2³⁰ bytes a “gigabyte”, and 10¹² ÷ 2³⁰ ≈ 931, so it shows the drive as about 931 GB.'
        ],
        result: 'A 1 TB drive holds about 2.9 × 10⁵ photos, or about 46 hours of high-detail video.',
        insight: 'Dividing often gives a front number below 1, and the tidying step must go the right way: making 0.2857 ten times bigger means making the power one smaller, 10⁶ becoming 10⁵. Moving the power the wrong way gives 2.857 × 10⁷, an answer 100 times too big. The 931 GB puzzle is not missing space at all, just two different counting systems.'
      }
    ],
    python: {
      intro: 'Python already uses standard form: it prints very large and very small numbers in E notation, so `print(0.000008)` shows `8e-06`, meaning 8 × 10⁻⁶, and the mass of the Earth shows as `5.97e+24`. You can also type numbers that way, writing `5.97e24` for 5.97 × 10²⁴. These examples turn numbers into proper standard form by moving the point, use it to compare sizes across the Solar System, and multiply and divide in standard form exactly the way you would by hand.',
      examples: [
        {
          title: 'Standard form by moving the point',
          explain: [
            '`standard_form(x)` copies the method from the lectures. While the front number `a` is 10 or more, it divides by 10 and adds 1 to the power `n`. While it is less than 1, it multiplies by 10 and takes 1 off the power. When both loops finish, `a` is at least 1 and less than 10.',
            '`round(a, 6)` tidies tiny errors, because computers store most decimals very slightly inaccurately: multiplying 0.00000000028 by 10 ten times gives 2.8000000000000003, not exactly 2.8.',
            '`SUPER` is a translation table that swaps the ordinary digits and minus sign for raised ones, so the power prints as ⁻⁶ instead of -6.',
            'The middle column shows how Python itself prints each number with the `g` format: small and large ones switch to E notation, like `8e-06`.'
          ],
          code: `SUPER = str.maketrans('-0123456789', '⁻⁰¹²³⁴⁵⁶⁷⁸⁹')

def standard_form(x):
    a = x
    n = 0
    while a >= 10:      # too big: move the point left
        a = a / 10
        n = n + 1
    while a < 1:        # too small: move the point right
        a = a * 10
        n = n - 1
    a = round(a, 6)     # tidy tiny rounding errors
    return f'{a:g} × 10' + str(n).translate(SUPER)

things = [
    ('Moon distance (km)', 384000),
    ('UK population', 68300000),
    ('Earth mass (kg)', 5.97e24),
    ('human hair (m)', 0.00008),
    ('red blood cell (m)', 0.000008),
    ('water molecule (m)', 0.00000000028),
]
print(f'{"thing":<20}{"Python":<12}standard form')
for name, x in things:
    print(f'{name:<20}{x:<12g}{standard_form(x)}')`,
          output: `thing               Python      standard form
Moon distance (km)  384000      3.84 × 10⁵
UK population       6.83e+07    6.83 × 10⁷
Earth mass (kg)     5.97e+24    5.97 × 10²⁴
human hair (m)      8e-05       8 × 10⁻⁵
red blood cell (m)  8e-06       8 × 10⁻⁶
water molecule (m)  2.8e-10     2.8 × 10⁻¹⁰`,
          tryThis: [
            'Add a line for the Sun’s distance, 150 000 000 km, and check the power before you run it.',
            'Print `n` each time round the first loop to watch the point move one place at a time.',
            'Do not run `standard_form(0)`: first explain why its second loop would never stop. Then add an `if x == 0:` line at the start of the function to deal with it.'
          ]
        },
        {
          title: 'How long sunlight takes to reach each planet',
          explain: [
            'Each distance is typed in E notation: `5.79e10` is 5.79 × 10¹⁰ m, about 58 million km. The speed of light is `3.0e8` m/s.',
            'Time = distance ÷ speed, so `t = d / c`. In standard form that is dividing the front numbers and subtracting the powers, which Python does for you.',
            'The format `:.2e` prints a number in E notation with 2 decimal places, so you can read each answer’s power straight off. `t / 60` turns seconds into minutes.',
            'The bar chart shows the minutes. Sunlight reaches the Earth in about 8 minutes but takes over 4 hours to reach Neptune, which is 78 times as far from the Sun as Mercury.'
          ],
          code: `from bedrock import bar, show

c = 3.0e8    # speed of light: 3.0 × 10⁸ metres per second

# average distance of each planet from the Sun, in metres
planets = [('Mercury', 5.79e10), ('Venus', 1.08e11), ('Earth', 1.50e11),
           ('Mars', 2.28e11), ('Jupiter', 7.78e11), ('Saturn', 1.43e12),
           ('Uranus', 2.87e12), ('Neptune', 4.50e12)]

names = []
minutes = []
for name, d in planets:
    t = d / c    # time = distance ÷ speed
    print(f'{name:<8} {d:.2e} m  ->  {t:.2e} s  =  {t / 60:5.1f} min')
    names.append(name)
    minutes.append(t / 60)

ratio = planets[-1][1] / planets[0][1]
print(f'Neptune is {ratio:.0f} times as far from the Sun as Mercury')
bar(names, minutes, label='minutes for sunlight to arrive')
show(title='How long sunlight takes to reach each planet',
     xlabel='planet', ylabel='time (minutes)')`,
          output: `Mercury  5.79e+10 m  ->  1.93e+02 s  =    3.2 min
Venus    1.08e+11 m  ->  3.60e+02 s  =    6.0 min
Earth    1.50e+11 m  ->  5.00e+02 s  =    8.3 min
Mars     2.28e+11 m  ->  7.60e+02 s  =   12.7 min
Jupiter  7.78e+11 m  ->  2.59e+03 s  =   43.2 min
Saturn   1.43e+12 m  ->  4.77e+03 s  =   79.4 min
Uranus   2.87e+12 m  ->  9.57e+03 s  =  159.4 min
Neptune  4.50e+12 m  ->  1.50e+04 s  =  250.0 min
Neptune is 78 times as far from the Sun as Mercury`,
          tryThis: [
            'Light from the Moon travels about 3.84e8 m. Add a line to work out how many seconds it takes.',
            'Change the chart to show hours instead of minutes. Which planets now have bars too short to see?',
            'Light travels about 9.46e15 m in a year (a light year). How many light years away is Neptune? Expect a negative power.'
          ]
        },
        {
          title: 'Multiplying and dividing the way you would by hand',
          explain: [
            'Each number is stored as a pair `(front, power)`, so `(6, 4)` means 6 × 10⁴. This keeps the two parts separate, just as you do on paper.',
            '`multiply` multiplies the fronts and adds the powers; `divide` divides the fronts and subtracts the powers. These are the two rules from Lecture 4.',
            '`tidy` fixes a front number that ends up outside 1 to 10, moving the point and changing the power to match: 30 × 10⁷ becomes 3 × 10⁸, and 0.125 × 10⁴ becomes 1.25 × 10³.',
            'The last line asks Python to do the same division directly, in E notation, to check the hand method agrees.'
          ],
          code: `SUPER = str.maketrans('-0123456789', '⁻⁰¹²³⁴⁵⁶⁷⁸⁹')

def tidy(a, n):
    # make the front number at least 1 and less than 10
    while a >= 10:
        a, n = a / 10, n + 1
    while a < 1:
        a, n = a * 10, n - 1
    return round(a, 4), n

def multiply(x, y):
    (a, m), (b, n) = x, y
    return tidy(a * b, m + n)      # multiply fronts, add powers

def divide(x, y):
    (a, m), (b, n) = x, y
    return tidy(a / b, m - n)      # divide fronts, subtract powers

def sf(p):
    return f'{p[0]:g} × 10' + str(p[1]).translate(SUPER)

sums = [((6, 4), '×', (5, 3)),
        ((4, 5), '×', (3, -2)),
        ((1, -2), '÷', (8, -6)),
        ((1, 12), '÷', (3.5, 6))]
for x, op, y in sums:
    answer = multiply(x, y) if op == '×' else divide(x, y)
    print(f'({sf(x)}) {op} ({sf(y)}) = {sf(answer)}')

print(f'Python checks the last one: {1e12 / 3.5e6:.4e}')`,
          output: `(6 × 10⁴) × (5 × 10³) = 3 × 10⁸
(4 × 10⁵) × (3 × 10⁻²) = 1.2 × 10⁴
(1 × 10⁻²) ÷ (8 × 10⁻⁶) = 1.25 × 10³
(1 × 10¹²) ÷ (3.5 × 10⁶) = 2.8571 × 10⁵
Python checks the last one: 2.8571e+05`,
          tryThis: [
            'Add the molecules sum from the scenarios: `((3.34, 22), \'×\', (2.5, 2))`. Do you get 8.35 × 10²⁴?',
            'Take `tidy` out of `multiply` (return `(a * b, m + n)` instead). Which answers are no longer in standard form?',
            'Write an `add` function. Hint: first rewrite the number with the smaller power so both powers match.'
          ]
        }
      ]
    }
  },

  pctchange: {
    lectures: [
      {
        title: 'Lecture 1: Change compared with the start',
        summary: 'Work out a percentage increase from an original and a new amount, and explain why it compares fairly where the plain change does not.',
        blocks: [
          { t: 'p', text: 'Two places both grow by 300 people in a year. A village goes from 1500 to 1800, and a town goes from 60 000 to 60 300. The **change** is the same, 300, but it means something very different. The village has grown by a fifth, and may need a bigger school. The town has hardly noticed.' },
          { t: 'p', text: '**Percentage change** captures this by comparing the change with the **original** amount, the amount before the change: `percentage change = change ÷ original × 100`. For the village, `300 ÷ 1500 = 0.2` and `0.2 × 100 = 20`, a 20% increase. For the town, `300 ÷ 60 000 = 0.005`, which is a 0.5% increase.' },
          { t: 'p', text: 'Why divide by the original? The question being asked is “how big is the change **compared with what there was**?” The original is the 100%, the whole you are measuring against. It is the same idea as finding one amount as a percentage of another, which you met with percentages: here you find the change as a percentage of the original.' },
          { t: 'example', title: 'A growing seedling', question: 'A bean seedling is 8 cm tall on Monday and 11 cm tall a week later. What is the percentage increase in its height?', steps: [
            'Find the change: 11 − 8 = 3 cm.',
            'Divide by the original height, which is the height before the change: 3 ÷ 8 = 0.375.',
            'Multiply by 100 to make a percentage: 0.375 × 100 = 37.5.',
            'Sense check: 3 cm is a bit less than half of 8 cm, and 37.5% is a bit less than 50%. ✓'
          ], answer: 'A 37.5% increase' },
          { t: 'note', text: 'The 3 cm is the **actual change**. The 37.5% is the **percentage change**. If a question asks “by what percentage”, stopping at the 3 cm only answers half of it.' },
          { t: 'p', text: 'Percentage change is what lets you compare changes of completely different things. A seedling growing from 8 cm to 11 cm (37.5%) has grown far faster, for its size, than a tree growing from 8 m to 9 m (12.5%), even though the tree added a whole metre. Scientists, sports coaches and town planners all use percentage change for exactly this reason.' },
          { t: 'p', text: 'Increases are often written with a plus sign and decreases with a minus sign: `+37.5%` or `−12%`. The next lecture looks at decreases, and at why the choice of original matters so much.' },
          { t: 'check', q: 'A puppy’s mass goes from 4 kg to 5.4 kg. What is the percentage increase?', a: 'Change: 5.4 − 4 = 1.4 kg. Divide by the original: 1.4 ÷ 4 = 0.35. Multiply by 100: a 35% increase.' }
        ]
      },
      {
        title: 'Lecture 2: Decreases, and why the original matters',
        summary: 'Work out percentage decreases, explain why going up and coming back down give different percentages, and handle changes over 100%.',
        blocks: [
          { t: 'p', text: 'A decrease works in exactly the same way: the change is the amount lost, and you still divide by the original. A glacier that shrinks from 12.5 km long to 11.0 km has lost 1.5 km, and `1.5 ÷ 12.5 = 0.12`, so its length has fallen by 12%.' },
          { t: 'visual', v: { kind: 'blocks', groups: [{ count: 20, label: 'Original: 20', tone: 'brand' }, { count: 5, label: 'Increase: 5', tone: 'amber' }] } },
          { t: 'p', text: 'The blocks show something surprising. Going from 20 to 25 is an increase of 5, and 5 is a quarter of 20, so it is a **25% increase**. Coming back from 25 to 20 is a decrease of the same 5, but now the original is 25, and 5 is a fifth of 25, a **20% decrease**. Same change, different starting point, different percentage.' },
          { t: 'example', title: 'A fitter heart', question: 'After a term of training, a runner’s resting heart rate falls from 72 to 63 beats per minute. What is the percentage decrease?', steps: [
            'Find the change: 72 − 63 = 9 beats per minute.',
            'Divide by the original rate, the one before training: 9 ÷ 72 = 0.125.',
            'Multiply by 100: a 12.5% decrease.',
            'The tempting mistake is to divide by the new rate: 9 ÷ 63 ≈ 0.143, or 14.3%. That compares the change with the wrong amount.'
          ], answer: 'A 12.5% decrease' },
          { t: 'p', text: 'A good way to remember which amount to divide by: ask “which number came **first**?” The original is the before amount, whatever direction the change goes in. Dividing by the new amount is one of the most common percentage mistakes, and it always gives the wrong answer unless nothing changed at all.' },
          { t: 'p', text: 'Increases can be bigger than 100%. If something **doubles**, the change equals the original, so it is a **100% increase**, not 200%. Tripling is a 200% increase. A decrease, though, can never be more than 100%: losing 100% means losing everything, and you cannot lose more than everything.' },
          { t: 'check', q: 'A colony of bacteria in a dish grows from 2000 cells to 7000 cells. What is the percentage increase?', a: 'Change: 7000 − 2000 = 5000. Divide by the original: 5000 ÷ 2000 = 2.5. Multiply by 100: a 250% increase. (The colony is now 3.5 times its original size.)' },
          { t: 'check', q: 'A water butt drops from 80 litres to 60 litres, then is refilled back to 80 litres. What are the percentage decrease and the percentage increase?', a: 'Down: 20 ÷ 80 = 0.25, a 25% decrease. Back up: 20 ÷ 60 ≈ 0.333, about a 33.3% increase. The original is different each time.' }
        ]
      },
      {
        title: 'Lecture 3: Multipliers and changes in a row',
        summary: 'Turn any percentage change into a single multiplier, and combine several changes correctly by multiplying.',
        blocks: [
          { t: 'p', text: 'After a 15% increase you have the original 100% plus another 15%, which is 115% of the original. And 115% as a decimal is 1.15. So **a 15% increase is the same as multiplying by 1.15**. After a 15% decrease you have 100% − 15% = 85% left, so you multiply by 0.85. This single number is the **multiplier**: `1 + r/100` for an increase of r%, and `1 − r/100` for a decrease.' },
          { t: 'example', title: 'A growing town', question: 'A town of 24 000 people grows by 6% over five years. What is its new population?', steps: [
            'The multiplier for a 6% increase is 1 + 0.06 = 1.06.',
            'New population = 24 000 × 1.06 = 25 440.',
            'Check the long way: 6% of 24 000 is 1440, and 24 000 + 1440 = 25 440. ✓'
          ], answer: '25 440 people' },
          { t: 'p', text: 'Multipliers also work backwards, to find a percentage change: divide new by original. The seedling from Lecture 1 went from 8 cm to 11 cm, and `11 ÷ 8 = 1.375`. A multiplier of 1.375 means 37.5% more. A multiplier of 0.88 means 12% less.' },
          { t: 'p', text: 'The real power of multipliers shows when changes happen **one after another**. A sunflower grows 10% taller one week and 10% taller the next. That is not 20%. The second 10% is taken from the new, taller height, so the multipliers multiply: `1.1 × 1.1 = 1.21`, which is a 21% increase overall. The extra 1% is 10% of the first week’s growth.' },
          { t: 'example', title: 'Up 25%, then down 25%', question: 'A bee colony of 40 000 grows by 25% in spring and then shrinks by 25% in a poor summer. Is it back where it started?', steps: [
            'Spring: 40 000 × 1.25 = 50 000 bees.',
            'Summer: 50 000 × 0.75 = 37 500 bees.',
            'Overall multiplier: 1.25 × 0.75 = 0.9375, which is 93.75% of the original.',
            'So the colony is 100% − 93.75% = 6.25% smaller than it started.'
          ], answer: 'No: it ends at 37 500 bees, a 6.25% decrease overall' },
          { t: 'note', text: 'Percentages of different amounts cannot simply be added. To combine changes, multiply their multipliers. The order does not matter: down 25% then up 25% also gives 0.75 × 1.25 = 0.9375.' },
          { t: 'p', text: 'When the same percentage change happens again and again, you multiply by the same multiplier each time. That is **exponential growth**, the next big idea after this one, and it is how populations, bacteria and spreading weeds behave, at least while they have room to grow.' },
          { t: 'check', q: 'The area of a pond covered by lilies grows by 20% one week and by 50% the next. What is the overall percentage increase?', a: 'Multiply the multipliers: 1.2 × 1.5 = 1.8. A multiplier of 1.8 is an 80% increase, not 70%.' }
        ]
      },
      {
        title: 'Lecture 4: Reverse percentages and percentage points',
        summary: 'Find the original amount from the amount after a change, and tell a percentage change apart from a change in percentage points.',
        blocks: [
          { t: 'p', text: 'Sometimes you know the amount **after** a change and want the amount before. Because `new = original × multiplier`, you undo the change by dividing: `original = new ÷ multiplier`. This is called a **reverse percentage**.' },
          { t: 'example', title: 'Counting frogs', question: 'A pond survey finds 96 frogs, which is 20% fewer than last year. How many frogs were there last year?', steps: [
            'A 20% decrease has multiplier 0.8, so last year × 0.8 = 96.',
            'Undo it by dividing: 96 ÷ 0.8 = 120.',
            'Check: 20% of 120 is 24, and 120 − 24 = 96. ✓',
            'The tempting method is to add 20% back on to 96: 96 × 1.2 = 115.2. That is wrong, and the 0.2 of a frog is a hint. The 20% was a fifth of last year’s count, not of this year’s.'
          ], answer: '120 frogs last year' },
          { t: 'example', title: 'A bamboo stem', question: 'After growing 15% in a week, a bamboo stem is 1.38 m tall. How tall was it at the start of the week?', steps: [
            'A 15% increase has multiplier 1.15, so start × 1.15 = 1.38.',
            'Divide: 1.38 ÷ 1.15 = 1.2.',
            'Check: 1.2 × 1.15 = 1.38. ✓'
          ], answer: '1.2 m' },
          { t: 'p', text: 'One more trap appears when the amounts are themselves percentages. Suppose the share of pupils who walk to school rises from 40% to 50%. The share has gone up by 10 **percentage points**: 50 − 40 = 10. But the number of walkers (in a school whose size stays the same) has gone up by `10 ÷ 40 = 25%`. Both statements are true; they answer different questions.' },
          { t: 'note', text: 'A change in **percentage points** is a plain subtraction of two percentages. A **percentage change** compares the change with the original. Reports that mix them up can make a change sound much bigger or smaller than it is.' },
          { t: 'p', text: 'You now have three tools: percentage change (change ÷ original × 100), the multiplier (to apply or combine changes) and reverse percentages (divide by the multiplier). They all rest on one idea, that a percentage is always a percentage **of** something, and you must know which something.' },
          { t: 'check', q: 'A reservoir is 60% full and falls to 45% full. By how many percentage points has it fallen, and by what percentage has the amount of water fallen?', a: 'It has fallen by 60 − 45 = 15 percentage points. The water has fallen by 15 ÷ 60 = 0.25, which is a 25% decrease.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Whose personal best improved more?',
        field: 'sport',
        setup: 'Two members of a running club both set personal bests. Priya cut her 100 m time from 14.2 s to 13.5 s. Tom cut his 1500 m time from 6 minutes 10 seconds to 5 minutes 55 seconds. Tom says he improved far more, because he knocked off 15 seconds and Priya managed less than one second.',
        steps: [
          'Priya’s change: 14.2 − 13.5 = 0.7 s. Divide by her original time: 0.7 ÷ 14.2 ≈ 0.0493, a 4.9% decrease.',
          'Tom’s times in seconds: 6 min 10 s = 370 s and 5 min 55 s = 355 s. His change is 15 s.',
          'Divide by his original time: 15 ÷ 370 ≈ 0.0405, a 4.1% decrease.',
          'So relative to where each started, Priya improved more: 4.9% against 4.1%.',
          'Look at speed too. Priya’s average speed rose from 100 ÷ 14.2 ≈ 7.042 m/s to 100 ÷ 13.5 ≈ 7.407 m/s. The multiplier is 7.407 ÷ 7.042 ≈ 1.052, so her speed rose by about 5.2%, not 4.9%.'
        ],
        result: 'Priya’s improvement, 4.9% off her time, beats Tom’s 4.1%, even though his time fell by more than 20 times as many seconds.',
        insight: 'The raw changes, 15 s and 0.7 s, cannot be compared, because a 1500 m race is so much longer than a 100 m sprint. Percentage change puts them on the same scale. The speed calculation shows that the original matters as well: a 4.9% cut in time is a 5.2% rise in speed, because each percentage is measured against a different starting amount.'
      },
      {
        title: 'The butterfly count that did not recover',
        field: 'nature',
        setup: 'Volunteers walk the same route through a meadow every July and count the common blue butterflies they see. They counted 350 in 2022, 287 in 2023 and 344 in 2024. A local newsletter wrote: “Down 18%, then up 20%, so butterflies are doing better than ever.”',
        steps: [
          '2022 to 2023: the change is 350 − 287 = 63. Compared with the original: 63 ÷ 350 = 0.18, an 18% decrease.',
          '2023 to 2024: the change is 344 − 287 = 57, and the original this time is 287. 57 ÷ 287 ≈ 0.199, an increase of about 19.9%.',
          'The two percentages are of different amounts, so they cannot be added. Compare 2024 with 2022 directly: 350 − 344 = 6 fewer, and 6 ÷ 350 ≈ 0.017.',
          'So over the two years there was a decrease of about 1.7%.',
          'Check with multipliers: 0.82 × 1.199 ≈ 0.983, which is about 98.3% of the 2022 count, a 1.7% fall. ✓'
        ],
        result: 'The butterflies are still about 1.7% below their 2022 number, not doing better than ever.',
        insight: 'The rise of 19.9% sounds bigger than the fall of 18%, but it is measured from a smaller starting number, so it adds back fewer butterflies (57) than were lost (63). This is why ecologists always compare with a fixed starting year, called a baseline, instead of adding up yearly percentages.'
      },
      {
        title: 'Why frozen pipes burst',
        field: 'science',
        setup: 'Water is unusual: it expands when it freezes. At 0 °C, 1 cm³ of liquid water has a mass of about 1.000 g, but 1 cm³ of ice has a mass of only about 0.917 g. A garden pipe holds 2500 cm³ of water on a winter night.',
        steps: [
          'Take 1000 g of water. As liquid it fills about 1000 cm³. As ice, each 0.917 g needs 1 cm³, so it fills 1000 ÷ 0.917 ≈ 1090.5 cm³.',
          'Freezing: the change is 1090.5 − 1000 = 90.5 cm³, and 90.5 ÷ 1000 ≈ 0.0905, an increase of about 9%.',
          'Melting back: the same change of 90.5 cm³, but now compared with the ice’s volume. 90.5 ÷ 1090.5 ≈ 0.083, a decrease of about 8.3%.',
          'The pipe’s 2500 cm³ of water would freeze into 2500 ÷ 0.917 ≈ 2726 cm³ of ice: about 226 cm³ more than the pipe can hold.',
          'Reverse: an ice tray holds 218 cm³ of ice. The water it took is 218 ÷ 1.0905 ≈ 200 cm³.'
        ],
        result: 'Water grows by about 9% in volume as it freezes, and ice shrinks by about 8.3% as it melts. The pipe would need room for about 226 cm³ of extra ice, so it cracks.',
        insight: 'Freezing and melting are the same 90.5 cm³ change in opposite directions, but the percentages differ because the original is different each time. Saying “ice shrinks by 9% when it melts” would be a wrong-base mistake. The expansion also explains why ice floats and why rocks split when water freezes in their cracks.'
      },
      {
        title: 'More pixels than it looks',
        field: 'technology',
        setup: 'A computer screen is upgraded from 1920 × 1080 pixels to 2560 × 1440 pixels. Every pixel must be drawn many times a second, so the computer’s workload depends on how many pixels there are. A friend says each side grew by about 33%, so the screen has about 33% more pixels, or maybe 67%.',
        steps: [
          'Width: 2560 − 1920 = 640, and 640 ÷ 1920 ≈ 0.333, a 33.3% increase. Height: 1440 − 1080 = 360, and 360 ÷ 1080 ≈ 0.333, also 33.3%.',
          'Pixels before: 1920 × 1080 = 2 073 600. Pixels after: 2560 × 1440 = 3 686 400.',
          'Change: 3 686 400 − 2 073 600 = 1 612 800. Divide by the original: 1 612 800 ÷ 2 073 600 ≈ 0.778, a 77.8% increase.',
          'Multipliers explain it. Each side is multiplied by 4/3, so the area is multiplied by 4/3 × 4/3 = 16/9 ≈ 1.778.',
          'A jump to 3840 × 2160 doubles each side, so the pixel count is multiplied by 2 × 2 = 4: a 300% increase, not 100% or 200%.'
        ],
        result: 'The new screen has about 77.8% more pixels, so the computer has to draw almost twice as many each frame.',
        insight: 'When a change happens in two directions at once, the percentages multiply through their multipliers, they do not add. Adding 33% and 33% to get 67% misses the extra corner: the new strip of width also gets taller, which adds another 1/3 × 1/3 = 1/9, about 11%.'
      }
    ],
    python: {
      intro: 'Percentage change is a formula you use again and again, so it is a natural thing to write as a Python **function**: give it the original and the new amount, and it gives back the percentage. These examples build that function, use multipliers to compare growing by a percentage with growing by a fixed amount, and work reverse percentages backwards with a check.',
      examples: [
        {
          title: 'A percentage change function',
          explain: [
            '`pct_change(old, new)` is the formula `change ÷ original × 100`. The change is `new - old`, so it comes out negative for a decrease.',
            'The list holds a name, an original and a new amount for each example. The loop works out each percentage and chooses the word “increase” or “decrease” from its sign, printing the size with `abs(p)`.',
            'The two bee-colony lines show that going up from 40 000 to 50 000 (25%) and down again (20%) give different percentages, because the original is different.',
            'The last two lines show the classic mistake: dividing the heart-rate change by the new amount gives 14.3% instead of 12.5%.'
          ],
          code: `def pct_change(old, new):
    return (new - old) / old * 100

changes = [
    ('seedling height (cm)', 8, 11),
    ('resting heart rate', 72, 63),
    ('bee colony', 40000, 50000),
    ('bee colony, back down', 50000, 40000),
    ('bacteria in a dish', 2000, 7000),
    ('glacier length (km)', 12.5, 11),
]
for name, old, new in changes:
    p = pct_change(old, new)
    word = 'increase' if p > 0 else 'decrease'
    print(f'{name:<22}{old:>7} -> {new:<7}{abs(p):6.1f}% {word}')

print()
old, new = 72, 63
print(f'Right: change ÷ original = {(old - new) / old * 100:.1f}%')
print(f'Wrong: change ÷ new      = {(old - new) / new * 100:.1f}%')`,
          output: `seedling height (cm)        8 -> 11       37.5% increase
resting heart rate         72 -> 63       12.5% decrease
bee colony              40000 -> 50000    25.0% increase
bee colony, back down   50000 -> 40000    20.0% decrease
bacteria in a dish       2000 -> 7000    250.0% increase
glacier length (km)      12.5 -> 11       12.0% decrease

Right: change ÷ original = 12.5%
Wrong: change ÷ new      = 14.3%`,
          tryThis: [
            'Add the butterfly counts from the scenarios: 350 → 287 and 287 → 344. Do you get 18% and 19.9%?',
            'What does the function do if `old` is 0? Why can a percentage change not start from nothing?',
            'Add a line for something that stays the same, such as 30 → 30. Which word does the program choose, and how could you fix it?'
          ]
        },
        {
          title: 'Growing by a percentage or by a fixed amount',
          explain: [
            'Duckweed covers 2 m² of a pond. In the first model it grows by 15% of its **current** area each day, so the area is multiplied by 1.15 every day: after d days it is `start * 1.15 ** d`, where `**` means “to the power of”.',
            'In the second model it adds a fixed 0.3 m² each day, which is 15% of the **starting** area: `start + 0.3 * d`.',
            'After one day the two agree (2.30 m²). After that the percentage model pulls ahead, because each day’s 15% is taken from a bigger area. By day 20 it covers 32.73 m² against 8 m².',
            'The last printed line shows that two days of 15% growth is 32.25%, not 30%: the multipliers 1.15 × 1.15 = 1.3225. The chart draws both models.'
          ],
          code: `from bedrock import plot, show

start = 2.0      # area of duckweed on a pond, in square metres
days = list(range(0, 21))
by_percent = []
by_amount = []
for d in days:
    by_percent.append(start * 1.15 ** d)    # grows 15% of itself daily
    by_amount.append(start + 0.3 * d)       # adds 0.3 m² (15% of 2) daily

for d in (1, 2, 5, 10, 20):
    print(f'Day {d:>2}: +15% each day {by_percent[d]:6.2f} m²   '
          f'+0.3 m² each day {by_amount[d]:5.2f} m²')

total = (by_percent[2] - start) / start * 100
print(f'Two days of 15% growth is {total:.2f}%, not 30%')
plot(days, by_percent, label='grows by 15% each day')
plot(days, by_amount, label='grows by 0.3 m² each day')
show(title='Duckweed spreading on a pond', xlabel='day',
     ylabel='area covered (m²)')`,
          output: `Day  1: +15% each day   2.30 m²   +0.3 m² each day  2.30 m²
Day  2: +15% each day   2.64 m²   +0.3 m² each day  2.60 m²
Day  5: +15% each day   4.02 m²   +0.3 m² each day  3.50 m²
Day 10: +15% each day   8.09 m²   +0.3 m² each day  5.00 m²
Day 20: +15% each day  32.73 m²   +0.3 m² each day  8.00 m²
Two days of 15% growth is 32.25%, not 30%`,
          tryThis: [
            'Change 1.15 to 0.85 to model the duckweed dying back by 15% a day. Does it ever reach zero?',
            'Find the first day on which the percentage model covers more than 20 m² (print `d` inside an `if`).',
            'Work out the overall percentage increase after 10 days. Is it 150%, or something else?'
          ]
        },
        {
          title: 'Reverse percentages, with a check',
          explain: [
            '`multiplier(pct)` turns a percentage change into its multiplier: +15 gives 1.15 and −20 gives 0.8.',
            '`original(new, pct)` undoes the change by dividing by the multiplier, which is the reverse percentage method from Lecture 4.',
            'For each case the program also redoes the change on its answer (`back`), which should give the new amount again. This check is worth doing by hand too.',
            '`wrong` shows the common mistake of applying the opposite percentage to the new amount. It never gives the right answer: 115.2 frogs instead of 120.'
          ],
          code: `def multiplier(pct):
    return 1 + pct / 100          # +20% -> 1.2, -20% -> 0.8

def original(new, pct):
    return new / multiplier(pct)  # undo the change by dividing

cases = [('frogs counted', 96, -20),
         ('bamboo height (m)', 1.38, 15),
         ('town population', 50000, 25)]

for name, new, pct in cases:
    right = original(new, pct)
    wrong = new * multiplier(-pct)    # takes the % of the NEW amount
    back = right * multiplier(pct)    # redo the change to check
    print(f'{name}: now {new} after a {pct:+}% change')
    print(f'  original = {new} ÷ {multiplier(pct):g} = {right:g}'
          f'  (check: {right:g} × {multiplier(pct):g} = {back:g})')
    print(f'  wrong way gives {wrong:g}')`,
          output: `frogs counted: now 96 after a -20% change
  original = 96 ÷ 0.8 = 120  (check: 120 × 0.8 = 96)
  wrong way gives 115.2
bamboo height (m): now 1.38 after a +15% change
  original = 1.38 ÷ 1.15 = 1.2  (check: 1.2 × 1.15 = 1.38)
  wrong way gives 1.173
town population: now 50000 after a +25% change
  original = 50000 ÷ 1.25 = 40000  (check: 40000 × 1.25 = 50000)
  wrong way gives 37500`,
          tryThis: [
            'Add the ice tray from the scenarios: 218 cm³ of ice after a 9.05% increase. How much water went in?',
            'Try a 50% decrease that leaves 30. The wrong method gives 45. Why is the gap so much bigger for big percentages?',
            'Write a function `repeat(start, pct, times)` that applies the same percentage change several times in a row.'
          ]
        }
      ]
    }
  },

  proportion: {
    lectures: [
      {
        title: 'Lecture 1: Double one, double the other',
        summary: 'Decide whether two quantities are in direct proportion by testing a table, and explain why adding the same amount to both is not proportion.',
        blocks: [
          { t: 'p', text: 'Fill a bucket from a tap running at a steady rate. In 1 minute you collect 12 litres, in 2 minutes 24 litres, in 5 minutes 60 litres. Double the time and you double the water; multiply the time by 5 and the water is multiplied by 5. Two quantities linked like this are in **direct proportion**: whatever you multiply one by, the other is multiplied by the same number.' },
          { t: 'p', text: 'This is the same idea as scaling a ratio. Minutes to litres is always `1 : 12`, so `2 : 24` and `5 : 60` are just scaled-up copies. It follows that if you divide each amount of water by its time, you get the same number every time: `12 ÷ 1 = 24 ÷ 2 = 60 ÷ 5 = 12`. That gives a reliable **test** for proportion.' },
          { t: 'example', title: 'Testing two tables', question: 'Table A: lengths of wire of 2 m, 5 m and 8 m have masses of 30 g, 75 g and 120 g. Table B: a candle is 17 cm tall after 1 hour, 14 cm after 2 hours and 11 cm after 3 hours. Which table shows direct proportion?', steps: [
            'Table A: divide each mass by its length. 30 ÷ 2 = 15, 75 ÷ 5 = 15, 120 ÷ 8 = 15. Always 15 g per metre, so mass is proportional to length.',
            'Table B: divide each height by its time. 17 ÷ 1 = 17, 14 ÷ 2 = 7, 11 ÷ 3 ≈ 3.7. The answers keep changing, so it is not proportional.',
            'Another clue for B: doubling the time from 1 hour to 2 hours did not double the height. The candle even gets shorter as time goes on.'
          ], answer: 'Table A shows direct proportion (15 g for every metre). Table B does not.' },
          { t: 'p', text: 'The most common mistake with proportion is to **add instead of multiply**. Suppose 5 m of that wire has a mass of 75 g. How heavy is 7 m? It is tempting to say “2 more metres, so 2 more grams: 77 g”. But proportion works by multiplying. Each metre has a mass of 15 g, so 7 m has a mass of `7 × 15 = 105 g`.' },
          { t: 'note', text: 'In direct proportion the **ratio** stays fixed, not the difference. If one quantity is multiplied by a number, so is the other; adding the same amount to both breaks the link.' },
          { t: 'p', text: 'There is a second quick test: **none of one must give none of the other**. Zero minutes of tap running gives zero litres. Zero metres of wire has zero mass. The candle fails this test too: working back from the table, at 0 hours it was 20 cm tall, not 0 cm. Whenever there is a starting amount that is not zero, the quantities cannot be in direct proportion.' },
          { t: 'check', q: 'A cyclist riding at a steady speed covers 9 km in 30 minutes. How far does she ride in 50 minutes?', a: 'Distance is proportional to time. 9 ÷ 30 = 0.3 km per minute, so in 50 minutes she rides 50 × 0.3 = 15 km. (Or scale: 50 minutes is 5/3 of 30 minutes, and 5/3 × 9 = 15.)' }
        ]
      },
      {
        title: 'Lecture 2: The constant of proportionality',
        summary: 'Find the constant k from one pair of values, say what it means with its units, and use y = kx to find either quantity.',
        blocks: [
          { t: 'p', text: 'When y is directly proportional to x, written `y ∝ x`, the number you get from `y ÷ x` is always the same. Call it k, the **constant of proportionality**. Then `y = kx` for every pair of values. Finding k turns a proportion problem into a formula you can use again and again.' },
          { t: 'p', text: 'k always has a meaning: it is **the amount of y for one unit of x**. That is why it has units built from both quantities. For the tap, k = 12 litres per minute. For the wire, k = 15 grams per metre. Many famous quantities in science are constants of proportionality: speed (kilometres per hour), density (grams per cubic centimetre) and every unit conversion, like 100 centimetres per metre.' },
          { t: 'example', title: 'Filling a water butt', question: 'A hose fills a container with 12 litres in 1.5 minutes. How much water does it deliver in 4 minutes, and how long does it take to fill a 200-litre water butt?', steps: [
            'Find k = volume ÷ time = 12 ÷ 1.5 = 8 litres per minute.',
            'So volume = 8 × time. In 4 minutes: 8 × 4 = 32 litres.',
            'For 200 litres, rearrange: time = volume ÷ 8 = 200 ÷ 8 = 25 minutes.',
            'Check: 8 litres a minute for 25 minutes is 8 × 25 = 200 litres. ✓'
          ], answer: '32 litres in 4 minutes, and 25 minutes to fill the water butt' },
          { t: 'p', text: 'You can also turn the proportion round. If volume = 8 × time, then time = (1/8) × volume, so time is proportional to volume with constant `1/8 = 0.125` minutes per litre (7.5 seconds for each litre). Both versions are correct. What matters is being clear which quantity is “per” which.' },
          { t: 'example', title: 'Density as a constant', question: 'The mass of a piece of aluminium is proportional to its volume, with k = 2.7 g per cm³. Find the mass of a 40 cm³ block and the volume of a 270 g block.', steps: [
            'Mass = 2.7 × volume. For 40 cm³: 2.7 × 40 = 108 g.',
            'For the volume, divide by k: 270 ÷ 2.7 = 100 cm³.',
            'Check: 2.7 × 100 = 270. ✓'
          ], answer: '108 g, and 100 cm³' },
          { t: 'check', q: '5 miles is about 8 km. Find k in kilometres per mile and use it to convert a marathon, 26.2 miles, into kilometres.', a: 'k = 8 ÷ 5 = 1.6 km per mile, so 26.2 miles ≈ 26.2 × 1.6 = 41.92 km. The official distance is 42.195 km: the gap is because 1 mile is really about 1.609 km, and a marathon is slightly more than 26.2 miles.' }
        ]
      },
      {
        title: 'Lecture 3: The graph of direct proportion',
        summary: 'Recognise direct proportion from its graph, read k as the gradient, and tell a proportional line from a line that is merely straight.',
        blocks: [
          { t: 'p', text: 'Plot the pairs of values from `y = kx` and they lie on a **straight line through the origin**, the point (0, 0). Both features have reasons. The line is straight because every step of 1 across adds the same amount, k, upwards. It passes through the origin because when x = 0, y = k × 0 = 0: none of one gives none of the other.' },
          { t: 'visual', v: { kind: 'graph', plot: 'through-origin' } },
          { t: 'p', text: 'The solid line is `y = 2x`. It passes through (0, 0), (2, 4) and (4, 8), and from any of those points, going 2 across means going 4 up. That rate, `4 ÷ 2 = 2`, is the **gradient**, and it is exactly k. A steeper line means a bigger k: more y for each unit of x. The dashed line is also straight and has the same steepness, but it starts at 2 when x = 0, so it is not direct proportion.' },
          { t: 'example', title: 'Reading k from a graph', question: 'A graph of mass against volume for olive oil is a straight line through the origin that passes through (50 cm³, 46 g). Find k, the mass of 250 cm³ of oil, and the volume of 1 kg of oil.', steps: [
            'k = gradient = 46 ÷ 50 = 0.92 g per cm³ (this is the density of the oil).',
            'Mass of 250 cm³: 0.92 × 250 = 230 g.',
            '1 kg is 1000 g, so volume = 1000 ÷ 0.92 ≈ 1087 cm³, a little more than a litre.'
          ], answer: 'k = 0.92 g/cm³; 250 cm³ has a mass of 230 g; 1 kg of oil fills about 1087 cm³' },
          { t: 'p', text: 'Be careful: a straight line alone is not enough. Converting temperatures uses `°F = 1.8 × °C + 32`, which is a straight line, but it crosses the axis at 32, not 0. So 10 °C is 50 °F, and 20 °C is 68 °F, not 100 °F. Doubling the Celsius temperature does not double the Fahrenheit one, and 20 °C is not “twice as hot” as 10 °C in any real sense.' },
          { t: 'note', text: 'Direct proportion = a straight line **and** through the origin. A line `y = mx + c` with c not equal to 0 is linear, but not proportional. You will meet the full story of straight-line graphs, gradient and y-intercept, in linear graphs.' },
          { t: 'check', q: 'Which of these is direct proportion: (a) metres to centimetres, (b) degrees Celsius to kelvin, where K = °C + 273.15?', a: '(a) Yes: centimetres = 100 × metres, a line through the origin with k = 100. (b) No: adding 273.15 means 0 °C is 273.15 K, not 0 K, so the line does not pass through the origin.' }
        ]
      },
      {
        title: 'Lecture 4: Solving problems, and when proportion breaks',
        summary: 'Solve proportion problems by scaling or by the unitary method, and spot situations where direct proportion does not apply.',
        blocks: [
          { t: 'p', text: 'There are three ways into a direct proportion problem, and they always agree. **Scaling**: find how many times bigger one value is and multiply the other by the same number. **The unitary method**: work out the amount for one unit, then multiply. **The formula**: find k and use `y = kx`. The unitary method and the formula are really the same thing, since k is the amount for one unit.' },
          { t: 'example', title: 'Two methods, one answer', question: 'A garden sprinkler delivers 45 litres of water in 6 minutes. How long does it take to deliver 120 litres?', steps: [
            'Unitary method: 45 ÷ 6 = 7.5 litres per minute. Then 120 ÷ 7.5 = 16 minutes.',
            'Scaling: 120 litres is 120 ÷ 45 = 8/3 times as much water, so it takes 8/3 × 6 = 16 minutes.',
            'Both give 16 minutes, so the answer is checked.'
          ], answer: '16 minutes' },
          { t: 'p', text: 'Use scaling when the multiplier is friendly (double, ten times) and the unitary method when it is awkward. Either way, do a sense check: more water should take more time, and roughly 2.7 times the water should take roughly 2.7 times as long.' },
          { t: 'p', text: 'Knowing when **not** to use proportion matters just as much. It breaks when there is a fixed starting amount, like the 32 in Fahrenheit. It breaks when something stops behaving the same way: a spring stretches in proportion to the force only up to a limit, then it deforms. It breaks in the kitchen too: doubling a cake recipe doubles the ingredients, but a cake twice the size does not need twice as long in the oven.' },
          { t: 'example', title: 'The tile trap', question: 'A patio of 9 m² needs 100 square tiles with sides of 30 cm. How many tiles with sides of 60 cm would it need? Is it 50?', steps: [
            'A 30 cm tile covers 0.3 × 0.3 = 0.09 m², and 9 ÷ 0.09 = 100 tiles. ✓',
            'A 60 cm tile covers 0.6 × 0.6 = 0.36 m², which is 4 times as much, not 2 times.',
            'So you need 9 ÷ 0.36 = 25 tiles.',
            'The number of tiles is proportional to the patio’s area, not to the tile’s side length. Doubling the side multiplies a tile’s area by 4.'
          ], answer: '25 tiles, not 50' },
          { t: 'note', text: 'Before using `y = kx`, ask two questions. Does none of x give none of y? Does doubling x really double y? If either answer is no, it is not direct proportion.' },
          { t: 'p', text: 'Some quantities go the opposite way: more people sharing a job means **less** time each. That is **inverse proportion**, coming later. And when something is multiplied by the same number again and again, you get **exponential growth**, which builds on both proportion and percentage change.' },
          { t: 'check', q: 'Two people take 6 hours to paint a fence. Is the number of people directly proportional to the time taken?', a: 'No. Doubling the number of people should roughly halve the time, not double it. More of one gives less of the other, which is inverse proportion, not direct proportion.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Scaling a bread recipe',
        field: 'cooking',
        setup: 'A recipe for one loaf of bread uses 500 g of strong flour, 320 ml of water, 7 g of dried yeast and 10 g of salt, and bakes for about 30 minutes. A school cookery club has 750 g of flour left in one bag and a new 1.5 kg bag. They want to use up the 750 g first.',
        steps: [
          'Every ingredient is proportional to the flour. Scale factor = 750 ÷ 500 = 1.5.',
          'Water: 320 × 1.5 = 480 ml. Yeast: 7 × 1.5 = 10.5 g. Salt: 10 × 1.5 = 15 g.',
          'Check with the constant: water per gram of flour = 320 ÷ 500 = 0.64 ml per g. And 480 ÷ 750 = 0.64 as well, so the dough has exactly the same wetness. ✓',
          'With the 1.5 kg bag, the scale factor is 1500 ÷ 500 = 3: 960 ml of water, 21 g of yeast and 30 g of salt, which makes 3 normal loaves.',
          'The adding mistake: someone thinks “250 g more flour, so add 250 to everything”. That gives 570 ml of water and 257 g of yeast. The water per gram of flour becomes 570 ÷ 750 = 0.76, a sloppy dough, and the yeast is ruined completely.'
        ],
        result: 'The 750 g batch needs 480 ml of water, 10.5 g of yeast and 15 g of salt. The 1.5 kg bag makes three loaves with 960 ml, 21 g and 30 g.',
        insight: 'The ingredients are in direct proportion, but the baking time is not. Three normal loaves in the oven together still take about 30 minutes, because each loaf is the same size. One giant loaf made from 1.5 kg of flour would need longer than 30 minutes, but nowhere near 90, because heat only has to reach the centre, and the centre is not three times further in.'
      },
      {
        title: 'Is the current proportional to the voltage?',
        field: 'physics',
        setup: 'In a science lesson, a class measures the current through a resistor at different voltages: 0.10 A at 2.0 V, 0.20 A at 4.0 V, 0.30 A at 6.0 V and 0.45 A at 9.0 V. Then they repeat the experiment with a small filament lamp: 0.20 A at 2.0 V, 0.30 A at 4.0 V and 0.36 A at 6.0 V.',
        steps: [
          'Resistor: current ÷ voltage = 0.10 ÷ 2.0 = 0.05, 0.20 ÷ 4.0 = 0.05, 0.30 ÷ 6.0 = 0.05 and 0.45 ÷ 9.0 = 0.05. The same every time, so the current is proportional to the voltage, with k = 0.05 A per volt.',
          'The model is current = 0.05 × voltage. At 12 V it predicts 0.05 × 12 = 0.60 A. To get 0.25 A you need 0.25 ÷ 0.05 = 5 V.',
          'Physicists usually turn this round: voltage ÷ current = 2.0 ÷ 0.10 = 20, the **resistance**, 20 ohms (Ω). This is Ohm’s law.',
          'Lamp: voltage ÷ current = 2.0 ÷ 0.20 = 10 Ω, then 4.0 ÷ 0.30 ≈ 13.3 Ω, then 6.0 ÷ 0.36 ≈ 16.7 Ω. The ratio changes, so the lamp is not proportional.',
          'Assuming proportion from the lamp’s first reading would predict 0.20 × 3 = 0.60 A at 6.0 V, but only 0.36 A was measured.'
        ],
        result: 'The resistor obeys direct proportion with a resistance of 20 Ω, so its current at 12 V should be 0.60 A. The lamp does not: its resistance rises from 10 Ω to about 16.7 Ω as the voltage goes up.',
        insight: 'The lamp’s filament gets hotter as more current flows, and hot metal resists current more. A graph of the lamp’s readings curves over instead of following a straight line through the origin. Proportion is a property you must check with data, not something to assume.'
      },
      {
        title: 'Fuel for a long drive',
        field: 'travel',
        setup: 'On a 450 km motorway trip, a family car used 27 litres of fuel. The family is planning a 1240 km drive to the Scottish Highlands on similar roads. The tank holds 50 litres, and they never want it to drop below 8 litres.',
        steps: [
          'Assume fuel used is proportional to distance on similar roads. k = 27 ÷ 450 = 0.06 litres per km, which is 6 litres per 100 km.',
          'Fuel for the whole trip: 0.06 × 1240 = 74.4 litres. That is more than a full tank, so they must stop to refuel.',
          'Usable fuel per tankful: 50 − 8 = 42 litres. Distance on 42 litres: 42 ÷ 0.06 = 700 km.',
          'So, starting with a full tank, they should refuel before 700 km. The remaining 1240 − 700 = 540 km then needs 0.06 × 540 = 32.4 litres, which a full tank covers easily.',
          'Turned round, the same proportion says the car goes 1 ÷ 0.06 ≈ 16.7 km on each litre.'
        ],
        result: 'The drive needs about 74 litres of fuel, so the family should plan one refuelling stop within the first 700 km.',
        insight: 'Proportion is a model here, and it only holds when conditions match the test drive. Stop-start town traffic, steep hills or driving much faster all use more fuel per kilometre, which changes k. Planners leave a reserve because a real journey never matches the model exactly. The adding trap would be to say “790 km further, so 790 more litres”, a nonsense answer that a sense check catches at once.'
      },
      {
        title: 'How tall is that tree?',
        field: 'nature',
        setup: 'A group wants the height of an oak tree in a park without climbing it. At 3 pm, a 1.5 m pole standing upright casts a shadow 2.0 m long, and at the same moment the tree’s shadow is 18.4 m long. An hour later, as the Sun sinks lower, the pole’s shadow has grown to 2.6 m.',
        steps: [
          'The Sun is so far away that its rays arrive parallel. So at any one moment, each upright object and its shadow make a triangle of the same shape, and height is proportional to shadow length.',
          'k = height ÷ shadow for the pole = 1.5 ÷ 2.0 = 0.75 metres of height per metre of shadow.',
          'Tree height = 0.75 × 18.4 = 13.8 m.',
          'An hour later the Sun is in a different place, so k has changed: 1.5 ÷ 2.6 ≈ 0.58. The tree’s shadow would now be 18.4 × 2.6 ÷ 2.0 ≈ 23.9 m long.',
          'The adding mistake: the tree’s shadow is 18.4 − 2.0 = 16.4 m longer than the pole’s, so someone adds 16.4 m to the pole and gets 17.9 m. That is about 4 m too tall.'
        ],
        result: 'The oak tree is about 13.8 m tall.',
        insight: 'Proportion only holds for measurements taken at the same moment. Mixing the 3 pm tree shadow with the 4 pm pole shadow would give 18.4 × 1.5 ÷ 2.6 ≈ 10.6 m, a wrong height. The idea is ancient: there is a story, more than 2500 years old, of the height of an Egyptian pyramid being found from its shadow in just this way.'
      }
    ],
    python: {
      intro: 'Direct proportion boils down to one number, k, so Python can test for it, estimate it from real measurements and use it to scale whole lists of values. These examples check tables for a constant `y ÷ x`, fit a line through the origin to experimental data and draw it, and scale a recipe while showing what the adding mistake would do.',
      examples: [
        {
          title: 'Testing tables for proportion',
          explain: [
            '`check_table` takes a name and two lists. `zip(xs, ys)` pairs up the values, so the list `ks` holds `y ÷ x` for each pair. `round(..., 6)` stops tiny computer rounding errors from making equal ratios look different.',
            '`all(k == ks[0] for k in ks)` is `True` only if every ratio equals the first one, which is the test for direct proportion from Lecture 1.',
            'The tap and wire tables pass, with k = 12 litres per minute and k = 15 grams per metre. Celsius to Fahrenheit is a straight-line rule but fails the test, because of the + 32. The candle fails too.'
          ],
          code: `def check_table(name, xs, ys):
    ks = [round(y / x, 6) for x, y in zip(xs, ys)]
    print(name)
    print('  y ÷ x:', ', '.join(f'{k:g}' for k in ks))
    if all(k == ks[0] for k in ks):
        print(f'  proportional, with k = {ks[0]:g}')
    else:
        print('  not proportional: y ÷ x keeps changing')

check_table('tap: minutes -> litres', [1, 2, 5, 8], [12, 24, 60, 96])
check_table('wire: metres -> grams', [2, 5, 8], [30, 75, 120])
check_table('temperature: °C -> °F', [10, 20, 30], [50, 68, 86])
check_table('candle: hours -> cm tall', [1, 2, 3], [17, 14, 11])`,
          output: `tap: minutes -> litres
  y ÷ x: 12, 12, 12, 12
  proportional, with k = 12
wire: metres -> grams
  y ÷ x: 15, 15, 15
  proportional, with k = 15
temperature: °C -> °F
  y ÷ x: 5, 3.4, 2.86667
  not proportional: y ÷ x keeps changing
candle: hours -> cm tall
  y ÷ x: 17, 7, 3.66667
  not proportional: y ÷ x keeps changing`,
          tryThis: [
            'Add the resistor readings from the scenarios: voltages `[2, 4, 6, 9]` and currents `[0.1, 0.2, 0.3, 0.45]`.',
            'Add the lamp readings, `[2, 4, 6]` and `[0.2, 0.3, 0.36]`, and check that it fails.',
            'Real measurements are never perfect. Change the test so ratios within 2% of the first one count as equal.'
          ]
        },
        {
          title: 'Finding k from an experiment',
          explain: [
            'Five forces were hung on a spring and the stretch measured each time. Real measurements wobble, so `stretch ÷ force` comes out slightly different for each one (1.600, 1.550, 1.467 …).',
            'The best single estimate of k is the **mean** of those ratios: `sum(ratios) / len(ratios)` adds them up and divides by how many there are. That gives k ≈ 1.52 cm per newton.',
            'With k known, the model `stretch = k × force` predicts the stretch for a force that was never tested: about 9.9 cm for 6.5 N.',
            '`scatter` draws the measurements as points and `plot` draws the model as a straight line from (0, 0). The points sit close to the line, which is what direct proportion looks like on a graph of real data.'
          ],
          code: `from bedrock import scatter, plot, show

force = [1, 2, 3, 4, 5]                 # newtons
stretch = [1.6, 3.1, 4.4, 6.1, 7.4]     # centimetres, measured

ratios = []
for f, s in zip(force, stretch):
    ratios.append(s / f)
    print(f'{f} N -> {s} cm   stretch ÷ force = {s / f:.3f}')

k = sum(ratios) / len(ratios)           # the mean of the ratios
print(f'Estimate of k: {k:.2f} cm per newton')
print(f'Model: stretch = {k:.2f} × force')
print(f'Prediction for 6.5 N: {k * 6.5:.1f} cm')

line_x = [0, 6.5]
line_y = [0, k * 6.5]
scatter(force, stretch, label='measurements')
plot(line_x, line_y, label=f'stretch = {k:.2f} × force')
show(title='Stretching a spring', xlabel='force (N)',
     ylabel='stretch (cm)')`,
          output: `1 N -> 1.6 cm   stretch ÷ force = 1.600
2 N -> 3.1 cm   stretch ÷ force = 1.550
3 N -> 4.4 cm   stretch ÷ force = 1.467
4 N -> 6.1 cm   stretch ÷ force = 1.525
5 N -> 7.4 cm   stretch ÷ force = 1.480
Estimate of k: 1.52 cm per newton
Model: stretch = 1.52 × force
Prediction for 6.5 N: 9.9 cm`,
          tryThis: [
            'Add a sixth reading past the spring’s limit, 8 N with a stretch of 14.5 cm. What happens to k and to the chart?',
            'Use the model backwards: what force would stretch the spring by 5 cm?',
            'Change one measurement by a lot (say 4.4 to 5.4). How much does the estimate of k move?'
          ]
        },
        {
          title: 'Scaling a recipe, and the adding mistake',
          explain: [
            'The recipe is a list of (name, amount, unit) items for one loaf. Every ingredient is proportional to the flour, so one scale factor, 750 ÷ 500 = 1.5, works for all of them.',
            'For each item the loop works out the correct scaled amount, `amount * factor`, and also what you would get by wrongly adding the same extra 250 to everything.',
            'The last line checks the constant of proportionality, water per gram of flour. Scaling keeps it at 0.64; adding changes it to 0.76, so the dough would be much wetter, and the yeast would be wildly wrong.'
          ],
          code: `recipe = [('flour', 500, 'g'), ('water', 320, 'ml'),
          ('yeast', 7, 'g'), ('salt', 10, 'g')]

flour_now = 750
factor = flour_now / 500                # scale factor for every item
extra = flour_now - 500                 # what the adding mistake uses
print(f'Scale factor = {flour_now} ÷ 500 = {factor:g}')
print(f'{"item":<7}{"recipe":>8}{"scaled":>9}{"adding":>9}')
for name, amount, unit in recipe:
    scaled = amount * factor
    added = amount + extra
    print(f'{name:<7}{amount:>5} {unit:<2}{scaled:>6g} {unit:<2}'
          f'{added:>6} {unit}')

print(f'Water per gram of flour: recipe {320 / 500:.2f}, '
      f'scaled {320 * factor / flour_now:.2f}, '
      f'adding {(320 + extra) / flour_now:.2f}')`,
          output: `Scale factor = 750 ÷ 500 = 1.5
item     recipe   scaled   adding
flour    500 g    750 g    750 g
water    320 ml   480 ml   570 ml
yeast      7 g   10.5 g    257 g
salt      10 g     15 g    260 g
Water per gram of flour: recipe 0.64, scaled 0.64, adding 0.76`,
          tryThis: [
            'Set `flour_now = 1500` for the new bag. Do you get the three-loaf amounts from the scenario?',
            'Set `flour_now = 200` for a small roll. Which column now gives a negative number, and why is that a giveaway?',
            'Add a line to the recipe for 15 g of olive oil and check it scales with everything else.'
          ]
        }
      ]
    }
  }
};
