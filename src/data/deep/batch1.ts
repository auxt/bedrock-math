import type { TopicDeep } from './types';

// pv, dec, mult, eq0.
export const DEEP_1: Record<string, TopicDeep> = {
  pv: {
    lectures: [
      {
        title: 'Lecture 1: Ten of one make one of the next',
        summary: 'Read any whole number by its places and explain what each digit, including each zero, is worth.',
        blocks: [
          { t: 'p', text: 'Our number system uses only ten symbols, the **digits** 0 to 9, yet it can write any number at all. The trick is that a digit’s value depends on **where it sits**. The same 4 can mean four, forty, four hundred or four thousand.' },
          { t: 'p', text: 'The rule behind it is simple: **ten of one place make one of the next place to the left**. Ten ones make one ten. Ten tens make one hundred. Ten hundreds make one thousand. So reading from right to left, the places are worth 1, 10, 100, 1000, each ten times the one before.' },
          { t: 'visual', v: { kind: 'placevalue', number: '4050' } },
          { t: 'p', text: 'In `4050` the 4 sits in the thousands place, so it is worth 4000. The 5 sits in the tens place, so it is worth 50. The two zeros are **placeholders**: they say “there are no hundreds” and “there are no ones”. Take them away and you get 45, a completely different number.' },
          { t: 'example', title: 'Building a number from its parts', question: 'Write the number that has 3 thousands, 0 hundreds, 7 tens and 2 ones. Then write it in expanded form.', steps: [
            'Put each digit in its place, from thousands down to ones: 3, 0, 7, 2.',
            'The hundreds place is empty, so it needs a 0 to hold it. The number is 3072.',
            'Expanded form writes each digit as its value: `3072 = 3000 + 70 + 2`.'
          ], answer: '3072, which is 3000 + 70 + 2' },
          { t: 'note', text: 'A zero in the middle of a number is not “nothing to worry about”. It holds a place open so every other digit keeps its correct value.' },
          { t: 'p', text: 'Because each place is worth ten of the place to its right, you can also **regroup**. 3072 is 30 hundreds and 72 ones, or 307 tens and 2 ones. Regrouping is exactly what happens when you “carry” in addition or “borrow” in subtraction.' },
          { t: 'check', q: 'In 60 308, what is the 6 worth, and what is the 3 worth?', a: 'The 6 is in the ten-thousands place, so it is worth 60 000. The 3 is in the hundreds place, so it is worth 300.' }
        ]
      },
      {
        title: 'Lecture 2: Crossing the decimal point',
        summary: 'Use tenths, hundredths and thousandths to read decimals and write them in expanded form.',
        blocks: [
          { t: 'p', text: 'The pattern of places does not stop at the ones. Keep going right and each place becomes **ten times smaller**. One split into ten equal parts gives **tenths**. A tenth split into ten gives **hundredths**. A hundredth split into ten gives **thousandths**.' },
          { t: 'p', text: 'The **decimal point** is a marker that sits just to the right of the ones place. It tells you where the whole numbers stop and the parts of one begin. It does not have a value of its own.' },
          { t: 'visual', v: { kind: 'placevalue', number: '3.472' } },
          { t: 'p', text: 'In `3.472`: the 3 is 3 ones, the 4 is 4 tenths (0.4), the 7 is 7 hundredths (0.07) and the 2 is 2 thousandths (0.002). So `3.472 = 3 + 0.4 + 0.07 + 0.002`. Each digit is worth one tenth of what it would be one place to the left.' },
          { t: 'example', title: 'Reading the places after the point', question: 'What is the value of the 5 in 0.058, and of the 8?', steps: [
            'Count places after the point: the first is tenths, the second hundredths, the third thousandths.',
            'The tenths place holds 0, so there are no tenths.',
            'The 5 is in the second place, so it is 5 hundredths, or 0.05.',
            'The 8 is in the third place, so it is 8 thousandths, or 0.008.'
          ], answer: 'The 5 is worth 0.05 (5 hundredths) and the 8 is worth 0.008 (8 thousandths)' },
          { t: 'p', text: 'Zeros matter after the point too. In 0.058 the first zero after the point pushes the 5 into the hundredths place. Remove it and you get 0.58, which is more than ten times bigger. But a zero on the **end** of a decimal changes nothing: 0.5 and 0.50 are the same amount, because 5 tenths is the same as 50 hundredths.' },
          { t: 'note', text: 'Zeros between the point and the first non-zero digit hold places. Zeros on the far right end of a decimal can be added or removed freely.' },
          { t: 'check', q: 'Write 6 + 0.2 + 0.009 as a single decimal.', a: '6.209. There are no hundredths, so the hundredths place needs a 0.' }
        ]
      },
      {
        title: 'Lecture 3: Multiplying and dividing by 10, 100 and 1000',
        summary: 'Multiply or divide any number by a power of ten by moving its digits, and explain why the point stays still.',
        blocks: [
          { t: 'p', text: 'Multiplying by 10 makes every part of a number ten times bigger. A one becomes a ten, a tenth becomes a one, a hundredth becomes a tenth. So every digit **moves one place to the left**. The decimal point does not move: it stays fixed between the ones and the tenths, and the digits slide past it.' },
          { t: 'p', text: 'People often say “just add a zero” when multiplying by 10. That works for 34 × 10 = 340, but it fails for decimals: 3.4 × 10 is 34, not 3.40. Thinking about the digits moving always works.' },
          { t: 'example', title: 'Shifting digits left', question: 'Work out 0.36 × 100.', steps: [
            'Multiplying by 100 is multiplying by 10 twice, so every digit moves two places left.',
            'The 3 was in the tenths place. Two places left is the tens place: it is now worth 30.',
            'The 6 was in the hundredths place. Two places left is the ones place: it is now worth 6.',
            'Put together: 30 + 6 = 36.'
          ], answer: '0.36 × 100 = 36' },
          { t: 'p', text: 'Dividing works the other way: dividing by 10 makes each part ten times smaller, so every digit moves **one place to the right**. Dividing by 1000 moves every digit three places right. If a digit lands in an empty place between the point and the digits, fill it with a zero.' },
          { t: 'example', title: 'Shifting digits right', question: 'Work out 42 ÷ 1000.', steps: [
            'Dividing by 1000 moves every digit three places to the right.',
            'The 4 was tens. Three places right is hundredths: worth 0.04.',
            'The 2 was ones. Three places right is thousandths: worth 0.002.',
            'The tenths place is now empty, so it holds a 0: the answer is 0.042.'
          ], answer: '42 ÷ 1000 = 0.042' },
          { t: 'check', q: 'Work out 5.7 × 1000 and 5.7 ÷ 100.', a: '5.7 × 1000 = 5700 (digits move three places left, with zeros holding the empty tens and ones). 5.7 ÷ 100 = 0.057 (digits move two places right).' }
        ]
      },
      {
        title: 'Lecture 4: Place value in measurements',
        summary: 'Convert between metric units by moving digits, and read measurements to the right number of places.',
        blocks: [
          { t: 'p', text: 'The metric system was designed around place value. There are 10 mm in 1 cm, 100 cm in 1 m and 1000 m in 1 km. There are 1000 g in 1 kg and 1000 ml in 1 litre. So changing units is just multiplying or dividing by 10, 100 or 1000, which means moving digits.' },
          { t: 'p', text: 'To go from a big unit to a small unit you need **more** of them, so multiply. To go from a small unit to a big unit you need **fewer**, so divide. A quick sense check catches most mistakes: a length in millimetres should be a bigger number than the same length in metres.' },
          { t: 'example', title: 'Converting a running distance', question: 'A school cross-country course is 2.35 km. How many metres is that?', steps: [
            'Kilometres to metres is big unit to small unit, so multiply.',
            '1 km = 1000 m, so multiply by 1000: every digit moves three places left.',
            'The 2 becomes 2000, the 3 becomes 300, the 5 becomes 50.',
            '2000 + 300 + 50 = 2350.'
          ], answer: '2.35 km = 2350 m' },
          { t: 'p', text: 'Place value also tells you how **precise** a measurement is. A ruler marked in millimetres can read lengths like 14.3 cm: the 3 counts tenths of a centimetre, which are millimetres. Writing 14.30 cm would claim a precision the ruler cannot give, because it says the hundredths of a centimetre are known to be zero.' },
          { t: 'note', text: 'Big to small unit: multiply. Small to big unit: divide. Then check the size of the answer makes sense.' },
          { t: 'check', q: 'A bag of flour holds 1.5 kg and a recipe needs 250 g. How many grams are in the bag, and how many times can you make the recipe?', a: '1.5 kg = 1500 g. 1500 ÷ 250 = 6, so the bag makes the recipe 6 times.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'The photo finish',
        field: 'sport',
        setup: 'In a 100 m race, the electronic timer shows three runners finishing in 10.21 s, 10.12 s and 10.2 s. The crowd thinks the first two look the same. Who won, and how far ahead were they at the line?',
        steps: [
          'Line the times up by their points and give each one two decimal places: 10.21, 10.12 and 10.20.',
          'All three have 10 whole seconds, so the tenths decide first: 2, 1 and 2. The runner on 10.12 has only 1 tenth, so they finished first.',
          'The other two both have 2 tenths, so compare hundredths: 10.20 has 0 and 10.21 has 1, so 10.20 s is the shorter time. It is second and 10.21 s is third.',
          'The winning margin over second place is 10.20 − 10.12 = 0.08 s, which is 8 hundredths of a second.',
          'A sprinter near the line runs about 10 metres every second, so in 0.08 s they cover about 10 × 0.08 = 0.8 m.'
        ],
        result: 'The runner on 10.12 s won. At the line they were roughly 0.8 m ahead of second place, which is almost a full stride.',
        insight: 'The digits 1 and 2 swapped places between 10.12 and 10.21, and that swap is worth 9 hundredths of a second. Place value is why the order of digits matters, and why timers that show hundredths can separate runners the eye cannot.'
      },
      {
        title: 'Rain in the gauge',
        field: 'nature',
        setup: 'A school weather station has a rain gauge marked in millimetres, with a mark every 0.1 mm. Over one week it records 0.4 mm, 12.6 mm, 3.05 mm (estimated between marks), 0 mm, 0.8 mm, 7.2 mm and 1.1 mm. The class wants the week’s total and the wettest day.',
        steps: [
          'Write every reading with two decimal places so the points line up: 0.40, 12.60, 3.05, 0.00, 0.80, 7.20 and 1.10.',
          'The wettest day has the most tens: 12.60 is the only reading with a digit in the tens place, so it is the wettest.',
          'Add the hundredths column: 5 hundredths. Add the tenths: 4 + 6 + 0 + 8 + 2 + 1 = 21 tenths, which regroups to 2 ones and 1 tenth.',
          'Add the ones: 0 + 2 + 3 + 0 + 0 + 7 + 1 = 13, plus the 2 ones carried from the tenths makes 15 ones. The only ten is the 1 ten in 12.60, so 1 ten and 15 ones make 25.',
          'Total: 25 ones, 1 tenth and 5 hundredths, which is 25.15 mm.'
        ],
        result: 'The week’s total was 25.15 mm of rain, and the wettest day had 12.6 mm, about half the week’s rain.',
        insight: 'Lining up the points stops you adding tenths to hundredths by mistake. The 3.05 reading also shows that a gauge marked in 0.1 mm can only be read to the nearest 0.1 mm, so writing 3.05 is an estimate: a total like 25.15 mm claims more precision than the gauge really has, and 25.2 mm would be fairer.'
      },
      {
        title: 'Scaling a recipe without a disaster',
        field: 'cooking',
        setup: 'A pancake recipe for 4 people needs 0.25 kg of flour, 0.6 litres of milk and 2 eggs. The kitchen scales read in grams and the jug is marked in millilitres. Someone is making pancakes for 40 people at a scout camp.',
        steps: [
          'Change units first. 0.25 kg × 1000 = 250 g, because kilograms to grams means moving every digit three places left.',
          '0.6 litres × 1000 = 600 ml in the same way.',
          '40 people is 10 times as many as 4, so every amount is multiplied by 10: each digit moves one place left.',
          'Flour: 250 g × 10 = 2500 g, which is 2.5 kg. Milk: 600 ml × 10 = 6000 ml, which is 6 litres. Eggs: 2 × 10 = 20.',
          'Sense check: a normal bag of flour is 1.5 kg, so 2.5 kg means opening a second bag. That sounds right for a crowd of 40.'
        ],
        result: 'For 40 people you need 2.5 kg of flour, 6 litres of milk and 20 eggs.',
        insight: 'A common slip is reading 0.25 kg as 25 g. That moves the digits only one place instead of three, and the batter would have one tenth of the flour it needs. Checking the size of the answer against something familiar, like a bag of flour, catches the mistake before the cooking starts.'
      },
      {
        title: 'How far did the cycle computer say?',
        field: 'travel',
        setup: 'A family cycles a canal path. The bike computer shows 3.45 km after the first stretch, 0.8 km to the lock, and 12.06 km for the whole day. The paper map gives distances in metres, and the picnic spot is marked 4250 m from the start.',
        steps: [
          'Convert the first two readings to metres by multiplying by 1000: 3.45 km = 3450 m and 0.8 km = 800 m.',
          'Together they make 3450 + 800 = 4250 m, which matches the picnic spot on the map.',
          'For the whole day, 12.06 km × 1000 moves every digit three places left: the 1 becomes 10 000, the 2 becomes 2000, the 0 tenths stay empty and the 6 hundredths become 60. So it is 12 060 m.',
          'A careless reading of 12.06 km as 12 600 m would add 540 m that were never ridden: the 0 in the tenths place must be kept.',
          'The ride after the picnic was 12 060 − 4250 = 7810 m, which is 7.81 km.'
        ],
        result: 'The picnic spot was reached after exactly 4250 m, and the rest of the ride was 7.81 km.',
        insight: 'The zero in 12.06 is a placeholder. It shows there are no tenths of a kilometre, which pushes the 6 down to hundredths (tens of metres). Dropping it would change the distance by more than half a kilometre.'
      }
    ],
    python: {
      intro: 'Python stores whole numbers exactly, so it can pull a number apart into its places using whole-number division `//` and the remainder `%`. Decimals are trickier: computers store them in binary, which leads to a famous surprise, and the `decimal` module shows how to keep base-ten digits exact.',
      examples: [
        {
          title: 'Split a whole number into its places',
          explain: [
            '`n % 10` is the remainder when you divide by 10, which is always the ones digit. `n // 10` divides by 10 and throws away the remainder, which moves every digit one place right.',
            'Repeating those two steps peels off one digit at a time, from the ones upwards. `place` starts at 1 and is multiplied by 10 each time, so it tracks the value of the current place.',
            'The list is built from the right, so it is reversed at the end to read from the biggest place down.'
          ],
          code: `n = 4050
names = ['ones', 'tens', 'hundreds', 'thousands', 'ten-thousands']
parts = []
place = 1
i = 0
while n > 0:
    digit = n % 10      # the last digit
    parts.append((names[i], digit, digit * place))
    n = n // 10         # move every digit one place right
    place = place * 10
    i = i + 1

for name, digit, value in reversed(parts):
    print(f'{digit} {name:<9} is worth {value}')`,
          output: `4 thousands is worth 4000
0 hundreds  is worth 0
5 tens      is worth 50
0 ones      is worth 0`,
          tryThis: [
            'Change `n` to 60308 and check the ten-thousands digit.',
            'Add up all the values inside the loop and print the total: it should equal the number you started with.',
            'What happens with `n = 0`? Why does the loop not run, and how could you fix it?'
          ]
        },
        {
          title: 'Moving digits, and a binary surprise',
          explain: [
            'Multiplying by 10 should move every digit one place left. With whole numbers Python does this exactly.',
            'Ordinary decimals are stored in binary (base two), where 0.1 cannot be written exactly, just as 1/3 cannot be written exactly in base ten. So `0.1 + 0.2` prints a tiny error.',
            'The `decimal` module stores base-ten digits, so `Decimal(\'0.1\') + Decimal(\'0.2\')` is exactly 0.3, and multiplying by 10 really does just move the digits.'
          ],
          code: `from decimal import Decimal

x = 3.472
for k in range(4):
    print(f'3.472 x {10**k:<4} = {x * 10**k:g}')

print()
print('0.1 + 0.2 =', 0.1 + 0.2)
print('rounded   =', round(0.1 + 0.2, 2))

d = Decimal('0.1') + Decimal('0.2')
print('with Decimal:', d)
print("Decimal('0.036') x 100 =", Decimal('0.036') * 100)`,
          output: `3.472 x 1    = 3.472
3.472 x 10   = 34.72
3.472 x 100  = 347.2
3.472 x 1000 = 3472

0.1 + 0.2 = 0.30000000000000004
rounded   = 0.3
with Decimal: 0.3
Decimal('0.036') x 100 = 3.600`,
          tryThis: [
            'Divide instead: print `x / 10**k` for k from 0 to 3.',
            'Try `0.1 * 3 == 0.3`. Why is it `False`, and what does `round(0.1 * 3, 10) == 0.3` give?',
            'Change the last line to divide by 1000 and predict the answer before you run it.'
          ]
        },
        {
          title: 'Draw what each digit is worth',
          explain: [
            'This builds the expanded form of a number and draws it as a bar chart, one bar per place.',
            '`str(n)` turns the number into text so each digit can be read in order. Its position from the right gives the power of ten it is multiplied by.',
            '`bar(labels, values)` adds the bars and `show()` draws them under the output.'
          ],
          code: `from bedrock import bar, show

n = 3072
digits = str(n)
labels, values = [], []
for i, ch in enumerate(digits):
    power = len(digits) - 1 - i
    labels.append(f'10^{power}')
    values.append(int(ch) * 10**power)

print(' + '.join(str(v) for v in values), '=', sum(values))
bar(labels, values, label='value of each digit')
show(title=f'The places in {n}', xlabel='place', ylabel='value')`,
          output: `3000 + 0 + 70 + 2 = 3072`,
          tryThis: [
            'Change `n` to 999 and then 1000. What happens to the bars?',
            'Skip the zero places in the printed sum so 3072 prints as `3000 + 70 + 2`.',
            'Make the labels say ones, tens, hundreds and thousands instead of powers of ten.'
          ]
        }
      ]
    }
  },

  dec: {
    lectures: [
      {
        title: 'Lecture 1: Line up the points, start on the left',
        summary: 'Compare two decimals by lining up their points and checking the places from the left, starting with the biggest.',
        blocks: [
          { t: 'p', text: 'Comparing two decimals means deciding which one is **greater** (bigger), or whether they are **equal**. You already know from place value that a digit is worth a different amount depending on where it sits. Comparing decimals is that same idea, used carefully, one place at a time.' },
          { t: 'p', text: 'The method has two parts. First, **line up the decimal points**, so that ones sit over ones, tenths over tenths and hundredths over hundredths. Second, **compare the places from the left**, starting with the biggest place. The first place where the digits are different decides which number is greater, and you can stop looking there. If one number has no digit in a place, that place counts as 0.' },
          { t: 'visual', v: { kind: 'numberline', from: 3, to: 4, step: 0.1, points: [{ at: 3.08, label: '3.08' }, { at: 3.8, label: '3.8' }] } },
          { t: 'p', text: 'Why start on the left? Because the left-most place is worth the most. Take `3.08` and `3.8`. Both have 3 ones, so the ones do not decide. In the tenths place, 3.8 has 8 tenths but 3.08 has 0 tenths. Nothing further along can rescue 3.08, because its 8 hundredths are worth less than one tenth. So 3.8 is greater, and the number line shows it sitting much further to the right.' },
          { t: 'example', title: 'Which pumpkin is heavier?', question: 'At a village show, one pumpkin weighs 2.45 kg and another weighs 2.5 kg. Which is heavier?', steps: [
            'Line up the points: 2.45 and 2.5. The second number has nothing in the hundredths place, so that place counts as 0.',
            'Ones: both have 2. They are the same, so move one place to the right.',
            'Tenths: 2.45 has 4 tenths and 2.5 has 5 tenths. They are different, so this place decides.',
            '5 tenths is more than 4 tenths, so 2.5 is greater. The 5 hundredths in 2.45 cannot catch up, because 5 hundredths is only half of one tenth.'
          ], answer: 'The 2.5 kg pumpkin is heavier' },
          { t: 'p', text: 'The whole-number part always counts first. 12.1 is greater than 9.99, because 12 ones beats 9 ones, however many nines come after the point. This is exactly why the points must be lined up. Line up the first digits instead and you end up comparing the 1 in 12.1, which is a ten, with the 9 in 9.99, which is only a one.' },
          { t: 'note', text: 'Line up the points. Compare from the left. The first place that differs decides.' },
          { t: 'check', q: 'Which is greater, 7.09 or 7.1? Which place decides?', a: 'Both have 7 ones. In the tenths place 7.09 has 0 and 7.1 has 1, so the tenths decide: 7.1 is greater.' },
          { t: 'check', q: 'Which is greater, 0.6 or 0.599?', a: '0.6. Both have 0 ones, and in the tenths 6 beats 5. The 9s further right do not matter, because the tenths have already decided.' }
        ]
      },
      {
        title: 'Lecture 2: Why longer is not larger',
        summary: 'Explain why a decimal with more digits is not always bigger, and use zeros on the end to compare like with like.',
        blocks: [
          { t: 'p', text: 'With whole numbers, more digits always means bigger: 1000 has four digits and beats 999, which has three. Lots of people carry this rule over to decimals and decide that 0.35 must beat 0.4, because 35 looks bigger than 4. It does not, and seeing why is the key to this whole topic.' },
          { t: 'p', text: 'The digits after the point are not a whole number. They are pieces of one, and each place is a **smaller** piece than the place before it. An extra digit on the end adds only a tiny piece. In 0.35 the 3 is 3 tenths and the 5 is just 5 hundredths. In 0.4 the 4 is 4 tenths. One tenth is worth 10 hundredths, so the 5 extra hundredths in 0.35 cannot make up for the tenth it is missing.' },
          { t: 'visual', v: { kind: 'numberline', from: 0.6, to: 0.7, step: 0.01, points: [{ at: 0.625, label: '0.625' }, { at: 0.65, label: '0.65' }, { at: 0.7, label: '0.7' }] } },
          { t: 'p', text: 'On the number line above, 0.625 has the most digits, yet it sits furthest to the left: it is the smallest of the three. 0.7 has the fewest digits and it is the largest.' },
          { t: 'p', text: 'A neat way to compare like with like is to **fill the gaps with zeros on the end**. A zero on the end of a decimal changes nothing: `0.7 = 0.70 = 0.700`, because 7 tenths is the same amount as 70 hundredths or 700 thousandths. Once every number has the same number of decimal places, you can compare them as whole numbers of the smallest piece.' },
          { t: 'example', title: 'Ordering with zeros', question: 'Put 0.7, 0.65 and 0.625 in order, smallest first.', steps: [
            'The longest number has three decimal places, so give every number three places: 0.700, 0.650 and 0.625.',
            'Now each one is a count of thousandths: 700 thousandths, 650 thousandths and 625 thousandths.',
            'Order the whole numbers: 625 is less than 650, which is less than 700.',
            'So the order is 0.625, then 0.65, then 0.7.'
          ], answer: '0.625, 0.65, 0.7' },
          { t: 'p', text: 'Watch out for the opposite mistake as well. Some people learn that “thousandths are tiny” and decide that any number with thousandths in it must be small, so 0.125 must be less than 0.12. Fill with zeros and check: 0.125 against 0.120 is 125 thousandths against 120 thousandths, so 0.125 is greater. Neither rule about length works. Only place value does.' },
          { t: 'note', text: 'Zeros on the **end** are safe to add or remove. A zero straight after the point is not: 0.05 is ten times smaller than 0.5.' },
          { t: 'check', q: 'Which is greater, 0.8 or 0.75? Explain using zeros.', a: 'Write 0.8 as 0.80. Then it is 80 hundredths against 75 hundredths, so 0.8 is greater, even though it has fewer digits.' }
        ]
      },
      {
        title: 'Lecture 3: Putting lists in order',
        summary: 'Put a list of decimals in order and write the result with the signs < and >.',
        blocks: [
          { t: 'p', text: 'Often you need to order a whole list: jump distances, race times, the heights of a tray of seedlings. The same method works for any number of decimals. Line up all the points, fill with zeros so every number has the same number of places, then sort using the left-most place first.' },
          { t: 'p', text: 'A good habit is to sort in **rounds**. First group the numbers by their whole-number part. Then, inside each group, sort by the tenths. Only numbers that still tie need their hundredths checked, and so on. You never need to look further right than the first place where two numbers differ.' },
          { t: 'example', title: 'Sorting seedlings', question: 'Five seedlings in a science experiment measure 4.5 cm, 4.05 cm, 3.95 cm, 4.55 cm and 4.4 cm. Put them in order, shortest first.', steps: [
            'Give every height two decimal places: 4.50, 4.05, 3.95, 4.55 and 4.40.',
            'Round 1, the ones: 3.95 is the only height with 3 ones, so it is the shortest. The other four all have 4 ones.',
            'Round 2, the tenths of the four with 4 ones: 4.50 has 5, 4.05 has 0, 4.55 has 5 and 4.40 has 4. So 4.05 comes next, then 4.40, then the two with 5 tenths.',
            'Round 3, the hundredths, only for the tie between 4.50 and 4.55: 0 against 5, so 4.50 comes before 4.55.'
          ], answer: '3.95 cm, 4.05 cm, 4.4 cm, 4.5 cm, 4.55 cm' },
          { t: 'p', text: 'Mathematicians write the result with **inequality signs**. `a < b` means “a is less than b” and `a > b` means “a is greater than b”. The wide, open side of the sign always faces the bigger number and the point faces the smaller one. A whole ordered list can be written as a chain: `3.95 < 4.05 < 4.4 < 4.5 < 4.55`. Read from left to right, every number is less than the one after it.' },
          { t: 'p', text: 'When two decimals are the same amount, use `=`. `4.5 = 4.50` is true, because they are two ways of writing the same number. And watch what “best” means in each situation. In a long jump the biggest distance wins, but in a race the **smallest** time wins, so “fastest first” means smallest first.' },
          { t: 'note', text: 'The open side of < or > faces the bigger number. In a chain, every sign must point the same way.' },
          { t: 'check', q: 'Put the right sign, < or >, between each pair: 2.3 and 2.29, then 0.06 and 0.6.', a: '2.3 > 2.29, because 3 tenths beats 2 tenths. 0.06 < 0.6, because 0 tenths is less than 6 tenths.' }
        ]
      },
      {
        title: 'Lecture 4: Zooming in, and watching the units',
        summary: 'Find a decimal between any two decimals, and compare measurements that are given in different units.',
        blocks: [
          { t: 'p', text: 'Between 3 and 4 on the number line there are no whole numbers at all. But there are plenty of decimals: 3.1, 3.2, 3.3 and so on up to 3.9. Zoom in on the gap between 3.4 and 3.5 and it splits into ten steps of one hundredth: 3.41, 3.42, and so on up to 3.49, then 3.5. Zoom in again between 3.46 and 3.47 and you find thousandths: 3.461, 3.462, and more.' },
          { t: 'visual', v: { kind: 'numberline', from: 3.4, to: 3.5, step: 0.01, points: [{ at: 3.46, label: '3.46' }] } },
          { t: 'p', text: 'This never stops. However close two decimals are, you can always find another one between them by using one more place. That is why the question “what is the next decimal after 0.3?” has no answer. 0.31 comes after it, but 0.301 is closer, and 0.3001 is closer still.' },
          { t: 'example', title: 'Squeezing a number in', question: 'Find a decimal between 0.3 and 0.31.', steps: [
            'Fill with zeros so both have the same number of places: 0.30 and 0.31. Counting in hundredths, there is nothing between 30 and 31.',
            'Use one more place: 0.300 and 0.310. Now they are 300 thousandths and 310 thousandths.',
            'Any number of thousandths from 301 to 309 lies between them, for example 305 thousandths, which is 0.305.',
            'Check: `0.300 < 0.305 < 0.310`.'
          ], answer: 'For example 0.305 (any of 0.301 to 0.309 works, and so do many more)' },
          { t: 'p', text: 'Comparing measurements has one more trap: the **units**. Is 0.6 kg more or less than 550 g? You cannot compare 0.6 with 550 directly, because they count different things. Change one of them so both use the same unit, then compare. 0.6 kg is 600 g, and 600 g is more than 550 g. The big number 550 was not the bigger amount.' },
          { t: 'note', text: 'Same units first, then line up the points.' },
          { t: 'p', text: 'Comparing decimals is the base for a lot of what comes next. In percentages, 0.4 becomes 40%, and comparing 0.4 with 0.35 is the same as comparing 40% with 35%. When you multiply by numbers below 1, you need to see at a glance whether a number like 0.95 is bigger or smaller than 1.' },
          { t: 'check', q: 'Which holds more, a 1.2 litre jug or a 1150 ml jug? Is there a decimal between 1.15 and 1.2?', a: '1150 ml is 1.15 litres, and 1.20 beats 1.15, so the 1.2 litre jug holds more. Yes: for example 1.18. Any of 1.16 to 1.19 works, and many more with thousandths.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'The gymnastics podium',
        field: 'sport',
        setup: 'In a regional gymnastics final, every score is given to three decimal places. Four gymnasts finish their floor routines with scores of 13.9, 14.066, 13.966 and 14.1. The scoreboard shows them in the order they performed, so the officials must sort them to award first, second and third. How close was the winner to second place?',
        steps: [
          'Give every score three decimal places so the points line up: 13.900, 14.066, 13.966 and 14.100.',
          'Compare the whole-number parts first. Two scores have 14 and two have 13, so the two 14s take first and second place.',
          'Between 14.066 and 14.100, the tenths decide: 0 tenths against 1 tenth. So 14.1 is the winning score and 14.066 is second.',
          'Between 13.900 and 13.966, the tenths tie at 9. The hundredths decide: 0 against 6. So 13.966 is third and 13.9 is fourth.',
          'As a chain: `13.9 < 13.966 < 14.066 < 14.1`.',
          'The winning margin is 14.100 − 14.066 = 0.034, which is 34 thousandths of a point.'
        ],
        result: 'First place went to 14.1, second to 14.066 and third to 13.966, with 13.9 fourth. The winner was ahead by just 0.034 points.',
        insight: 'The two longest scores, 14.066 and 13.966, look the most impressive on the board, but the shortest score, 14.1, won. Anyone who ranked by the number of digits, or read the 066 in 14.066 as bigger than the 1 in 14.1, would put the wrong gymnast on top of the podium.'
      },
      {
        title: 'The ruler-drop reaction test',
        field: 'science',
        setup: 'In a science lesson, pupils test their reaction times. A partner holds a ruler, lets go without warning, and the pupil catches it. A chart turns the distance the ruler fell into a time. Five pupils get 0.21 s, 0.195 s, 0.2 s, 0.188 s and 0.23 s. Most people react in roughly 0.15 to 0.3 seconds. Who reacted fastest, and how many pupils beat 0.2 s?',
        steps: [
          'In a reaction test the **smallest** time is the best, so the order we want is smallest first.',
          'Give every time three decimal places: 0.210, 0.195, 0.200, 0.188 and 0.230.',
          'All have 0 ones. The tenths are 2, 1, 2, 1 and 2. The two times with 1 tenth, 0.195 and 0.188, are the two fastest.',
          'Between those two, the hundredths decide: 8 against 9, so 0.188 is faster than 0.195.',
          'The three times with 2 tenths have hundredths of 1, 0 and 3, so their order is 0.200, then 0.210, then 0.230.',
          'Fastest first: `0.188 < 0.195 < 0.2 < 0.21 < 0.23`. Only 0.188 and 0.195 are less than 0.2. The pupil on 0.2 s equalled it but did not beat it.'
        ],
        result: 'The fastest reaction was 0.188 s. Two pupils beat 0.2 s, one matched it exactly, and the slowest time was 0.23 s, which is still a normal human reaction.',
        insight: 'Two things can go wrong here. Reading 0.188 as bigger than 0.2, because 188 looks bigger than 2, would make the fastest pupil look the slowest. Forgetting that a smaller time is better would turn the whole order upside down. Notice too how small the differences are: fastest and slowest are only 0.23 − 0.188 = 0.042 s apart, less than a twentieth of a second.'
      },
      {
        title: 'Watching the river level',
        field: 'environment',
        setup: 'A riverside town has a gauge that measures the river level in metres, to three decimal places. A flood warning goes out if the level rises above 1.6 m. After a night of heavy rain, the readings, with any zeros on the end left off, are: midnight 1.15 m, 3 am 1.4 m, 6 am 1.58 m, 9 am 1.62 m, noon 1.605 m and 3 pm 1.55 m. When was the river above the warning level, and when did it peak?',
        steps: [
          'Write the warning level with three places, 1.600, and do the same for every reading: 1.150, 1.400, 1.580, 1.620, 1.605 and 1.550.',
          'Every reading has 1 one, the same as the warning level, so the tenths come next. The warning level has 6 tenths. Readings with 1, 4 or 5 tenths are below it straight away: that rules out midnight, 3 am, 6 am and 3 pm.',
          'The 9 am and noon readings both have 6 tenths, a tie, so look at the hundredths. 1.620 has 2 hundredths against 0, so 9 am was above the line.',
          '1.605 ties with 1.600 in the hundredths as well, so the thousandths decide: 5 against 0. Noon was above the line too, by 0.005 m, which is 5 mm.',
          'For the peak, compare 1.620 with 1.605: in the hundredths, 2 beats 0. The highest reading was 1.62 m at 9 am, which is 0.02 m (2 cm) above the warning level.'
        ],
        result: 'The river was above the warning level at the 9 am and noon readings. It peaked at 1.62 m at 9 am and had dropped back below 1.6 m by 3 pm.',
        insight: 'The noon reading is the easy one to get wrong. It is only 5 millimetres above the line, and someone who read “1.60” and stopped would think it was exactly at the warning level, not above it. The 6 am reading of 1.58 m was close too, just 2 cm below: comparing tells you which side of the line a reading is on, and the difference tells you how close it came.'
      },
      {
        title: 'Packing water for a long walk',
        field: 'everyday',
        setup: 'Three friends are planning a three-hour walk on a hot day. A guide suggests about half a litre of water per person for each hour, so each walker needs 3 × 0.5 = 1.5 litres. They have five bottles, labelled 1.25 litres, 750 ml, 0.6 litres, 1.5 litres and 900 ml. Order the bottles by size, and share them so that everyone has at least 1.5 litres.',
        steps: [
          'The labels use two different units, so change everything to litres first. 750 ml is 0.75 litres and 900 ml is 0.9 litres, because 1000 ml make 1 litre.',
          'The sizes are now 1.25, 0.75, 0.6, 1.5 and 0.9 litres. Give them all two places: 1.25, 0.75, 0.60, 1.50 and 0.90.',
          'Whole numbers first: 1.25 and 1.50 have 1 one, the other three have 0. Between 1.25 and 1.50, the tenths give 2 against 5. Among the others, 0.60 has 6 tenths, 0.75 has 7 and 0.90 has 9. So the order is `0.6 < 0.75 < 0.9 < 1.25 < 1.5`.',
          'Altogether they have 0.6 + 0.75 + 0.9 + 1.25 + 1.5 = 5 litres, and three walkers need 3 × 1.5 = 4.5 litres, so there is enough, with half a litre to spare.',
          'One walker takes the 1.5 litre bottle. Another takes 1.25 and 0.6, which is 1.85 litres. The third takes 0.9 and 0.75, which is 1.65 litres. Both 1.85 and 1.65 are more than 1.5.'
        ],
        result: 'Smallest to largest, the bottles are 0.6 litres, 750 ml, 900 ml, 1.25 litres and 1.5 litres. Shared as 1.5, 1.25 + 0.6 and 0.9 + 0.75 litres, everyone has at least 1.5 litres.',
        insight: 'This situation has both classic traps. Comparing 750 with 1.5 without changing units makes the 750 ml bottle look like the biggest, when it is one of the smallest. And comparing 0.75 with 0.9 by reading 75 against 9 gets that pair the wrong way round. Same units first, then line up the points.'
      }
    ],
    python: {
      intro: 'Python can compare numbers directly with `<`, `>` and `==`, and it answers `True` or `False`. These examples ask Python the same questions as the lectures, then copy the line-up-the-points method step by step, and finally sort a list and draw it.',
      examples: [
        {
          title: 'Ask Python which is bigger',
          explain: [
            '`print(0.4 > 0.35)` asks “is 0.4 greater than 0.35?” and prints the answer, `True` or `False`. Python is not fooled by the extra digit in 0.35.',
            '`==` asks “are these equal?”. `0.4 == 0.40` is `True`, because a zero on the end changes nothing.',
            '`round(a * 1000)` multiplies by 1000, which moves every digit three places left, so 0.7 becomes 700: the number of thousandths. `round` turns the answer into a whole number and tidies away any tiny binary error.',
            '`max(a, b)` gives back whichever of the two numbers is bigger.'
          ],
          code: `print(0.4 > 0.35)
print(0.35 > 0.4)
print(0.4 == 0.40)
print(12.1 > 9.99)

a = 0.7
b = 0.625
print(f'{a} is {round(a * 1000)} thousandths')
print(f'{b} is {round(b * 1000)} thousandths')
print('The bigger one is', max(a, b))`,
          output: `True
False
True
True
0.7 is 700 thousandths
0.625 is 625 thousandths
The bigger one is 0.7`,
          tryThis: [
            'Check the opposite mistake: what does `print(0.125 > 0.12)` give?',
            'Change `b` to 0.75, then to 0.7. What does `max` print when the two are equal?',
            'Use `min(a, b)` to print the smaller number instead.'
          ]
        },
        {
          title: 'Line up the points, digit by digit',
          explain: [
            'The numbers are stored as text (in quotes) so the program can look at each digit. `a.split(\'.\')` cuts the text at the point into the whole-number part and the part after the point.',
            '`ljust(places, \'0\')` adds zeros on the end until both parts have the same number of places, so 4.6 becomes 4.60. This is the “fill with zeros” step.',
            'If the whole-number parts differ, they decide at once. Otherwise the `for` loop walks along the places from the left. `int(a_part[i])` turns one digit back into a number.',
            '`break` stops the loop at the first place where the digits differ, just as you stop looking once a place has decided.'
          ],
          code: `a = '4.06'
b = '4.6'
names = ['tenths', 'hundredths', 'thousandths', 'ten-thousandths']

a_whole, a_part = a.split('.')
b_whole, b_part = b.split('.')
places = max(len(a_part), len(b_part))
a_part = a_part.ljust(places, '0')    # fill with zeros on the end
b_part = b_part.ljust(places, '0')
print(f'Lined up: {a_whole}.{a_part} and {b_whole}.{b_part}')

winner = 'neither: they are equal'
if int(a_whole) > int(b_whole):
    winner = a
elif int(a_whole) < int(b_whole):
    winner = b
else:
    print(f'whole numbers: {a_whole} and {b_whole}, the same')
    for i in range(places):
        da = int(a_part[i])
        db = int(b_part[i])
        print(f'{names[i]}: {da} and {db}')
        if da > db:
            winner = a
            break
        if da < db:
            winner = b
            break
print('Greater:', winner)`,
          output: `Lined up: 4.06 and 4.60
whole numbers: 4 and 4, the same
tenths: 0 and 6
Greater: 4.6`,
          tryThis: [
            'Try `a = \'0.35\'` and `b = \'0.4\'`. Which place decides?',
            'Try `a = \'13.966\'` and `b = \'13.9\'`. How many places does the loop check before it stops?',
            'Give both the same value, such as `\'2.5\'` and `\'2.50\'`. What does the program print, and why?'
          ]
        },
        {
          title: 'Sort a list and draw it',
          explain: [
            '`sorted(jumps)` makes a new list in order, smallest first. Python compares the values of the numbers, so it is not fooled by how many digits they have.',
            '`\' < \'.join(...)` glues the numbers together with a less-than sign between each pair, to print the ordered chain.',
            '`bar(labels, order)` draws one bar per jump, in order. The bars look almost the same height because the jumps differ by only a few centimetres, which is why the digits after the point matter.'
          ],
          code: `from bedrock import bar, show

jumps = [3.45, 3.5, 3.405, 3.54, 3.4]
order = sorted(jumps)          # smallest first
print('Shortest to longest:')
print(' < '.join(str(j) for j in order))
print('Longest jump:', max(jumps), 'm')
gap = max(jumps) - min(jumps)
print(f'Longest minus shortest: {gap:.2f} m')

labels = [f'{j} m' for j in order]
bar(labels, order, label='jump')
show(title='Sports day jumps in order', xlabel='jump', ylabel='metres')`,
          output: `Shortest to longest:
3.4 < 3.405 < 3.45 < 3.5 < 3.54
Longest jump: 3.54 m
Longest minus shortest: 0.14 m`,
          tryThis: [
            'Use `sorted(jumps, reverse=True)` to print the longest first, and change the sign in the chain to `\' > \'`.',
            'Put the gymnastics scores 13.9, 14.066, 13.966 and 14.1 into the list instead.',
            'Draw how far each jump went beyond 3 m by using `[j - 3 for j in order]` as the bar heights. Are the differences easier to see?'
          ]
        }
      ]
    }
  },

  mult: {
    lectures: [
      {
        title: 'Lecture 1: Equal groups',
        summary: 'Explain what a multiplication means, as equal groups and as an array, and spot when adding is the wrong move.',
        blocks: [
          { t: 'p', text: 'Multiplication is a fast way to count **equal groups**. `5 × 3` means 5 groups of 3. You could count them one by one, or add them up: 3 + 3 + 3 + 3 + 3 = 15. Multiplying gets straight to 15, once you know the fact.' },
          { t: 'p', text: 'The two numbers do different jobs. One says **how many groups** there are, and the other says **how big each group is**. The answer is called the **product**, and the numbers being multiplied are called **factors**. In `5 × 3 = 15`, the factors are 5 and 3 and the product is 15.' },
          { t: 'p', text: 'Equal groups can be set out as an **array**: neat rows and columns, like eggs in a box or windows on a block of flats. The rectangle below is 7 squares wide and 3 squares tall. Counting the squares one at a time takes a while. Seeing it as 7 columns of 3 gives `7 × 3 = 21` straight away.' },
          { t: 'visual', v: { kind: 'area', w: 7, h: 3, shape: 'rectangle' } },
          { t: 'example', title: 'Boxes of eggs', question: 'A farm packs eggs in boxes of 6. How many eggs fill 4 boxes?', steps: [
            'Each box is one group of 6, and there are 4 boxes. That is 4 groups of 6, which is `4 × 6`.',
            'Adding works: 6 + 6 + 6 + 6 = 24.',
            'Doubling is faster: 2 boxes hold double 6, which is 12, and 4 boxes hold double 12, which is 24.',
            'So `4 × 6 = 24`.'
          ], answer: '24 eggs' },
          { t: 'p', text: 'The most common slip is to add the two numbers instead: 4 × 6 = 10. Saying the question in words helps. “4 groups of 6” cannot be 10, because just 2 of the boxes already hold 12 eggs. Whenever you are unsure, picture the groups and ask whether your answer is sensible.' },
          { t: 'p', text: 'The groups must be **equal** for multiplication to work. A minibus with rows of 3, 3, 3 and 2 seats is not 4 × 3. Three full rows give 3 × 3 = 9 seats, and the short row adds 2 more, so there are 11 seats, not 12.' },
          { t: 'note', text: '`a × b` means a groups of b. Say it in words before you work it out.' },
          { t: 'check', q: 'A garden has 6 rows of tulips with 8 tulips in each row. Write the multiplication. Why must 6 + 8 = 14 be wrong?', a: '`6 × 8 = 48` tulips. 14 cannot be right, because just two of the rows already hold 8 + 8 = 16 tulips.' }
        ]
      },
      {
        title: 'Lecture 2: Turn it round, and spot the patterns',
        summary: 'Use the fact that order does not matter, and the patterns for ×0, ×1, ×2, ×5, ×9 and ×10, to know most of the table without learning each fact separately.',
        blocks: [
          { t: 'p', text: 'Turn an array on its side and the number of squares does not change. 7 columns of 3 become 3 columns of 7, so `7 × 3 = 3 × 7`. This works for every multiplication: you can multiply in either order. It saves a huge amount of work. A 10 by 10 times table has 100 facts, but every fact off the diagonal has a twin, so there are only 55 really different facts to know.' },
          { t: 'p', text: 'Several columns of the table follow simple rules. **×1** leaves a number as it is: 1 group of 8 is 8. **×0** always gives 0: zero groups of 8 is nothing at all. **×2** is doubling. **×10** moves every digit one place to the left, as you saw in place value, so 7 × 10 = 70. **×5** is half of ×10: 7 × 10 = 70, so 7 × 5 is half of 70, which is 35.' },
          { t: 'p', text: '**×9** is one group fewer than ×10: 9 × 7 = 10 × 7 − 7 = 70 − 7 = 63. The nine times table also has a famous pattern. Up to 9 × 10, the digits of each answer add up to 9 (18, 27, 36, 45 and so on), and the tens digit is always one less than the number you multiplied 9 by. In 9 × 7 = 63, the 6 is one less than 7, and 6 + 3 = 9.' },
          { t: 'example', title: 'From ×10 to ×9 and ×5', question: 'Work out 9 × 8 and 5 × 8, starting from 10 × 8.', steps: [
            'Start from the fact you can see at once: 10 × 8 = 80, because the digit 8 moves one place left.',
            '9 × 8 is one group of 8 fewer than 10 × 8: 80 − 8 = 72.',
            '5 × 8 is half of 10 × 8: half of 80 is 40.',
            'Check the nine pattern: in 72, the 7 is one less than 8, and 7 + 2 = 9.'
          ], answer: '9 × 8 = 72 and 5 × 8 = 40' },
          { t: 'p', text: 'Down the diagonal of the table sit the **square numbers**: 1, 4, 9, 16, 25, 36, 49, 64, 81 and 100. They come from arrays that really are squares, like 6 rows of 6. They have no twin, which is why they are worth learning by heart. You will meet them again when you find areas, and much later in Pythagoras’ theorem.' },
          { t: 'note', text: 'Order does not matter: `a × b = b × a`. Learn one fact and you get its twin free.' },
          { t: 'check', q: 'Use the patterns to find 9 × 6 and 6 × 5 without counting.', a: '9 × 6 is one 6 fewer than 10 × 6: 60 − 6 = 54. 6 × 5 is half of 6 × 10 = 60, so it is 30.' }
        ]
      },
      {
        title: 'Lecture 3: Building new facts from old ones',
        summary: 'Work out any fact you have forgotten by splitting it into facts you know, and keep careful count of the groups.',
        blocks: [
          { t: 'p', text: 'Nobody remembers every fact all the time, and you do not need to. Any multiplication can be **split** into easier pieces. 7 × 8 is 7 groups of 8. Split the 7 groups into 5 groups and 2 groups. 5 × 8 = 40 and 2 × 8 = 16. Together they are still 7 groups, so `7 × 8 = 40 + 16 = 56`.' },
          { t: 'visual', v: { kind: 'blocks', groups: [{ count: 40, label: '5 × 8 = 40', tone: 'brand' }, { count: 16, label: '2 × 8 = 16', tone: 'amber' }] } },
          { t: 'p', text: 'The picture shows all 56 in two colours: the 40 that come from 5 × 8 and the 16 that come from 2 × 8. Splitting works because the total does not care how you group the counting. Pick a split that turns a hard fact into easy ones, such as 5s and 2s, or 10s.' },
          { t: 'p', text: '**Doubling chains** are another tool. ×4 is double ×2, and ×8 is double ×4. To find 8 × 7: 2 × 7 = 14, double it to get 4 × 7 = 28, then double again to get 8 × 7 = 56. Three easy doublings replace one hard fact.' },
          { t: 'example', title: 'One more group, or bigger groups?', question: 'You know that 6 × 7 = 42. Use it to find 7 × 7 and 6 × 8.', steps: [
            '7 × 7 means 7 groups of 7. That is one more group of 7 than 6 × 7, so add 7: 42 + 7 = 49.',
            '6 × 8 means 6 groups of 8. There are still 6 groups, but each group has grown by 1, so add 1 for each group, which is 6: 42 + 6 = 48.',
            'The two steps add different amounts. Adding one more group adds the size of a group. Making every group one bigger adds the number of groups.'
          ], answer: '7 × 7 = 49 and 6 × 8 = 48' },
          { t: 'p', text: 'This is where the classic slip happens. Going from 6 × 8 = 48 to 7 × 8, some people add 7, because the 6 has become a 7, and get 55. But 7 × 8 has one more **group of 8**, so you add 8 and get 56. Always ask yourself: what is one group worth?' },
          { t: 'note', text: 'One more group adds one group size. Check which number changed: the number of groups, or the size of each group.' },
          { t: 'check', q: 'You know that 8 × 6 = 48. What are 9 × 6 and 8 × 7?', a: '9 × 6 is one more group of 6: 48 + 6 = 54. 8 × 7 is still 8 groups, each one bigger: 48 + 8 = 56.' }
        ]
      },
      {
        title: 'Lecture 4: Facts beyond the table',
        summary: 'Use the facts together with place value to multiply bigger numbers, and use them backwards to divide.',
        blocks: [
          { t: 'p', text: 'The times table stops at 10 × 10 (or 12 × 12), but the facts keep working far beyond it. 6 × 4 = 24, so 6 × 40 = 240: 6 groups of 4 tens make 24 tens. And 60 × 40 = 2400: 6 tens times 4 tens make 24 hundreds. Use the fact first, then use place value to put the digits in the right places.' },
          { t: 'example', title: 'Hours in a week', question: 'There are 24 hours in a day. How many hours are there in a week?', steps: [
            'A week is 7 days, so this is 7 groups of 24: `7 × 24`.',
            'Split 24 into 20 and 4, two numbers that are easy to multiply.',
            '7 × 20 = 140, because 7 × 2 = 14 and 20 is 2 tens, so the answer is 14 tens.',
            '7 × 4 = 28.',
            'Put the pieces back together: 140 + 28 = 168.'
          ], answer: '168 hours in a week' },
          { t: 'p', text: 'Multiplication facts also run **backwards**. If 6 × 4 = 24, then 24 ÷ 4 = 6 and 24 ÷ 6 = 4. These four facts make a **fact family**: 6 × 4 = 24, 4 × 6 = 24, 24 ÷ 4 = 6 and 24 ÷ 6 = 4. So knowing your times tables means you already know your division facts. To find 56 ÷ 8, ask “how many 8s make 56?” The fact 7 × 8 = 56 answers it: 7.' },
          { t: 'note', text: 'Fact first, place value second: for 30 × 7, use 3 × 7 = 21, then make it ten times bigger: 210.' },
          { t: 'p', text: 'These facts are the building blocks for much of what comes next. The area of a rectangle is its length times its width. Finding three quarters of 20 means ÷ 4 then × 3. Working out a mean needs division. Multiplying by numbers below 1, ratio and standard form all start from these same facts, so every one you know by heart makes later topics lighter.' },
          { t: 'check', q: 'Use facts you know to work out 8 × 30 and 72 ÷ 9.', a: '8 × 3 = 24, so 8 × 30 = 240. For 72 ÷ 9, ask how many 9s make 72: 8 × 9 = 72, so the answer is 8.' },
          { t: 'check', q: 'There are 60 minutes in an hour and 24 hours in a day. How many minutes are in a day?', a: '24 × 60. Start with 24 × 6 = 120 + 24 = 144, splitting 24 into 20 and 4. Then make it ten times bigger: 1440 minutes.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Tiling a mosaic',
        field: 'art',
        setup: 'A class is designing a mosaic for the school wall. It is a rectangle 12 tiles wide and 9 tiles tall. The border, the outer ring of tiles, will be blue, and everything inside it will be made from tiles of other colours. The tiles come stuck to sheets of 6 rows of 6, and they will be peeled off and placed one at a time. How many tiles are needed altogether, how many of them are blue, and how many sheets is that?',
        steps: [
          'Total: 9 rows of 12 tiles is `9 × 12`. Split the 12 into 10 and 2: 9 × 10 = 90 and 9 × 2 = 18, so 90 + 18 = 108 tiles.',
          'Inside the border: taking away the outer ring removes one tile from each end of every row, and the whole top and bottom rows. So the inside is 12 − 2 = 10 tiles wide and 9 − 2 = 7 tiles tall: 10 × 7 = 70 tiles.',
          'Border: everything that is not inside. 108 − 70 = 38 blue tiles.',
          'Check the border another way. The top and bottom rows have 12 tiles each, which is 2 × 12 = 24. Between them, each side has 7 more, which is 2 × 7 = 14. 24 + 14 = 38, the same answer.',
          'One sheet holds 6 × 6 = 36 tiles. Three sheets hold 3 × 36 = 108, exactly the number needed.'
        ],
        result: 'The mosaic needs 108 tiles: 38 blue tiles in the border and 70 inside. That is exactly 3 sheets of 36.',
        insight: 'A tempting way to count the border is 12 + 12 + 9 + 9 = 42, but that counts each of the 4 corner tiles twice, once in a row and once in a column: 42 − 4 = 38. Multiplying to find the inside and taking it away avoids the double counting. And adding 12 + 9 = 21 for the whole mosaic would leave most of the wall bare.'
      },
      {
        title: 'A four-week running plan',
        field: 'sport',
        setup: 'A junior athletics club plans four weeks of training. Each session is 6 laps of a 400 m track, and there are 3 sessions every week. How far does each runner go in one session, in one week and over the whole plan?',
        steps: [
          'One session: 6 laps of 400 m is `6 × 400`. Fact first: 6 × 4 = 24. Since 400 is 4 hundreds, 6 × 400 is 24 hundreds, which is 2400 m.',
          'One week: 3 sessions of 2400 m is `3 × 2400`. Fact first: 3 × 24 = 72, because 3 × 20 = 60 and 3 × 4 = 12. So 3 × 2400 is 72 hundreds, which is 7200 m.',
          'The whole plan: 4 weeks of 7200 m is `4 × 7200`. Fact first: 4 × 72 = 288, because 4 × 70 = 280 and 4 × 2 = 8. So 4 × 7200 is 288 hundreds, which is 28 800 m.',
          'Change to kilometres by dividing by 1000: 28 800 m is 28.8 km.',
          'Check another way. The plan has 4 × 3 = 12 sessions of 6 laps, so 12 × 6 = 72 laps in all, and 72 × 400 m = 28 800 m. The same answer.'
        ],
        result: 'Each runner covers 2400 m a session, 7200 m a week and 28.8 km over the four weeks, which is 72 laps of the track.',
        insight: 'The check works because you can multiply in any order and still get the same total: laps × sessions × weeks gives the same number of laps whichever pair you multiply first. Someone who added the numbers instead, 6 + 400 + 3 + 4, would get 413 m, which is barely one lap of the track.'
      },
      {
        title: 'Counting beats in a song',
        field: 'music',
        setup: 'A school band is rehearsing a song with 4 beats in every bar. The song goes: an intro of 4 bars, a verse of 16 bars, a chorus of 8 bars, then the verse again, then the chorus twice more. The drummer keeps a steady 120 beats per minute. How many beats are in the song, and how long does it last?',
        steps: [
          'Count the bars. The verse comes twice: 2 × 16 = 32 bars. The chorus comes three times: 3 × 8 = 24 bars. Add the 4-bar intro: 32 + 24 + 4 = 60 bars.',
          'Every bar has 4 beats, so the song has `60 × 4` beats. Fact first: 6 × 4 = 24. Since 60 is 6 tens, 60 × 4 is 24 tens, which is 240 beats.',
          'At 120 beats per minute, ask how many 120s make 240: 2 × 120 = 240, so the song lasts 2 minutes.',
          'One chorus is 8 bars of 4 beats, so 8 × 4 = 32 beats. Three choruses are 3 × 32 = 96 beats.',
          '120 beats per minute is 2 beats every second, because a minute is 60 seconds and 60 × 2 = 120. So the 96 chorus beats take 96 ÷ 2 = 48 seconds.'
        ],
        result: 'The song is 60 bars long, which is 240 beats, and lasts exactly 2 minutes. The three choruses take up 96 of those beats, or 48 seconds.',
        insight: 'Musicians multiply all the time without calling it maths: bars times beats per bar. A drummer who added instead and thought 60 bars of 4 beats was 64 beats would stop playing after only 32 seconds, with most of the song still to go.'
      },
      {
        title: 'Legs on a minibeast hunt',
        field: 'nature',
        setup: 'On a minibeast hunt in the school garden, a group finds 9 beetles, 7 spiders and 5 woodlice. Beetles are insects, and every insect has 6 legs. Spiders have 8 legs. Woodlice are not insects at all: they are crustaceans, relatives of crabs, and an adult woodlouse has 14 legs. How many legs did the group find altogether?',
        steps: [
          'Beetles: 9 groups of 6 legs is `9 × 6`. Use the ×10 fact: 10 × 6 = 60, then take away one group of 6: 54 legs.',
          'Spiders: 7 groups of 8 legs is `7 × 8`. Split it: 5 × 8 = 40 and 2 × 8 = 16, so 40 + 16 = 56 legs.',
          'Woodlice: 5 groups of 14 legs is `5 × 14`. Split 14 into 10 and 4: 5 × 10 = 50 and 5 × 4 = 20, so 70 legs.',
          'Altogether: 54 + 56 + 70 = 180 legs.',
          'The number of animals is 9 + 7 + 5 = 21 minibeasts. Here adding is the right move, because these are different groups being put together.'
        ],
        result: 'The 21 minibeasts had 180 legs between them.',
        insight: 'This hunt shows when to add and when to multiply. The number of animals is a sum, because you are combining groups of different sizes. The number of legs is a product, because every animal of one kind brings the same number of legs. Adding 9 + 6 for the beetles would give 15 legs, fewer than just three beetles have between them.'
      }
    ],
    python: {
      intro: 'In Python the multiplication sign is `*`, because × is not on the keyboard. These examples add up equal groups with a loop, print a whole times table grid, and build the 4 and 8 times tables by doubling, then draw them.',
      examples: [
        {
          title: 'Multiplying is adding equal groups',
          explain: [
            '`groups` is how many groups there are and `size` is how big each group is. `total` starts at 0, like an empty table before you put anything on it.',
            '`for g in range(1, groups + 1)` repeats the indented lines once for each group, with `g` counting 1, 2, 3 and so on up to 6.',
            '`total = total + size` adds one more group to the running total. The `print` shows the total growing by 4 each time.',
            'At the end, `groups * size` multiplies directly, and `==` checks that the loop and the multiplication give the same answer.'
          ],
          code: `groups = 6
size = 4
total = 0
for g in range(1, groups + 1):
    total = total + size
    print(f'group {g}: running total {total}')

print(f'{groups} x {size} =', groups * size)
print('Same answer?', total == groups * size)`,
          output: `group 1: running total 4
group 2: running total 8
group 3: running total 12
group 4: running total 16
group 5: running total 20
group 6: running total 24
6 x 4 = 24
Same answer? True`,
          tryThis: [
            'Swap the numbers: `groups = 4` and `size = 6`. The running totals change, but does the final answer?',
            'Set `groups = 0`. What happens to the loop, and what is the product?',
            'Change it to 9 groups of 7, and check the answer against the ×10 trick: 70 − 7.'
          ]
        },
        {
          title: 'Print a times table grid',
          explain: [
            'The outer loop picks a `row` from 1 to 10. For each row, the inner loop goes through every `col` from 1 to 10.',
            '`row * col` is the fact in that square of the grid. `f\'{row * col:4}\'` writes it 4 characters wide, so the columns line up neatly.',
            '`line = line + ...` builds up one row of text, which is printed when the inner loop has finished.',
            'The second loop collects `n * n` for each n, which are the square numbers on the diagonal.'
          ],
          code: `for row in range(1, 11):
    line = ''
    for col in range(1, 11):
        line = line + f'{row * col:4}'
    print(line)

squares = []
for n in range(1, 11):
    squares.append(n * n)
print('On the diagonal:', squares)`,
          output: `   1   2   3   4   5   6   7   8   9  10
   2   4   6   8  10  12  14  16  18  20
   3   6   9  12  15  18  21  24  27  30
   4   8  12  16  20  24  28  32  36  40
   5  10  15  20  25  30  35  40  45  50
   6  12  18  24  30  36  42  48  54  60
   7  14  21  28  35  42  49  56  63  70
   8  16  24  32  40  48  56  64  72  80
   9  18  27  36  45  54  63  72  81  90
  10  20  30  40  50  60  70  80  90 100
On the diagonal: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]`,
          tryThis: [
            'Change both `range(1, 11)` to `range(1, 13)` to print the table up to 12 × 12.',
            'Find 7 × 3 and 3 × 7 in the grid. Why does the grid look the same when you flip it over the diagonal?',
            'Print only the 9s row, and check that the digits of each answer add up to 9.'
          ]
        },
        {
          title: 'Doubling chains, drawn',
          explain: [
            'For each n, `two = n + n` doubles n, `four = two + two` doubles again and `eight = four + four` doubles a third time. This is the doubling chain from Lecture 3, with no ×8 fact needed.',
            '`f\'{n:2}{two:4}{four:4}{eight:4}\'` prints one row of the table with the columns lined up.',
            '`[n * 8 for n in ns]` makes the real 8 times table, and `==` checks that the doubling chain matched it every time.',
            'The three `plot` lines draw the tables. Each line is twice as steep as the one below it, because each table is double the one before.'
          ],
          code: `from bedrock import plot, show

ns = list(range(1, 11))
twos, fours, eights = [], [], []
print(' n  x2  x4  x8')
for n in ns:
    two = n + n          # double n
    four = two + two     # double the 2s
    eight = four + four  # double the 4s
    twos.append(two)
    fours.append(four)
    eights.append(eight)
    print(f'{n:2}{two:4}{four:4}{eight:4}')

print('Every x8 matches n * 8?', eights == [n * 8 for n in ns])
plot(ns, twos, label='2 times table')
plot(ns, fours, label='4 times table')
plot(ns, eights, label='8 times table')
show(title='Each table is double the one below', xlabel='n', ylabel='n times')`,
          output: ` n  x2  x4  x8
 1   2   4   8
 2   4   8  16
 3   6  12  24
 4   8  16  32
 5  10  20  40
 6  12  24  48
 7  14  28  56
 8  16  32  64
 9  18  36  72
10  20  40  80
Every x8 matches n * 8? True`,
          tryThis: [
            'Add a fourth column for ×16 by doubling `eight` once more.',
            'Make a chain for the 3, 6 and 12 times tables by starting with `three = n + n + n`.',
            'Change the last `plot` to draw `[n * 5 for n in ns]` with the label `\'5 times table\'`. Where does its line sit compared with the others?'
          ]
        }
      ]
    }
  },

  eq0: {
    lectures: [
      {
        title: 'Lecture 1: What the equals sign really says',
        summary: 'Read = as “is the same amount as” and decide whether an equation is true or false, whichever side the sums are on.',
        blocks: [
          { t: 'p', text: 'Most people first meet = at the end of a sum, like `3 + 4 = ☐`. So it is easy to start thinking that = means “now write the answer”. That is not what it means. The equals sign says that the thing on its left and the thing on its right are **the same amount**.' },
          { t: 'p', text: 'So `3 + 4 = 7` is a statement, like a sentence: “3 add 4 is the same amount as 7.” It is true. `7 = 3 + 4` says exactly the same thing the other way round, and it is just as true. `3 + 4 = 6` is a statement too, but a false one. A statement with an equals sign in the middle is called an **equation**.' },
          { t: 'visual', v: { kind: 'balance', left: '3 + 4', right: '5 + 2' } },
          { t: 'p', text: 'Picture a pair of balance scales. Whatever is on the left pan must weigh exactly the same as whatever is on the right pan, or the scales tip. In the picture, 3 + 4 sits on one pan and 5 + 2 on the other. Neither side is “the answer”. Both make 7, so the scales stay level and `3 + 4 = 5 + 2` is true.' },
          { t: 'example', title: 'True or false?', question: 'Which of these equations are true? (a) 9 = 4 + 5   (b) 6 + 6 = 4 + 8   (c) 10 − 3 = 3 + 3', steps: [
            '(a) The right side is 4 + 5 = 9, the same as the left side. True. Having the single number on the left does not matter.',
            '(b) The left side makes 12 and the right side makes 12. True, even though neither side is a single number.',
            '(c) The left side makes 7 but the right side makes only 6. The scales would tip, so this one is false.'
          ], answer: '(a) and (b) are true; (c) is false' },
          { t: 'p', text: 'Reading = as “write the answer” leads to a common mistake in written working. To work out 8 + 5 + 6, someone writes `8 + 5 = 13 + 6 = 19`. Each step of the adding was right, but read with balance eyes, the line claims that 8 + 5 is the same as 13 + 6, which is 13 against 19. That is false. Write each step on its own line instead: `8 + 5 = 13`, then `13 + 6 = 19`.' },
          { t: 'note', text: '= means “is the same amount as”. It can be read in either direction, and an equation is only true if both sides really match.' },
          { t: 'check', q: 'Is 15 = 20 − 5 true? Is 4 × 3 = 2 × 6 true?', a: 'Both are true. 20 − 5 is 15, the same as the left side. 4 × 3 and 2 × 6 both make 12.' }
        ]
      },
      {
        title: 'Lecture 2: Finding the missing number',
        summary: 'Find a missing number in an equation by making both sides the same amount, and use the link between the two sides to do it quickly.',
        blocks: [
          { t: 'p', text: 'When one number in an equation is hidden, the balance tells you what it must be. The two sides have to match, so you work out the side you know, and then ask what the other side needs to be the same.' },
          { t: 'visual', v: { kind: 'balance', left: '12 + 7', right: '☐ + 9' } },
          { t: 'example', title: 'Work out the side you can', question: 'What number goes in the box?   12 + 7 = ☐ + 9', steps: [
            'The left side has no gaps: 12 + 7 = 19.',
            'For the scales to balance, the right side must also come to 19: ☐ + 9 = 19.',
            'Which number add 9 makes 19? It is 10.',
            'Check both sides: 12 + 7 = 19 and 10 + 9 = 19. The scales are level.'
          ], answer: '10' },
          { t: 'p', text: 'Notice what the tempting wrong answer is: 19. That is what you write if you read = as “put the answer here”. Test it: 19 + 9 = 28, and 28 is not 19, so the right pan would sink. The box is not the answer to the left side. It is whatever makes the right side match the left.' },
          { t: 'p', text: 'There is often a quicker way that needs almost no adding: compare the two sides. In 12 + 7 = ☐ + 9, the 9 on the right is 2 more than the 7 on the left. To keep the totals the same, the box must be 2 less than the 12, which is 10. This is called **thinking relationally**, and it gets more useful the bigger the numbers are.' },
          { t: 'p', text: 'Balance works for any operation, not only adding. In `4 × 6 = 8 × ☐`, the left side is 24, so the box is the number that makes 8 × ☐ = 24, which is 3. Thinking relationally: 8 is double 4, so the box must be half of 6, which is 3 again. The two sides do not even need the same operation: `3 × 5 = 20 − ☐` balances when the box is 5, because 3 × 5 = 15 and 20 − 5 = 15.' },
          { t: 'note', text: 'The box is not always the answer to the sum on the left. It is the number that makes both sides the same amount.' },
          { t: 'check', q: 'Find the missing numbers: 25 + 8 = 30 + ☐, and 6 × 4 = 3 × ☐.', a: '25 + 8 = 33 and 30 + 3 = 33, so the first box is 3. (Or: 30 is 5 more than 25, so the box is 5 less than 8.) 6 × 4 = 24 and 3 × 8 = 24, so the second box is 8.' }
        ]
      },
      {
        title: 'Lecture 3: Keeping the scales level',
        summary: 'Change an equation by doing the same thing to both sides, and use this to find a hidden number.',
        blocks: [
          { t: 'p', text: 'Imagine the scales are level. Put a 5 g weight on the left pan only and the left side drops. Put a 5 g weight on **both** pans and they stay level. Taking away works the same way: remove the same amount from both pans and the scales still balance.' },
          { t: 'p', text: 'In numbers: start with `5 + 2 = 7`. Add 3 to both sides and you get `5 + 2 + 3 = 7 + 3`, which is 10 on each side. Take 2 from both sides of the starting equation and you get `5 + 2 − 2 = 7 − 2`, which tidies up to 5 on each side. You can even double everything on both pans: two lots of 5 + 2 is 14, and two lots of 7 is 14. Whatever you do, do it to both sides.' },
          { t: 'visual', v: { kind: 'balance', left: '☐ + 5', right: '12' } },
          { t: 'p', text: 'This is the key that unlocks equations. Suppose a closed bag of marbles plus 5 loose marbles balances 12 loose marbles: `☐ + 5 = 12`. The bag itself is so light we can ignore it. You cannot see inside, but you can take 5 marbles off **both** pans. The left pan is left with just the bag. The right pan is left with 12 − 5 = 7 marbles. The scales are still level, so the bag holds 7 marbles.' },
          { t: 'example', title: 'Taking the same from both sides', question: 'Find the hidden number: ☐ + 14 = 30.', steps: [
            'The box has 14 added to it. To leave the box on its own, the 14 must be taken away.',
            'Take 14 from both sides so the scales stay level: ☐ + 14 − 14 = 30 − 14.',
            'The left side is now just the box. The right side is 30 − 14 = 16.',
            'So the box is 16. Check in the original equation: 16 + 14 = 30.'
          ], answer: '16' },
          { t: 'p', text: 'This works with multiplication too. If 3 identical bags balance 18 marbles, `3 × ☐ = 18`, share each pan into 3 equal parts. One bag balances 18 ÷ 3 = 6 marbles. In Letters as numbers, the box becomes a letter, as in `n + 14 = 30`, and in Solving two-step equations you will undo two steps in exactly this way.' },
          { t: 'note', text: 'Do the same thing to both sides and the equation stays true. Do it to one side only and it becomes false.' },
          { t: 'check', q: 'Find the hidden numbers: ☐ − 6 = 9, and 4 × ☐ = 28.', a: 'Add 6 to both sides: the box is 9 + 6 = 15 (check: 15 − 6 = 9). Divide both sides by 4: the box is 28 ÷ 4 = 7 (check: 4 × 7 = 28).' }
        ]
      },
      {
        title: 'Lecture 4: Seeing the balance without working it out',
        summary: 'Use moves that keep a total or a difference the same to decide whether an equation balances without calculating either side.',
        blocks: [
          { t: 'p', text: 'Confident mathematicians often spot that an equation balances without working out either side. They look at **how the two sides are related**. Here are three moves that never change the amount.' },
          { t: 'p', text: '**Moving an amount between the parts of a sum.** `48 + 27 = 50 + 25`. The 48 went up by 2 to make 50, and the 27 went down by 2 to make 25. What one part gained, the other lost, so the total did not change. Both sides are 75, but you did not need to know that to see it.' },
          { t: 'p', text: '**Shifting both numbers in a subtraction.** `82 − 39 = 83 − 40`. Both numbers went up by 1, so the gap between them stayed the same. This turns a hard subtraction into an easy one: 83 − 40 = 43. Picture the two numbers on a number line: sliding both ends of a gap along by the same amount does not change its length.' },
          { t: 'p', text: '**Doubling and halving in a multiplication.** `16 × 5 = 8 × 10`. Halving the 16 and doubling the 5 keeps the product the same, because half as many groups, each twice as big, is the same amount. Both sides are 80.' },
          { t: 'example', title: 'Balanced or not?', question: 'Without working out any totals, decide which are true: (a) 39 + 26 = 40 + 25   (b) 39 + 26 = 40 + 27   (c) 71 − 28 = 73 − 30', steps: [
            '(a) 39 went up by 1 to make 40, and 26 went down by 1 to make 25. The total is unchanged, so this is true.',
            '(b) 39 went up by 1, but 26 also went up by 1, to 27. The right side is 2 more than the left, so this is false.',
            '(c) Both numbers went up by 2, so the difference between them is unchanged. True: both sides are 43.'
          ], answer: '(a) and (c) are true; (b) is false' },
          { t: 'p', text: 'The sign ≠ means **is not equal to**, so you could write (b) as `39 + 26 ≠ 40 + 27`. Spotting relationships like these is the start of algebra, where you will reason about equations with letters in them, and see that they balance without ever knowing which numbers the letters stand for.' },
          { t: 'note', text: 'Same total: add to one part, take the same from another. Same difference: shift both numbers the same way.' },
          { t: 'check', q: 'Without adding, is 57 + 38 = 60 + 35 true? Then use it to work out 57 + 38.', a: 'True: 57 went up by 3 and 38 went down by 3. The right side is easy, 60 + 35 = 95, so 57 + 38 = 95 as well.' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'Finding the mass of a rock',
        field: 'science',
        setup: 'In a science lesson, a class has a pan balance and a box of brass masses: 50 g, 20 g, 20 g, 10 g, 5 g, 2 g and 1 g. They put a small rock and a 20 g mass on the left pan. To make the pans level they need 50 g, 20 g, 5 g and 2 g on the right pan. What is the mass of the rock?',
        steps: [
          'Write what the balance shows as an equation. Left pan: rock + 20. Right pan: 50 + 20 + 5 + 2 = 77. The pans are level, so `rock + 20 = 77`.',
          'To get the rock on its own, take the 20 g mass off the left pan. To keep the pans level, take 20 g off the right pan as well. There is a 20 g mass on the right, so lift that one off.',
          'Now the left pan holds only the rock, and the right pan holds 50 + 5 + 2 = 57 g. In numbers: rock = 77 − 20 = 57.',
          'Check in the first equation: 57 + 20 = 77, the same as the right pan.',
          'A second test: put the rock on its own on the right pan. The left pan needs 50 g, 5 g and 2 g to balance it, which is 57 g. The answer is confirmed.'
        ],
        result: 'The rock has a mass of 57 g.',
        insight: 'Lifting 20 g off both pans is exactly what you do to solve `☐ + 20 = 77`: take 20 from both sides. A pupil who thinks = means “the answer comes next” might say the rock is 77 g, forgetting that the 20 g mass was sharing the pan with it.'
      },
      {
        title: 'Level at the final whistle',
        field: 'sport',
        setup: 'A school basketball match ends with the scores level. A normal basket scores 2 points, a long shot from behind the line scores 3 and a free throw scores 1. Team Red scored 10 baskets, 3 long shots and 5 free throws. Team Blue scored 8 baskets and 3 free throws, but the scorer forgot to write down Blue’s long shots. How many long shots did Team Blue score?',
        steps: [
          'Red’s points: 10 × 2 = 20 from baskets, 3 × 3 = 9 from long shots and 5 × 1 = 5 from free throws. 20 + 9 + 5 = 34 points.',
          'Level means equal, so Blue’s points balance Red’s. With ☐ for the number of long shots: `8 × 2 + 3 × 1 + 3 × ☐ = 34`.',
          'Work out the parts of Blue’s side that are known: 8 × 2 = 16 and 3 × 1 = 3, so 16 + 3 = 19. The equation is now `19 + 3 × ☐ = 34`.',
          'Take 19 from both sides: 3 × ☐ = 34 − 19 = 15. So Blue’s long shots were worth 15 points.',
          'Each long shot is worth 3, so the number of long shots is 15 ÷ 3 = 5.',
          'Check: 16 + 3 + 5 × 3 = 16 + 3 + 15 = 34. Level.'
        ],
        result: 'Team Blue scored 5 long shots, which made the final score 34 each.',
        insight: 'The level score is the equals sign. A scorer who worked out the gap, 34 − 19 = 15, and wrote down 15 long shots would have given Blue 19 + 45 = 64 points. The 15 is the number of **points** from long shots, not the number of shots, and one more step, dividing by 3, turns it into shots.'
      },
      {
        title: 'Two paths to the waterfall',
        field: 'travel',
        setup: 'A footpath map shows two routes from a village to a waterfall. The forest route has three stretches: 1200 m, 850 m and 1450 m. The river route has two stretches: 2000 m, and a second stretch whose length has worn off the signpost. A ranger says that both routes are exactly the same length. How long is the missing stretch?',
        steps: [
          'Forest route: 1200 + 850 + 1450. Use a balance move to make it easy: 850 + 1450 = 900 + 1400 = 2300, then 2300 + 1200 = 3500 m.',
          'The ranger’s “same length” is an equation: `2000 + ☐ = 3500`.',
          'Take 2000 from both sides: ☐ = 3500 − 2000 = 1500 m.',
          'Check: 2000 + 1500 = 3500. Both routes are 3500 m, which is 3.5 km.',
          'A family walks to the waterfall through the forest and comes back by the river, so they walk 3500 + 3500 = 7000 m, which is 7 km.',
          'At a steady family walking pace of about 4 km an hour, 7 km takes about 7 ÷ 4 = 1.75 hours, which is 1 hour 45 minutes, before any stops.'
        ],
        result: 'The missing stretch is 1500 m. Each route is 3.5 km, and the round trip is about 7 km, or roughly 1 hour 45 minutes of walking.',
        insight: 'The ranger’s sentence is an equation in words. Writing it as `2000 + ☐ = 3500` makes it clear that the missing number is not 3500, the length of the whole route, but only the part of the river route that is unknown.'
      },
      {
        title: 'A balanced mobile',
        field: 'art',
        setup: 'A class is making a hanging mobile from a thin, light rod, hung by a string at its exact centre. On the left they hang a clay bird weighing 30 g, 10 cm from the centre. On the right they want to hang a card star weighing 20 g. How far from the centre should the star go so that the rod hangs level?',
        steps: [
          'A rod hung at its centre hangs level when weight × distance from the centre is the same on both sides. (This is the law of the lever, which you will meet again in physics. The rod’s own weight does not matter, as it hangs from its centre.)',
          'Left side: 30 g at 10 cm gives 30 × 10 = 300.',
          'Right side: 20 g at an unknown distance gives 20 × ☐. For the rod to balance, `20 × ☐ = 300`.',
          'Which number times 20 makes 300? 20 × 10 = 200 is too small and 20 × 20 = 400 is too big. 20 × 15 = 200 + 100 = 300, so the box is 15.',
          'The class then adds a 10 g paper moon on the right, 6 cm from the centre. The right side becomes 300 + 10 × 6 = 360, against 300 on the left, so the rod tips down on the right.',
          'To level it, the left side must also become 360. Sliding the bird outwards does it: 30 × ☐ = 360 when the box is 12, so the bird moves to 12 cm from the centre.'
        ],
        result: 'The star hangs 15 cm from the centre. After the moon is added, the bird must slide out from 10 cm to 12 cm to keep the mobile level.',
        insight: 'The lighter star has to hang further out to balance the heavier bird: the sides balance when weight × distance is equal, not when the weights are equal. Adding the moon to one side only tipped the rod, just as changing one side of an equation breaks it. The fix was to add the same 60 to the other side.'
      }
    ],
    python: {
      intro: 'In Python, a single `=` does not mean “is the same amount as”. It means “store this value under this name”. To ask whether two sides balance, Python uses a double equals, `==`, and answers `True` or `False`. These examples test equations, find a missing number by trying values, and keep both sides of an equation balanced step by step.',
      examples: [
        {
          title: 'One = stores, two == checks',
          explain: [
            '`left = 8 + 4` works out 8 + 4 and stores the answer, 12, under the name `left`. The single `=` here is an instruction, not a question.',
            '`left == right` asks “are these the same amount?”. This is the real maths equals sign, and Python answers `True` or `False`.',
            '`7 == 3 + 4` is `True`: like the balance, it does not matter which side the sum is on. `*` is how Python writes ×.',
            'The last line is the run-on mistake from Lecture 1: 8 + 5 is 13 and 13 + 6 is 19, so the two sides do not match and Python prints `False`.'
          ],
          code: `left = 8 + 4       # one = stores 12 in the name left
right = 10 + 2
print('left side:', left)
print('right side:', right)
print('Balanced?', left == right)   # == asks a question

print(3 + 4 == 7)
print(7 == 3 + 4)
print(3 + 4 == 6)
print(4 * 3 == 2 * 6)
print(8 + 5 == 13 + 6)`,
          output: `left side: 12
right side: 12
Balanced? True
True
True
False
True
False`,
          tryThis: [
            'Write a true equation of your own with sums on both sides, such as `print(9 + 6 == 5 + 10)`.',
            'Python writes ≠ as `!=`. Try `print(39 + 26 != 40 + 27)`. Is it `True`?',
            'Add a line `3 + 4 = 7` with a single equals sign and run it. Read the error message: what does Python suggest?'
          ]
        },
        {
          title: 'Find the box by trying numbers',
          explain: [
            'The equation is 12 + 7 = ☐ + 9. `left` holds the side we can work out, 19.',
            'The `for` loop tries every number from 5 to 15 in the box. For each one, `right = box + 9` works out the right pan.',
            '`if`, `elif` and `else` compare the two pans: too light, too heavy, or balanced. Only one box makes them match.',
            'The chart draws the left side as a flat line (it never changes) and the right side as dots that climb by 1 each time. The box that balances is where the dots meet the line.'
          ],
          code: `from bedrock import plot, scatter, show

left = 12 + 7
boxes, lefts, rights = [], [], []
for box in range(5, 16):
    right = box + 9
    boxes.append(box)
    lefts.append(left)
    rights.append(right)
    if right < left:
        verdict = 'right pan too light'
    elif right > left:
        verdict = 'right pan too heavy'
    else:
        verdict = 'balanced!'
    print(f'box = {box:2}: {left} and {right}, {verdict}')

plot(boxes, lefts, label='left side: 12 + 7')
scatter(boxes, rights, label='right side: box + 9')
show(title='Where do the two sides match?', xlabel='number in the box',
     ylabel='amount')`,
          output: `box =  5: 19 and 14, right pan too light
box =  6: 19 and 15, right pan too light
box =  7: 19 and 16, right pan too light
box =  8: 19 and 17, right pan too light
box =  9: 19 and 18, right pan too light
box = 10: 19 and 19, balanced!
box = 11: 19 and 20, right pan too heavy
box = 12: 19 and 21, right pan too heavy
box = 13: 19 and 22, right pan too heavy
box = 14: 19 and 23, right pan too heavy
box = 15: 19 and 24, right pan too heavy`,
          tryThis: [
            'Change the equation to 25 + 8 = 30 + ☐ by setting `left = 25 + 8` and `right = 30 + box`, and change the range to `range(0, 11)`.',
            'Try a multiplication: `left = 4 * 6` and `right = 8 * box`, with `range(0, 7)`. Do the dots still climb by the same amount each time?',
            'Print only the balanced line by moving the `print` inside the `else`.'
          ]
        },
        {
          title: 'Same to both sides',
          explain: [
            'The program starts with the true equation 5 + 2 = 7, storing one side in `left` and the other in `right`.',
            '`left = left + 3` looks odd as maths, because no number equals itself add 3. In Python it means “work out left + 3, then store the answer back in `left`”.',
            'Every change is made to `left` and to `right`, so each printed line still balances: add 3, double, take away 6.',
            'The last change adds 1 to the left only, and `left == right` becomes `False`: the scales tip.'
          ],
          code: `left = 5 + 2
right = 7
print(f'start:        {left} = {right}')

left = left + 3
right = right + 3
print(f'add 3:        {left} = {right}')

left = left * 2
right = right * 2
print(f'double:       {left} = {right}')

left = left - 6
right = right - 6
print(f'take away 6:  {left} = {right}')
print('Still balanced?', left == right)

left = left + 1
print(f'add 1 to the left only: {left} and {right}')
print('Still balanced?', left == right)`,
          output: `start:        7 = 7
add 3:        10 = 10
double:       20 = 20
take away 6:  14 = 14
Still balanced? True
add 1 to the left only: 15 and 14
Still balanced? False`,
          tryThis: [
            'Add a step that halves both sides with `left = left // 2` and `right = right // 2`.',
            'Start from a different true equation, such as `left = 6 * 4` and `right = 3 * 8`. Do all the steps still balance?',
            'After the last line, add 1 to `right` as well. Is the equation balanced again?'
          ]
        }
      ]
    }
  }
};
