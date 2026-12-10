import type { ClassUnit } from './types';

// Computer science: logic gates and circuits.
export const CS_2: ClassUnit[] = [
  {
    id: 'cs-logic',
    title: 'Logic gates and circuits',
    summary: 'Build a computer’s arithmetic and memory out of true and false: Boolean algebra, logic gates from transistors, adders and an ALU, then latches, flip-flops, registers, counters and RAM, all simulated in Python.',
    lessons: [
      {
        id: 'cs-boolean-logic',
        title: 'Boolean logic and truth tables',
        summary: 'Compute with true and false using NOT, AND, OR and XOR, write and read truth tables, prove and simplify expressions with the laws of Boolean algebra and De Morgan’s laws, and turn any truth table into an expression.',
        blocks: [
          {
            t: 'p',
            text: 'In the unit on how computers represent information you saw that everything a computer stores, from numbers to photos and sounds, is made of **bits**, each 0 or 1. Storing bits is only half the story: a computer must also **compute** with them, adding numbers, comparing letters, checking whether a typed password matches. All of that is built from a handful of simple operations that take bits in and give one bit out. This unit builds a computer’s arithmetic and memory out of them, layer by layer.'
          },
          {
            t: 'p',
            text: 'In 1854 the English mathematician George Boole showed that reasoning with true and false follows an algebra of its own, now called **Boolean algebra**. In 1937 Claude Shannon, then a student, showed that it also describes circuits of switches, and every digital device since has been designed with it.'
          },
          {
            t: 'p',
            text: 'A **proposition** is a statement that is either true or false: “the door is open”, “it is above 25 °C”, “the button is pressed”. We write true as **1** and false as **0**, and use capital letters such as A, B and C for **Boolean variables**, which can only take these two values. A Boolean variable is exactly a bit.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The four basic operations',
            text: [
              '**NOT A**, written ¬A, is 1 when A is 0 and 0 when A is 1. It flips a bit, and ¬A is called the **complement** or **inverse** of A.',
              '**A AND B**, written A·B or just AB, is 1 only when A and B are both 1.',
              '**A OR B**, written A + B, is 1 when at least one of A and B is 1, including when both are. This is **inclusive** or.',
              '**A XOR B** (exclusive or), written A ⊕ B, is 1 when exactly one of A and B is 1, that is, when A and B are **different**.'
            ]
          },
          {
            t: 'p',
            text: 'A **truth table** lists every combination of the inputs, one per row, with the output for each. One input gives 2 rows, and each extra input doubles the count (every old row appears once with the new input 0 and once with it 1), so n inputs need 2ⁿ rows. List them by counting in binary, 00, 01, 10, 11, so that none is missed or repeated.'
          },
          {
            t: 'table',
            caption: 'NOT has one input, so its table has 2 rows.',
            head: ['A', 'NOT A'],
            rows: [
              ['0', '1'],
              ['1', '0']
            ]
          },
          {
            t: 'table',
            caption: 'The two-input operations. OR and XOR differ only in the last row.',
            head: ['A', 'B', 'A AND B', 'A OR B', 'A XOR B'],
            rows: [
              ['0', '0', '0', '0', '0'],
              ['0', '1', '0', '1', '1'],
              ['1', '0', '0', '1', '1'],
              ['1', '1', '**1**', '1', '**0**']
            ]
          },
          {
            t: 'p',
            text: 'You will meet several notations. This class uses the Algebra column, because it makes the laws below look like ordinary algebra. Python has keywords for True and False, and **bitwise** operators for the bits of whole numbers.'
          },
          {
            t: 'table',
            caption: 'Notations for the same four operations.',
            head: ['Operation', 'Algebra', 'Logic symbols', 'Python bitwise', 'Python keyword'],
            rows: [
              ['NOT', '¬A', '¬A', '`a ^ 1`', '`not a`'],
              ['AND', 'A·B', 'A ∧ B', '`a & b`', '`a and b`'],
              ['OR', 'A + B', 'A ∨ B', '`a | b`', '`a or b`'],
              ['XOR', 'A ⊕ B', 'A ⊕ B', '`a ^ b`', '`a != b`']
            ]
          },
          {
            t: 'note',
            text: 'In Boolean algebra + means OR, so 1 + 1 = 1: “true or true” is simply true. There is no 2. Real addition, with carries, is built out of these operations in the lesson on adders.'
          },
          {
            t: 'code',
            title: 'Gates as Python functions',
            code: `from itertools import product

def NOT(a):
    return 1 - a

def AND(a, b):
    return a * b

def OR(a, b):
    return a + b - a * b

def XOR(a, b):
    return (a + b) % 2

print('A B | AND OR XOR')
for a, b in product([0, 1], repeat=2):
    print(a, b, '|', f'{AND(a, b):3} {OR(a, b):2} {XOR(a, b):3}')
print('NOT 0 =', NOT(0), ' NOT 1 =', NOT(1))`,
            output: `A B | AND OR XOR
0 0 |   0  0   0
0 1 |   0  1   1
1 0 |   0  1   1
1 1 |   1  1   0
NOT 0 = 1  NOT 1 = 0`,
            explain: [
              'Each operation is written with ordinary arithmetic on 0 and 1. AND is a product, since a product is 1 only if both factors are 1. NOT is 1 − a.',
              'OR is a + b − ab: the sum counts the case 1, 1 twice, so we take one copy away. XOR is the sum with the carry thrown away, (a + b) mod 2, a fact we use to build adders.',
              '`product([0, 1], repeat=2)` produces the input pairs (0, 0), (0, 1), (1, 0), (1, 1) in binary counting order, which is exactly the list of truth table rows.'
            ]
          },
          {
            t: 'p',
            text: 'Expressions combine the operations. Just as × is done before + in arithmetic, NOT is done first, then AND, then OR. So `A + B·¬C` means `A + (B·(¬C))`. Use brackets whenever you mean something else, and whenever you are in doubt. To find the truth table of an expression, add a column for each part, working from the inside out.'
          },
          {
            t: 'example',
            title: 'A greenhouse fan',
            question: 'A greenhouse fan F should run when it is hot (H = 1) and the window is closed (W = 1), or whenever the manual switch is on (M = 1). Write F as an expression and find its truth table.',
            steps: [
              'The rule says “(hot AND window closed) OR manual”, so F = H·W + M. AND comes before OR, so no brackets are needed.',
              'There are three inputs, so the table has 2³ = 8 rows, listed by counting from 000 to 111.',
              'Work out the inner part first. The column H·W is 1 only where H = 1 and W = 1: the rows 110 and 111.',
              'F is 1 where H·W is 1 or M is 1: the rows 001, 011, 101 (because M = 1), and 110 and 111 (because H·W = 1).',
              'Sense check: in row 100 (hot, window open, switch off) F = 0, which is right: the open window lets the heat out.'
            ],
            answer: 'F = H·W + M is 1 in the five rows 001, 011, 101, 110 and 111, and 0 in the rows 000, 010 and 100.'
          },
          {
            t: 'table',
            caption: 'Truth table of the greenhouse fan, with a helper column for H·W.',
            head: ['H', 'W', 'M', 'H·W', 'F = H·W + M'],
            rows: [
              ['0', '0', '0', '0', '0'],
              ['0', '0', '1', '0', '1'],
              ['0', '1', '0', '0', '0'],
              ['0', '1', '1', '0', '1'],
              ['1', '0', '0', '0', '0'],
              ['1', '0', '1', '0', '1'],
              ['1', '1', '0', '1', '1'],
              ['1', '1', '1', '1', '1']
            ]
          },
          {
            t: 'code',
            title: 'A truth table printer',
            code: `from itertools import product

def truth_table(f, names):
    print(' '.join(names), '| out')
    ones = []
    for bits in product([0, 1], repeat=len(names)):
        out = f(*bits)
        print(' '.join(str(b) for b in bits), '|', out)
        if out == 1:
            ones.append(''.join(str(b) for b in bits))
    print('output is 1 in rows', ones)

def fan(h, w, m):
    return (h & w) | m

truth_table(fan, ['H', 'W', 'M'])`,
            output: `H W M | out
0 0 0 | 0
0 0 1 | 1
0 1 0 | 0
0 1 1 | 1
1 0 0 | 0
1 0 1 | 1
1 1 0 | 1
1 1 1 | 1
output is 1 in rows ['001', '011', '101', '110', '111']`,
            explain: [
              '`truth_table` works for a function of any number of inputs: `repeat=len(names)` makes all 2ⁿ input rows, and `f(*bits)` passes one row’s bits as separate arguments.',
              'The fan is written with Python’s bitwise operators: `&` for AND and `|` for OR. On the numbers 0 and 1 they give exactly the tables above.',
              'The list of rows where the output is 1 matches the worked example, row for row.'
            ]
          },
          {
            t: 'p',
            text: 'Boolean algebra has its own laws, like the rules for rearranging ordinary algebra. They let you rewrite an expression into a simpler one with the same truth table, and in hardware a simpler expression means fewer parts. Two expressions are **equivalent**, written with =, if they give the same output for every possible input.'
          },
          {
            t: 'table',
            caption: 'The laws of Boolean algebra.',
            head: ['Law', 'AND form', 'OR form'],
            rows: [
              ['Identity', 'A·1 = A', 'A + 0 = A'],
              ['Null', 'A·0 = 0', 'A + 1 = 1'],
              ['Idempotent', 'A·A = A', 'A + A = A'],
              ['Complement', 'A·¬A = 0', 'A + ¬A = 1'],
              ['Double negation', '¬¬A = A', '¬¬A = A'],
              ['Commutative', 'A·B = B·A', 'A + B = B + A'],
              ['Associative', '(A·B)·C = A·(B·C)', '(A + B) + C = A + (B + C)'],
              ['Distributive', 'A·(B + C) = A·B + A·C', 'A + B·C = (A + B)·(A + C)'],
              ['Absorption', 'A·(A + B) = A', 'A + A·B = A'],
              ['De Morgan', '¬(A·B) = ¬A + ¬B', '¬(A + B) = ¬A·¬B']
            ]
          },
          {
            t: 'p',
            text: 'In each row, the OR form comes from the AND form by swapping · with + and 0 with 1. This **duality principle** holds for every true law, so you only need to remember half. Most laws look like ordinary algebra, with surprises: A·A = A rather than A², A + 1 = 1, and A + B·C = (A + B)·(A + C), which fails for numbers (2 + 3 × 4 = 14, but (2 + 3) × (2 + 4) = 30).'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'De Morgan’s laws',
            text: [
              '`¬(A·B) = ¬A + ¬B`: “not both” means the same as “at least one is not”.',
              '`¬(A + B) = ¬A·¬B`: “neither” means the same as “not A and not B”.',
              'In words: to negate an AND, negate each part and change the AND into an OR. To negate an OR, negate each part and change the OR into an AND.'
            ]
          },
          {
            t: 'p',
            text: 'How do we know the laws are true? An expression in n variables has only 2ⁿ cases, so we can check them all: if two expressions agree in every row of a truth table, they are equal. This **proof by exhaustion** is a real proof, not just evidence, because no other cases exist.'
          },
          {
            t: 'example',
            title: 'Proving De Morgan’s law with a truth table',
            question: 'Prove that ¬(A·B) = ¬A + ¬B for all values of A and B.',
            steps: [
              'Two variables give 2² = 4 rows: AB = 00, 01, 10, 11.',
              'Left side: A·B is 0, 0, 0, 1 down the rows, so ¬(A·B) is 1, 1, 1, 0.',
              'Right side: ¬A is 1, 1, 0, 0 and ¬B is 1, 0, 1, 0. Their OR is 1 wherever at least one is 1: 1, 1, 1, 0.',
              'The columns ¬(A·B) and ¬A + ¬B agree in all four rows (see the table below).'
            ],
            answer: 'The two sides agree for every possible input, so ¬(A·B) = ¬A + ¬B. The other law, ¬(A + B) = ¬A·¬B, is proved the same way.'
          },
          {
            t: 'table',
            caption: 'De Morgan’s law: the two bold columns are identical.',
            head: ['A', 'B', 'A·B', '¬(A·B)', '¬A', '¬B', '¬A + ¬B'],
            rows: [
              ['0', '0', '0', '**1**', '1', '1', '**1**'],
              ['0', '1', '0', '**1**', '1', '0', '**1**'],
              ['1', '0', '0', '**1**', '0', '1', '**1**'],
              ['1', '1', '1', '**0**', '0', '0', '**0**']
            ]
          },
          {
            t: 'code',
            title: 'Checking laws by brute force',
            code: `from itertools import product

def NOT(a):
    return 1 - a

def equivalent(f, g, n):
    for bits in product([0, 1], repeat=n):
        if f(*bits) != g(*bits):
            return f'no, they differ at {bits}'
    return 'yes'

print('De Morgan (AND):', equivalent(lambda a, b: NOT(a & b),
                                     lambda a, b: NOT(a) | NOT(b), 2))
print('De Morgan (OR): ', equivalent(lambda a, b: NOT(a | b),
                                     lambda a, b: NOT(a) & NOT(b), 2))
print('Distributive:   ', equivalent(lambda a, b, c: a | (b & c),
                                     lambda a, b, c: (a | b) & (a | c), 3))
print('Absorption:     ', equivalent(lambda a, b: a | (a & b),
                                     lambda a, b: a, 2))
print('A false law:    ', equivalent(lambda a, b: NOT(a & b),
                                     lambda a, b: NOT(a) & NOT(b), 2))`,
            output: `De Morgan (AND): yes
De Morgan (OR):  yes
Distributive:    yes
Absorption:      yes
A false law:     no, they differ at (0, 1)`,
            explain: [
              '`equivalent` is proof by exhaustion in code: it tries all 2ⁿ inputs and reports the first row where the two expressions disagree.',
              'A `lambda` is a one-line function, handy for passing a small expression as an argument. `lambda a, b: NOT(a & b)` is the function (a, b) ↦ ¬(a·b).',
              'The last test is a common mistake, ¬(A·B) = ¬A·¬B. One counterexample is enough to disprove a law: at A = 0, B = 1 the left side is 1 and the right side is 0.'
            ]
          },
          {
            t: 'p',
            text: 'To **simplify**, rewrite an expression with fewer operations but the same truth table. The most useful moves: take out a common factor (distributive law), cancel X + ¬X = 1 (complement law), and swallow terms (absorption). Absorption itself follows from the others: A + A·B = A·(1 + B) = A·1 = A.'
          },
          {
            t: 'example',
            title: 'Simplifying with the laws',
            question: 'Simplify Q = A·B + A·¬B + ¬A·B, naming the law used at each step.',
            steps: [
              'The first two terms share the factor A. By the distributive law, A·B + A·¬B = A·(B + ¬B).',
              'By the complement law B + ¬B = 1, and by the identity law A·1 = A. So Q = A + ¬A·B.',
              'Use the second distributive law, X + Y·Z = (X + Y)·(X + Z), with X = A, Y = ¬A and Z = B: A + ¬A·B = (A + ¬A)·(A + B).',
              'Again A + ¬A = 1 and 1·(A + B) = A + B, so Q = A + B.',
              'Check with the truth table: Q is 0 only in the row A = 0, B = 0 (every term needs a 1), and 1 in the other three rows. That is exactly A OR B.'
            ],
            answer: 'Q = A + B. Three ANDs, two ORs and two NOTs shrink to a single OR, with the same truth table.'
          },
          {
            t: 'check',
            q: 'Use De Morgan’s law to simplify ¬(¬A + B). For which inputs is it 1?',
            a: 'By De Morgan, ¬(¬A + B) = ¬¬A·¬B, and by double negation this is A·¬B. It is 1 only when A = 1 and B = 0.'
          },
          {
            t: 'p',
            text: 'XOR turns up all over computer science. A ⊕ B is 1 exactly when A and B differ, so it is a **difference detector**. It is also **addition without the carry**: in binary 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and 1 + 1 = 10, and the last digit of each answer is A ⊕ B. The other digit, the carry, is 1 only for 1 + 1: it is A·B. This pair is the half adder of the lesson on adders.'
          },
          {
            t: 'p',
            text: 'Three more facts. A ⊕ 0 = A and A ⊕ 1 = ¬A, so XOR with a control bit is a **controllable inverter** that passes a bit through or flips it. A ⊕ A = 0, so (A ⊕ K) ⊕ K = A: flipping twice with the same key bit restores the original, the heart of the one-time pad in the cryptography unit. And A ⊕ B ⊕ C ⊕ … is 1 exactly when an **odd** number of inputs are 1: the **parity** used to detect errors in the networks unit. With the other operations, A ⊕ B = A·¬B + ¬A·B.'
          },
          {
            t: 'p',
            text: 'Python can apply these operations to all the bits of a number at once. The bitwise operators `&`, `|`, `^` and `~` (NOT) line two numbers up in binary and work column by column, with no carries between columns. For example 12 & 10 is 1100 AND 1010 = 1000, which is 8. A **mask** is a number chosen to pick out certain bits: `x & m` keeps the bits where m has a 1 and clears the rest, `x | m` sets those bits to 1, and `x ^ m` flips them.'
          },
          {
            t: 'code',
            title: 'Bitwise operations, masks and letters',
            code: `def b8(x):
    return format(x, '08b')

x, y = 0b1100, 0b1010
print(b8(x), '&', b8(y), '=', b8(x & y), '=', x & y)
print(b8(x), '|', b8(y), '=', b8(x | y), '=', x | y)
print(b8(x), '^', b8(y), '=', b8(x ^ y), '=', x ^ y)

colour = 0x3FA2C8                  # 0xRRGGBB
print('green byte:', (colour >> 8) & 0xFF)

# ASCII: capital and small letters differ only in bit 5 (32)
print('A =', b8(ord('A')), ' a =', b8(ord('a')))
msg = 'Hello, World'
print(''.join(chr(ord(ch) ^ 32) if ch.isalpha() else ch
              for ch in msg))

print('~5 =', ~5, ' 8-bit NOT 5 =', b8(~5 & 0xFF))`,
            output: `00001100 & 00001010 = 00001000 = 8
00001100 | 00001010 = 00001110 = 14
00001100 ^ 00001010 = 00000110 = 6
green byte: 162
A = 01000001  a = 01100001
hELLO, wORLD
~5 = -6  8-bit NOT 5 = 11111010`,
            explain: [
              '`format(x, \'08b\')` writes x in binary with 8 digits. Each bitwise result is the gate applied to each column separately.',
              'A colour from the lesson on images is three bytes, 0xRRGGBB. Shifting right 8 places moves the green byte to the bottom, and `& 0xFF` (the mask 11111111) clears everything above it.',
              'In ASCII, A is 65 = 01000001 and a is 97 = 01100001: they differ only in the bit worth 32. XOR with 32 flips that bit, swapping capitals and small letters.',
              'Python’s `~5` is −6: Python treats whole numbers as two’s complement with endlessly many bits (see the lesson on binary arithmetic), and flipping every bit of x gives −x − 1. `& 0xFF` keeps just the 8 bits of a byte.'
            ]
          },
          {
            t: 'p',
            text: 'Here is a powerful fact: **any** truth table can be written using only AND, OR and NOT. For each row where the output is 1, AND together all the inputs, with a NOT on each input that is 0 in that row. This **minterm** is 1 in that row and no other. OR the minterms together, and the result, a **sum of products** (SOP), is 1 in exactly the right rows.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'From a truth table to an expression (sum of products)',
            text: [
              '1. Find every row where the output is 1.',
              '2. For each such row, write the AND of all the inputs, with ¬ on each input that is 0 in that row. For example, row 101 gives A·¬B·C.',
              '3. OR these minterms together.',
              '4. Simplify with the laws of Boolean algebra (or with a Karnaugh map, in the next lesson).'
            ]
          },
          {
            t: 'p',
            text: 'So AND, OR and NOT can build every function of bits: they are **functionally complete**. And there are many functions: each of the 2ⁿ rows can output 0 or 1, so there are 2 to the power 2ⁿ truth tables with n inputs, 16 with two inputs, 256 with three and 65 536 with four.'
          },
          {
            t: 'example',
            title: 'The majority vote',
            question: 'Three friends vote yes (1) or no (0) on a film, and the film is chosen when at least two vote yes. Find a sum of products for the result M(A, B, C) and simplify it.',
            steps: [
              'M is 1 in the rows with two or more 1s: 011, 101, 110 and 111.',
              'The minterms are ¬A·B·C, A·¬B·C, A·B·¬C and A·B·C, so M = ¬A·B·C + A·¬B·C + A·B·¬C + A·B·C.',
              'By the idempotent law X + X = X, we may copy the term A·B·C as often as we like. Use one copy of it with each of the other three terms.',
              'Then ¬A·B·C + A·B·C = (¬A + A)·B·C = B·C. In the same way A·¬B·C + A·B·C = A·C, and A·B·¬C + A·B·C = A·B.',
              'So M = A·B + B·C + A·C. Check: if any two votes are 1, one of the three terms is 1; if at most one vote is 1, every term contains a 0.'
            ],
            answer: 'M = A·B + B·C + A·C: three two-input ANDs and an OR, instead of four three-input ANDs. You will meet this exact expression again as the carry of a full adder.'
          },
          {
            t: 'code',
            title: 'Sum of products, automatically',
            code: `from itertools import product

def sop(f, names):
    terms = []
    for bits in product([0, 1], repeat=len(names)):
        if f(*bits) == 1:
            lits = [n if b else '¬' + n for n, b in zip(names, bits)]
            terms.append('·'.join(lits))
    return ' + '.join(terms) if terms else '0'

def majority(a, b, c):
    return 1 if a + b + c >= 2 else 0

print('M =', sop(majority, 'ABC'))
print('XOR =', sop(lambda a, b: a ^ b, 'AB'))

def simplified(a, b, c):
    return (a & b) | (b & c) | (a & c)

same = all(majority(*r) == simplified(*r)
           for r in product([0, 1], repeat=3))
print('A·B + B·C + A·C is the same function:', same)`,
            output: `M = ¬A·B·C + A·¬B·C + A·B·¬C + A·B·C
XOR = ¬A·B + A·¬B
A·B + B·C + A·C is the same function: True`,
            explain: [
              '`sop` follows the method box exactly: for each row with output 1 it builds a minterm, writing ¬ in front of each input that is 0 in that row, then joins the minterms with +.',
              'For XOR it finds ¬A·B + A·¬B, the formula given above with its terms swapped.',
              'The last lines check the simplified majority expression against the original rule in all 8 rows: proof by exhaustion again.'
            ]
          },
          {
            t: 'note',
            text: 'Common slips: reading OR as “one or the other but not both” (that is XOR); writing ¬(A·B) = ¬A·¬B (De Morgan turns the AND into an OR); writing 1 + 1 = 2; missing rows of a truth table (there must be 2ⁿ); and in Python, mixing `and` with `&`: `and` works on whole truth values, `&` bit by bit, so `6 and 1` is 1 but `6 & 1` is 0.'
          },
          {
            t: 'p',
            text: 'In the next lesson these operations become physical: tiny circuits of transistors called **logic gates**. You will see that one operation, NAND, can build everything, and meet the Karnaugh map, a picture method that makes simplifying quick.'
          }
        ],
        practice: [
          {
            q: 'Draw the truth table of Q = ¬A + A·B. Then find a simpler expression with the same table, using the laws.',
            a: 'Rows AB = 00, 01, 10, 11: ¬A is 1, 1, 0, 0 and A·B is 0, 0, 0, 1, so Q is 1, 1, 0, 1. Q is 0 only when A = 1 and B = 0, which is the table of ¬A + B.\nBy the laws: ¬A + A·B = (¬A + A)·(¬A + B) by the second distributive law, = 1·(¬A + B) by the complement law, = ¬A + B by the identity law.'
          },
          {
            q: 'Simplify, naming the laws you use: (a) A·(¬A + B); (b) (A + B)·(A + ¬B); (c) ¬(A·¬B).',
            a: '(a) Distributive: A·¬A + A·B. Complement: A·¬A = 0. Identity: 0 + A·B = A·B. So A·(¬A + B) = A·B.\n(b) Second distributive law read backwards: (A + B)·(A + ¬B) = A + B·¬B. Complement: B·¬B = 0, and A + 0 = A. So the answer is A.\n(c) De Morgan: ¬(A·¬B) = ¬A + ¬¬B. Double negation: = ¬A + B.'
          },
          {
            q: 'Show that De Morgan’s law extends to three inputs: ¬(A + B + C) = ¬A·¬B·¬C. Say what it means in words.',
            a: 'Group the OR as (A + B) + C. De Morgan once: ¬((A + B) + C) = ¬(A + B)·¬C. De Morgan again on the bracket: ¬(A + B) = ¬A·¬B. So the whole thing is ¬A·¬B·¬C.\nIn words: “none of A, B, C is true” means the same as “A is false and B is false and C is false”. The same argument works for any number of inputs.'
          },
          {
            q: 'Write a sum of products for the function that is 1 when exactly one of A, B, C is 1. Evaluate it for A = 0, B = 1, C = 0, and explain why it is not the same as A ⊕ B ⊕ C.',
            a: 'The output is 1 in rows 001, 010 and 100, so F = ¬A·¬B·C + ¬A·B·¬C + A·¬B·¬C.\nAt A = 0, B = 1, C = 0 the second minterm is ¬0·1·¬0 = 1·1·1 = 1, so F = 1.\nA ⊕ B ⊕ C is 1 when an odd number of inputs are 1, which includes the row 111 (three 1s). F is 0 in that row, so the two functions differ there.'
          }
        ],
        exercises: [
          {
            task: 'Write `xor_from_basic(a, b)` that computes `(a AND NOT b) OR (NOT a AND b)` using only the functions `AND`, `OR` and `NOT` given in the starter. Then print a truth table: first the header `A B | Q | A^B`, then one line per row in counting order, such as `0 1 | 1 | 1`, where Q is your function and the last column is Python’s `a ^ b` for comparison.',
            starter: `from itertools import product

def NOT(a):
    return 1 - a

def AND(a, b):
    return a * b

def OR(a, b):
    return a + b - a * b

def xor_from_basic(a, b):
    return 0            # replace this with the expression

print('A B | Q | A^B')`,
            hint: 'Translate the expression directly: `OR(AND(a, NOT(b)), AND(NOT(a), b))`. Loop over `product([0, 1], repeat=2)` and print `a, b, \'|\', q, \'|\', a ^ b`.',
            solution: `from itertools import product

def NOT(a):
    return 1 - a

def AND(a, b):
    return a * b

def OR(a, b):
    return a + b - a * b

def xor_from_basic(a, b):
    return OR(AND(a, NOT(b)), AND(NOT(a), b))

print('A B | Q | A^B')
for a, b in product([0, 1], repeat=2):
    print(a, b, '|', xor_from_basic(a, b), '|', a ^ b)`,
            output: `A B | Q | A^B
0 0 | 0 | 0
0 1 | 1 | 1
1 0 | 1 | 1
1 1 | 0 | 0`
          },
          {
            task: 'Write `equivalent(f, g)` that tests two functions of three bits on all 8 inputs and returns `True` if they always agree and `False` otherwise. Use it to test three claims: consensus, A·B + ¬A·C + B·C = A·B + ¬A·C; absorption, A + A·B·C = A; and fake, ¬(A·B·C) = ¬A·¬B·¬C. Print one line per claim in that order, in the form `consensus: True` (with your result after the colon).',
            starter: `from itertools import product

def NOT(a):
    return 1 - a

def equivalent(f, g):
    # Try all 8 inputs; return False at the first disagreement.
    return True

print('consensus:', equivalent(
    lambda a, b, c: (a & b) | (NOT(a) & c) | (b & c),
    lambda a, b, c: (a & b) | (NOT(a) & c)))`,
            hint: 'Loop `for bits in product([0, 1], repeat=3):` and compare `f(*bits)` with `g(*bits)`. Return `False` as soon as they differ and `True` after the loop. Write the other two claims as lambdas in the same way.',
            solution: `from itertools import product

def NOT(a):
    return 1 - a

def equivalent(f, g):
    for bits in product([0, 1], repeat=3):
        if f(*bits) != g(*bits):
            return False
    return True

print('consensus:', equivalent(
    lambda a, b, c: (a & b) | (NOT(a) & c) | (b & c),
    lambda a, b, c: (a & b) | (NOT(a) & c)))
print('absorption:', equivalent(
    lambda a, b, c: a | (a & b & c),
    lambda a, b, c: a))
print('fake:', equivalent(
    lambda a, b, c: NOT(a & b & c),
    lambda a, b, c: NOT(a) & NOT(b) & NOT(c)))`,
            output: `consensus: True
absorption: True
fake: False`
          },
          {
            task: 'A smart-home hub stores 8 lights as one byte, bit 0 for light 0 up to bit 7 for light 7, and starts with `state = 0b10010110`. Using bitwise operators only: switch light 0 on, switch light 7 off, then flip lights 1, 2 and 3. Print the final state as 8 binary digits, `state = 00011001` style, and then the number of lights that are on, `on = 3` style.',
            starter: `state = 0b10010110

# 1. switch light 0 on  (OR with a mask)
# 2. switch light 7 off (AND with the NOT of a mask, kept to 8 bits)
# 3. flip lights 1, 2, 3 (XOR with a mask)

print('state =', format(state, '08b'))`,
            hint: 'Masks: light k is `1 << k`. Use `state | 1`, then `state & ~(1 << 7) & 0xFF`, then `state ^ 0b00001110`. To count the lights that are on, add up `(state >> k) & 1` for k from 0 to 7.',
            solution: `state = 0b10010110

state = state | 1                    # light 0 on
state = state & ~(1 << 7) & 0xFF     # light 7 off
state = state ^ 0b00001110           # flip lights 1, 2, 3

print('state =', format(state, '08b'))
on = sum((state >> k) & 1 for k in range(8))
print('on =', on)`,
            output: `state = 00011001
on = 3`
          }
        ]
      },
      {
        id: 'cs-logic-gates',
        title: 'Logic gates and circuits',
        summary: 'See how transistors act as switches that make logic gates, simulate circuits in Python, build every gate from NAND alone, simplify with Karnaugh maps, and design a circuit from any truth table.',
        blocks: [
          {
            t: 'p',
            text: 'In the lesson on Boolean logic, AND, OR and NOT were operations on symbols. In a computer they are physical: tiny circuits called **logic gates** that take voltages in and give a voltage out. A wire at a high voltage (around 1 volt in a modern chip) stands for 1, and a wire near 0 volts stands for 0.'
          },
          {
            t: 'p',
            text: 'This is a big part of why computers use binary (see the lesson on binary). A gate only has to tell “high” from “low”, and every gate drives its output firmly to a clean high or low level. Small amounts of electrical noise are wiped out at every stage instead of adding up, so a circuit with billions of gates still gives exactly the same answer every time.'
          },
          {
            t: 'p',
            text: 'Gates are built from **transistors**. For logic you can think of a transistor as a switch worked by electricity instead of a finger. It has three terminals: the voltage on its **gate** terminal decides whether current can flow between the other two, the **source** and the **drain**. Almost every chip today uses two kinds of transistor in pairs, a design called **CMOS** (complementary metal–oxide–semiconductor).'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Transistors as switches in CMOS',
            text: [
              'An **nMOS** transistor conducts (the switch is closed) when its gate is 1, and is open when its gate is 0.',
              'A **pMOS** transistor does the opposite: it conducts when its gate is 0.',
              'Every CMOS gate has a **pull-up network** of pMOS transistors joining the output to the supply (1), and a **pull-down network** of nMOS transistors joining it to ground (0). For every input exactly one of the two networks conducts, so the output is always driven firmly to 1 or to 0.',
              'Switches **in series** (one after the other) conduct only if both are closed: an AND. Switches **in parallel** (side by side) conduct if either is closed: an OR.'
            ]
          },
          {
            t: 'p',
            text: 'The simplest gate is NOT, also called an **inverter**: one pMOS transistor above and one nMOS below, both controlled by the input A. If A = 1 the nMOS conducts and pulls the output down to 0; if A = 0 the pMOS conducts and pulls it up to 1. Two transistors, and the output is the opposite of the input.'
          },
          {
            t: 'p',
            text: 'Now put two nMOS transistors in series in the pull-down network and two pMOS in parallel in the pull-up network. The output is pulled to 0 only if A = 1 **and** B = 1, and pulled to 1 if A = 0 **or** B = 0. That is ¬(A·B), called **NAND** (not-and), in just four transistors. Swap the arrangement (nMOS in parallel, pMOS in series) and you get **NOR**, ¬(A + B). A plain AND needs a NAND followed by a NOT, six transistors in all. In CMOS the inverting gates are the natural, smallest and fastest ones.'
          },
          {
            t: 'table',
            caption: 'The common gates. Special XOR designs use fewer transistors than four NANDs.',
            head: ['Gate', 'Expression', 'Output is 1 when', 'CMOS transistors'],
            rows: [
              ['NOT', '¬A', 'A is 0', '2'],
              ['NAND', '¬(A·B)', 'not both inputs are 1', '4'],
              ['NOR', '¬(A + B)', 'both inputs are 0', '4'],
              ['AND', 'A·B', 'both inputs are 1', '6 (NAND then NOT)'],
              ['OR', 'A + B', 'at least one input is 1', '6 (NOR then NOT)'],
              ['XOR', 'A ⊕ B', 'the inputs differ', '16 as four NANDs'],
              ['XNOR', '¬(A ⊕ B)', 'the inputs are equal', 'an XOR then a NOT']
            ]
          },
          {
            t: 'code',
            title: 'CMOS gates at the level of switches',
            code: `from itertools import product

def nmos(g):                 # conducts when its gate is 1
    return g == 1

def pmos(g):                 # conducts when its gate is 0
    return g == 0

def drive(up, down):
    assert up != down, 'short circuit or floating output'
    return 1 if up else 0

def cmos_not(a):
    return drive(pmos(a), nmos(a))

def cmos_nand(a, b):
    up = pmos(a) or pmos(b)        # two pMOS in parallel
    down = nmos(a) and nmos(b)     # two nMOS in series
    return drive(up, down)

def cmos_nor(a, b):
    up = pmos(a) and pmos(b)       # two pMOS in series
    down = nmos(a) or nmos(b)      # two nMOS in parallel
    return drive(up, down)

print('A B | NOT A  NAND  NOR')
for a, b in product([0, 1], repeat=2):
    print(a, b, '|', f'{cmos_not(a):5} {cmos_nand(a, b):5} '
          f'{cmos_nor(a, b):4}')`,
            output: `A B | NOT A  NAND  NOR
0 0 |     1     1    1
0 1 |     1     1    0
1 0 |     0     1    0
1 1 |     0     0    0`,
            explain: [
              'Each transistor is a switch: `nmos(g)` is True (conducting) when g = 1 and `pmos(g)` when g = 0. Series becomes `and` and parallel becomes `or`, just as in the box above.',
              '`drive` joins the two networks. The `assert` checks the CMOS promise: if both networks conducted, supply and ground would be shorted together; if neither did, the output would float at no definite voltage. It never fires.',
              'Because one network is always off, no current flows straight from supply to ground while the inputs are steady. That is why CMOS chips use so little power when idle.'
            ]
          },
          {
            t: 'p',
            text: 'On circuit diagrams each gate has a symbol. AND is a D shape, OR a curved shield with a pointed tip, and NOT a triangle pointing the way the signal flows. A small circle, the **bubble**, means “invert”: NAND is an AND with a bubble on its output, NOR is an OR with a bubble, and XOR is an OR shape with an extra curved line across its inputs. Signals flow from the inputs on the left to the outputs on the right.'
          },
          {
            t: 'p',
            text: 'A **combinational circuit** is a network of gates in which signals flow one way, from inputs to outputs, with no loops. Its outputs depend only on its present inputs, so a truth table describes it completely. Two numbers measure it: the **gate count**, and the **depth**, the largest number of gates a signal passes through from an input to an output. Every gate takes a tiny time to switch, its **propagation delay**, so the depth sets how long the circuit takes to answer.'
          },
          {
            t: 'p',
            text: 'To simulate a circuit we write it as a **netlist**: a list of gates, each with the name of its output wire and the names of its input wires. If every gate is listed after the gates that feed it, one pass through the list computes every wire.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'NAND is universal',
            text: [
              'Every Boolean function can be built from NAND gates alone. Every Boolean function can also be built from NOR gates alone.',
              '**NOT A** = A NAND A: tie the two inputs together, since ¬(A·A) = ¬A.',
              '**A AND B** = NOT (A NAND B) = (A NAND B) NAND (A NAND B).',
              '**A OR B** = (NOT A) NAND (NOT B), because by De Morgan ¬(¬A·¬B) = ¬¬A + ¬¬B = A + B.'
            ]
          },
          {
            t: 'p',
            text: 'Why this proves the theorem: in the lesson on Boolean logic you saw that AND, OR and NOT are functionally complete, since any truth table can be written as a sum of products. NAND can imitate all three, so NAND alone can build anything. The NOR version works the same way, with the roles of AND and OR swapped.'
          },
          {
            t: 'p',
            text: 'Not every gate is universal. AND and OR alone can never make NOT, because they are **monotone**: changing an input from 0 to 1 can never change their output from 1 to 0, so a whole circuit of them is monotone too, and NOT is not. XOR alone is not universal either: a circuit of XOR gates always outputs the parity of some of its inputs (possibly flipped), and AND is not of that form.'
          },
          {
            t: 'example',
            title: 'XOR from four NAND gates',
            question: 'Show that the circuit M = A NAND B, P = A NAND M, Q = B NAND M, X = P NAND Q computes X = A ⊕ B, first with a trace table and then with algebra.',
            steps: [
              'Trace table: for each input row, work out M, then P and Q (which need M), then X. The table below shows the X column is 0, 1, 1, 0: exactly XOR.',
              'Algebra: M = ¬(A·B). Then P = ¬(A·M) = ¬A + ¬M by De Morgan, and ¬M = A·B by double negation, so P = ¬A + A·B.',
              'By the second distributive law, ¬A + A·B = (¬A + A)·(¬A + B) = ¬A + B. In the same way Q = ¬B + A.',
              'Finally X = ¬(P·Q) = ¬P + ¬Q by De Morgan, and ¬P = ¬(¬A + B) = A·¬B, ¬Q = B·¬A. So X = A·¬B + ¬A·B, the sum of products for A ⊕ B.'
            ],
            answer: 'X = A ⊕ B, using 4 NAND gates (16 transistors), with depth 3.'
          },
          {
            t: 'table',
            caption: 'Trace table for XOR built from four NANDs.',
            head: ['A', 'B', 'M = A NAND B', 'P = A NAND M', 'Q = B NAND M', 'X = P NAND Q'],
            rows: [
              ['0', '0', '1', '1', '1', '**0**'],
              ['0', '1', '1', '1', '0', '**1**'],
              ['1', '0', '1', '0', '1', '**1**'],
              ['1', '1', '0', '1', '1', '**0**']
            ]
          },
          {
            t: 'code',
            title: 'A netlist simulator',
            code: `from itertools import product

def NAND(a, b):
    return 1 - (a & b)

# Each gate: (output wire, gate, input wires)
xor_circuit = [
    ('M', NAND, ('A', 'B')),
    ('P', NAND, ('A', 'M')),
    ('Q', NAND, ('B', 'M')),
    ('X', NAND, ('P', 'Q')),
]

def simulate(netlist, inputs):
    wires = dict(inputs)
    for out, gate, ins in netlist:
        wires[out] = gate(*(wires[w] for w in ins))
    return wires

def depth(netlist, inputs):
    d = {w: 0 for w in inputs}
    for out, gate, ins in netlist:
        d[out] = 1 + max(d[w] for w in ins)
    return d

print('A B | M P Q | X')
for a, b in product([0, 1], repeat=2):
    w = simulate(xor_circuit, {'A': a, 'B': b})
    print(a, b, '|', w['M'], w['P'], w['Q'], '|', w['X'])
print('gates:', len(xor_circuit),
      ' depth:', depth(xor_circuit, 'AB')['X'])`,
            output: `A B | M P Q | X
0 0 | 1 1 1 | 0
0 1 | 1 1 0 | 1
1 0 | 1 0 1 | 1
1 1 | 0 1 1 | 0
gates: 4  depth: 3`,
            explain: [
              'The netlist is plain data: each entry names a gate’s output wire, the gate function and its input wires. The same `simulate` runs any circuit written this way.',
              '`simulate` keeps a dictionary of wire values. Because each gate comes after the gates feeding it, every input it needs is already known when its turn comes.',
              '`depth` works out, for each wire, the most gates on any path from an input to it: 1 more than the deepest of its inputs. X has depth 3, so the answer is ready after 3 gate delays.'
            ]
          },
          {
            t: 'p',
            text: 'Fewer gates make a smaller chip that uses less power, and a shallower circuit is faster, so designers **simplify**. In the lesson on Boolean logic you simplified with algebra, but it can be hard to see which law to use next. For up to four inputs there is a picture method that makes the simplification visible.'
          },
          {
            t: 'p',
            text: 'A **Karnaugh map** (K-map, invented by Maurice Karnaugh in 1953) is the truth table redrawn as a grid. For three inputs A, B, C the rows are A = 0 and A = 1, and the columns are BC = 00, 01, 11, 10. Notice the order: 11 comes before 10. In this order, a **reflected binary code** (usually called the `Gray code`), neighbouring columns differ in exactly one bit, and so do the first and last columns, 00 and 10, as if the map wrapped round.'
          },
          {
            t: 'p',
            text: 'Why that helps: two 1s in neighbouring cells are two minterms that differ in one variable, such as A·B·C and A·B·¬C, and they combine into A·B because C + ¬C = 1. On the map, combining is simply drawing a loop round neighbouring 1s.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Simplifying with a Karnaugh map',
            text: [
              '1. Draw the grid with rows and columns in the order 00, 01, 11, 10, and copy each output from the truth table into its cell.',
              '2. Loop the 1s in rectangles of 1, 2, 4, 8 or 16 cells (always a power of 2). Loops may overlap, and may wrap round the edges of the map.',
              '3. Make each loop as large as possible and use as few loops as possible, so that every 1 is in at least one loop. Never include a 0.',
              '4. Each loop becomes one AND term: keep the variables that stay the same across the loop (with ¬ if they are 0) and drop those that change. A loop of 2ᵏ cells drops k variables.',
              '5. OR the terms together.'
            ]
          },
          {
            t: 'table',
            caption: 'K-map of the majority function M(A, B, C) from the lesson on Boolean logic.',
            head: ['', 'BC = 00', 'BC = 01', 'BC = 11', 'BC = 10'],
            rows: [
              ['A = 0', '0', '0', '**1**', '0'],
              ['A = 1', '0', '**1**', '**1**', '**1**']
            ]
          },
          {
            t: 'example',
            title: 'The majority function from a K-map',
            question: 'Use the K-map above to simplify the majority function M, which is 1 when at least two of A, B, C are 1.',
            steps: [
              'The 1s are the minterms 011, 101, 110 and 111: the cell (A = 0, BC = 11) and three cells in the A = 1 row.',
              'Loop the vertical pair in column BC = 11. A changes and B = C = 1 stay the same, giving B·C.',
              'Loop the pair (A = 1, BC = 01) and (A = 1, BC = 11). A = 1 and C = 1 stay, B changes, giving A·C.',
              'Loop the pair (A = 1, BC = 11) and (A = 1, BC = 10). A = 1 and B = 1 stay, C changes, giving A·B. The cell 111 is in all three loops, which is allowed.'
            ],
            answer: 'M = A·B + B·C + A·C, the same answer as the algebra in the lesson on Boolean logic, found in seconds.'
          },
          {
            t: 'check',
            q: 'On a three-input K-map, which cells are neighbours of the cell (A = 0, BC = 00), and which variable changes in each case?',
            a: 'There are three: (A = 0, BC = 01), where C changes; (A = 0, BC = 10), at the far end of the row because the map wraps round, where B changes; and (A = 1, BC = 00), where A changes. In an n-input map every cell has n neighbours, one for each variable.'
          },
          {
            t: 'p',
            text: 'With four inputs the map is 4 × 4, with rows AB and columns CD both in the order 00, 01, 11, 10. It wraps round top to bottom as well as side to side, so even the four corners are neighbours. Real designs also have **don’t-care** inputs that can never happen. Their cells are marked X, and each may be treated as 1 or 0, whichever gives bigger loops.'
          },
          {
            t: 'table',
            caption: 'K-map for the top segment of a seven-segment display (X = don’t care).',
            head: ['', 'CD = 00', 'CD = 01', 'CD = 11', 'CD = 10'],
            rows: [
              ['AB = 00', '1', '0', '1', '1'],
              ['AB = 01', '0', '1', '1', '1'],
              ['AB = 11', 'X', 'X', 'X', 'X'],
              ['AB = 10', '1', '1', 'X', 'X']
            ]
          },
          {
            t: 'example',
            title: 'A seven-segment display',
            question: 'A digital clock shows each digit 0 to 9 on a seven-segment display, given the digit in binary as ABCD (A is the 8s bit). The top segment, a, is lit for the digits 0, 2, 3, 5, 6, 7, 8 and 9 (in the common style where 6 has a top bar), and the inputs 10 to 15 never occur. Find a simple expression for a.',
            steps: [
              'Fill in the map above: 1 for the listed digits, 0 for 1 and 4, and X for 10 to 15 (the whole row AB = 11, and the cells 1010 and 1011).',
              'Rows AB = 11 and AB = 10 hold only 1s and Xs: an 8-cell loop in which only A = 1 stays the same, giving A.',
              'Columns CD = 11 and CD = 10 hold only 1s and Xs: an 8-cell loop with C = 1, giving C.',
              'The four middle cells (AB = 01 or 11, CD = 01 or 11) give B·D. The four corners (AB = 00 or 10, CD = 00 or 10) are neighbours by wrapping round, and give ¬B·¬D.',
              'Every 1 is now in a loop, and no 0 is.'
            ],
            answer: 'a = A + C + B·D + ¬B·¬D. Without the don’t-cares the best answer has four terms with 11 letters instead of 6, so the impossible inputs make the circuit smaller.'
          },
          {
            t: 'code',
            title: 'Print and check a K-map',
            code: `from itertools import product

ORDER = [(0, 0), (0, 1), (1, 1), (1, 0)]    # reflected binary
on = {0, 2, 3, 5, 6, 7, 8, 9}               # digits that light a
dont_care = set(range(10, 16))

def cell(n):
    if n in dont_care:
        return 'X'
    return '1' if n in on else '0'

print('AB/CD 00 01 11 10')
for a, b in ORDER:
    row = [cell(8*a + 4*b + 2*c + d) for c, d in ORDER]
    print(f'  {a}{b}   ' + '  '.join(row))

def seg_a(a, b, c, d):
    return a | c | (b & d) | ((1 - b) & (1 - d))

ok = all(seg_a(*bits) == (n in on)
         for n, bits in enumerate(product([0, 1], repeat=4))
         if n not in dont_care)
print('a = A + C + B·D + ¬B·¬D is right for 0 to 9:', ok)`,
            output: `AB/CD 00 01 11 10
  00   1  0  1  1
  01   0  1  1  1
  11   X  X  X  X
  10   1  1  X  X
a = A + C + B·D + ¬B·¬D is right for 0 to 9: True`,
            explain: [
              '`ORDER` lists the row and column labels 00, 01, 11, 10. The cell for inputs ABCD holds the output for the number 8A + 4B + 2C + D, which is place value in base 2.',
              '`product([0, 1], repeat=4)` counts from 0000 to 1111, so `enumerate` pairs each digit n with its four bits.',
              'The check skips the don’t-cares, because the circuit may output anything for inputs that never occur. For the ten real digits the simplified expression is right.'
            ]
          },
          {
            t: 'box',
            kind: 'method',
            title: 'From a truth table to a circuit',
            text: [
              '1. Write the truth table, marking inputs that can never occur as don’t-cares.',
              '2. Simplify with a K-map (or with the laws), getting a sum of products.',
              '3. Build it: a NOT gate for each negated input, an AND gate for each term and one OR gate to join them.',
              '4. If you want NAND gates only, replace every AND and the OR by NANDs (see below).',
              '5. Simulate the circuit against the truth table, row by row.'
            ]
          },
          {
            t: 'p',
            text: 'Step 4 works because of De Morgan: A·B + C·D = ¬(¬(A·B)·¬(C·D)), and the right-hand side is a NAND of two NANDs. So any two-level AND–OR circuit becomes a NAND–NAND circuit of exactly the same shape, just by replacing every gate with a NAND. A NAND with a single input is a NOT, which also takes care of the negated inputs.'
          },
          {
            t: 'code',
            title: 'Compile a sum of products into NAND gates',
            code: `from itertools import product

def NAND(*xs):                  # a NAND with any number of inputs
    return 0 if all(xs) else 1

def nand_nand(terms):
    # each term: {input name: 1, or 0 for a negated input}
    def circuit(v):
        firsts = []
        for term in terms:
            lits = [v[x] if want else NAND(v[x])
                    for x, want in term.items()]
            firsts.append(NAND(*lits))
        return NAND(*firsts)
    return circuit

majority = nand_nand([{'A': 1, 'B': 1}, {'B': 1, 'C': 1},
                      {'A': 1, 'C': 1}])
ok = all(majority(dict(zip('ABC', r))) == (sum(r) >= 2)
         for r in product([0, 1], repeat=3))
print('majority as NAND-NAND correct:', ok)

seg_a = nand_nand([{'A': 1}, {'C': 1}, {'B': 1, 'D': 1},
                   {'B': 0, 'D': 0}])
lit = [n for n, r in enumerate(product([0, 1], repeat=4))
       if n < 10 and seg_a(dict(zip('ABCD', r))) == 1]
print('segment a lit for digits:', lit)`,
            output: `majority as NAND-NAND correct: True
segment a lit for digits: [0, 2, 3, 5, 6, 7, 8, 9]`,
            explain: [
              '`NAND(*xs)` accepts any number of inputs: it is 0 only if every input is 1. With one input it is a NOT.',
              '`nand_nand` turns a list of product terms into a circuit: one NAND per term (with single-input NANDs as inverters), then one NAND to combine them, exactly the NAND–NAND form.',
              'Both circuits are checked by simulation, step 5 of the method: the majority circuit agrees with the rule in all 8 rows, and segment a is lit for exactly the right digits.'
            ]
          },
          {
            t: 'note',
            text: 'Common slips: putting K-map rows or columns in counting order (00, 01, 10, 11), which separates true neighbours; drawing loops of 3 or 6 cells (sizes must be powers of 2); forgetting that the edges wrap round; and including a 0 in a loop. Don’t-cares may be used to make loops bigger, but they never have to be covered.'
          },
          {
            t: 'p',
            text: 'Every circuit in this lesson is combinational: no loops and no memory. In the lesson on adders you will design the most important combinational circuit of all, one that adds numbers, and in the lesson on memory circuits you will see what happens when a gate’s output is deliberately fed back into its own input.'
          }
        ],
        practice: [
          {
            q: 'Build A OR B using only NOR gates, and check your circuit with a truth table.',
            a: 'A NOR B = ¬(A + B), so OR is a NOR followed by a NOT, and a NOT is a NOR with its inputs tied together: X = A NOR B, then Y = X NOR X = ¬X = A + B. Two NOR gates.\nCheck: AB = 00 gives X = 1, Y = 0; AB = 01 gives X = 0, Y = 1; AB = 10 gives X = 0, Y = 1; AB = 11 gives X = 0, Y = 1. The Y column 0, 1, 1, 1 is OR.'
          },
          {
            q: 'Use a Karnaugh map to simplify the function F(A, B, C) that is 1 for the inputs 000, 010, 100, 101 and 110, and 0 otherwise.',
            a: 'Row A = 0 (columns BC = 00, 01, 11, 10): 1, 0, 0, 1. Row A = 1: 1, 1, 0, 1.\nThe columns BC = 00 and BC = 10 are neighbours by wrapping round, and all four of their cells are 1: a 4-cell loop where only C = 0 stays the same, giving ¬C.\nThe 1 at 101 is left. Loop it with its neighbour 100: A = 1 and B = 0 stay, giving A·¬B.\nF = ¬C + A·¬B. Check the 0s: 001 gives 0 + 0 = 0, 011 gives 0, 111 gives 0 + 0 = 0 ✓.'
          },
          {
            q: 'Count transistors for F = A·B + C·D: (a) built from two AND gates and one OR gate, at 6 transistors each; (b) built as NAND–NAND, at 4 transistors per two-input NAND.',
            a: '(a) 3 gates × 6 = 18 transistors. (b) 3 NAND gates × 4 = 12 transistors, one third fewer.\nIt is faster too: each AND or OR is really an inverting gate followed by a NOT, so path (a) passes through 4 inverting stages, while the NAND–NAND version passes through 2.'
          },
          {
            q: 'Explain why no circuit made only of AND and OR gates can compute NOT A.',
            a: 'AND and OR are monotone: if one input rises from 0 to 1 and the others stay fixed, the output can rise or stay the same, but never fall from 1 to 0. Follow the wires from the inputs: raising A can only raise (or leave alone) the outputs of the gates it feeds, then the gates those feed, and so on, so the final output can never fall.\nBut NOT A falls from 1 to 0 when A rises from 0 to 1. So no such circuit can be NOT.'
          }
        ],
        exercises: [
          {
            task: 'Using only the given `NAND(a, b)`, write `NOT(a)`, `AND(a, b)`, `OR(a, b)` and `XOR(a, b)`. Do not use the operators `&`, `|`, `^` or the keyword `not` inside them. Then print the header `A B | AND OR XOR | NOT A` and one line per input row in counting order, such as `0 1 | 0 1 1 | 1`, where the last column is NOT A.',
            starter: `from itertools import product

def NAND(a, b):
    return 1 - (a & b)

def NOT(a):
    return 0

def AND(a, b):
    return 0

def OR(a, b):
    return 0

def XOR(a, b):
    return 0

print('A B | AND OR XOR | NOT A')
for a, b in product([0, 1], repeat=2):
    print(a, b, '|', AND(a, b), OR(a, b), XOR(a, b), '|', NOT(a))`,
            hint: 'NOT(a) is NAND(a, a). AND is NOT of NAND. OR is NAND(NOT(a), NOT(b)). For XOR use the four-NAND circuit: m = NAND(a, b), then NAND(NAND(a, m), NAND(b, m)).',
            solution: `from itertools import product

def NAND(a, b):
    return 1 - (a & b)

def NOT(a):
    return NAND(a, a)

def AND(a, b):
    return NOT(NAND(a, b))

def OR(a, b):
    return NAND(NOT(a), NOT(b))

def XOR(a, b):
    m = NAND(a, b)
    return NAND(NAND(a, m), NAND(b, m))

print('A B | AND OR XOR | NOT A')
for a, b in product([0, 1], repeat=2):
    print(a, b, '|', AND(a, b), OR(a, b), XOR(a, b), '|', NOT(a))`,
            output: `A B | AND OR XOR | NOT A
0 0 | 0 0 0 | 1
0 1 | 0 1 1 | 1
1 0 | 0 1 1 | 0
1 1 | 1 1 0 | 0`
          },
          {
            task: 'A **multiplexer** (data selector) has data inputs A and B and a select input S. Its output Y is A when S = 0 and B when S = 1, so Y = ¬S·A + S·B. Write it as a netlist of exactly 4 NAND gates (one makes ¬S, two make the products, one combines them), with output wire `Y`. Print the header `S A B | Y`, then one line per input row in counting order such as `0 1 0 | 1`, then `gates: 4`. You will use multiplexers to build an ALU in the next lesson.',
            starter: `from itertools import product

def NAND(a, b):
    return 1 - (a & b)

def simulate(netlist, inputs):
    wires = dict(inputs)
    for out, gate, ins in netlist:
        wires[out] = gate(*(wires[w] for w in ins))
    return wires

mux = [
    ('Y', NAND, ('A', 'B')),     # replace with the 4-gate circuit
]

print('S A B | Y')
for s, a, b in product([0, 1], repeat=3):
    w = simulate(mux, {'S': s, 'A': a, 'B': b})
    print(s, a, b, '|', w['Y'])
print('gates:', len(mux))`,
            hint: 'Use the NAND–NAND form of ¬S·A + S·B: a wire `nS` = NAND(S, S), then `t1` = NAND(nS, A) and `t2` = NAND(S, B), and finally `Y` = NAND(t1, t2).',
            solution: `from itertools import product

def NAND(a, b):
    return 1 - (a & b)

def simulate(netlist, inputs):
    wires = dict(inputs)
    for out, gate, ins in netlist:
        wires[out] = gate(*(wires[w] for w in ins))
    return wires

mux = [
    ('nS', NAND, ('S', 'S')),
    ('t1', NAND, ('nS', 'A')),
    ('t2', NAND, ('S', 'B')),
    ('Y', NAND, ('t1', 't2')),
]

print('S A B | Y')
for s, a, b in product([0, 1], repeat=3):
    w = simulate(mux, {'S': s, 'A': a, 'B': b})
    print(s, a, b, '|', w['Y'])
print('gates:', len(mux))`,
            output: `S A B | Y
0 0 0 | 0
0 0 1 | 0
0 1 0 | 1
0 1 1 | 1
1 0 0 | 0
1 0 1 | 1
1 1 0 | 0
1 1 1 | 1
gates: 4`
          },
          {
            task: 'Segment b of a seven-segment display (top right) is lit for the digits 0, 1, 2, 3, 4, 7, 8 and 9, and off for 5 and 6; inputs 10 to 15 are don’t-cares. A K-map gives b = ¬B + ¬C·¬D + C·D. Write `seg_b(a, b, c, d)` for this expression, then print the list of digits from 0 to 9 for which it is 1, as `lit: [0, 1, 2, 3, 4, 7, 8, 9]`, and on the next line `matches: True` if that list equals the expected one.',
            starter: `from itertools import product

expected = [0, 1, 2, 3, 4, 7, 8, 9]

def seg_b(a, b, c, d):
    return 1          # replace with the expression

lit = []
print('lit:', lit)`,
            hint: 'Write ¬x as `1 - x`, AND as `&` and OR as `|`. Then loop `for n, bits in enumerate(product([0, 1], repeat=4))`, keep n < 10, and append n when `seg_b(*bits) == 1`.',
            solution: `from itertools import product

expected = [0, 1, 2, 3, 4, 7, 8, 9]

def seg_b(a, b, c, d):
    return (1 - b) | ((1 - c) & (1 - d)) | (c & d)

lit = []
for n, bits in enumerate(product([0, 1], repeat=4)):
    if n < 10 and seg_b(*bits) == 1:
        lit.append(n)
print('lit:', lit)
print('matches:', lit == expected)`,
            output: `lit: [0, 1, 2, 3, 4, 7, 8, 9]
matches: True`
          }
        ]
      },
      {
        id: 'cs-adders-alu',
        title: 'Adders and the ALU',
        summary: 'Build binary addition out of gates with half adders, full adders and a ripple-carry adder, subtract with two’s complement, detect carry and overflow, compare numbers with flags, and put it all together in a small ALU with an operation selector.',
        blocks: [
          {
            t: 'p',
            text: 'You can now turn any truth table into a circuit. Time to build the most important one: a circuit that **adds**. Moving a game character, drawing a photo, finding a route on a map: all of it comes down to vast numbers of additions. You will build an adder from gates, extend it to subtract and compare, and combine it with the logic operations into an **arithmetic logic unit** (ALU), the calculating heart of a processor.'
          },
          {
            t: 'p',
            text: 'Recall binary addition from the lesson on binary arithmetic: add the columns from right to left, and when a column adds up to 2 or more, write down the last bit and carry 1 into the next column. Start with the smallest case, one column with just two bits.'
          },
          {
            t: 'table',
            caption: 'Adding two bits: the answer needs two bits, a carry and a sum.',
            head: ['A', 'B', 'A + B in binary', 'carry C', 'sum S'],
            rows: [
              ['0', '0', '00', '0', '0'],
              ['0', '1', '01', '0', '1'],
              ['1', '0', '01', '0', '1'],
              ['1', '1', '10', '1', '0']
            ]
          },
          {
            t: 'p',
            text: 'Look at the last two columns. The sum bit S is 1 when exactly one input is 1: that is A ⊕ B. The carry C is 1 only when both inputs are 1: that is A·B. As promised in the lesson on Boolean logic, XOR is addition without the carry, and AND is the carry.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The half adder',
            text: [
              'A **half adder** adds two bits A and B, and outputs a sum bit S and a carry bit C:',
              '`S = A ⊕ B` and `C = A·B`, so that `A + B = 2C + S`.',
              'It needs one XOR gate and one AND gate. It is only “half” an adder because it has no input for a carry coming from the column to its right.'
            ]
          },
          {
            t: 'code',
            title: 'A half adder',
            code: `from itertools import product

def AND(a, b): return a & b
def XOR(a, b): return a ^ b

def half_adder(a, b):
    return XOR(a, b), AND(a, b)          # (sum, carry)

print('A B | C S | check')
for a, b in product([0, 1], repeat=2):
    s, c = half_adder(a, b)
    print(a, b, '|', c, s, '|', f'{a} + {b} = 2×{c} + {s}')`,
            output: `A B | C S | check
0 0 | 0 0 | 0 + 0 = 2×0 + 0
0 1 | 0 1 | 0 + 1 = 2×0 + 1
1 0 | 0 1 | 1 + 0 = 2×0 + 1
1 1 | 1 0 | 1 + 1 = 2×1 + 0`,
            explain: [
              '`half_adder` returns two values, the sum and the carry, as a pair.',
              'The last column checks A + B = 2C + S: the carry is worth 2 because it belongs to the next column, just as a carry in decimal is worth 10.'
            ]
          },
          {
            t: 'p',
            text: 'In a long addition, each column adds **three** bits: A, B and the **carry in**, Cin, from the column to its right. The total, 0 to 3, fits in two bits: a sum S and a **carry out** Cout, with A + B + Cin = 2·Cout + S.'
          },
          {
            t: 'table',
            caption: 'The full adder: the total is 2·Cout + S.',
            head: ['A', 'B', 'Cin', 'total', 'Cout', 'S'],
            rows: [
              ['0', '0', '0', '0', '0', '0'],
              ['0', '0', '1', '1', '0', '1'],
              ['0', '1', '0', '1', '0', '1'],
              ['0', '1', '1', '2', '1', '0'],
              ['1', '0', '0', '1', '0', '1'],
              ['1', '0', '1', '2', '1', '0'],
              ['1', '1', '0', '2', '1', '0'],
              ['1', '1', '1', '3', '1', '1']
            ]
          },
          {
            t: 'example',
            title: 'Designing the full adder',
            question: 'Find expressions for S and Cout from the table above, and build the full adder from two half adders.',
            steps: [
              'S is 1 in the rows where the total is 1 or 3, that is, where an **odd** number of inputs are 1. From the lesson on Boolean logic, a chain of XORs detects an odd number of 1s, so S = A ⊕ B ⊕ Cin.',
              'Cout is 1 where the total is 2 or 3: at least two inputs are 1. That is the majority function, Cout = A·B + A·Cin + B·Cin.',
              'A neater form reuses the XOR. There is a carry out when A and B are both 1 (they make a carry on their own), or when exactly one of them is 1 and Cin = 1. So Cout = A·B + (A ⊕ B)·Cin.',
              'Check the row A = 1, B = 0, Cin = 1: A·B = 0 and A ⊕ B = 1, so Cout = 0 + 1·1 = 1, and S = 1 ⊕ 1 = 0. Total 2 = 2 × 1 + 0 ✓.',
              'Circuit: a half adder adds A and B, giving P = A ⊕ B and G = A·B. A second half adder adds P and Cin, giving S = P ⊕ Cin and a carry P·Cin. An OR gate joins the two carries, which are never both 1 (G = 1 needs A = B = 1, making P = 0).'
            ],
            answer: 'S = A ⊕ B ⊕ Cin and Cout = A·B + (A ⊕ B)·Cin: two half adders and an OR gate, 5 gates in all.'
          },
          {
            t: 'code',
            title: 'A full adder from two half adders',
            code: `from itertools import product

def AND(a, b): return a & b
def OR(a, b): return a | b
def XOR(a, b): return a ^ b

def half_adder(a, b):
    return XOR(a, b), AND(a, b)

def full_adder(a, b, cin):
    p, g = half_adder(a, b)           # first half adder
    s, k = half_adder(p, cin)         # second half adder
    return s, OR(g, k)                # (sum, carry out)

print('A B Cin | Cout S')
for a, b, cin in product([0, 1], repeat=3):
    s, cout = full_adder(a, b, cin)
    assert a + b + cin == 2 * cout + s
    print(a, b, cin, '  |', cout, '  ', s)
print('A + B + Cin = 2·Cout + S in all 8 rows')`,
            output: `A B Cin | Cout S
0 0 0   | 0    0
0 0 1   | 0    1
0 1 0   | 0    1
0 1 1   | 1    0
1 0 0   | 0    1
1 0 1   | 1    0
1 1 0   | 1    0
1 1 1   | 1    1
A + B + Cin = 2·Cout + S in all 8 rows`,
            explain: [
              '`full_adder` is wired exactly like the circuit: P and G from the first half adder, S and a second carry K from the second, and an OR to combine G and K.',
              'The `assert` checks the arithmetic in every row: had any row been wrong, the program would stop with an error instead of printing the last line.'
            ]
          },
          {
            t: 'p',
            text: 'To add two n-bit numbers, line up n full adders, one per column. Each adder’s carry out becomes the carry in of the adder to its left, and the carry into the rightmost column is 0. The carry ripples from right to left, exactly as when you add by hand, so this circuit is called a **ripple-carry adder**.'
          },
          {
            t: 'box',
            kind: 'model',
            title: 'The ripple-carry adder',
            text: [
              'Inputs: A = aₙ₋₁…a₁a₀ and B = bₙ₋₁…b₁b₀, where a₀ and b₀ are the least significant bits.',
              'Set c₀ = 0. For each column i = 0, 1, …, n − 1: `sᵢ = aᵢ ⊕ bᵢ ⊕ cᵢ` and `cᵢ₊₁ = aᵢ·bᵢ + (aᵢ ⊕ bᵢ)·cᵢ`.',
              'Outputs: the sum S = sₙ₋₁…s₀ and the final carry cₙ. If cₙ = 1, the true sum needed n + 1 bits, and the n-bit result is the true sum minus 2ⁿ.'
            ]
          },
          {
            t: 'example',
            title: '6 + 7 in a 4-bit ripple-carry adder',
            question: 'Add A = 0110 (6) and B = 0111 (7), column by column, giving every carry.',
            steps: [
              'Column 0: a₀ = 0, b₀ = 1, c₀ = 0. Total 1, so s₀ = 1 and c₁ = 0.',
              'Column 1: a₁ = 1, b₁ = 1, c₁ = 0. Total 2 = 10 in binary, so s₁ = 0 and c₂ = 1.',
              'Column 2: a₂ = 1, b₂ = 1, c₂ = 1. Total 3 = 11 in binary, so s₂ = 1 and c₃ = 1.',
              'Column 3: a₃ = 0, b₃ = 0, c₃ = 1. Total 1, so s₃ = 1 and c₄ = 0.',
              'Reading s₃s₂s₁s₀ gives 1101, which is 8 + 4 + 1 = 13 ✓.'
            ],
            answer: '0110 + 0111 = 1101, that is 6 + 7 = 13. The final carry c₄ is 0, so as unsigned numbers the answer fits in 4 bits (as signed numbers it does not, as the flags below will show).'
          },
          {
            t: 'table',
            caption: 'The ripple of carries in 0110 + 0111 = 1101.',
            head: ['column i', 'aᵢ', 'bᵢ', 'carry in cᵢ', 'sum sᵢ', 'carry out cᵢ₊₁'],
            rows: [
              ['0', '0', '1', '0', '1', '0'],
              ['1', '1', '1', '0', '0', '1'],
              ['2', '1', '1', '1', '1', '1'],
              ['3', '0', '0', '1', '1', '0']
            ]
          },
          {
            t: 'code',
            title: 'A ripple-carry adder',
            code: `def full_adder(a, b, c):
    p = a ^ b
    return p ^ c, (a & b) | (p & c)

def to_bits(x, n):              # least significant bit first
    return [(x >> i) & 1 for i in range(n)]

def from_bits(bits):
    return sum(b << i for i, b in enumerate(bits))

def ripple_add(A, B, carry=0):
    S = []
    for a, b in zip(A, B):
        s, carry = full_adder(a, b, carry)
        S.append(s)
    return S, carry

def show(bits):                 # most significant bit first
    return ''.join(str(b) for b in reversed(bits))

S, c = ripple_add(to_bits(6, 4), to_bits(7, 4))
print('0110 + 0111 =', show(S), ' final carry', c)
S, c = ripple_add(to_bits(200, 8), to_bits(100, 8))
print('200 + 100 in 8 bits =', from_bits(S), ' final carry', c)

ok = all(from_bits(ripple_add(to_bits(x, 4), to_bits(y, 4))[0])
         == (x + y) % 16 for x in range(16) for y in range(16))
print('all 256 four-bit sums correct:', ok)`,
            output: `0110 + 0111 = 1101  final carry 0
200 + 100 in 8 bits = 44  final carry 1
all 256 four-bit sums correct: True`,
            explain: [
              'Lists hold the least significant bit first, so `A[i]` is column i. `show` reverses the list to print it the way people write numbers.',
              'In `ripple_add` the variable `carry` is the wire between neighbouring full adders: each carry out becomes the next carry in.',
              '200 + 100 = 300 does not fit in 8 bits (at most 255), so the final carry is 1 and the result is 300 − 256 = 44.',
              'The last check runs all 16 × 16 = 256 pairs of 4-bit numbers and compares with Python’s own addition, modulo 2⁴ = 16.'
            ]
          },
          {
            t: 'p',
            text: 'The ripple-carry adder is correct but slow for wide numbers: the top sum bit cannot settle until the carry has rippled through every column, and each column adds two gate delays (the AND, then the OR, in the carry formula). A 64-bit ripple adder waits about 128 gate delays.'
          },
          {
            t: 'p',
            text: '**Carry-lookahead** adders are faster. In column i let gᵢ = aᵢ·bᵢ (the column **generates** a carry by itself) and pᵢ = aᵢ ⊕ bᵢ (it **propagates** an incoming carry). Then cᵢ₊₁ = gᵢ + pᵢ·cᵢ, and substituting, c₂ = g₁ + p₁·g₀ + p₁·p₀·c₀, and so on. Every carry can be computed straight from the inputs, without waiting. Arranged as a tree, all the carries for n bits are ready after about 2 log₂ n gate delays instead of 2n, which is why processors use designs of this kind.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Gate delays to add two n-bit numbers (simple model)',
              xlabel: 'number of bits n',
              ylabel: 'gate delays',
              series: [
                { kind: 'line', x: [2, 4, 8, 16, 32, 64], y: [4, 8, 16, 32, 64, 128], label: 'ripple-carry: 2n' },
                {
                  kind: 'line',
                  x: [2, 4, 8, 16, 32, 64],
                  y: [4, 6, 8, 10, 12, 14],
                  label: 'lookahead tree: 2 log₂ n + 2'
                }
              ],
              marks: [
                { x: 64, y: 128, label: '128' },
                { x: 64, y: 14, label: '14' }
              ]
            }
          },
          {
            t: 'p',
            text: 'Subtraction comes almost free. In the lesson on binary arithmetic you met **two’s complement**: to negate an n-bit number, flip every bit and add 1, so −B = ¬B + 1 and A − B = A + ¬B + 1. The adder can do this with two small changes.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'The adder–subtractor',
            text: [
              'Add a control input SUB: 0 to add, 1 to subtract.',
              'Pass each bit of B through an XOR gate with SUB before it enters the adder. Since bᵢ ⊕ 0 = bᵢ and bᵢ ⊕ 1 = ¬bᵢ, this is XOR as a controllable inverter.',
              'Feed SUB into the carry in c₀, which supplies the + 1.',
              'With SUB = 0 the circuit computes A + B. With SUB = 1 it computes A + ¬B + 1 = A − B.'
            ]
          },
          {
            t: 'example',
            title: '5 − 3 with the adder–subtractor',
            question: 'Work out 5 − 3 in 4 bits using the adder with SUB = 1.',
            steps: [
              '5 = 0101 and 3 = 0011. With SUB = 1 the XOR gates turn B into ¬B = 1100, and the carry in is c₀ = 1.',
              'Column 0: 1 + 0 + 1 = 2 = 10, so s₀ = 0 and c₁ = 1. Column 1: 0 + 0 + 1 = 1, so s₁ = 1 and c₂ = 0.',
              'Column 2: 1 + 1 + 0 = 10, so s₂ = 0 and c₃ = 1. Column 3: 0 + 1 + 1 = 10, so s₃ = 0 and c₄ = 1.',
              'The 4-bit result is 0010 = 2, with a final carry of 1. In two’s complement subtraction the final carry is not part of the answer. It says that no borrow was needed, because 5 ≥ 3.'
            ],
            answer: '0101 − 0011 = 0010, that is 5 − 3 = 2, computed by the same adder that adds.'
          },
          {
            t: 'p',
            text: 'The same 4 bits can mean an **unsigned** number from 0 to 15 or a **signed** two’s complement number from −8 to 7. The adder treats both alike; what differs is how you tell whether the answer fitted. So processors record facts about every result in **flags**, single bits that later instructions can test.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The status flags',
            text: [
              '**Z** (zero) is 1 when every bit of the result is 0: a NOR of all the result bits.',
              '**N** (negative) is the top bit of the result, the sign bit in two’s complement.',
              '**C** (carry) is the final carry cₙ. After an unsigned addition, C = 1 means the true sum did not fit. After a subtraction, C = 0 means a borrow was needed, that is, A < B as unsigned numbers. (Some processors store the opposite, a borrow flag.)',
              '**V** (overflow) is 1 when a signed result is wrong: two numbers of the same sign were added and the result has the other sign. In the circuit, `V = cₙ₋₁ ⊕ cₙ`, the XOR of the carries into and out of the top column.'
            ]
          },
          {
            t: 'table',
            caption: 'Four-bit additions read both ways. C warns about unsigned answers and V about signed ones.',
            head: ['A + B', 'result', 'unsigned', 'signed', 'C', 'V'],
            rows: [
              ['0110 + 0111', '1101', '6 + 7 = 13 ✓', '6 + 7 → −3 ✗', '0', '1'],
              ['0111 + 0001', '1000', '7 + 1 = 8 ✓', '7 + 1 → −8 ✗', '0', '1'],
              ['1100 + 0110', '0010', '12 + 6 → 2 ✗', '−4 + 6 = 2 ✓', '1', '0'],
              ['1111 + 0001', '0000', '15 + 1 → 0 ✗', '−1 + 1 = 0 ✓', '1', '0'],
              ['1001 + 1010', '0011', '9 + 10 → 3 ✗', '−7 + (−6) → 3 ✗', '1', '1']
            ]
          },
          {
            t: 'p',
            text: 'Why the XOR of the last two carries? If both numbers are non-negative, the top column adds 0 + 0 + cₙ₋₁: a carry in makes the sign bit 1 (a wrong negative answer) with no carry out, so the carries differ. If both are negative, the top column adds 1 + 1 + cₙ₋₁, which always carries out, and the sign bit is wrongly 0 exactly when cₙ₋₁ = 0: again the carries differ. If the signs differ, the answer always fits, and the two carries are equal.'
          },
          {
            t: 'code',
            title: 'A 4-bit adder–subtractor with flags',
            code: `def full_adder(a, b, c):
    p = a ^ b
    return p ^ c, (a & b) | (p & c)

def signed(x, n=4):                  # read n bits as two's complement
    return x - (1 << n) if x >> (n - 1) else x

def add_sub(x, y, sub, n=4):
    carries, S, c = [sub], [], sub   # carry in = SUB
    for i in range(n):
        a, b = (x >> i) & 1, (y >> i) & 1
        s, c = full_adder(a, b ^ sub, c)    # XOR with SUB
        S.append(s)
        carries.append(c)
    r = sum(s << i for i, s in enumerate(S))
    flags = {'Z': int(r == 0), 'N': S[-1], 'C': c,
             'V': carries[n - 1] ^ carries[n]}
    return r, flags

tests = [(6, 7, 0), (12, 6, 0), (5, 3, 1), (3, 6, 1), (9, 2, 1)]
for x, y, sub in tests:
    r, f = add_sub(x, y, sub)
    op = '-' if sub else '+'
    fl = ' '.join(f'{k}={v}' for k, v in f.items())
    print(f'{x:2} {op} {y} -> {r:04b} = {r:2} unsigned, '
          f'{signed(r):2} signed   {fl}')`,
            output: ` 6 + 7 -> 1101 = 13 unsigned, -3 signed   Z=0 N=1 C=0 V=1
12 + 6 -> 0010 =  2 unsigned,  2 signed   Z=0 N=0 C=1 V=0
 5 - 3 -> 0010 =  2 unsigned,  2 signed   Z=0 N=0 C=1 V=0
 3 - 6 -> 1101 = 13 unsigned, -3 signed   Z=0 N=1 C=0 V=0
 9 - 2 -> 0111 =  7 unsigned,  7 signed   Z=0 N=0 C=1 V=1`,
            explain: [
              'The XOR with `sub` and the carry in of `sub` are the two changes from the method box. Everything else is the ripple-carry adder.',
              '`carries` records every carry c₀, c₁, …, c₄, so the overflow flag is the XOR of `carries[3]` (into the top column) and `carries[4]` (out of it).',
              '3 − 6 gives C = 0: a borrow was needed, so 3 < 6 as unsigned numbers. Its result 1101 reads as −3 signed, with V = 0, so the signed answer is right.',
              '9 − 2: as unsigned numbers 9 − 2 = 7 is right (C = 1, no borrow), but as signed numbers 1001 is −7, and −7 − 2 = −9 does not fit in 4 bits, so V = 1.'
            ]
          },
          {
            t: 'p',
            text: 'The ALU also **compares**. A = B when every pair of bits matches, ¬(aᵢ ⊕ bᵢ) = 1, so equality is an AND of n XNOR gates, or simply the Z flag after A − B. For **less than**, compute A − B and read the flags: as unsigned numbers A < B exactly when C = 0, and as signed numbers exactly when N ⊕ V = 1 (the result is negative, unless overflow flipped its sign). Branch instructions such as “jump if less”, in the hardware unit, test exactly these flags.'
          },
          {
            t: 'check',
            q: 'Why is N alone not enough to decide whether A < B for signed numbers? Use 4-bit −8 − 7 as the example.',
            a: 'In 4 bits, −8 = 1000 and 7 = 0111. A − B = 1000 + 1000 + 1 = 1 0001, so the result is 0001 = +1 and N = 0, which would wrongly suggest −8 ≥ 7. The true answer −15 does not fit in 4 bits, so the overflow flag is set, V = 1, and N ⊕ V = 0 ⊕ 1 = 1 correctly says −8 < 7.'
          },
          {
            t: 'p',
            text: 'An **ALU** puts all of this in one block. It takes two n-bit inputs A and B and an **operation code** (opcode), a few bits that say which operation to do, and outputs an n-bit result and the flags. Inside, the hardware does not decide first and compute afterwards. Every operation is computed **at the same time** by its own circuit, and a **multiplexer** then passes on the one the opcode asks for.'
          },
          {
            t: 'p',
            text: 'A **2-to-1 multiplexer** (mux) has data inputs X₀, X₁ and a select input s, and outputs X₀ when s = 0 and X₁ when s = 1: Y = ¬s·X₀ + s·X₁ (an exercise in the lesson on logic gates builds one from four NANDs). With eight inputs, a first layer of four muxes controlled by s₀ chooses within the pairs (X₀, X₁), (X₂, X₃), (X₄, X₅), (X₆, X₇), a second layer controlled by s₁ chooses between those winners, and s₂ makes the final choice. These 7 muxes form an 8-to-1 mux, and the input that wins is number s₂s₁s₀ in binary.'
          },
          {
            t: 'table',
            caption: 'The instruction set of our 4-bit ALU.',
            head: ['opcode s₂s₁s₀', 'name', 'result'],
            rows: [
              ['000', 'ADD', 'A + B'],
              ['001', 'SUB', 'A − B'],
              ['010', 'AND', 'A AND B, bit by bit'],
              ['011', 'OR', 'A OR B, bit by bit'],
              ['100', 'XOR', 'A XOR B, bit by bit'],
              ['101', 'NOT', 'NOT A, bit by bit'],
              ['110', 'SHL', 'A shifted one place left (× 2)'],
              ['111', 'SHR', 'A shifted one place right (÷ 2, rounding down)']
            ]
          },
          {
            t: 'code',
            title: 'A small ALU with an operation selector',
            code: `def mux2(s, x0, x1):
    return ((1 - s) & x0) | (s & x1)

def mux8(sel, xs):                   # sel = [s0, s1, s2]
    for s in sel:                    # one layer of muxes per bit
        xs = [mux2(s, xs[i], xs[i + 1])
              for i in range(0, len(xs), 2)]
    return xs[0]

def full_adder(a, b, c):
    p = a ^ b
    return p ^ c, (a & b) | (p & c)

def alu(A, B, op):                   # A, B: 4 bits, lowest first
    sel = [(op >> k) & 1 for k in range(3)]
    sub = sel[0]                     # s0 = 1 means subtract
    total, c = [], sub
    for a, b in zip(A, B):
        s, c = full_adder(a, b ^ sub, c)
        total.append(s)
    results = [total, total,
               [a & b for a, b in zip(A, B)],
               [a | b for a, b in zip(A, B)],
               [a ^ b for a, b in zip(A, B)],
               [1 - a for a in A],
               [0] + A[:-1],         # shift left
               A[1:] + [0]]          # shift right
    return [mux8(sel, [r[i] for r in results]) for i in range(4)]

NAMES = ['ADD', 'SUB', 'AND', 'OR', 'XOR', 'NOT', 'SHL', 'SHR']
def bits(x): return [(x >> i) & 1 for i in range(4)]
def show(bs): return ''.join(str(b) for b in reversed(bs))

A, B = bits(0b1100), bits(0b1010)
print('op  name A    B    result')
for op in range(8):
    print(f'{op:03b} {NAMES[op]:4} {show(A)} {show(B)} '
          f'{show(alu(A, B, op))}')`,
            output: `op  name A    B    result
000 ADD  1100 1010 0110
001 SUB  1100 1010 0010
010 AND  1100 1010 1000
011 OR   1100 1010 1110
100 XOR  1100 1010 0110
101 NOT  1100 1010 0011
110 SHL  1100 1010 1000
111 SHR  1100 1010 0110`,
            explain: [
              '`mux8` is the tree of 2-to-1 muxes: each pass of the loop is one layer, halving the list of candidates using one select bit, lowest bit first. After three layers one value is left.',
              'All eight results are computed every time, just as in hardware. For each bit position i, the mux tree picks bit i of the result the opcode names.',
              'The lowest opcode bit doubles as the SUB line: ADD (000) and SUB (001) share one adder–subtractor, and the mux passes its output on for either opcode.',
              'With A = 1100 (12) and B = 1010 (10): ADD gives 22 − 16 = 6 (the carry is lost), SUB gives 2, SHL gives 24 − 16 = 8 and SHR gives 12 ÷ 2 = 6.'
            ]
          },
          {
            t: 'check',
            q: 'In the ALU, the opcode is 110 (SHL). Which inputs does each layer of the multiplexer tree pass on?',
            a: 's₀ = 0, so the first layer passes the first of each pair: X₀, X₂, X₄, X₆. s₁ = 1, so the second layer passes the second of each pair of those: X₂ and X₆. s₂ = 1, so the last layer passes X₆, which is the shift left, number 110 = 6 in binary.'
          },
          {
            t: 'note',
            text: 'Common slips: confusing carry with overflow (C is about unsigned numbers, V about signed ones, and either can be 1 without the other); treating the final carry of a subtraction as part of the answer; forgetting the + 1 when negating (flipping the bits alone gives −B − 1); and mixing up bit order (our lists store the least significant bit first, but we print it last).'
          },
          {
            t: 'p',
            text: 'The ALU computes, but it forgets: when its inputs change, the old result is gone. To keep a running total, or remember which instruction comes next, a computer needs circuits that store bits, the subject of the next lesson. In the hardware unit the ALU and those memories are wired into a working processor.'
          }
        ],
        practice: [
          {
            q: 'Add 1011 and 0110 with a 4-bit ripple-carry adder, column by column. Give the result and the flags C and V, and interpret the answer as unsigned and as signed numbers.',
            a: 'Column 0: 1 + 0 + 0 = 1, s₀ = 1, c₁ = 0. Column 1: 1 + 1 + 0 = 10, s₁ = 0, c₂ = 1. Column 2: 0 + 1 + 1 = 10, s₂ = 0, c₃ = 1. Column 3: 1 + 0 + 1 = 10, s₃ = 0, c₄ = 1.\nResult 0001, C = c₄ = 1, V = c₃ ⊕ c₄ = 1 ⊕ 1 = 0.\nUnsigned: 11 + 6 = 17 does not fit in 4 bits (C = 1), and the result is 17 − 16 = 1. Signed: 1011 is −5, and −5 + 6 = 1 is correct (V = 0).'
          },
          {
            q: 'Use the adder–subtractor to work out 3 − 6 in 4 bits. Give the result and all four flags, and say what they tell you.',
            a: '3 = 0011 and 6 = 0110, so ¬B = 1001, with carry in 1. Column 0: 1 + 1 + 1 = 11, s₀ = 1, c₁ = 1. Column 1: 1 + 0 + 1 = 10, s₁ = 0, c₂ = 1. Column 2: 0 + 0 + 1 = 1, s₂ = 1, c₃ = 0. Column 3: 0 + 1 + 0 = 1, s₃ = 1, c₄ = 0.\nResult 1101, which is −3 as a signed number ✓. Flags: Z = 0, N = 1, C = 0, V = c₃ ⊕ c₄ = 0.\nC = 0 means a borrow was needed: 3 < 6 as unsigned numbers. N ⊕ V = 1 means 3 < 6 as signed numbers too.'
          },
          {
            q: 'An 8-bit ripple-carry adder is built from full adders, each made of two half adders and an OR gate. How many gates does it use? In the lesson’s simple model (two gate delays per column for the carry), about how long does the carry take, and how does a 32-bit version compare?',
            a: 'Each full adder has 2 + 2 + 1 = 5 gates, so 8 × 5 = 40 gates, and the carry needs about 2 × 8 = 16 gate delays.\nA 32-bit adder needs 32 × 5 = 160 gates and about 64 gate delays: four times the gates and four times the wait. A lookahead tree would need only about 2 log₂ 32 + 2 = 12 gate delays.'
          },
          {
            q: 'Design a circuit that outputs E = 1 when two 2-bit numbers A = a₁a₀ and B = b₁b₀ are equal. How many gates do you need?',
            a: 'The numbers are equal when a₁ = b₁ and a₀ = b₀. Each bit pair matches when ¬(aᵢ ⊕ bᵢ) = 1, so E = ¬(a₁ ⊕ b₁)·¬(a₀ ⊕ b₀): two XNOR gates and an AND gate, 3 gates.\nBy De Morgan this is also ¬((a₁ ⊕ b₁) + (a₀ ⊕ b₀)): two XOR gates feeding a NOR. Check: A = 10, B = 10 gives XORs 0 and 0, so E = ¬(0 + 0) = 1 ✓; A = 10, B = 11 gives XORs 0 and 1, so E = 0 ✓.'
          }
        ],
        exercises: [
          {
            task: 'Complete `full_adder(a, b, cin)` using only `half_adder` (twice) and `OR`, returning the pair `(s, cout)`. Then print the header `A B Cin | Cout S` and one line per input row in counting order, in the form `0 1 1 | 1 0`.',
            starter: `from itertools import product

def AND(a, b): return a & b
def OR(a, b): return a | b
def XOR(a, b): return a ^ b

def half_adder(a, b):
    return XOR(a, b), AND(a, b)      # (sum, carry)

def full_adder(a, b, cin):
    return 0, 0                      # replace: (sum, carry out)

print('A B Cin | Cout S')
for a, b, cin in product([0, 1], repeat=3):
    s, cout = full_adder(a, b, cin)
    print(a, b, cin, '|', cout, s)`,
            hint: 'First half adder: `p, g = half_adder(a, b)`. Second: `s, k = half_adder(p, cin)`. The carry out is `OR(g, k)`.',
            solution: `from itertools import product

def AND(a, b): return a & b
def OR(a, b): return a | b
def XOR(a, b): return a ^ b

def half_adder(a, b):
    return XOR(a, b), AND(a, b)      # (sum, carry)

def full_adder(a, b, cin):
    p, g = half_adder(a, b)
    s, k = half_adder(p, cin)
    return s, OR(g, k)

print('A B Cin | Cout S')
for a, b, cin in product([0, 1], repeat=3):
    s, cout = full_adder(a, b, cin)
    print(a, b, cin, '|', cout, s)`,
            output: `A B Cin | Cout S
0 0 0 | 0 0
0 0 1 | 0 1
0 1 0 | 0 1
0 1 1 | 1 0
1 0 0 | 0 1
1 0 1 | 1 0
1 1 0 | 1 0
1 1 1 | 1 1`
          },
          {
            task: 'Complete the 8-bit `add_sub(x, y, sub)`: XOR each bit of y with `sub`, use `sub` as the first carry in, ripple through 8 full adders, and return the 8-bit result as a number together with the final carry. Print one line per test, in the form `100 + 27 = 127 C=0` (use `-` when sub is 1).',
            starter: `def full_adder(a, b, c):
    p = a ^ b
    return p ^ c, (a & b) | (p & c)

def add_sub(x, y, sub):
    r, c = 0, sub
    # for each bit i from 0 to 7: take bit i of x and of y,
    # XOR the y bit with sub, run a full adder, and put the
    # sum bit into position i of r
    return r, c

for x, y, sub in [(100, 27, 0), (100, 27, 1), (27, 100, 1),
                  (200, 100, 0)]:
    r, c = add_sub(x, y, sub)
    op = '-' if sub else '+'
    print(f'{x} {op} {y} = {r} C={c}')`,
            hint: 'Inside a loop `for i in range(8):` get the bits with `(x >> i) & 1` and `((y >> i) & 1) ^ sub`, then `s, c = full_adder(a, b, c)` and `r = r | (s << i)`.',
            solution: `def full_adder(a, b, c):
    p = a ^ b
    return p ^ c, (a & b) | (p & c)

def add_sub(x, y, sub):
    r, c = 0, sub
    for i in range(8):
        a = (x >> i) & 1
        b = ((y >> i) & 1) ^ sub
        s, c = full_adder(a, b, c)
        r = r | (s << i)
    return r, c

for x, y, sub in [(100, 27, 0), (100, 27, 1), (27, 100, 1),
                  (200, 100, 0)]:
    r, c = add_sub(x, y, sub)
    op = '-' if sub else '+'
    print(f'{x} {op} {y} = {r} C={c}')`,
            output: `100 + 27 = 127 C=0
100 - 27 = 73 C=1
27 - 100 = 183 C=0
200 + 100 = 44 C=1`
          },
          {
            task: 'Write `compare(x, y)` for 4-bit signed numbers (−8 to 7). It must compute x − y with the given `sub_flags` and decide using the flags only: return `equal` if Z = 1, `less` if N ⊕ V = 1, and `greater` otherwise. Print one line per pair, in the form `3 vs 5: less`, for the pairs (3, 5), (5, 3), (−8, 7), (7, −8) and (−2, −2).',
            starter: `def full_adder(a, b, c):
    p = a ^ b
    return p ^ c, (a & b) | (p & c)

def sub_flags(x, y):
    # 4-bit x - y; returns the flags Z, N, V
    x, y = x & 15, y & 15            # two's complement bit patterns
    carries, S, c = [1], [], 1
    for i in range(4):
        s, c = full_adder((x >> i) & 1, ((y >> i) & 1) ^ 1, c)
        S.append(s)
        carries.append(c)
    return int(S == [0, 0, 0, 0]), S[3], carries[3] ^ carries[4]

def compare(x, y):
    z, n, v = sub_flags(x, y)
    return 'equal'                   # replace with the flag test

for x, y in [(3, 5), (5, 3), (-8, 7), (7, -8), (-2, -2)]:
    print(f'{x} vs {y}: {compare(x, y)}')`,
            hint: 'Test `z == 1` first, then `n ^ v == 1`. The pair (−8, 7) is the interesting one: the subtraction overflows, so N alone would give the wrong answer.',
            solution: `def full_adder(a, b, c):
    p = a ^ b
    return p ^ c, (a & b) | (p & c)

def sub_flags(x, y):
    # 4-bit x - y; returns the flags Z, N, V
    x, y = x & 15, y & 15            # two's complement bit patterns
    carries, S, c = [1], [], 1
    for i in range(4):
        s, c = full_adder((x >> i) & 1, ((y >> i) & 1) ^ 1, c)
        S.append(s)
        carries.append(c)
    return int(S == [0, 0, 0, 0]), S[3], carries[3] ^ carries[4]

def compare(x, y):
    z, n, v = sub_flags(x, y)
    if z == 1:
        return 'equal'
    if n ^ v == 1:
        return 'less'
    return 'greater'

for x, y in [(3, 5), (5, 3), (-8, 7), (7, -8), (-2, -2)]:
    print(f'{x} vs {y}: {compare(x, y)}')`,
            output: `3 vs 5: less
5 vs 3: greater
-8 vs 7: less
7 vs -8: greater
-2 vs -2: equal`
          }
        ]
      },
      {
        id: 'cs-memory-circuits',
        title: 'Memory circuits',
        summary: 'See how feedback lets a circuit remember, build an SR latch, a D latch and an edge-triggered D flip-flop, drive them with a clock, and combine them into registers, counters and addressable RAM.',
        blocks: [
          {
            t: 'p',
            text: 'Every circuit so far has been **combinational**: its outputs depend only on its inputs right now. But a computer must **remember** the numbers it is working on, the next instruction to run, the score in a game. Circuits with memory are **sequential**: their outputs depend on the sequence of past inputs as well as the present ones. The trick that gives memory is **feedback**: wiring a gate’s output back round to an input.'
          },
          {
            t: 'p',
            text: 'The simplest loop is two NOT gates in a ring, each feeding the other. If the first outputs 1, the second outputs 0, which keeps the first at 1: the loop is stable, and just as stable the other way round. A circuit with two stable states is **bistable**, and stores one bit while the power is on. But nothing chooses the state. Replace the NOT gates with NOR gates, and their spare inputs can push the loop into the state we want.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The SR latch',
            text: [
              'Two NOR gates are **cross-coupled**, each output feeding the other gate: `Q = ¬(R + Q̄)` and `Q̄ = ¬(S + Q)`. Q̄ (said “Q bar”) is the second output, normally the opposite of Q.',
              '**S** (set) = 1 makes Q = 1, and **R** (reset) = 1 makes Q = 0.',
              'With S = R = 0 the latch **holds**: Q keeps whatever value it had. This is the memory.',
              'S = R = 1 is **not allowed**: it forces Q = Q̄ = 0, and if both inputs are then released together the latch falls into an unpredictable state.'
            ]
          },
          {
            t: 'table',
            caption: 'What an SR latch does.',
            head: ['S', 'R', 'Q afterwards', 'meaning'],
            rows: [
              ['0', '0', 'Q (unchanged)', 'hold'],
              ['1', '0', '1', 'set'],
              ['0', '1', '0', 'reset'],
              ['1', '1', '0, and Q̄ = 0 too', 'not allowed']
            ]
          },
          {
            t: 'p',
            text: 'Follow a set. With S = 1 and R = 0, the gate making Q̄ has an input at 1, so Q̄ = ¬(1 + Q) = 0. The gate making Q then sees R = 0 and Q̄ = 0, so Q = ¬(0 + 0) = 1. Now let S fall back to 0: the Q̄ gate sees S = 0 and Q = 1, so Q̄ stays 0, and therefore Q stays 1. The latch remembers that it was set, long after the set signal has gone.'
          },
          {
            t: 'code',
            title: 'Simulating feedback until it settles',
            code: `def NOR(a, b):
    return 1 - (a | b)

def settle(s, r, q, nq):
    # update both gates together until nothing changes
    for step in range(10):
        new_q, new_nq = NOR(r, nq), NOR(s, q)
        if (new_q, new_nq) == (q, nq):
            return q, nq
        q, nq = new_q, new_nq
    return 'oscillates'

q, nq = 0, 1
for s, r in [(1, 0), (0, 0), (0, 0), (0, 1), (0, 0), (1, 0), (0, 0)]:
    q, nq = settle(s, r, q, nq)
    print(f'S={s} R={r} -> Q={q} Q̄={nq}')

print('S=R=1 gives Q, Q̄ =', settle(1, 1, q, nq))
print('releasing both together:', settle(0, 0, 0, 0))`,
            output: `S=1 R=0 -> Q=1 Q̄=0
S=0 R=0 -> Q=1 Q̄=0
S=0 R=0 -> Q=1 Q̄=0
S=0 R=1 -> Q=0 Q̄=1
S=0 R=0 -> Q=0 Q̄=1
S=1 R=0 -> Q=1 Q̄=0
S=0 R=0 -> Q=1 Q̄=0
S=R=1 gives Q, Q̄ = (0, 0)
releasing both together: oscillates`,
            explain: [
              'A loop has no first gate, so we cannot just evaluate gates in order. Instead `settle` recomputes both gates again and again until the outputs stop changing: a **stable state**.',
              'The rows with S = R = 0 give Q = 1 after a set and Q = 0 after a reset. Same inputs, different outputs: the output depends on history, which is what memory means.',
              'Releasing S = R = 1 to 0 0 makes our perfectly matched gates flip together forever, (0, 0) → (1, 1) → (0, 0). Real gates are never perfectly matched, so one wins, but which one cannot be predicted. That is why S = R = 1 is forbidden.'
            ]
          },
          {
            t: 'example',
            title: 'Tracing an SR latch',
            question: 'An SR latch starts with Q = 0. The inputs (S, R) are then (0, 0), (1, 0), (0, 0), (0, 0), (0, 1), (0, 0). Find Q after each step.',
            steps: [
              'Step 1, (0, 0): hold, so Q stays 0.',
              'Step 2, (1, 0): set, so Q = 1.',
              'Steps 3 and 4, (0, 0): hold, so Q stays 1.',
              'Step 5, (0, 1): reset, so Q = 0. Step 6, (0, 0): hold, so Q stays 0.',
              'Notice that the inputs (0, 0) gave Q = 0 at step 1 but Q = 1 at steps 3 and 4. No truth table of the present inputs can describe this circuit: it depends on what happened before.'
            ],
            answer: 'Q = 0, 1, 1, 1, 0, 0.'
          },
          {
            t: 'p',
            text: 'The SR latch has two awkward features: a forbidden input, and two separate wires for one bit of data. The **D latch** fixes both. It has a data input D and an **enable** input E, and feeds the SR latch with S = D·E and R = ¬D·E. When E = 1, S and R are D and ¬D, never both 1, so Q copies D: the latch is **transparent**. When E = 0, S = R = 0 and the latch holds, whatever D does.'
          },
          {
            t: 'table',
            caption: 'The D latch: transparent while E = 1, holding while E = 0.',
            head: ['E', 'D', 'Q afterwards'],
            rows: [
              ['0', '0', 'Q (hold)'],
              ['0', '1', 'Q (hold)'],
              ['1', '0', '0'],
              ['1', '1', '1']
            ]
          },
          {
            t: 'p',
            text: 'A computer moves in steps set by a **clock**: a signal that switches 0, 1, 0, 1, … at a steady rate. One full cycle is a **clock period**, and the number of cycles per second is the **clock frequency**, in hertz (Hz). A 3 GHz processor has 3 billion cycles each second, so one period lasts 1 ÷ (3 × 10⁹) s ≈ 0.33 nanoseconds. The moment the clock goes from 0 to 1 is its **rising edge**.'
          },
          {
            t: 'p',
            text: 'Why a clock? Gates need time to settle. When new numbers reach an adder, its outputs flicker while the carries ripple through, and only then is the sum right. The clock gives every circuit one period to settle, and then, at the rising edge, all the memory in the computer stores its new values at the same moment.'
          },
          {
            t: 'p',
            text: 'A D latch enabled by the clock is not quite good enough. While the clock is high the latch is transparent, so any change in D races straight through to Q. If Q feeds back through some logic into D, as in “add 1 to the stored number”, the value could go round the loop several times in one high phase. We need a store that looks at D at one instant only.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The D flip-flop',
            text: [
              'A **D flip-flop** stores one bit and changes only at the **rising edge** of the clock. At that instant it copies D to Q; at all other times Q holds, whatever D does.',
              'In short, Q(next) = D, with one update per clock cycle.',
              'One way to build it is **master–slave**: two D latches in a row. The master is enabled while the clock is 0, so it follows D. The slave is enabled while the clock is 1, so it copies the master. At the rising edge the master freezes, holding the value D had just before the edge, and the slave passes that value to Q.'
            ]
          },
          {
            t: 'code',
            title: 'A D latch and a master–slave flip-flop from gates',
            code: `def NOR(a, b): return 1 - (a | b)
def AND(a, b): return a & b
def NOT(a): return 1 - a

class DLatch:
    def __init__(self):
        self.q, self.nq = 0, 1
    def update(self, d, e):
        s, r = AND(d, e), AND(NOT(d), e)   # S = D·E, R = ¬D·E
        for _ in range(4):                 # let the loop settle
            self.q, self.nq = NOR(r, self.nq), NOR(s, self.q)
        return self.q

class DFlipFlop:
    def __init__(self):
        self.master, self.slave = DLatch(), DLatch()
    def update(self, d, clk):
        m = self.master.update(d, NOT(clk))   # open while clk = 0
        return self.slave.update(m, clk)      # open while clk = 1

clk = [0, 0, 1, 1] * 4
d = [1, 1, 1, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1]
latch, ff = DLatch(), DFlipFlop()
print(' t CLK D | latch flip-flop')
for t in range(16):
    lq, fq = latch.update(d[t], clk[t]), ff.update(d[t], clk[t])
    edge = '  <- rising edge' if t > 0 and clk[t] > clk[t - 1] else ''
    print(f'{t:2}   {clk[t]} {d[t]} |   {lq}       {fq}{edge}')`,
            output: ` t CLK D | latch flip-flop
 0   0 1 |   0       0
 1   0 1 |   0       0
 2   1 1 |   1       1  <- rising edge
 3   1 0 |   0       1
 4   0 0 |   0       1
 5   0 0 |   0       1
 6   1 0 |   0       0  <- rising edge
 7   1 1 |   1       0
 8   0 0 |   1       0
 9   0 1 |   1       0
10   1 1 |   1       1  <- rising edge
11   1 0 |   0       1
12   0 1 |   0       1
13   0 0 |   0       1
14   1 0 |   0       0  <- rising edge
15   1 1 |   1       0`,
            explain: [
              'Each `DLatch` is an SR latch of two NOR gates with the two AND gates in front, exactly as described above. The loop inside `update` lets the feedback settle.',
              'The flip-flop is two latches with opposite enables. Each time step updates the master first and then the slave, which passes on what the master held.',
              'Compare the two columns. At t = 3 and t = 7, D changes while the clock is high: the latch follows it, but the flip-flop ignores it. The flip-flop changes only on the rows marked as rising edges.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Timing diagram: a latch follows D, a flip-flop samples it at rising edges',
              xlabel: 'time step',
              ylabel: 'signal (each line raised for clarity)',
              series: [
                {
                  kind: 'line',
                  x: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16],
                  y: [6, 6, 6, 6, 7, 7, 7, 7, 6, 6, 6, 6, 7, 7, 7, 7, 6, 6, 6, 6, 7, 7, 7, 7, 6, 6, 6, 6, 7, 7, 7, 7],
                  label: 'CLK'
                },
                {
                  kind: 'line',
                  x: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16],
                  y: [5, 5, 5, 5, 5, 5, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 4, 4, 5, 5, 5, 5, 4, 4, 5, 5, 4, 4, 4, 4, 5, 5],
                  label: 'D'
                },
                {
                  kind: 'line',
                  x: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16],
                  y: [2, 2, 2, 2, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3],
                  label: 'Q of a D latch'
                },
                {
                  kind: 'line',
                  x: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16],
                  y: [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
                  label: 'Q of a D flip-flop'
                }
              ],
              marks: [
                { x: 2, y: 7, label: '↑' },
                { x: 6, y: 7, label: '↑' },
                { x: 10, y: 7, label: '↑' },
                { x: 14, y: 7, label: '↑' }
              ]
            }
          },
          {
            t: 'check',
            q: 'In the timing diagram, why does the flip-flop’s Q stay at 0 from t = 6 to t = 9, even though D is 1 at t = 7 and t = 9?',
            a: 'A flip-flop only copies D at a rising edge. At the edge at t = 6, D was 0, so Q became 0. D went to 1 at t = 7 while the clock was high, but that is not an edge, and at t = 9 the clock is low. Q waits for the next edge, at t = 10, where D = 1 and Q becomes 1.'
          },
          {
            t: 'example',
            title: 'How fast can the clock go?',
            question: 'In a small processor the slowest path between two sets of flip-flops is a 16-bit ripple-carry adder followed by an 8-to-1 multiplexer. Each gate takes 20 picoseconds (ps), and the flip-flops need 40 ps to capture and pass on a value. Using the simple models of the lesson on adders, find the fastest safe clock frequency. How does a lookahead adder change it?',
            steps: [
              'Ripple-carry adder: about 2 gate delays per column, so 2 × 16 = 32 gate delays.',
              'The 8-to-1 mux is 3 layers of 2-to-1 muxes, each an AND then an OR: 3 × 2 = 6 gate delays. The slowest path is 32 + 6 = 38 gate delays.',
              'Time: 38 × 20 ps = 760 ps, plus 40 ps for the flip-flops, so the clock period must be at least 800 ps = 0.8 ns.',
              'Fastest frequency = 1 ÷ period = 1 ÷ (0.8 × 10⁻⁹ s) = 1.25 × 10⁹ Hz = 1.25 GHz.',
              'With a lookahead adder, about 2 log₂ 16 + 2 = 10 gate delays: the path is 10 + 6 = 16 gate delays, 16 × 20 + 40 = 360 ps, and 1 ÷ 360 ps ≈ 2.8 GHz.'
            ],
            answer: 'About 1.25 GHz with the ripple-carry adder, and about 2.8 GHz with a lookahead adder. The slowest path, the **critical path**, sets the clock speed, which is why designers work so hard to make adders shallow.'
          },
          {
            t: 'p',
            text: 'One flip-flop stores one bit. Put n of them side by side on the same clock and you have an n-bit **register**, which stores a whole n-bit word at each rising edge. A processor keeps the numbers it is working on in a small set of registers, often 16 or 32 of them.'
          },
          {
            t: 'p',
            text: 'A register should usually change only when told to. A **load** input does this: put a 2-to-1 multiplexer in front of each flip-flop, choosing D = the new input when LOAD = 1 and D = Q, the flip-flop’s own output fed back, when LOAD = 0. With LOAD = 0 each tick stores the same value again, so the register holds.'
          },
          {
            t: 'p',
            text: 'Wire the flip-flops in a chain instead, each D fed from its neighbour’s Q, and every tick moves the stored bits one place along: a **shift register**. Shifting left one place doubles a binary number, as in the lesson on binary arithmetic. Shift registers also turn a word into a stream of single bits and back, which is how bits travel one at a time along a cable or a radio link.'
          },
          {
            t: 'box',
            kind: 'model',
            title: 'Registers and counters',
            text: [
              'An n-bit **register** is n D flip-flops sharing one clock. At each rising edge, Q ← D for every bit at once.',
              'With a **load** input, each flip-flop’s D comes from a multiplexer: Q ← new value if LOAD = 1, and Q ← Q if LOAD = 0.',
              'A **counter** feeds the register’s own value through an **incrementer** back to its D inputs, so Q ← Q + 1 at each edge. The incrementer is a ripple of half adders with a carry in of 1: bit i becomes qᵢ ⊕ cᵢ and passes on the carry qᵢ·cᵢ.',
              'An n-bit counter goes 0, 1, 2, …, 2ⁿ − 1 and then wraps round to 0, the same overflow as in the lesson on adders.'
            ]
          },
          {
            t: 'code',
            title: 'A 4-bit counter: a register plus half adders',
            code: `def half_adder(a, b):
    return a ^ b, a & b

class Register:
    def __init__(self, n):
        self.q = [0] * n             # one D flip-flop per bit
    def tick(self, d):               # rising edge: Q <- D
        self.q = list(d)

def increment(q):                    # least significant bit first
    out, carry = [], 1
    for bit in q:
        s, carry = half_adder(bit, carry)
        out.append(s)
    return out

reg = Register(4)
for t in range(18):
    q = reg.q
    value = sum(b << i for i, b in enumerate(q))
    print(f'tick {t:2}: ' + ''.join(str(b) for b in reversed(q)),
          f'= {value}')
    reg.tick(increment(q))           # D inputs = Q + 1`,
            output: `tick  0: 0000 = 0
tick  1: 0001 = 1
tick  2: 0010 = 2
tick  3: 0011 = 3
tick  4: 0100 = 4
tick  5: 0101 = 5
tick  6: 0110 = 6
tick  7: 0111 = 7
tick  8: 1000 = 8
tick  9: 1001 = 9
tick 10: 1010 = 10
tick 11: 1011 = 11
tick 12: 1100 = 12
tick 13: 1101 = 13
tick 14: 1110 = 14
tick 15: 1111 = 15
tick 16: 0000 = 0
tick 17: 0001 = 1`,
            explain: [
              '`Register.tick` is the rising edge: every flip-flop copies its D input at the same moment. Between ticks nothing changes.',
              '`increment` is a chain of half adders with a carry in of 1, so it adds 1 to the stored number. Its output is wired back to the D inputs, the feedback loop that the flip-flop makes safe.',
              'After 1111 = 15 the next value is 0000: the final carry falls off the end and the counter wraps round. Notice also that bit 0 flips at every tick, bit 1 every 2 ticks and bit 2 every 4: each bit runs at half the speed of the one before.'
            ]
          },
          {
            t: 'p',
            text: 'A processor’s **program counter**, which remembers which instruction comes next, is such a counter, with a load input so that a jump can replace its value (see the lesson on the CPU).'
          },
          {
            t: 'p',
            text: 'Registers hold a handful of words; main memory holds billions. **RAM** (random-access memory) is a large array of words, each with a number called its **address**. “Random access” means any address can be read or written equally quickly, in any order.'
          },
          {
            t: 'box',
            kind: 'model',
            title: 'How RAM is organised',
            text: [
              'A RAM with k address bits has 2ᵏ words. Each word is a row of storage cells, one per bit.',
              'A **decoder** turns the k-bit address into 2ᵏ **word lines**, exactly one of which is 1. Line j is the AND of the address bits, each negated where j has a 0: the minterm for j, from the lesson on Boolean logic.',
              '**Write**: when the write-enable signal WE = 1, the selected word line AND WE tells that one word to load the data input.',
              '**Read**: each data output bit is the OR, over all words, of (word line AND stored bit), so only the selected word gets through. This is a multiplexer driven by the decoder.'
            ]
          },
          {
            t: 'table',
            caption: 'A 2-to-4 decoder: each address switches on exactly one word line.',
            head: [
              'a₁',
              'a₀',
              'line 0 = ¬a₁·¬a₀',
              'line 1 = ¬a₁·a₀',
              'line 2 = a₁·¬a₀',
              'line 3 = a₁·a₀'
            ],
            rows: [
              ['0', '0', '**1**', '0', '0', '0'],
              ['0', '1', '0', '**1**', '0', '0'],
              ['1', '0', '0', '0', '**1**', '0'],
              ['1', '1', '0', '0', '0', '**1**']
            ]
          },
          {
            t: 'example',
            title: 'How many address bits?',
            question: '(a) How many address bits does a RAM with 4096 words need? (b) A computer has 16 GiB of memory and gives every byte its own address. How many address bits are needed? (1 GiB = 2³⁰ bytes.) (c) What is the most memory that 32-bit addresses can reach, one byte per address?',
            steps: [
              '(a) k address bits reach 2ᵏ words, so we need 2ᵏ = 4096. Since 4096 = 2¹², k = 12.',
              '(b) 16 GiB = 2⁴ × 2³⁰ = 2³⁴ bytes, so 34 address bits.',
              '(c) 32 bits give 2³² = 4 294 967 296 different addresses, which is 2² × 2³⁰ bytes = 4 GiB.',
              'Notice that doubling the memory adds just **one** address bit, because each extra bit doubles the number of addresses.'
            ],
            answer: '(a) 12 bits; (b) 34 bits; (c) 4 GiB. This is why computers with 32-bit addresses could not use more than 4 GiB of memory, and why today’s processors use wider addresses.'
          },
          {
            t: 'code',
            title: 'RAM with a decoder',
            code: `def AND(*xs): return int(all(xs))
def NOT(a): return 1 - a

def decoder(addr):                   # address bits, highest first
    k, lines = len(addr), []
    for j in range(2 ** k):
        want = [(j >> (k - 1 - i)) & 1 for i in range(k)]
        lits = [a if w else NOT(a) for a, w in zip(addr, want)]
        lines.append(AND(*lits))     # the minterm for j
    return lines

class RAM:
    def __init__(self, k, width=8):
        self.k, self.width = k, width
        self.words = [[0] * width for _ in range(2 ** k)]
    def access(self, addr, we=0, data=None):
        bits = [(addr >> (self.k - 1 - i)) & 1 for i in range(self.k)]
        lines = decoder(bits)
        for j, line in enumerate(lines):
            if AND(line, we):        # only the selected word loads
                self.words[j] = list(data)
        return [max(AND(line, w[b]) for line, w in zip(lines, self.words))
                for b in range(self.width)]

print('word lines for address 2 = 10:', decoder([1, 0]))
ram = RAM(4)                         # 16 words of 8 bits
for i, ch in enumerate('Hi!'):
    ram.access(i, we=1, data=[int(b) for b in format(ord(ch), '08b')])
out = ''
for i in range(3):
    word = ram.access(i)
    out += chr(int(''.join(str(b) for b in word), 2))
print('read back:', out, '  address 9 holds', ram.access(9))`,
            output: `word lines for address 2 = 10: [0, 0, 1, 0]
read back: Hi!   address 9 holds [0, 0, 0, 0, 0, 0, 0, 0]`,
            explain: [
              '`decoder` builds each word line as an AND of the address bits, with a NOT wherever the line’s own number has a 0. For address 2, with bits 10, only line 2 is 1.',
              'Writing uses `AND(line, we)`: only the word whose line is 1 loads, and only when write-enable is 1. Every other word keeps its contents.',
              'Reading ORs together (line AND bit) over all 16 words, written with `max`, since the OR of 0s and 1s is their largest value. Only the selected word can contribute a 1.',
              'The message is stored as ASCII codes, one byte per address, as in the lesson on text. Address 9 was never written, so it still holds 0s.'
            ]
          },
          {
            t: 'p',
            text: 'Real memory cells are far smaller than our flip-flops. A **static RAM** (SRAM) cell is a pair of cross-coupled inverters, the loop from the start of this lesson, plus two transistors that connect it to the data wires when its word line is 1: six transistors per bit. SRAM is fast and is used for the processor’s **cache**, a small, quick memory close to the ALU.'
          },
          {
            t: 'p',
            text: 'Main memory is **dynamic RAM** (DRAM): each bit is a tiny capacitor holding charge, reached through one transistor, so far more bits fit in the same space. But the charge leaks, so every row must be read and rewritten, **refreshed**, typically at least once every 64 milliseconds. SRAM and DRAM both lose their contents without power (they are **volatile**); flash memory, in phones and solid-state drives, keeps its charge, as you will see in the lesson on computer parts.'
          },
          {
            t: 'note',
            text: 'Common slips: confusing a latch (transparent for the whole time its enable is 1) with a flip-flop (changes only at the clock edge); setting S = R = 1 on an SR latch; forgetting that a counter wraps round from 2ⁿ − 1 to 0; and mixing up the number of address bits k with the number of words 2ᵏ.'
          },
          {
            t: 'p',
            text: 'You now have every ingredient of a computer: an ALU to calculate, registers and RAM to remember, a counter to step through instructions, and a clock to keep it all in time. In the hardware unit you will wire them together into a processor and watch the fetch–decode–execute cycle run, one clock tick at a time.'
          }
        ],
        practice: [
          {
            q: 'An SR latch starts with Q = 1. The inputs (S, R) are (0, 1), (0, 0), (1, 0), (1, 0), (0, 0), (0, 1). Find Q after each step.',
            a: '(0, 1) resets: Q = 0. (0, 0) holds: Q = 0. (1, 0) sets: Q = 1. (1, 0) sets again: Q stays 1. (0, 0) holds: Q = 1. (0, 1) resets: Q = 0.\nSo Q = 0, 0, 1, 1, 1, 0.'
          },
          {
            q: 'A 4-bit counter shows 1101. What does it show after 5 more ticks? And starting from 0000, what does it show after 100 ticks?',
            a: '1101 = 13, and 13 + 5 = 18. The counter wraps round at 16, so it shows 18 − 16 = 2 = 0010.\nAfter 100 ticks from 0 it shows 100 mod 16. Since 100 = 6 × 16 + 4, that is 4 = 0100.'
          },
          {
            q: 'A processor’s critical path is 45 gate delays of 15 ps each, and its flip-flops need 25 ps. What is the fastest safe clock frequency? What would go wrong at 2 GHz?',
            a: 'Period ≥ 45 × 15 + 25 = 675 + 25 = 700 ps. Frequency ≤ 1 ÷ (700 × 10⁻¹² s) ≈ 1.43 × 10⁹ Hz, about 1.43 GHz.\nAt 2 GHz the period is 1 ÷ (2 × 10⁹) s = 500 ps, shorter than 700 ps. The flip-flops would capture values before the slowest results had settled, so wrong values could be stored.'
          },
          {
            q: 'A memory chip has 20 address lines and 8-bit words. (a) How many bytes does it hold? (b) A simple decoder has one AND gate per word line: how many gates, and how many inputs each? (c) Real chips split the address into a 10-bit row and a 10-bit column. How many decoder lines does that need?',
            a: '(a) 2²⁰ = 1 048 576 words of one byte each: 1 048 576 bytes, which is 1 MiB.\n(b) 2²⁰ = 1 048 576 AND gates, each with 20 inputs.\n(c) A row decoder with 2¹⁰ = 1024 lines and a column decoder with 1024 lines: 2048 lines in all, instead of over a million. The cell at the crossing of the selected row and column is the one used.'
          }
        ],
        exercises: [
          {
            task: 'A 4-bit shift register is stored as a list `[q3, q2, q1, q0]`, most significant bit first. Write `tick(reg, bit_in)` that returns the next state: every bit moves one place left, the old q3 drops out, and `bit_in` enters at q0. Starting from `[0, 0, 0, 0]`, feed in the bits 1, 0, 1, 1, 0, 0, and after each tick print the register as 4 digits and its value, in the form `0101 5`.',
            starter: `def tick(reg, bit_in):
    return reg                       # replace: shift left, add bit_in

reg = [0, 0, 0, 0]
for b in [1, 0, 1, 1, 0, 0]:
    reg = tick(reg, b)
    print(''.join(str(x) for x in reg))`,
            hint: 'Shifting left with the new bit at the right end is `reg[1:] + [bit_in]`. The value is `int(\'\'.join(...), 2)`, or the sum of bit × place value.',
            solution: `def tick(reg, bit_in):
    return reg[1:] + [bit_in]

reg = [0, 0, 0, 0]
for b in [1, 0, 1, 1, 0, 0]:
    reg = tick(reg, b)
    text = ''.join(str(x) for x in reg)
    print(text, int(text, 2))`,
            output: `0001 1
0010 2
0101 5
1011 11
0110 6
1100 12`
          },
          {
            task: 'Turn the counter into a **decade counter**, as used in digital clocks: it counts 0 to 9 and then back to 0. After incrementing, use the gate `AND(n[3], n[1])` on the new value n (bits least significant first) to spot 10 = 1010, and if it is 1, load 0000 instead. Print the counter’s value at ticks 0 to 12 on one line, separated by spaces: `0 1 2 3 4 5 6 7 8 9 0 1 2`.',
            starter: `def AND(a, b): return a & b

def half_adder(a, b):
    return a ^ b, a & b

def increment(q):                    # least significant bit first
    out, carry = [], 1
    for bit in q:
        s, carry = half_adder(bit, carry)
        out.append(s)
    return out

q = [0, 0, 0, 0]
values = []
for t in range(13):
    values.append(sum(b << i for i, b in enumerate(q)))
    q = increment(q)                 # add the reset to 0000 here
print(' '.join(str(v) for v in values))`,
            hint: 'After `n = increment(q)`, set `q = [0, 0, 0, 0]` if `AND(n[3], n[1]) == 1`, and `q = n` otherwise. Bits 3 and 1 are both 1 in 1010, and in no number from 0 to 9.',
            solution: `def AND(a, b): return a & b

def half_adder(a, b):
    return a ^ b, a & b

def increment(q):                    # least significant bit first
    out, carry = [], 1
    for bit in q:
        s, carry = half_adder(bit, carry)
        out.append(s)
    return out

q = [0, 0, 0, 0]
values = []
for t in range(13):
    values.append(sum(b << i for i, b in enumerate(q)))
    n = increment(q)
    if AND(n[3], n[1]) == 1:
        q = [0, 0, 0, 0]
    else:
        q = n
print(' '.join(str(v) for v in values))`,
            output: `0 1 2 3 4 5 6 7 8 9 0 1 2`
          },
          {
            task: 'An 8-word memory has 3-bit addresses, and `decoder` is given. Write `write(mem, addr, value)` and `read(mem, addr)` that choose the word **only** through the decoder’s lines (loop over the lines; do not index `mem` with `addr` directly). Store the letters of `LOGIC` at addresses 0 to 4, one character per word. Then print `lines for 3: 00010000` (the decoder lines for address 3, as digits) and `read back: CIGOL` (the words at addresses 4, 3, 2, 1, 0).',
            starter: `def decoder(addr):                   # 3-bit address -> 8 word lines
    bits = [(addr >> 2) & 1, (addr >> 1) & 1, addr & 1]
    return [int(bits == [(j >> 2) & 1, (j >> 1) & 1, j & 1])
            for j in range(8)]

mem = [''] * 8

def write(mem, addr, value):
    pass

def read(mem, addr):
    return ''

for i, ch in enumerate('LOGIC'):
    write(mem, i, ch)
print('lines for 3:', ''.join(str(x) for x in decoder(3)))`,
            hint: 'In `write`, loop `for j, line in enumerate(decoder(addr))` and set `mem[j] = value` when `line == 1`. In `read`, return `mem[j]` for the line that is 1. Then join `read(mem, a)` for a in 4, 3, 2, 1, 0.',
            solution: `def decoder(addr):                   # 3-bit address -> 8 word lines
    bits = [(addr >> 2) & 1, (addr >> 1) & 1, addr & 1]
    return [int(bits == [(j >> 2) & 1, (j >> 1) & 1, j & 1])
            for j in range(8)]

mem = [''] * 8

def write(mem, addr, value):
    for j, line in enumerate(decoder(addr)):
        if line == 1:
            mem[j] = value

def read(mem, addr):
    for j, line in enumerate(decoder(addr)):
        if line == 1:
            return mem[j]

for i, ch in enumerate('LOGIC'):
    write(mem, i, ch)
print('lines for 3:', ''.join(str(x) for x in decoder(3)))
print('read back:', ''.join(read(mem, a) for a in [4, 3, 2, 1, 0]))`,
            output: `lines for 3: 00010000
read back: CIGOL`
          }
        ]
      }
    ]
  }
];
