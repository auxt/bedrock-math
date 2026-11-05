import type { LessonContent } from './types';

// Tiers 0–2: bedrock to age 12–13. Short sentences, everyday words, one idea at a time.
export const LESSONS_A: Record<string, LessonContent> = {
  pv: {
    big: 'Where a digit sits tells you what it is worth. Each place is worth ten times the place to its right, and the decimal point marks where whole numbers stop and parts of one begin.',
    visual: { kind: 'placevalue', number: '3.472' },
    sections: [
      { title: 'Places to the left of the point', body: [
        'Reading right to left from the point, the places are **ones**, **tens**, **hundreds**, **thousands**. Each is ten times bigger than the one before.',
        'In `4050` the 4 means four thousands and the 5 means five tens. The zeros are placeholders: they show that there are no hundreds and no ones.'
      ] },
      { title: 'Places to the right of the point', body: [
        'After the point the pattern carries on getting ten times smaller: **tenths**, **hundredths**, **thousandths**.',
        'In `3.472` the 4 is 4 tenths, the 7 is 7 hundredths and the 2 is 2 thousandths. So `3.472 = 3 + 0.4 + 0.07 + 0.002`.'
      ] },
      { title: 'Why it matters', body: [
        'A digit one place further right is worth ten times less. That is why 0.5 m is half a metre but 0.05 m is only five centimetres.'
      ] }
    ],
    example: {
      question: 'What is the value of the 6 in 12.065?',
      steps: ['Find the point: 12 is the whole-number part.', 'After the point: 0 is in the tenths place, 6 is in the hundredths place, 5 is in the thousandths place.', 'So the 6 is worth 6 hundredths.'],
      answer: '6 hundredths, which is 0.06'
    },
    watch: [
      { mistake: 'Reading 0.07 as “seven tenths”.', fix: 'Count the places after the point: the first is tenths, the second is hundredths. 0.07 is 7 hundredths.', misc: 'place-value' },
      { mistake: 'Thinking a zero after the point does nothing.', fix: 'Zeros hold places. 0.5 and 0.05 are very different: the zero pushes the 5 one place to the right, making it ten times smaller.' }
    ],
    words: [['Digit', 'One of the symbols 0 to 9.'], ['Place value', 'What a digit is worth because of where it sits.'], ['Tenth', 'One part when one whole is split into 10 equal parts: 0.1.'], ['Hundredth', 'One part when one whole is split into 100 equal parts: 0.01.']],
    think: 'If you move every digit of 3.472 one place to the left, what number do you get, and how many times bigger is it?'
  },

  dec: {
    big: 'To compare decimals, line up the points and compare digit by digit from the left: whole numbers first, then tenths, then hundredths. A decimal with more digits is not always bigger.',
    visual: { kind: 'numberline', from: 0.2, to: 0.5, step: 0.05, points: [{ at: 0.35, label: '0.35' }, { at: 0.4, label: '0.4' }] },
    sections: [
      { title: 'Start with the biggest place', body: [
        'Which is bigger, 0.4 or 0.35? Write them one under the other with the points lined up. Then compare the places from left to right, starting with the biggest.',
        'Both have 0 ones. In the tenths place, 0.4 has 4 and 0.35 has 3. Four tenths is more than three tenths, so **0.4 is bigger**. The first place where the digits differ decides it, so you can stop there.',
        'The whole-number part always comes first: 2.1 is bigger than 1.99, because 2 ones beats 1 one.'
      ] },
      { title: 'Fill the gaps with zeros', body: [
        'A zero on the end of a decimal does not change its value: `0.4 = 0.40`, because 4 tenths is the same amount as 40 hundredths.',
        'Writing 0.40 and 0.35 gives both numbers the same number of places. Now you are comparing like with like: 40 hundredths beats 35 hundredths.',
        'Only zeros on the end are safe. A zero straight after the point, as in 0.05, pushes the 5 into a smaller place and changes the number.'
      ] },
      { title: 'Why longer is not larger', body: [
        'With whole numbers, more digits does mean bigger: 1000 is more than 999. After the point it does not work, because each extra digit is a smaller and smaller piece.',
        'The extra 5 in 0.35 is only 5 hundredths. That is not enough to make up for the missing tenth, which is worth 10 hundredths. On the number line, 0.4 sits to the right of 0.35.',
        'We write `0.4 > 0.35` (greater than) or `0.35 < 0.4` (less than). The open side of the sign faces the bigger number.'
      ] }
    ],
    example: {
      question: 'Three long jumps measure 4.6 m, 4.06 m and 4.65 m. Put them in order, longest first.',
      steps: [
        'All three have 4 whole metres, so the part after the point decides.',
        'Give each one two decimal places: 4.60, 4.06 and 4.65.',
        'Compare the tenths: 6, 0 and 6. With 0 tenths, 4.06 is the shortest.',
        '4.60 and 4.65 both have 6 tenths, so compare the hundredths: 5 beats 0, so 4.65 is the longest.'
      ],
      answer: '4.65 m, then 4.6 m, then 4.06 m'
    },
    watch: [
      { mistake: 'Thinking 0.35 is bigger than 0.4 because 35 is bigger than 4.', fix: 'Fill the gap with a zero: 0.40 and 0.35. Now both are in hundredths, and 40 beats 35.', misc: 'longer-larger' },
      { mistake: 'Comparing the last digits instead of the first.', fix: 'Start at the left, with the biggest place. The first place where the digits differ decides which number is bigger.', misc: 'place-value' }
    ],
    words: [['Greater than, >', 'Bigger than. 0.4 > 0.35 means 0.4 is bigger.'], ['Less than, <', 'Smaller than. 0.35 < 0.4 means 0.35 is smaller.'], ['Decimal place', 'A place after the point: tenths, hundredths, thousandths and so on.'], ['Order', 'Arrange from smallest to largest, or from largest to smallest.']],
    think: 'Is there a number between 0.3 and 0.31? How could you write one down?'
  },

  mult: {
    big: 'Multiplying is a quick way to add equal groups. `6 × 4` means 6 groups of 4. Set them out as a rectangle, 6 columns of 4 squares, and there are 24 squares.',
    visual: { kind: 'area', w: 6, h: 4, shape: 'rectangle' },
    sections: [
      { title: 'Equal groups', body: [
        '`6 × 4` means 6 groups of 4. You could add them: 4 + 4 + 4 + 4 + 4 + 4 = 24. Multiplying gets the same answer much faster, once you know the fact.',
        'The groups must be the same size. Three teams with 5, 5 and 4 players is not 3 × 5.'
      ] },
      { title: 'Turn it round', body: [
        'Look at the rectangle. Count it in columns and you get 6 columns of 4. Count it in rows and you get 4 rows of 6. It is the same 24 squares either way, so `6 × 4 = 4 × 6`.',
        'This halves the work: once you know 6 × 4, you also know 4 × 6. It works for every multiplication.'
      ] },
      { title: 'Build new facts from ones you know', body: [
        '**One more group:** 6 × 8 is one more 8 than 5 × 8. So 6 × 8 = 40 + 8 = 48.',
        '**Double:** 4 × 7 is double 2 × 7. Double 14 is 28.',
        '**One group fewer:** 9 × 6 is one 6 less than 10 × 6. So 9 × 6 = 60 − 6 = 54.'
      ] }
    ],
    example: {
      question: 'A school hall has 8 rows of chairs with 7 chairs in each row. How many chairs are there?',
      steps: [
        '8 rows of 7 means 8 groups of 7: `8 × 7`.',
        'Picture each row as 5 chairs and 2 chairs. That splits the hall into two blocks with easier facts.',
        'The block of 5s: 8 × 5 = 40. The block of 2s: 8 × 2 = 16.',
        'Put them back together: 40 + 16 = 56.'
      ],
      answer: '56 chairs'
    },
    watch: [
      { mistake: 'Adding instead of multiplying: 6 × 4 = 10.', fix: 'The × sign means “groups of”. 6 + 4 is 10, but 6 groups of 4 is 24.', misc: 'add-instead' },
      { mistake: 'Adding the wrong number when building a fact: going from 6 × 8 = 48 to 7 × 8 by adding 7, and getting 55.', fix: '7 × 8 is one more group of 8, so add 8: 48 + 8 = 56.', misc: 'skip-count' }
    ],
    words: [['Multiply', 'Find the total of a number of equal groups.'], ['Product', 'The answer to a multiplication: 24 is the product of 6 and 4.'], ['Factor', 'A number being multiplied: in 6 × 4 = 24, the factors are 6 and 4.'], ['Array', 'Objects set out in equal rows and columns.']],
    think: 'You know that 10 × 7 = 70. How could you use it to find 9 × 7 and 11 × 7 without counting?'
  },

  eq0: {
    big: 'The equals sign means “is the same amount as”. Like a pair of balance scales, both sides of `=` must weigh the same, whatever is written on each side.',
    visual: { kind: 'balance', left: '8 + 4', right: '10 + 2' },
    sections: [
      { title: 'What = really means', body: [
        'Many people read = as “now write the answer”. It really means **the same as**. `3 + 4 = 7` says that 3 + 4 and 7 are the same amount.',
        'So `7 = 3 + 4` is just as true. The answer does not have to be on the right.'
      ] },
      { title: 'Think of balance scales', body: [
        'Picture scales with a pan on each side. Whatever is on the left must weigh exactly the same as whatever is on the right, or the scales tip.',
        '`8 + 4 = 10 + 2` is true, because both sides make 12. Neither side is “the answer”. They are two different ways of making the same amount.'
      ] },
      { title: 'Keeping it balanced', body: [
        'Add the same amount to both pans and the scales stay level. Take the same amount from both and they still stay level.',
        'Start with `5 + 2 = 7`. Add 3 to both sides: `5 + 2 + 3 = 7 + 3`. Both sides are now 10, so it still balances. Change only one side and it would tip.',
        'This one idea is how you will solve every equation later on.'
      ] }
    ],
    example: {
      question: 'What number goes in the box?   9 + 6 = ☐ + 10',
      steps: [
        'Work out the side you can: 9 + 6 = 15.',
        'The scales balance, so the right side must also make 15: ☐ + 10 = 15.',
        'What number add 10 makes 15? It is 5.',
        'Check both sides: 9 + 6 = 15 and 5 + 10 = 15. They match.'
      ],
      answer: '5'
    },
    watch: [
      { mistake: 'Writing 15 in the box, because 9 + 6 = 15.', fix: '15 is only the left side. Test it: 15 + 10 = 25, and 25 is not 15, so the scales would tip. Make the two sides match.', misc: 'equals-answer' },
      { mistake: 'Thinking `12 = 8 + 4` is written the wrong way round.', fix: 'A balance works both ways. If the two sides are the same amount, it does not matter which one comes first.' }
    ],
    words: [['Equals sign, =', 'Shows that two amounts are the same.'], ['Equation', 'A statement that two amounts are equal, with = between them.'], ['Side', 'Everything to the left of =, or everything to the right of it.'], ['Balanced', 'Both sides are the same amount.']],
    think: 'Without adding anything up, how can you tell that 37 + 25 = 36 + 26 is balanced?'
  },

  neg: {
    big: 'Negative numbers are numbers below zero, like −3 °C on a cold night. On a number line they sit to the left of 0, and the further left a number is, the smaller it is.',
    visual: { kind: 'numberline', from: -5, to: 5, step: 1, points: [{ at: -3, label: '−3' }, { at: 2, label: '2' }], jumps: [{ from: -3, to: 2, label: '+ 5' }] },
    sections: [
      { title: 'Below zero', body: [
        'A thermometer goes below 0 °C on frosty nights. −4 °C means 4 degrees below zero. The minus sign tells you which side of zero the number is on.',
        'Lifts use them too. Floor 0 is the ground floor, so floor −2 is two floors underground.'
      ] },
      { title: 'Which is bigger?', body: [
        'Numbers get bigger as you move right along the number line. −2 is to the right of −5, so −2 is bigger: `−2 > −5`.',
        'Think about temperature: −2 °C is warmer than −5 °C. Every positive number is bigger than every negative number, and zero sits between them.'
      ] },
      { title: 'Adding and taking away: move along the line', body: [
        'Adding moves you right. Taking away moves you left. Crossing zero is just one more step.',
        '`−3 + 5`: start at −3 and move 5 steps right. You land on 2. That is the jump in the picture.',
        '`1 − 4`: start at 1 and move 4 steps left: 0, −1, −2, −3. You land on −3.'
      ] }
    ],
    example: {
      question: 'At dawn it is −4 °C. By midday it is 7 degrees warmer. What is the temperature at midday?',
      steps: [
        'Warmer means up, so this is `−4 + 7`: start at −4 and move 7 steps up.',
        'Split the jump at zero: 4 steps take you from −4 up to 0.',
        'That leaves 7 − 4 = 3 more steps, from 0 up to 3.'
      ],
      answer: '3 °C'
    },
    watch: [
      { mistake: 'Dropping the minus sign: −4 + 7 = 11.', fix: '−4 is 4 below zero, not 4 above it. Moving 7 up from there only takes you to 3.', misc: 'ignore-sign' },
      { mistake: 'Moving the wrong way: −4 + 7 = −11.', fix: 'Adding always moves right, towards the bigger numbers. Taking away moves left.', misc: 'sign-error' },
      { mistake: 'Thinking −5 is bigger than −2 because 5 is bigger than 2.', fix: 'Further left is smaller. −5 °C is colder than −2 °C.' }
    ],
    words: [['Negative number', 'A number less than zero, written with a minus sign, like −6.'], ['Positive number', 'A number greater than zero.'], ['Number line', 'A line with numbers equally spaced, getting bigger to the right.']],
    think: 'Why is −1 bigger than −100, even though 100 is bigger than 1?'
  },

  multdec: {
    big: 'Multiplying by a number between 0 and 1 takes a part of something, so the answer is smaller than where you started. `12 × 0.5` means half of 12, which is 6.',
    visual: { kind: 'bars', rows: [{ parts: 1, shaded: 1, label: '12 × 1 = 12' }, { parts: 2, shaded: 1, label: '12 × 0.5 = 6' }, { parts: 4, shaded: 1, label: '12 × 0.25 = 3' }] },
    sections: [
      { title: 'Times means “lots of”', body: [
        '`12 × 3` means 3 lots of 12, which is 36. `12 × 1` is one lot of 12, which is just 12.',
        'So `12 × 0.5` is half a lot of 12: **half of 12**, which is 6. When the multiplier is less than 1, you do not even get one whole lot, so the answer must be less than 12.'
      ] },
      { title: 'Bigger, the same or smaller?', body: [
        'Watch what happens as the multiplier shrinks: `12 × 2 = 24`, `12 × 1 = 12`, `12 × 0.5 = 6`, `12 × 0.25 = 3`.',
        'Each time the multiplier halves, the answer halves too. Multiply by more than 1 and the answer grows. Multiply by exactly 1 and it stays the same. Multiply by a number between 0 and 1 and it shrinks.'
      ] },
      { title: 'Ones worth knowing', body: [
        '× 0.5 is a half: divide by 2. × 0.25 is a quarter: divide by 4. × 0.1 is a tenth: divide by 10.',
        '× 0.75 is three quarters. Find a quarter, then take 3 of them. For 20 × 0.75, a quarter of 20 is 5, so three quarters is 15.'
      ] }
    ],
    example: {
      question: 'A recipe for 8 people uses 600 g of flour. Only 6 people are coming, so you multiply every amount by 0.75. How much flour do you need?',
      steps: [
        '0.75 is three quarters, so × 0.75 means “three quarters of”.',
        'One quarter of 600 g: 600 ÷ 4 = 150 g.',
        'Three quarters is 3 of those: 3 × 150 = 450 g.',
        'Check: 0.75 is less than 1, so the answer should be less than 600 g. It is.'
      ],
      answer: '450 g of flour'
    },
    watch: [
      { mistake: 'Expecting the answer to grow, and writing 12 × 0.5 = 24.', fix: 'Ask first: is the multiplier more or less than 1? 0.5 is less than 1, so the answer must be less than 12. Half of 12 is 6.', misc: 'mult-bigger' },
      { mistake: 'Adding instead: 12 × 0.5 = 12.5.', fix: 'Times means “lots of”, not “add on”. Half a lot of 12 is 6.', misc: 'add-instead' }
    ],
    words: [['Multiplier', 'The number you multiply by. In 12 × 0.5 it is 0.5.'], ['Scale', 'Make every amount bigger or smaller by multiplying them all by the same number.'], ['Quarter', 'One of 4 equal parts: 0.25.'], ['Three quarters', '3 of 4 equal parts: 0.75.']],
    think: 'What happens if you multiply a number by 0.5, then multiply the answer by 0.5 again? What single number could you multiply by instead?'
  },

  frac: {
    big: 'A fraction like 3/4 is one number. The bottom number says how many equal parts the whole is split into, and the top number says how many of those parts you have.',
    visual: { kind: 'bars', rows: [{ parts: 2, shaded: 1, label: '1/2' }, { parts: 3, shaded: 1, label: '1/3' }, { parts: 4, shaded: 1, label: '1/4' }, { parts: 6, shaded: 1, label: '1/6' }] },
    sections: [
      { title: 'Top and bottom', body: [
        'In `3/4` the bottom number is the **denominator**. It says the whole has been cut into 4 equal parts, called quarters. The top number is the **numerator**. It says you have 3 of them.',
        'The parts must be equal. A bar cut into one big piece and two small ones is not in thirds.'
      ] },
      { title: 'More parts, smaller pieces', body: [
        'Share a bar of chocolate between 3 people and each gets 1/3. Share an identical bar between 4 people and each gets 1/4. More people sharing means a smaller piece each.',
        'So 1/4 is smaller than 1/3, even though 4 is bigger than 3. Look at the bars: the more parts a bar is cut into, the shorter each part. When the tops match, the bigger the bottom, the smaller the fraction.'
      ] },
      { title: 'A fraction is a point on the number line', body: [
        '1/2 sits exactly halfway between 0 and 1. 3/4 sits three quarters of the way along. 4/4 is a whole one, so it sits on 1.',
        'A fraction is also a division: `3/4 = 3 ÷ 4 = 0.75`. It is one number with one place on the line, just like 0.75 or 2.'
      ] }
    ],
    example: {
      question: 'Put 1/3, 1/8 and 1/5 in order, smallest first.',
      steps: [
        'Each one has 1 on top, so each is a single piece. The question is how big that piece is.',
        'The bottom number tells you how many pieces the whole was cut into: 3, 8 or 5.',
        'Cutting into 8 gives the smallest pieces, then 5, then 3.',
        'Check with decimals: 1/8 = 0.125, 1/5 = 0.2 and 1/3 is about 0.33.'
      ],
      answer: '1/8, then 1/5, then 1/3'
    },
    watch: [
      { mistake: 'Thinking 1/4 is bigger than 1/3 because 4 is bigger than 3.', fix: 'The bottom number counts pieces. More pieces from the same whole means each piece is smaller.', misc: 'denominator-bigger' },
      { mistake: 'Treating 3/4 as two separate numbers, 3 and 4.', fix: '3/4 is a single number, less than 1. It has one place on the number line, between 0 and 1.', misc: 'whole-number' },
      { mistake: 'Naming a fraction when the parts are not equal.', fix: 'Check the parts are all the same size first. Only equal parts can be called halves, thirds or quarters.' }
    ],
    words: [['Fraction', 'A number that shows part of a whole, like 3/4.'], ['Numerator', 'The top number: how many parts you have.'], ['Denominator', 'The bottom number: how many equal parts make the whole.'], ['Unit fraction', 'A fraction with 1 on top, like 1/5: one single part.']],
    think: 'Is 5/4 more or less than 1? Where would it sit on a number line?'
  },

  equiv: {
    big: 'Different fractions can be the same amount: 1/2 = 2/4 = 4/8. To make an equivalent fraction, multiply or divide the top and the bottom by the same number.',
    visual: { kind: 'bars', rows: [{ parts: 2, shaded: 1, label: '1/2' }, { parts: 4, shaded: 2, label: '2/4' }, { parts: 8, shaded: 4, label: '4/8' }] },
    sections: [
      { title: 'Same amount, more cuts', body: [
        'Look at the bars. Cut each half into 2 and you get quarters: 1 half becomes 2 quarters. Cut every quarter into 2 and you get eighths: 2 quarters become 4 eighths.',
        'The shaded amount never changed. Only the number of cuts did. So `1/2 = 2/4 = 4/8`. Fractions that are equal like this are called **equivalent**.'
      ] },
      { title: 'Why top and bottom change together', body: [
        'Cut every piece of 2/3 into 3 smaller pieces. The whole now has 3 times as many pieces, so the bottom becomes 3 × 3 = 9. The shaded part also has 3 times as many pieces, so the top becomes 2 × 3 = 6. So `2/3 = 6/9`.',
        'Both numbers must be multiplied by the same number. Change only one, and the amount changes too.'
      ] },
      { title: 'Simplifying: going the other way', body: [
        'You can also divide the top and the bottom by the same number. In 6/8, both numbers divide by 2, giving 3/4. This is called **simplifying**.',
        'A fraction is in its **simplest form** when no whole number except 1 divides into both the top and the bottom. 3/4 is in its simplest form.'
      ] }
    ],
    example: {
      question: 'Fill the gap: 3/5 = ☐/20',
      steps: [
        'Look at the bottoms: 5 has become 20. Since 5 × 4 = 20, the bottom was multiplied by 4.',
        'Each fifth has been cut into 4 smaller pieces, so there are 4 times as many shaded pieces too.',
        'Do the same to the top: 3 × 4 = 12.',
        'Check: 3/5 = 0.6 and 12/20 = 0.6. They are equal.'
      ],
      answer: '12, so 3/5 = 12/20'
    },
    watch: [
      { mistake: 'Adding the same number to the top and the bottom: 1/2 becomes 2/3.', fix: 'Adding changes the size: 1/2 is 0.5 but 2/3 is about 0.67. Multiply both by the same number instead: 1/2 = 2/4.', misc: 'add-same' },
      { mistake: 'Changing only the bottom: 3/5 becomes 3/20.', fix: 'If the pieces get 4 times smaller, you need 4 times as many of them. Whatever you do to the bottom, do to the top.', misc: 'one-part' }
    ],
    words: [['Equivalent', 'Equal in value, even though it is written differently.'], ['Simplify', 'Divide the top and the bottom by the same number, to get smaller numbers.'], ['Simplest form', 'A fraction that cannot be simplified any further, like 3/4.'], ['Common factor', 'A number that divides exactly into two numbers: 2 is a common factor of 6 and 8.']],
    think: 'How many different fractions are equal to 1/2? Could you ever run out?'
  },

  expr: {
    big: 'In algebra a letter stands for a number. `3n + 2` is a rule that works for any number n: multiply it by 3, then add 2.',
    visual: { kind: 'balance', left: 'n + n + n', right: '3n' },
    sections: [
      { title: 'A letter is a number in disguise', body: [
        'A letter such as n stands for a number you do not know yet, or a number that can change. If each team has n players, then 3 teams have 3 × n players.',
        'We write 3 × n as `3n`. A number written in front of a letter means multiply. Three lots of n added together, `n + n + n`, is the same amount as `3n`. That is why the scales in the picture balance.'
      ] },
      { title: 'Substituting: swap the letter for a number', body: [
        'To find the value, put the number in place of the letter. If n = 4, then `3n + 2 = 3 × 4 + 2 = 12 + 2 = 14`.',
        'Multiply before you add. The same rule works for any number: if n = 10, then 3n + 2 = 30 + 2 = 32.'
      ] },
      { title: 'Which is bigger? It depends', body: [
        'Is 2n bigger than n + 2? Try n = 1: 2n = 2 and n + 2 = 3, so n + 2 wins. Try n = 5: 2n = 10 and n + 2 = 7, so 2n wins.',
        'The winner changed, because n can be any number. So the honest answer is: **it depends on n**. Trying a few numbers is a good way to test any claim about letters.'
      ] }
    ],
    example: {
      question: 'In a game you get 5 stars for each level you finish, plus 3 bonus stars at the start. Your total is `5L + 3`, where L is the number of levels. How many stars do you have after 7 levels?',
      steps: [
        'L stands for the number of levels, so here L = 7.',
        '5L means 5 × L: 5 × 7 = 35 stars from the levels.',
        'Add the 3 bonus stars: 35 + 3 = 38.'
      ],
      answer: '38 stars'
    },
    watch: [
      { mistake: 'Reading 3n as “3 next to n”: with n = 4, writing 34.', fix: '3n means 3 × n. The × is hidden, not missing. With n = 4 that is 12.', misc: 'letter-concat' },
      { mistake: 'Thinking a letter is short for a thing, so 3n means “3 netballs”.', fix: 'n is the number of something, not the thing itself. Ask: what number could n be?', misc: 'letter-object' },
      { mistake: 'Adding before multiplying: working out 3n + 2 with n = 4 as 3 × 6 = 18.', fix: 'Multiply first, then add: 3 × 4 = 12, then 12 + 2 = 14.' }
    ],
    words: [['Variable', 'A letter that stands for a number that can change.'], ['Expression', 'Numbers, letters and operations with no = sign, like 3n + 2.'], ['Substitute', 'Put a number in place of a letter.'], ['Coefficient', 'The number multiplying a letter: in 3n it is 3.']],
    think: 'Can you find a value of n that makes 2n and n + 2 exactly equal? Is there more than one?'
  },

  area: {
    big: 'Area is how much flat surface a shape covers, measured in squares. A rectangle’s area is length × width. A triangle covers half of a rectangle, so its area is base × height ÷ 2.',
    visual: { kind: 'area', w: 6, h: 4, shape: 'triangle' },
    sections: [
      { title: 'Counting squares', body: [
        'Area counts how many squares fit inside a shape. A rectangle 5 cm long and 3 cm wide holds 3 rows of 5 squares, each 1 cm by 1 cm. That is 5 × 3 = 15 squares.',
        'So **area of a rectangle = length × width**. The answer is 15 cm², said “15 square centimetres”. Multiplying is just a fast way of counting the rows.'
      ] },
      { title: 'A triangle is half a rectangle', body: [
        'Draw a rectangle around a triangle, using the triangle’s base and height. The triangle fills exactly half of it. A line straight down from the top corner splits the rectangle in two, and the triangle takes half of each part.',
        'So `area of a triangle = base × height ÷ 2`. In the picture the rectangle is 6 by 4, which is 24 squares, so the triangle covers 12.',
        'The height is measured straight up from the base, at a right angle. It is not the length of a sloping side.'
      ] },
      { title: 'Area is not perimeter', body: [
        '**Perimeter** is the distance around the edge, measured in cm. Area is the surface inside, measured in cm².',
        'For the 5 cm by 3 cm rectangle, the perimeter is 5 + 3 + 5 + 3 = 16 cm, but the area is 15 cm².'
      ] }
    ],
    example: {
      question: 'The end wall of a garden shed is a rectangle 5 m wide and 2 m tall, with a triangle on top. The triangle has the same 5 m base and is 2 m high. What is the area of the wall?',
      steps: [
        'Split the wall into the rectangle and the triangle.',
        'Rectangle: 5 × 2 = 10 m².',
        'Triangle: 5 × 2 ÷ 2 = 5 m². It is half of a 5 by 2 rectangle.',
        'Add the two parts: 10 + 5 = 15 m².'
      ],
      answer: '15 m²'
    },
    watch: [
      { mistake: 'Adding the sides when the question asks for area.', fix: 'Adding the sides gives the perimeter, the distance around the edge. Area is the squares inside, so multiply.', misc: 'perimeter-area' },
      { mistake: 'Forgetting to halve for a triangle: base 6 and height 4 giving 24.', fix: 'The triangle is only half of the 6 by 4 rectangle: 24 ÷ 2 = 12.', misc: 'forget-half' },
      { mistake: 'Using a sloping side as the height.', fix: 'The height goes straight up from the base at a right angle, the way you would measure how tall someone is.' }
    ],
    words: [['Area', 'The amount of flat surface inside a shape.'], ['Perimeter', 'The total distance around the edge of a shape.'], ['Square centimetre, cm²', 'The area of a square 1 cm by 1 cm.'], ['Height of a triangle', 'The distance straight up from the base to the top corner, at a right angle to the base.']],
    think: 'A rectangle has an area of 24 cm². Which whole-number lengths and widths could it have? Do they all have the same perimeter?'
  },

  mean: {
    big: 'An average is one number that sums up a set of values. The **mean** shares the total out equally, the **median** is the middle value, and the **mode** is the value that appears most often.',
    visual: { kind: 'numberline', from: 0, to: 10, step: 1, points: [{ at: 1 }, { at: 2 }, { at: 3 }, { at: 5 }, { at: 9 }, { at: 4, label: 'mean' }] },
    sections: [
      { title: 'The mean: share it out', body: [
        'Add up all the values, then divide by how many there are. A bird watcher counts 1, 2, 3, 5 and 9 birds on five mornings. The total is 1 + 2 + 3 + 5 + 9 = 20. There are 5 mornings, so the mean is 20 ÷ 5 = 4 birds a morning.',
        'Why divide? The mean is what each morning would get if the 20 birds were shared out evenly: 4 + 4 + 4 + 4 + 4 = 20.'
      ] },
      { title: 'The median: the middle one', body: [
        'Put the values in order, smallest first, and take the middle one. For 1, 2, 3, 5, 9 the median is 3.',
        'With an even number of values there are two in the middle. The median is halfway between them. For 2, 4, 6, 10 that is halfway between 4 and 6, which is 5.'
      ] },
      { title: 'The mode, and choosing an average', body: [
        'The mode is the value that appears most often. In 2, 3, 3, 3, 6, 7 the mode is 3. It even works for things that are not numbers, like the most popular colour in a class.',
        'Each average tells a slightly different story. The one busy morning of 9 birds pulls the mean up to 4, but the median of 3 is not affected by how big that 9 is. When one value is far from the rest, the median often describes a typical day better.'
      ] }
    ],
    example: {
      question: 'Hours of sunshine on six days were 3, 7, 4, 3, 10 and 9. Find the mean, the median and the mode.',
      steps: [
        'Mean: the total is 3 + 7 + 4 + 3 + 10 + 9 = 36. There are 6 days, so 36 ÷ 6 = 6 hours.',
        'Median: put them in order: 3, 3, 4, 7, 9, 10. The two middle values are 4 and 7.',
        'Halfway between 4 and 7 is (4 + 7) ÷ 2 = 5.5 hours.',
        'Mode: 3 appears twice and every other value appears once, so the mode is 3 hours.'
      ],
      answer: 'Mean 6 hours, median 5.5 hours, mode 3 hours'
    },
    watch: [
      { mistake: 'Stopping at the total and giving 36 as the mean.', fix: 'The total is all six days together. Share it out: 36 ÷ 6 = 6.', misc: 'sum-not-mean' },
      { mistake: 'Mixing up which average is which.', fix: 'Mean: add up and share. Median: the middle once in order. Mode: the most common. “Mode” and “most” both start with “mo”.', misc: 'mean-median' },
      { mistake: 'Finding the middle before putting the values in order.', fix: 'Always sort first, smallest to largest. The middle of a jumbled list tells you nothing.' }
    ],
    words: [['Average', 'One number that represents a whole set of values.'], ['Mean', 'The total divided by how many values there are.'], ['Median', 'The middle value when the values are in order.'], ['Mode', 'The value that appears most often.'], ['Range', 'The largest value minus the smallest: how spread out the values are.']],
    think: 'Five friends have a mean height of 150 cm. A sixth friend who is 180 cm tall joins them. Does the mean go up, go down or stay the same, and roughly by how much?'
  },

  pct: {
    big: 'Per cent means “out of 100”. 25% is 25 out of every 100, which is the same as the fraction 25/100 = 1/4 and the decimal 0.25.',
    visual: { kind: 'blocks', groups: [{ count: 25, label: '25 shaded: 25%', tone: 'brand' }, { count: 75, label: '75 not shaded: 75%', tone: 'fog' }] },
    sections: [
      { title: 'Out of 100', body: [
        'The % sign means **out of 100**. On a grid of 100 squares, 25% is 25 of the squares, which is a quarter of the grid. So `25% = 25/100 = 1/4 = 0.25`.',
        'Useful ones to know: 50% is a half, 10% is a tenth, 75% is three quarters, and 100% is the whole thing.',
        'To turn a test score into a percentage, make the bottom 100. 18 out of 25 is 18/25. Multiply the top and the bottom by 4: 72/100, which is 72%.'
      ] },
      { title: 'Finding a percentage of an amount', body: [
        'Start with 10%. Ten per cent is a tenth, so divide by 10. Then build up from there.',
        '30% of 80: 10% of 80 is 8, so 30% is 3 × 8 = 24. And 5% is half of 10%, so 15% is 10% plus 5%.'
      ] },
      { title: 'A percentage of what?', body: [
        'A percentage is always a percentage of something. A battery at 100% loses 50% of its charge, then loses 50% of what is left. It is not empty.',
        'It goes 100% → 50% → 25%. The second 50% is half of the 50 that was left, not half of the original 100.'
      ] }
    ],
    example: {
      question: '35% of the 260 trees in a wood are oaks. How many oak trees are there?',
      steps: [
        '10% of 260: 260 ÷ 10 = 26.',
        '30% is 3 lots of 10%: 3 × 26 = 78.',
        '5% is half of 10%: 26 ÷ 2 = 13.',
        '35% is 30% plus 5%: 78 + 13 = 91.'
      ],
      answer: '91 oak trees'
    },
    watch: [
      { mistake: 'Adding percentages of different amounts: thinking that losing 50% and then 50% of what is left means 100% has gone.', fix: 'The second percentage is of what is left. 100% → 50% → 25%, so 75% has gone in total.', misc: 'percent-add' },
      { mistake: 'Giving the percentage as the answer: saying 30% of 80 is 30.', fix: 'The percentage tells you what part to take. Find 10% first (8), then build up: 3 × 8 = 24.', misc: 'percent-of' }
    ],
    words: [['Per cent, %', 'Out of every 100.'], ['Percentage', 'A part of something, written as a number out of 100.'], ['Whole', 'All of something, which is 100%.']],
    think: 'Is 10% of 50 the same as 50% of 10? Work both out, then try to explain why.'
  },

  fadd: {
    big: 'You can only add fractions when the pieces are the same size. So first rewrite them with the same bottom number, then add the tops: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.',
    visual: { kind: 'bars', rows: [{ parts: 6, shaded: 3, label: '1/2 = 3/6' }, { parts: 6, shaded: 2, label: '1/3 = 2/6' }, { parts: 6, shaded: 5, label: 'together: 5/6' }] },
    sections: [
      { title: 'Same-size pieces add easily', body: [
        '`2/7 + 3/7`: both are sevenths, so it is 2 sevenths plus 3 sevenths, which makes 5 sevenths: `5/7`.',
        'The bottom stays 7. The bottom names the size of the pieces, and putting pieces together does not change their size. 2 sevenths and 3 sevenths make 5 sevenths, just as 2 cats and 3 cats make 5 cats.'
      ] },
      { title: 'Why the bottoms must match', body: [
        'A half and a third are different-sized pieces, so you cannot just count them. It would be like adding 1 metre to 1 centimetre and calling it 2 of something.',
        'So cut both into a size that fits them both: sixths. One half is 3 sixths and one third is 2 sixths. Now they are the same kind of piece, and you can count them: `3/6 + 2/6 = 5/6`.'
      ] },
      { title: 'Finding a common denominator', body: [
        'Look for a number that both bottoms divide into. Multiplying the two bottoms always works, but the smallest such number keeps things tidy.',
        'For `1/4 + 1/6`, both 4 and 6 go into 12. `1/4 = 3/12` and `1/6 = 2/12`, so the total is `5/12`.',
        'If the answer can be simplified, do it at the end: `1/4 + 1/4 = 2/4 = 1/2`.'
      ] }
    ],
    example: {
      question: 'A recipe uses 2/3 of a cup of milk and 1/4 of a cup of water. How much liquid is that altogether?',
      steps: [
        'Thirds and quarters are different sizes. 3 and 4 both go into 12, so use twelfths.',
        '2/3: the bottom × 4 makes 12, so the top × 4 makes 8. `2/3 = 8/12`.',
        '1/4: the bottom × 3 makes 12, so the top × 3 makes 3. `1/4 = 3/12`.',
        'Add the tops: `8/12 + 3/12 = 11/12`.',
        'Check: 2/3 is about 0.67 and 1/4 is 0.25, which add to about 0.92, just under 1. So is 11/12.'
      ],
      answer: '11/12 of a cup'
    },
    watch: [
      { mistake: 'Adding the tops and the bottoms: 1/2 + 1/3 = 2/5.', fix: '2/5 is less than 1/2, so it cannot be 1/2 plus something more. Make the bottoms match first: 3/6 + 2/6 = 5/6.', misc: 'add-tops-bottoms' },
      { mistake: 'Changing the bottom but not the top: writing 1/2 as 1/6.', fix: 'When the bottom is multiplied by 3, multiply the top by 3 as well: 1/2 = 3/6.', misc: 'one-part' },
      { mistake: 'Adding the bottoms once they match: 3/6 + 2/6 = 5/12.', fix: 'The bottom names the size of the pieces. Sixths added to sixths are still sixths.' }
    ],
    words: [['Denominator', 'The bottom number of a fraction: it names the size of the pieces.'], ['Common denominator', 'A bottom number that both fractions can be rewritten with.'], ['Lowest common multiple', 'The smallest number that two numbers both divide into: for 4 and 6 it is 12.']],
    think: 'Is 1/2 + 1/3 + 1/6 more than 1, less than 1 or exactly 1? How could the bars help you decide?'
  },

  ratio: {
    big: 'A ratio compares amounts. Paint mixed in the ratio 2 : 3 has 2 parts blue for every 3 parts yellow. To make more of the same colour, multiply both parts by the same number.',
    visual: { kind: 'blocks', groups: [{ count: 2, label: '2 parts blue', tone: 'brand' }, { count: 3, label: '3 parts yellow', tone: 'amber' }] },
    sections: [
      { title: 'Reading a ratio', body: [
        '`2 : 3` is read “2 to 3”. In this paint, for every 2 scoops of blue there are 3 scoops of yellow. Mixed together they make green.',
        'The order matters. The numbers go in the same order as the words, so blue to yellow 3 : 2 would be a different, bluer green. In 2 : 3 there are 2 + 3 = 5 parts in total, and 2 of the 5 are blue.'
      ] },
      { title: 'Scaling: multiply both parts', body: [
        'To make a bigger batch of the same green, multiply both parts by the same number. Doubled, 2 : 3 becomes 4 : 6. Tripled, it becomes 6 : 9. Each still has 2 blue for every 3 yellow.',
        'Adding the same amount to both does not work. Add 2 to each part of 2 : 3 and you get 4 : 5. Now 4 of the 9 parts are blue, which is more than 2 out of every 5, so the green comes out bluer.',
        'Going the other way, 6 : 9 simplifies to 2 : 3 by dividing both parts by 3, just like equivalent fractions.'
      ] },
      { title: 'Sharing in a ratio', body: [
        'Squash is mixed 1 : 4 with water. To make a 500 ml drink, first add the parts: 1 + 4 = 5 parts.',
        'Each part is 500 ÷ 5 = 100 ml. So you need 1 × 100 = 100 ml of squash and 4 × 100 = 400 ml of water. Check: 100 + 400 = 500 ml.'
      ] }
    ],
    example: {
      question: 'Flapjacks use oats and syrup in the ratio 5 : 2. You have 300 g of oats. How much syrup do you need?',
      steps: [
        'Oats are 5 parts and you have 300 g, so one part is 300 ÷ 5 = 60 g.',
        'Syrup is 2 parts: 2 × 60 = 120 g.',
        'Check: divide both sides of 300 : 120 by 60 and you get back to 5 : 2.'
      ],
      answer: '120 g of syrup'
    },
    watch: [
      { mistake: 'Adding instead of scaling: with 4 parts blue instead of 2, using 5 parts yellow.', fix: 'Blue went from 2 to 4, which is × 2. Do the same to yellow: 3 × 2 = 6. So the mix is 4 : 6.', misc: 'additive-ratio' },
      { mistake: 'Sharing by one part instead of the total: splitting 500 ml in the ratio 1 : 4 by working out 500 ÷ 4.', fix: 'Add the parts first: 1 + 4 = 5. Each part is 500 ÷ 5 = 100 ml.' }
    ],
    words: [['Ratio', 'A comparison of amounts, written with a colon, like 2 : 3.'], ['Part', 'One equal-sized share of the mix, such as one scoop.'], ['Scale up', 'Multiply every part by the same number to make more of the same mix.'], ['Simplest form', 'A ratio using the smallest whole numbers it can: 6 : 9 is 2 : 3.']],
    think: 'Squash A is mixed 1 : 4 with water and squash B is mixed 2 : 7. Which one tastes stronger, and how could you be sure?'
  },

  lineq: {
    big: 'To solve an equation, undo what was done to x one step at a time, doing the same thing to both sides so they stay balanced. Undo the last step first.',
    visual: { kind: 'balance', left: '2x + 3', right: '11' },
    sections: [
      { title: 'Keep the balance', body: [
        '`2x + 3 = 11` says: two lots of a mystery number x, plus 3, weigh the same as 11. Your job is to find x.',
        'You can do anything you like to the equation, as long as you do the same to both sides. Then the scales stay level and the equation stays true.'
      ] },
      { title: 'Undo in reverse order', body: [
        'Think about how the left side was built: start with x, multiply by 2, then add 3. To get back to x, undo those steps in reverse: first take away 3, then divide by 2.',
        'It is like getting dressed. You put your socks on before your shoes, so you take your shoes off first. Each step is undone by its opposite: − undoes +, and ÷ undoes ×.'
      ] },
      { title: 'Solve, then check', body: [
        'Take 3 from both sides: `2x + 3 − 3 = 11 − 3`, so `2x = 8`. Divide both sides by 2: `x = 4`.',
        'Check by putting 4 back in: 2 × 4 + 3 = 8 + 3 = 11. It works. Checking takes seconds and tells you for certain that you are right.',
        'Taking away works the same way. For `4x − 7 = 13`, add 7 to both sides to get 4x = 20, then divide by 4: x = 5.'
      ] }
    ],
    example: {
      question: 'A seedling is 5 cm tall and grows 3 cm every week. After how many weeks will it be 26 cm tall?',
      steps: [
        'Let w be the number of weeks. The height is 3w + 5, so the equation is `3w + 5 = 26`.',
        'Undo the + 5: take 5 from both sides. `3w = 21`.',
        'Undo the × 3: divide both sides by 3. `w = 7`.',
        'Check: 3 × 7 + 5 = 21 + 5 = 26. It works.'
      ],
      answer: '7 weeks'
    },
    watch: [
      { mistake: 'Adding 3 to both sides to “get rid of” the + 3.', fix: 'That gives 2x + 6 = 14, which is worse, not better. To undo + 3, do the opposite: take away 3.', misc: 'inverse-sign' },
      { mistake: 'Dividing first, but only dividing part of a side: turning 2x + 3 = 11 into x + 3 = 5.5.', fix: 'When you divide a side, every part of it must be divided, the 3 as well. It is simpler to undo the + 3 first, then divide. A check catches the slip: 2 × 2.5 + 3 is 8, not 11.', misc: 'wrong-inverse' }
    ],
    words: [['Equation', 'A statement that two amounts are equal, like 2x + 3 = 11.'], ['Solve', 'Find the value of the letter that makes the equation true.'], ['Inverse operation', 'The step that undoes another: − undoes +, and ÷ undoes ×.'], ['Check', 'Put your answer back into the equation to see if both sides match.']],
    think: 'How would you solve x ÷ 3 + 2 = 6? Which step do you undo first, and what undoes ÷ 3?'
  },

  prob: {
    big: 'Probability measures how likely something is, from 0 (impossible) to 1 (certain). When every outcome is equally likely, probability = the number of outcomes you want ÷ the total number of outcomes.',
    visual: { kind: 'blocks', groups: [{ count: 3, label: '3 orange', tone: 'amber' }, { count: 5, label: '5 blue', tone: 'brand' }] },
    sections: [
      { title: 'From impossible to certain', body: [
        'Every probability is between 0 and 1. A probability of 0 means it can never happen, like rolling a 7 on an ordinary dice. A probability of 1 means it is certain, like rolling a number less than 7.',
        'A probability of 1/2 is an even chance, like a coin landing heads. Probabilities can be written as fractions, decimals or percentages: `1/2 = 0.5 = 50%`.'
      ] },
      { title: 'Counting outcomes', body: [
        'A bag holds 3 orange and 5 blue counters. You pick one without looking. There are 3 + 5 = 8 counters, each equally likely to be picked, and 3 of them are orange.',
        'So `P(orange) = 3/8`. Read P(orange) as “the probability of orange”. The bottom is always the total: you compare what you want with the whole bag, not with the other colour.'
      ] },
      { title: 'Not happening, and the long run', body: [
        'Either you pick orange or you do not. P(blue) is 5/8, and 3/8 + 5/8 = 8/8 = 1. So the chance of something not happening is 1 minus the chance that it does.',
        'Probability tells you what to expect over many tries, not what happens next. A coin that lands heads 3 times in a row still has a 1/2 chance of heads next time. It has no memory.'
      ] }
    ],
    example: {
      question: 'You roll an ordinary six-sided dice. What is the probability of rolling a number greater than 4?',
      steps: [
        'List the outcomes: 1, 2, 3, 4, 5, 6. That is 6 outcomes, all equally likely.',
        'The ones you want are greater than 4: 5 and 6. That is 2 outcomes. (4 itself is not greater than 4.)',
        'P(greater than 4) = 2/6.',
        'Simplify by dividing the top and the bottom by 2: 2/6 = 1/3.'
      ],
      answer: '2/6, which simplifies to 1/3'
    },
    watch: [
      { mistake: 'Comparing part to part: saying P(orange) = 3/5 because there are 3 orange and 5 blue.', fix: 'The bottom must be the total: 3 + 5 = 8 counters. So P(orange) = 3/8.', misc: 'part-part' },
      { mistake: 'Thinking tails is “due” after a run of heads.', fix: 'A fair coin has no memory. After any run of heads, the chance of heads next time is still 1/2.' },
      { mistake: 'Giving a probability bigger than 1, such as 8/3.', fix: 'The outcomes you want can never outnumber all the outcomes, so the top can never be bigger than the bottom.' }
    ],
    words: [['Probability', 'How likely something is, from 0 (impossible) to 1 (certain).'], ['Outcome', 'One possible result, like rolling a 4.'], ['Equally likely', 'Having the same chance of happening.'], ['Fair', 'A fair coin or dice gives every outcome the same chance. A fair game gives every player the same chance of winning.']],
    think: 'In a game you win if a dice shows 6, and your friend wins if it shows 1 or 2. Is the game fair? How could you change the rules to make it fair?'
  }
};
