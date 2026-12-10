import type { ClassUnit } from './types';

// Computer science: how computers represent information.
export const CS_1: ClassUnit[] = [
  {
    id: 'cs-data',
    title: 'How computers represent information',
    summary: 'Turn numbers, text, pictures and sound into bits and back: binary and hexadecimal, binary arithmetic, negative numbers and floating point, character codes, pixels, samples and compression.',
    lessons: [
      {
        id: 'cs-binary',
        title: 'Bits, bytes and binary numbers',
        summary: 'Explain why computers store everything as bits, count in binary, convert between decimal, binary and hexadecimal by hand and in Python, and work out how many bits any collection of things needs.',
        blocks: [
          {
            t: 'p',
            text: 'Every photo on a phone, every message between friends, every game save and every song is stored inside a computer as a long row of 0s and 1s. This unit shows how: here the 0s and 1s stand for whole numbers, in the next lesson they are added, made negative and turned into decimals, and in the third they become letters, pictures and music.'
          },
          {
            t: 'p',
            text: 'Start with a light switch. It has exactly two states, off and on. A **bit** (short for **binary digit**) is the smallest possible piece of information: the answer to one yes-or-no question, written 0 or 1. One bit says very little (light on or off, door open or shut), but bits combine. Two switches side by side have four states: off-off, off-on, on-off and on-on, which we write 00, 01, 10 and 11.'
          },
          {
            t: 'p',
            text: 'Each extra switch **doubles** the number of patterns, because every old pattern can be followed by a 0 or by a 1. Three bits give 8 patterns (000, 001, 010, 011, 100, 101, 110, 111), four give 16, and n bits give 2ⁿ. This is exponential growth (Exponential growth in the Learn tab), which is why a few dozen bits can label an enormous number of things.'
          },
          {
            t: 'table',
            caption: 'Every extra bit doubles the number of different patterns.',
            head: ['bits n', 'patterns 2ⁿ', 'enough to label …'],
            rows: [
              ['1', '2', 'yes or no, on or off'],
              ['2', '4', 'north, east, south, west'],
              ['3', '8', 'the eight points of a compass'],
              ['4', '16', 'one hexadecimal digit (later in this lesson)'],
              ['5', '32', 'the 26 letters A to Z, with 6 spare'],
              ['7', '128', 'the ASCII characters (lesson on text, images and sound)'],
              ['8', '256', 'one **byte**'],
              ['16', '65 536', 'the levels of a CD-quality sound sample'],
              ['24', '16 777 216', 'the colours of one screen pixel'],
              ['32', '4 294 967 296', 'the addresses of the original internet protocol, IPv4']
            ]
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'Counting bit patterns',
            text: [
              'n bits have exactly **2ⁿ** different patterns.',
              'To give N different things a different pattern each, you need the smallest n with 2ⁿ ≥ N. In symbols n = ⌈log₂ N⌉, where ⌈ ⌉ means "round up to a whole number".',
              'Example: 30 students need 5 bits, because 2⁴ = 16 is too few and 2⁵ = 32 is enough.'
            ]
          },
          {
            t: 'p',
            text: '**Why two states and not ten?** A computer is built from billions of tiny electronic switches called **transistors** (see the lesson on logic gates). Each wire carries a voltage, and the circuit only has to decide whether it is high or low. If a wire swings between 0 V and 1 V and we used ten levels, neighbouring digits would be just 0.1 V apart, and a little electrical noise could turn a 6 into a 7. With two levels, roughly anything below 0.5 V reads as 0 and anything above as 1, so it takes enormous noise to flip a bit.'
          },
          {
            t: 'p',
            text: 'Two states are also easy to store: a magnetic patch on a hard disk points one way or the other, a flash memory cell holds a trapped charge or not, the surface of a DVD has microscopic pits and flat areas. And two values match the true and false of logic, so the same circuits can both calculate and decide (see the lesson on Boolean logic).'
          },
          {
            t: 'p',
            text: 'Bits are usually handled in groups of 8, called a **byte**. One byte has 2⁸ = 256 patterns, from 00000000 to 11111111: enough for one character of English text or the brightness of one colour in one pixel. Half a byte, 4 bits, is a **nibble**. Sizes are counted in bytes: a kilobyte (kB) is 1000 bytes, a megabyte (MB) 10⁶, a gigabyte (GB) 10⁹ and a terabyte (TB) 10¹².'
          },
          {
            t: 'p',
            text: 'Because memory chips come in powers of 2, computers also use the **kibibyte** KiB = 2¹⁰ = 1024 bytes, the mebibyte MiB = 2²⁰ and the gibibyte GiB = 2³⁰ bytes. The gap grows from 2.4% at kilo to 7.4% at giga, which is why a "1 TB" drive shows up as about 931 GiB (10¹² ÷ 2³⁰ ≈ 931.3).'
          },
          {
            t: 'p',
            text: 'To store numbers as bits we must write them with only two digits. The idea is ordinary place value (Place value and decimals in the Learn tab): in 4072 each place is worth ten times the place to its right.'
          },
          { t: 'visual', v: { kind: 'placevalue', number: '4072' } },
          {
            t: 'p',
            text: 'So 4072 = 4 × 10³ + 0 × 10² + 7 × 10¹ + 2 × 10⁰. The 0 holds the hundreds place open, so 4072 is not 472. There are ten digits, 0 to 9, because the **base** is 10 (probably because we have ten fingers). **Binary** works the same way with base 2: only two digits, 0 and 1, and each place is worth twice the place to its right: 1, 2, 4, 8, 16, 32, 64, 128, …'
          },
          {
            t: 'table',
            caption: 'The byte 10110101 has 1s in the 128, 32, 16, 4 and 1 places, so it means 128 + 32 + 16 + 4 + 1 = 181.',
            head: ['2⁷', '2⁶', '2⁵', '2⁴', '2³', '2²', '2¹', '2⁰'],
            rows: [
              ['128', '64', '32', '16', '8', '4', '2', '1'],
              ['**1**', '0', '**1**', '**1**', '0', '**1**', '0', '**1**']
            ]
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Positional number systems',
            text: [
              'In **base b** (a whole number b ≥ 2) a number is written with digits from 0 to b − 1. The digit string dₖ…d₂d₁d₀ means `dₖ × bᵏ + … + d₂ × b² + d₁ × b + d₀`.',
              'Base 10 is **decimal**, base 2 **binary**, base 16 **hexadecimal** and base 8 **octal**. If the base could be unclear we write it as a subscript: 1011₂ = 11₁₀. Python writes `0b1011`, `0o13` and `0xB` for this number.',
              'The rightmost digit is the **least significant** (it is worth least) and the leftmost the **most significant**. In binary these are the least and most significant bits, the **LSB** and **MSB**.'
            ]
          },
          {
            t: 'p',
            text: '**Counting in binary** works like the distance counter (odometer) in a car, but each wheel carries only the digits 0 and 1. Add 1 to the rightmost wheel. If it was already 1 it rolls back to 0 and **carries** 1 into the next place, which may roll over in turn. So after 0111 (seven) all three 1s roll over and the carry lands in the eights place: 1000 (eight).'
          },
          {
            t: 'table',
            caption: 'The numbers 0 to 15 in decimal, 4-bit binary and hexadecimal.',
            head: ['decimal', 'binary', 'hex', 'decimal', 'binary', 'hex'],
            rows: [
              ['0', '0000', '0', '8', '1000', '8'],
              ['1', '0001', '1', '9', '1001', '9'],
              ['2', '0010', '2', '10', '1010', 'A'],
              ['3', '0011', '3', '11', '1011', 'B'],
              ['4', '0100', '4', '12', '1100', 'C'],
              ['5', '0101', '5', '13', '1101', 'D'],
              ['6', '0110', '6', '14', '1110', 'E'],
              ['7', '0111', '7', '15', '1111', 'F']
            ]
          },
          {
            t: 'code',
            title: 'A binary odometer',
            code: `def increment(bits):
    # bits is a list like [0, 1, 1, 1]; the last item is the 1s place
    bits = bits[:]                  # work on a copy
    i = len(bits) - 1
    while i >= 0 and bits[i] == 1:  # a 1 rolls over to 0 ...
        bits[i] = 0
        i -= 1                      # ... and carries one place left
    if i >= 0:
        bits[i] = 1                 # the carry stops at the first 0
    return bits

b = [0, 0, 0, 0]
for n in range(18):
    print(f'{n:2d}: ' + ''.join(str(x) for x in b))
    b = increment(b)`,
            output: ` 0: 0000
 1: 0001
 2: 0010
 3: 0011
 4: 0100
 5: 0101
 6: 0110
 7: 0111
 8: 1000
 9: 1001
10: 1010
11: 1011
12: 1100
13: 1101
14: 1110
15: 1111
16: 0000
17: 0001`,
            explain: [
              'The list holds one bit per wheel, most significant first. `increment` walks from the right: each 1 rolls over to 0 and passes the carry left; the first 0 becomes 1 and the carry stops.',
              'At 7 → 8, 0111 becomes 1000: three roll-overs in one step. Every power of 2 is 1 followed by zeros, as every power of 10 is in decimal.',
              'After 15 = 1111 the counter shows 0000 again: the carry fell off the left end because there are only four wheels. This is **overflow**, and it is the subject of the next lesson.'
            ]
          },
          {
            t: 'p',
            text: '**From binary to decimal** there are two good methods. The first is the place-value table above: add up the place values that have a 1. The second needs no table of powers and reads the bits from left to right: start with 0, and for each bit **double what you have and add the bit**. This is **Horner’s method**, and it is how Python’s `int(s, 2)` works.'
          },
          {
            t: 'example',
            title: 'Binary to decimal, two ways',
            question: 'Convert the byte 10110101₂ to decimal using place values, then using doubling.',
            steps: [
              'Place values: the 1s sit in the 2⁷, 2⁵, 2⁴, 2² and 2⁰ places, so the value is 128 + 32 + 16 + 4 + 1 = 181.',
              'Doubling: start with 0. The bits in order are 1, 0, 1, 1, 0, 1, 0, 1.',
              '0 × 2 + 1 = 1, then 1 × 2 + 0 = 2, then 2 × 2 + 1 = 5, then 5 × 2 + 1 = 11.',
              '11 × 2 + 0 = 22, then 22 × 2 + 1 = 45, then 45 × 2 + 0 = 90, then 90 × 2 + 1 = 181.',
              'Why doubling works: the first bit is doubled once for each of the 7 bits after it, so it ends up worth 2⁷; the second bit is doubled 6 times, and so on, which is exactly the place-value sum.'
            ],
            answer: '10110101₂ = 181₁₀ by both methods.'
          },
          {
            t: 'p',
            text: '**From decimal to binary**, the reliable method is **repeated division by 2**. Divide by 2 and write down the remainder, 0 or 1; divide the quotient by 2 again; continue until the quotient is 0. The remainders, read from the **last to the first**, are the bits.'
          },
          {
            t: 'p',
            text: 'Why it works: any whole number can be written n = 2q + r with r = 0 or 1. The remainder r is the last bit (n is even exactly when its last bit is 0, because every other place value is even), and the quotient q is the number formed by all the other bits. So each division peels off one bit from the right, and the bits come out in reverse order.'
          },
          {
            t: 'example',
            title: 'Decimal to binary by repeated division',
            question: 'Convert 181 to binary by repeated division, and check by subtracting powers of 2.',
            steps: [
              '181 ÷ 2 = 90 remainder 1, so the last bit is 1.',
              '90 ÷ 2 = 45 r 0; 45 ÷ 2 = 22 r 1; 22 ÷ 2 = 11 r 0.',
              '11 ÷ 2 = 5 r 1; 5 ÷ 2 = 2 r 1; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1. The quotient is 0, so stop.',
              'The remainders in order were 1, 0, 1, 0, 1, 1, 0, 1. Read from last to first: 10110101.',
              'Check by taking away the largest power of 2 that fits each time: 181 − 128 = 53, 53 − 32 = 21, 21 − 16 = 5, 5 − 4 = 1, 1 − 1 = 0. The powers used were 128, 32, 16, 4 and 1, which put 1s in exactly the places of 10110101.'
            ],
            answer: '181 = 10110101₂, which matches the previous example.'
          },
          {
            t: 'code',
            title: 'Converting both ways, from scratch',
            code: `def to_binary(n):
    if n == 0:
        return '0'
    digits = ''
    while n > 0:
        n, r = divmod(n, 2)       # n = 2q + r
        digits = str(r) + digits  # remainders come out right to left
    return digits

def from_binary(s):
    value = 0
    for ch in s:
        value = 2 * value + int(ch)   # double, then add the bit
    return value

for n in [5, 13, 181, 2026]:
    s = to_binary(n)
    print(f'{n:5d} -> {s:>12} -> {from_binary(s)}')

print('Python agrees:', bin(181), int('10110101', 2))
ok = all(from_binary(to_binary(n)) == n for n in range(5000))
print('round trip works for 0 to 4999:', ok)`,
            output: `    5 ->          101 -> 5
   13 ->         1101 -> 13
  181 ->     10110101 -> 181
 2026 ->  11111101010 -> 2026
Python agrees: 0b10110101 181
round trip works for 0 to 4999: True`,
            explain: [
              '`divmod(n, 2)` returns the quotient and the remainder together, so each pass of the loop is one line of the division method. Putting the new remainder on the **left** of the string reverses the order, as reading from last to first does by hand.',
              '`from_binary` is Horner’s method: one doubling and one addition per bit.',
              'Python’s own `bin` and `int(s, 2)` give the same answers. The last line tests the pair of functions on 5000 numbers at once, a habit worth copying: check your code against a trusted answer on many cases.'
            ]
          },
          {
            t: 'check',
            q: 'Without converting it, is 10110110₂ even or odd? And what happens to a binary number when you write an extra 0 on its right-hand end?',
            a: 'It is even: the last bit (the 1s place) is 0, and every other place value is even. Writing a 0 on the end moves every bit one place left, so each is worth twice as much: the number doubles, just as writing a 0 on the end of a decimal number multiplies it by 10.'
          },
          {
            t: 'p',
            text: 'Long binary strings are hard for people to read: is 1111011101011010 fifteen digits or sixteen? **Hexadecimal** (hex, base 16) is the shorthand programmers use. It needs sixteen digits, so after 0 to 9 it borrows letters: A = 10, B = 11, C = 12, D = 13, E = 14 and F = 15. Because 16 = 2⁴, each hex digit stands for **exactly four bits**, so converting is only grouping: split the bits into fours starting **from the right**, and replace each group by its hex digit.'
          },
          {
            t: 'example',
            title: 'Binary and hexadecimal',
            question: 'Convert 1111011101011010₂ to hex and to decimal. Then convert 3F7₁₆ to binary and decimal.',
            steps: [
              'Group in fours from the right: 1111 0111 0101 1010.',
              'Replace each group using the table of 0 to 15: 1111 = F, 0111 = 7, 0101 = 5, 1010 = A. So the number is F75A₁₆.',
              'Decimal, using the place values 16³ = 4096, 16² = 256, 16 and 1: 15 × 4096 + 7 × 256 + 5 × 16 + 10 = 61 440 + 1792 + 80 + 10 = 63 322.',
              'Going back the other way, each hex digit becomes four bits: 3 = 0011, F = 1111, 7 = 0111. So 3F7₁₆ = 0011 1111 0111₂ = 1111110111₂ without the leading zeros.',
              '3F7₁₆ in decimal: 3 × 256 + 15 × 16 + 7 = 768 + 240 + 7 = 1015.'
            ],
            answer: 'F75A₁₆ = 63 322 and 3F7₁₆ = 1111110111₂ = 1015.'
          },
          {
            t: 'p',
            text: 'Hex is everywhere once you look: colour codes such as #FF8800 (one byte each for red, green and blue; see the lesson on text, images and sound), memory addresses and Unicode character numbers such as U+00E9. **Octal** (base 8) groups bits in threes and survives in file permissions on Unix-like systems: 755₈ = 111 101 101₂ (see the lesson on operating systems).'
          },
          {
            t: 'code',
            title: 'Any base, and hex by grouping',
            code: `DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

def to_base(n, b):
    if n == 0:
        return '0'
    out = ''
    while n > 0:
        n, r = divmod(n, b)
        out = DIGITS[r] + out     # digit r of base b
    return out

def bits_to_hex(bits):
    bits = bits.zfill((len(bits) + 3) // 4 * 4)  # pad to a multiple of 4
    groups = [bits[i:i + 4] for i in range(0, len(bits), 4)]
    return ''.join(DIGITS[int(g, 2)] for g in groups), groups

for b in [2, 8, 10, 16]:
    print(f'255 in base {b:2d}: {to_base(255, b)}')
h, groups = bits_to_hex('1111011101011010')
print(' '.join(groups), '->', h)
print(f'{63322:X} {63322:o} {63322:016b}')
print(0xF75A, int('3F7', 16), 0o755)`,
            output: `255 in base  2: 11111111
255 in base  8: 377
255 in base 10: 255
255 in base 16: FF
1111 0111 0101 1010 -> F75A
F75A 173532 1111011101011010
63322 1015 493`,
            explain: [
              '`to_base` is the division method with any base: the remainders run from 0 to b − 1, and `DIGITS[r]` turns a remainder like 15 into the digit F. 255, the largest byte, is FF in hex.',
              '`bits_to_hex` pads with zeros on the left (which never changes the value) to a multiple of 4 bits, then converts each nibble. The padding makes the grouping start from the right.',
              'Python has all of this built in: the format codes `X`, `o` and `016b` (binary, padded to 16 places), and literals such as `0xF75A` and `0o755`.'
            ]
          },
          {
            t: 'p',
            text: 'Now a deeper question: how many digits does a number need? A number n ≥ 1 has exactly k digits in base b when bᵏ⁻¹ ≤ n < bᵏ: three-digit decimal numbers run from 100 = 10² up to 999, just below 10³. Taking logarithms to base b, k − 1 ≤ log_b n < k, so **k = ⌊log_b n⌋ + 1**, where ⌊ ⌋ means round down (Exponentials and logarithms in the Learn tab). For binary, Python calls this number `n.bit_length()`.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Bits needed to write n in binary',
              xlabel: 'n',
              ylabel: 'number of bits',
              series: [
                {
                  kind: 'scatter',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128],
                  y: [1, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
                  label: 'bits needed for n'
                },
                {
                  kind: 'line',
                  x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92, 96, 100, 104, 108, 112, 116, 120, 124, 128],
                  y: [1, 2, 2.585, 3, 3.322, 3.585, 3.807, 4, 4.17, 4.322, 4.459, 4.585, 4.7, 4.807, 4.907, 5, 5.322, 5.585, 5.807, 6, 6.17, 6.322, 6.459, 6.585, 6.7, 6.807, 6.907, 7, 7.088, 7.17, 7.248, 7.322, 7.392, 7.459, 7.524, 7.585, 7.644, 7.7, 7.755, 7.807, 7.858, 7.907, 7.954, 8],
                  label: 'log₂ n + 1',
                  dashed: true
                }
              ],
              marks: [
                { x: 8, y: 4, label: '8 = 1000₂' },
                { x: 16, y: 5, label: '16 = 10000₂' },
                { x: 64, y: 7, label: '64' },
                { x: 128, y: 8, label: '128' }
              ]
            }
          },
          {
            t: 'p',
            text: 'In the chart, the bit count jumps by one at each power of 2 and stays flat until the next, always between log₂ n and log₂ n + 1. Since log₂ n = log₂ 10 × log₁₀ n ≈ 3.32 log₁₀ n, binary needs about 3.32 times as many digits as decimal: a six-digit decimal number needs about 20 bits.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Every whole number has exactly one representation in base b',
            text: [
              'For every whole number n ≥ 1 and base b ≥ 2 there is exactly one string of digits 0 to b − 1, not starting with 0, whose value is n.',
              'The largest number with k binary digits is 11…1₂ = 1 + 2 + 4 + … + 2ᵏ⁻¹ = 2ᵏ − 1: one less than the next place value.'
            ]
          },
          {
            t: 'p',
            text: 'Why. **Existence**: repeated division always stops, because the quotient shrinks every time, and it produces digits whose value is n. **Uniqueness**: if two digit strings had the same value n, their last digits would both equal the remainder of n ÷ b; remove that digit (subtract it, divide by b) and repeat, so every digit agrees. The second line says all the places below a given place add up to less than that one place, so place value can never be confused. To see it, let S = 1 + 2 + … + 2ᵏ⁻¹; then 2S = 2 + 4 + … + 2ᵏ, and 2S − S = 2ᵏ − 1.'
          },
          {
            t: 'p',
            text: 'Bits also **measure information**, an idea due to Claude Shannon in 1948: choosing one of N equally likely possibilities gives log₂ N bits. A random letter from A to Z carries log₂ 26 ≈ 4.70 bits. One letter alone still needs 5 whole bits, but packed together letters get close to 4.70 each: ten letters have 26¹⁰ possibilities, which fit in 48 bits rather than 50, since 2⁴⁷ < 26¹⁰ < 2⁴⁸. This gap between information and storage is what compression exploits (see the lesson on text, images and sound).'
          },
          {
            t: 'note',
            text: 'Common slips: reading place values from the wrong end (the rightmost bit is worth 1); dropping a 0 that holds a place (101₂ = 5 but 11₂ = 3); reading 10₂ as ten (it is two); grouping bits into fours from the **left** when converting to hex (group from the right, or pad on the left first); and mixing up kB (1000 bytes) with KiB (1024 bytes).'
          },
          {
            t: 'p',
            text: 'Next, in the lesson on binary arithmetic, the computer calculates with these patterns: what happens when a number is too big for its bits, how negative numbers are stored, and why 0.1 + 0.2 is not exactly 0.3.'
          }
        ],
        practice: [
          {
            q: 'Convert 1101101₂ to decimal, and 200 to binary. Check each answer by converting it back.',
            a: 'Place values for 1101101₂ (7 bits): 64 + 32 + 0 + 8 + 4 + 0 + 1 = 109. Check by doubling: 1, 3, 6, 13, 27, 54, 109 ✓. For 200 by repeated division: 200 ÷ 2 = 100 r 0, 100 ÷ 2 = 50 r 0, 50 ÷ 2 = 25 r 0, 25 ÷ 2 = 12 r 1, 12 ÷ 2 = 6 r 0, 6 ÷ 2 = 3 r 0, 3 ÷ 2 = 1 r 1, 1 ÷ 2 = 0 r 1. Reading the remainders from last to first gives 11001000₂. Check: 128 + 64 + 8 = 200 ✓.'
          },
          {
            q: 'Convert C8₁₆ to binary and decimal. Then convert 111110100₂ to hexadecimal.',
            a: 'Each hex digit becomes four bits: C = 1100 and 8 = 1000, so C8₁₆ = 11001000₂. In decimal, 12 × 16 + 8 = 200 (the same number as in the first problem). For 111110100₂, group in fours from the right: 1 1111 0100, then pad: 0001 1111 0100 = 1F4₁₆. Check: 1 × 256 + 15 × 16 + 4 = 500, and 256 + 128 + 64 + 32 + 16 + 4 = 500 ✓.'
          },
          {
            q: 'A science project gives every sensor in a network its own ID. How many bits are needed for 1 000 000 sensors? How many decimal digits? Compare the two answers with log₂ 10.',
            a: 'We need the smallest n with 2ⁿ ≥ 1 000 000. 2¹⁰ = 1024, so 2²⁰ = 1024² = 1 048 576 ≥ 1 000 000, while 2¹⁹ = 524 288 is too few. So 20 bits. In decimal, the six-digit numbers 000000 to 999999 give exactly 10⁶ IDs, so 6 digits. The ratio 20 ÷ 6 ≈ 3.33 is close to log₂ 10 ≈ 3.32, as the section on counting digits predicts.'
          },
          {
            q: 'Explain why the largest number with n bits is 2ⁿ − 1, and what you get when you add 1 to it.',
            a: 'The largest n-bit number is all 1s: 1 + 2 + 4 + … + 2ⁿ⁻¹. Call this S. Doubling every term gives 2S = 2 + 4 + … + 2ⁿ, and subtracting S leaves 2S − S = 2ⁿ − 1, so S = 2ⁿ − 1. Adding 1 to 11…1 makes every 1 roll over to 0 with a carry, so the answer is 1 followed by n zeros, 100…0₂ = 2ⁿ. It needs n + 1 bits: with only n bits the carry is lost and the result is 0, which is overflow.'
          }
        ],
        exercises: [
          {
            task: 'Write `to_base(n, b)` that returns the digits of n in base b as a string (use the digits `0123456789ABCDEF`, and repeated division). Then print 2026 in bases 2, 8 and 16, one per line, exactly like `2026 in base 2 = 11111101010`.',
            starter: `DIGITS = '0123456789ABCDEF'

def to_base(n, b):
    # Divide by b again and again; the remainders are the digits.
    return ''

for b in [2, 8, 16]:
    print(f'2026 in base {b} = {to_base(2026, b)}')`,
            hint: 'Use `n, r = divmod(n, b)` in a `while n > 0` loop, and put `DIGITS[r]` on the left of the string you are building each time.',
            solution: `DIGITS = '0123456789ABCDEF'

def to_base(n, b):
    if n == 0:
        return '0'
    out = ''
    while n > 0:
        n, r = divmod(n, b)
        out = DIGITS[r] + out
    return out

for b in [2, 8, 16]:
    print(f'2026 in base {b} = {to_base(2026, b)}')`,
            output: `2026 in base 2 = 11111101010
2026 in base 8 = 3752
2026 in base 16 = 7EA`
          },
          {
            task: 'Write `bits_needed(N)`: the smallest n with 2ⁿ ≥ N, found by doubling (no logarithms, which can round badly). Print it for N = 2, 26, 30, 256, 257 and 1000000, one per line, exactly like `bits_needed(26) = 5`.',
            starter: `def bits_needed(N):
    n = 0
    # Keep adding a bit while 2**n is still too small.
    return n

for N in [2, 26, 30, 256, 257, 1000000]:
    print(f'bits_needed({N}) = {bits_needed(N)}')`,
            hint: 'Keep a count n and a value `patterns = 1`. While `patterns < N`, double `patterns` and add 1 to n. Note that 256 needs 8 bits but 257 needs 9.',
            solution: `def bits_needed(N):
    n = 0
    patterns = 1
    while patterns < N:
        patterns *= 2
        n += 1
    return n

for N in [2, 26, 30, 256, 257, 1000000]:
    print(f'bits_needed({N}) = {bits_needed(N)}')`,
            output: `bits_needed(2) = 1
bits_needed(26) = 5
bits_needed(30) = 5
bits_needed(256) = 8
bits_needed(257) = 9
bits_needed(1000000) = 20`
          },
          {
            task: 'Write `hex_to_bits(h)` that turns a hex string into binary, with each hex digit as a group of exactly four bits and a space between groups. Print it for `B5`, `F75A` and `3F7`, exactly like `B5 -> 1011 0101`.',
            starter: `def hex_to_bits(h):
    groups = []
    for ch in h:
        value = int(ch, 16)      # 0 to 15
        groups.append('????')    # replace with 4 bits
    return ' '.join(groups)

for h in ['B5', 'F75A', '3F7']:
    print(f'{h} -> {hex_to_bits(h)}')`,
            hint: '`format(value, \'04b\')` writes a number in binary padded to 4 places, so 5 becomes `0101`.',
            solution: `def hex_to_bits(h):
    groups = []
    for ch in h:
        value = int(ch, 16)
        groups.append(format(value, '04b'))
    return ' '.join(groups)

for h in ['B5', 'F75A', '3F7']:
    print(f'{h} -> {hex_to_bits(h)}')`,
            output: `B5 -> 1011 0101
F75A -> 1111 0111 0101 1010
3F7 -> 0011 1111 0111`
          }
        ]
      },
      {
        id: 'cs-binary-arithmetic',
        title: 'Binary arithmetic, negative numbers and floating point',
        summary: 'Add binary numbers with carries, spot overflow, store negative numbers in two’s complement, multiply and divide by 2 with shifts, and explain how floating point stores decimals and why 0.1 + 0.2 ≠ 0.3 on a computer.',
        blocks: [
          {
            t: 'p',
            text: 'In the lesson on bits and binary numbers you turned whole numbers into bits. Now we calculate with them. Everything a computer works out comes down to a few operations on bit patterns, and the most basic is **addition**: the column addition you learnt at primary school, only easier, because there are just two digits.'
          },
          {
            t: 'p',
            text: 'The facts for one column are 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and 1 + 1 = 2 = 10₂: write 0 and **carry** 1 into the next column. With a carry coming in from the right, a column can also hold 1 + 1 + 1 = 3 = 11₂: write 1 and carry 1.'
          },
          {
            t: 'table',
            caption: 'Adding one column. In the lesson on adders and the ALU you will build exactly this table from logic gates (a full adder).',
            head: ['a', 'b', 'carry in', 'total', 'write', 'carry out'],
            rows: [
              ['0', '0', '0', '0', '0', '0'],
              ['0', '0', '1', '1', '1', '0'],
              ['0', '1', '0', '1', '1', '0'],
              ['0', '1', '1', '2', '0', '1'],
              ['1', '0', '0', '1', '1', '0'],
              ['1', '0', '1', '2', '0', '1'],
              ['1', '1', '0', '2', '0', '1'],
              ['1', '1', '1', '3', '1', '1']
            ]
          },
          {
            t: 'example',
            title: 'Adding two bytes',
            question: 'Add 01011011₂ + 00110110₂ column by column, and check in decimal.',
            steps: [
              'Work from the right. Column 1 (the 1s): 1 + 0 = 1, write 1. Column 2: 1 + 1 = 10₂, write 0, carry 1.',
              'Column 3: 0 + 1 + 1 (the carry) = 10₂, write 0, carry 1. Column 4: 1 + 0 + 1 = 10₂, write 0, carry 1. Column 5: 1 + 1 + 1 = 11₂, write 1, carry 1.',
              'Columns 6 and 7 each hold one 1 plus the carry: write 0, carry 1. Column 8: 0 + 0 + 1 = 1, write 1, no carry.',
              'Reading the written bits from left to right: 10010001₂ = 128 + 16 + 1 = 145.',
              'Check: 01011011₂ = 64 + 16 + 8 + 2 + 1 = 91 and 00110110₂ = 32 + 16 + 4 + 2 = 54, and 91 + 54 = 145 ✓'
            ],
            answer: '01011011₂ + 00110110₂ = 10010001₂, that is 91 + 54 = 145.'
          },
          {
            t: 'code',
            title: 'Column addition, as a machine does it',
            code: `def add_bits(a, b):
    # a and b are bit strings of the same length, e.g. '01011011'
    result = ''
    carry = 0
    for i in range(len(a) - 1, -1, -1):        # rightmost column first
        total = int(a[i]) + int(b[i]) + carry  # 0, 1, 2 or 3
        result = str(total % 2) + result       # the bit to write
        carry = total // 2                     # the bit to carry
    return result, carry

for x, y in [(91, 54), (200, 100), (255, 1)]:
    a, b = format(x, '08b'), format(y, '08b')
    r, c = add_bits(a, b)
    print(f'{a} + {b} = {r} carry {c}: {x} + {y} -> {int(r, 2)}')`,
            output: `01011011 + 00110110 = 10010001 carry 0: 91 + 54 -> 145
11001000 + 01100100 = 00101100 carry 1: 200 + 100 -> 44
11111111 + 00000001 = 00000000 carry 1: 255 + 1 -> 0`,
            explain: [
              'Each pass of the loop is one column of the table above: `total % 2` is the bit to write and `total // 2` is the carry into the next column.',
              '91 + 54 gives 145 as in the worked example. But 200 + 100 gives 44 and 255 + 1 gives 0, each with a carry out of the top column that has nowhere to go.'
            ]
          },
          {
            t: 'p',
            text: 'Those last two lines show the key fact of computer arithmetic. Numbers live in **fixed-width** storage: a **register**, a small store inside the processor (see the lesson on the CPU), holds exactly 8, 16, 32 or 64 bits. The true sum 200 + 100 = 300 = 100101100₂ needs nine bits; an 8-bit register keeps the lowest eight, 00101100₂ = 44 = 300 − 256.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Fixed-width arithmetic and overflow',
            text: [
              'An n-bit **unsigned** number holds the values 0 to 2ⁿ − 1.',
              'Hardware addition keeps only the lowest n bits of the answer, so it really computes (a + b) mod 2ⁿ: the remainder after dividing by 2ⁿ.',
              '**Overflow** means the true result is outside the range that can be stored. For unsigned addition it happens exactly when a carry comes out of the top column.'
            ]
          },
          {
            t: 'p',
            text: 'This wrap-around is like a clock: 10 o’clock plus 5 hours is 3 o’clock, arithmetic mod 12. It has real effects. Many systems count time as a signed 32-bit number of seconds since 1 January 1970; the largest, 2³¹ − 1 = 2 147 483 647, is reached at 03:14:07 UTC on 19 January 2038, and one second later the count wraps round to 1901. Modern systems use 64 bits. Python’s own whole numbers never overflow, so here we imitate fixed width with `% 2**n`.'
          },
          {
            t: 'p',
            text: '**Negative numbers.** A row of bits has no minus sign, so how can it store −45? The first idea, **sign and magnitude**, uses the leftmost bit as the sign (0 for +, 1 for −) and the other 7 bits for the size. It has two problems: there are two zeros (00000000 and 10000000), and the adder above gives nonsense: 1 + (−1) = 00000001 + 10000001 = 10000010, which would read as −2.'
          },
          {
            t: 'p',
            text: '**Two’s complement** fixes both with one twist: in an n-bit number, the leftmost place is worth **−2ⁿ⁻¹** instead of +2ⁿ⁻¹. For a byte the place values become −128, 64, 32, 16, 8, 4, 2, 1. So 11010011₂ = −128 + 64 + 16 + 2 + 1 = −45, and 11111111₂ = −128 + 127 = −1.'
          },
          {
            t: 'table',
            caption: 'The same 8 bits read two ways. Patterns with a leading 1 mean 256 less in two’s complement.',
            head: ['bits', 'as unsigned', 'as two’s complement'],
            rows: [
              ['00000000', '0', '0'],
              ['00000001', '1', '1'],
              ['00101101', '45', '45'],
              ['01111111', '127', '127 (the largest)'],
              ['10000000', '128', '−128 (the smallest)'],
              ['10000001', '129', '−127'],
              ['11010011', '211', '−45'],
              ['11111111', '255', '−1']
            ]
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Two’s complement (n bits)',
            text: [
              'The leftmost bit has place value −2ⁿ⁻¹ and the others their usual values, so the range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1: for 8 bits, −128 to 127. There is only one zero.',
              'The leftmost bit is 1 exactly for negative numbers, so it still tells you the sign.',
              '**To negate** a number: invert every bit (0 ↔ 1), then add 1.',
              'As a bit pattern, −x is stored exactly like the unsigned number 2ⁿ − x.'
            ]
          },
          {
            t: 'p',
            text: 'Why the negating rule works: inverting every bit of x gives a pattern x̄ with x + x̄ = 11111111₂, which is −1 in two’s complement. So x̄ = −1 − x, and x̄ + 1 = −x. Why subtraction works with the ordinary adder: −x is stored as 2ⁿ − x, so the adder computes a + 2ⁿ − x, and dropping the carry (working mod 2ⁿ) removes the 2ⁿ, leaving a − x. **One adder circuit serves both signed and unsigned numbers**; only the reading of the answer differs. That is why every modern processor uses two’s complement.'
          },
          {
            t: 'example',
            title: 'Subtracting by adding',
            question: 'Work out 100 − 45 in 8-bit two’s complement, using only inverting and adding.',
            steps: [
              '45 = 00101101₂. Invert every bit: 11010010₂. Add 1: 11010011₂. Check: −128 + 64 + 16 + 2 + 1 = −45 ✓',
              '100 = 01100100₂.',
              'Add: 01100100₂ + 11010011₂ = 100110111₂, nine bits (in decimal, 100 + 211 = 311 = 256 + 55).',
              'Drop the carry out of the top column (for signed numbers it is not an error): 00110111₂ = 32 + 16 + 4 + 2 + 1 = 55.'
            ],
            answer: '100 − 45 = 55, computed as 100 + (−45) with the same adder used for unsigned numbers.'
          },
          {
            t: 'p',
            text: 'Signed overflow happens when the true answer is outside −128 to 127. For example 100 + 50 = 150 gives 10010110₂, which reads as −106. The test: **adding two numbers of the same sign and getting the opposite sign means overflow**, while adding numbers of opposite signs can never overflow. To widen a two’s complement number, say from 8 to 16 bits, copy the sign bit into the new places (**sign extension**): −45 becomes 11111111 11010011₂.'
          },
          {
            t: 'code',
            title: 'Two’s complement, encoded and decoded',
            code: `def to_twos(x, n=8):
    return format(x % 2**n, f'0{n}b')   # -x is stored as 2**n - x

def from_twos(bits):
    value = int(bits, 2)
    if bits[0] == '1':                  # top bit worth -2**(n-1),
        value -= 2**len(bits)           # i.e. 2**n less than unsigned
    return value

def negate8(bits):
    flipped = ''.join('1' if c == '0' else '0' for c in bits)
    return to_twos(from_twos(flipped) + 1)   # invert, then add 1

for x in [45, -45, 127, -128, -1]:
    b = to_twos(x)
    print(f'{x:5d} -> {b}  negated: {negate8(b)} = {from_twos(negate8(b))}')

def add8(x, y):
    r = from_twos(to_twos(x + y))       # keep only the low 8 bits
    return r, r != x + y                # (answer, overflow?)

for x, y in [(100, -45), (100, 50), (-100, -50)]:
    print(f'{x} + {y} -> {add8(x, y)}')`,
            output: `   45 -> 00101101  negated: 11010011 = -45
  -45 -> 11010011  negated: 00101101 = 45
  127 -> 01111111  negated: 10000001 = -127
 -128 -> 10000000  negated: 10000000 = -128
   -1 -> 11111111  negated: 00000001 = 1
100 + -45 -> (55, False)
100 + 50 -> (-106, True)
-100 + -50 -> (106, True)`,
            explain: [
              '`x % 2**n` turns −45 into 256 − 45 = 211, whose bits are the two’s complement pattern; `from_twos` subtracts 2ⁿ again when the top bit is 1.',
              '`negate8` is invert-then-add-1. Negating −128 gives −128 again, because +128 does not fit in 8 bits: the range has one more negative number than positive.',
              '`add8` imitates an 8-bit register. 100 + 50 wraps to −106 and −100 + (−50) to 106: two numbers of the same sign gave the opposite sign, so the overflow flag is True.'
            ]
          },
          {
            t: 'check',
            q: 'In 8-bit two’s complement, which number is 10000001₂? What happens to 01111111₂ when you add 1?',
            a: '10000001₂ = −128 + 1 = −127. Adding 1 to 01111111₂ (127, the largest value) gives 10000000₂, which is −128: the count wraps from the largest number to the smallest. This is signed overflow (two positives gave a negative).'
          },
          {
            t: 'p',
            text: '**Shifts.** Writing a 0 on the right of a binary number doubles it. In a register this is a **left shift**: every bit moves one place left, a 0 comes in on the right and the leftmost bit falls off. Shifting left by k places multiplies by 2ᵏ (if nothing important falls off). A **right shift** drops the last bit, the remainder, so it divides by 2 and rounds down. Python writes `x << k` and `x >> k`.'
          },
          {
            t: 'p',
            text: 'For two’s complement the right shift must copy the sign bit into the empty place on the left (an **arithmetic shift**) so that negative numbers stay negative: 11111001₂ (−7) becomes 11111100₂ (−4), since −3.5 rounds down to −4. A **logical shift** fills with 0 and is used for unsigned numbers.'
          },
          {
            t: 'p',
            text: 'Shifts and additions are enough to **multiply**. Long multiplication is easy in binary because each digit of the multiplier is 0 or 1: for every 1 in b, add a copy of a shifted into that place. Compilers use the same trick, turning x × 10 into (x << 3) + (x << 1).'
          },
          {
            t: 'example',
            title: 'Multiplying by shifting and adding',
            question: 'Multiply 1101₂ × 1011₂ (13 × 11) by shift-and-add.',
            steps: [
              'The multiplier 1011₂ has 1s in places 0, 1 and 3 (worth 1, 2 and 8).',
              'Place 0: a copy of 1101₂ = 13. Place 1: 1101₂ shifted left once, 11010₂ = 26. Place 3: shifted three times, 1101000₂ = 104.',
              'Add them: 1101₂ + 11010₂ = 100111₂ (39), then 100111₂ + 1101000₂ = 10001111₂.',
              'Check: 10001111₂ = 128 + 8 + 4 + 2 + 1 = 143, and 13 × 11 = 143 ✓. Two 4-bit numbers can need up to 8 bits for their product.'
            ],
            answer: '1101₂ × 1011₂ = 10001111₂ = 143, using three shifted copies and two additions.'
          },
          {
            t: 'code',
            title: 'Shift-and-add multiplication',
            code: `def multiply(a, b):
    product, additions, shift = 0, 0, 0
    while b > 0:
        if b & 1:                    # the lowest bit of b is 1
            product += a << shift    # add a shifted copy of a
            additions += 1
        b >>= 1                      # move on to the next bit of b
        shift += 1
    return product, additions

for a, b in [(13, 11), (25, 16), (1000, 1000)]:
    p, adds = multiply(a, b)
    print(f'{a} x {b} = {p} using {adds} additions; correct: {p == a * b}')
print('13 << 3 =', 13 << 3, ' 143 >> 1 =', 143 >> 1, ' -7 >> 1 =', -7 >> 1)`,
            output: `13 x 11 = 143 using 3 additions; correct: True
25 x 16 = 400 using 1 additions; correct: True
1000 x 1000 = 1000000 using 6 additions; correct: True
13 << 3 = 104  143 >> 1 = 71  -7 >> 1 = -4`,
            explain: [
              '`b & 1` keeps only the last bit of b (a bitwise AND; see the lesson on Boolean logic), and `b >>= 1` throws that bit away, so the loop visits the bits of b from right to left.',
              '1000 × 1000 needs only 6 additions, one for each 1 in 1000 = 1111101000₂, not 999. The work grows with the number of bits, about log₂ b, not with b (see the lesson on complexity).',
              'Python’s `>>` on a negative number is an arithmetic shift: −7 >> 1 is −4, rounding down.'
            ]
          },
          {
            t: 'p',
            text: '**Fractions.** Binary has a **binary point**, and the places to its right are worth 1/2, 1/4, 1/8, …: so 101.11₂ = 4 + 1 + 1/2 + 1/4 = 5.75. The simplest storage is **fixed point**: agree that, say, the last 8 bits come after the point, so a stored whole number m means m ÷ 256, and 5.75 is stored as 1472. It is fast (whole-number arithmetic) and used in small chips, but it can never be more precise than steps of 1/256.'
          },
          {
            t: 'p',
            text: 'Which fractions can binary write exactly? In decimal 1/3 = 0.333… never ends, because 3 does not divide any power of 10. In the same way a fraction in lowest terms has a finite binary expansion **exactly when its denominator is a power of 2**. So 3/4 = 0.11₂ ends, but 1/10 does not, because 10 = 2 × 5. To find the bits use **repeated doubling**: double the fraction; the whole-number part (0 or 1) is the next bit; keep the fractional part and repeat.'
          },
          {
            t: 'example',
            title: 'Why 0.1 cannot be stored exactly',
            question: 'Find the binary expansion of 0.1 by repeated doubling.',
            steps: [
              '0.1 × 2 = 0.2, bit 0. Then 0.2 × 2 = 0.4, bit 0. Then 0.4 × 2 = 0.8, bit 0.',
              '0.8 × 2 = 1.6, bit 1; keep 0.6. Then 0.6 × 2 = 1.2, bit 1; keep 0.2.',
              'We are back at 0.2, so the bits 0, 0, 1, 1 repeat for ever: 0.1 = 0.0001100110011…₂. Any finite number of bits cuts this off, so a computer stores a number close to 0.1, not 0.1 itself.'
            ],
            answer: '0.1₁₀ = 0.0(0011)₂ repeating: like 1/3 in decimal, it never ends.'
          },
          {
            t: 'p',
            text: '**Floating point.** Fixed point fails when numbers range from the size of an atom to the size of a galaxy. Scientists use standard form (Standard form in the Learn tab): 6.02 × 10²³ keeps a few significant figures and a separate power of 10. **Floating point** is standard form in binary: ±1.f × 2ᵉ, where the **significand** 1.f is a binary number from 1 up to (not including) 2 and e is a whole-number **exponent**.'
          },
          {
            t: 'box',
            kind: 'model',
            title: 'IEEE 754 floating point',
            text: [
              'Three fields: a sign bit s, an exponent field E (unsigned) and fraction bits f, meaning (−1)ˢ × 1.f × 2^(E − bias).',
              '**Single precision** (32 bits): 1 sign bit, 8 exponent bits with bias 127, 23 fraction bits. **Double precision** (64 bits, Python’s `float`): 1, 11 with bias 1023, and 52.',
              'The leading 1 is not stored (every normal number starts 1.…), so a double carries 53 significant bits, about 15 to 17 significant decimal digits.',
              'E all 0s is reserved for zero and very tiny numbers, E all 1s for infinity (`inf`) and “not a number” (`nan`).'
            ]
          },
          {
            t: 'table',
            caption: 'The two common IEEE 754 formats.',
            head: ['format', 'sign', 'exponent', 'fraction', 'significant bits', 'largest value'],
            rows: [
              ['single (32 bits)', '1', '8', '23', '24', 'about 3.4 × 10³⁸'],
              ['double (64 bits)', '1', '11', '52', '53', 'about 1.8 × 10³⁰⁸']
            ]
          },
          {
            t: 'example',
            title: 'Encoding a single-precision float',
            question: 'Store −5.75 as a 32-bit float and write the result in hex.',
            steps: [
              'Sign: the number is negative, so s = 1.',
              'Binary: 5.75 = 101.11₂ = 1.0111₂ × 2², moving the point two places left.',
              'Exponent field: E = 2 + 127 = 129 = 10000001₂.',
              'Fraction: the bits after the leading 1, which is not stored: 0111, followed by 19 zeros to fill 23 bits.',
              'All 32 bits: 1 10000001 01110000000000000000000. In groups of four: 1100 0000 1011 1000 0000 0000 0000 0000 = C0B80000₁₆.'
            ],
            answer: '−5.75 is stored as C0B80000₁₆.'
          },
          {
            t: 'code',
            title: 'Looking inside a float',
            code: `import struct

def float32_bits(x):
    raw = struct.pack('>f', x)             # the 4 bytes of a float32
    bits = ''.join(format(byte, '08b') for byte in raw)
    return bits[0], bits[1:9], bits[9:]    # sign, exponent, fraction

for x in [-5.75, 10.5, 0.1]:
    s, e, f = float32_bits(x)
    print(f'{x:6}: {s} {e} {f}  e = {int(e, 2) - 127}')

print('hex of -5.75:', struct.pack('>f', -5.75).hex())
stored = struct.unpack('>f', struct.pack('>f', 0.1))[0]
print(f'0.1 as a float32 is really {stored:.20f}')`,
            output: ` -5.75: 1 10000001 01110000000000000000000  e = 2
  10.5: 0 10000010 01010000000000000000000  e = 3
   0.1: 0 01111011 10011001100110011001101  e = -4
hex of -5.75: c0b80000
0.1 as a float32 is really 0.10000000149011611938`,
            explain: [
              '`struct.pack(\'>f\', x)` gives the four bytes of x as a single-precision float, and the join turns them into 32 bits, split into the three fields.',
              '−5.75 gives exactly the bits of the worked example, hex c0b80000. For 10.5 = 1.0101₂ × 2³ the exponent field is 130.',
              '0.1 = 1.6 × 2⁻⁴, and the fraction bits of 1.6 repeat 1001 1001 …, cut off after 23 bits and rounded (the final 100 was rounded up to 101). The stored value is 0.100000001…, close to 0.1 but not equal.'
            ]
          },
          {
            t: 'p',
            text: 'Now the famous surprise: in Python `0.1 + 0.2 == 0.3` is False, and `0.1 + 0.2` prints 0.30000000000000004. Nothing is broken. None of 0.1, 0.2 and 0.3 can be stored exactly, so each becomes the nearest double, and the stored 0.1 and 0.2 are both a little too big. Their exact sum lands exactly halfway between two neighbouring doubles, and the rule “round half to even” picks the upper one: one step, or **unit in the last place** (ulp), above the double nearest 0.3. Here one ulp is 2⁻⁵⁴ ≈ 5.55 × 10⁻¹⁷.'
          },
          {
            t: 'code',
            title: 'Why 0.1 + 0.2 ≠ 0.3',
            code: `import math
from fractions import Fraction

for name, x in [('0.1', 0.1), ('0.2', 0.2),
                ('0.1 + 0.2', 0.1 + 0.2), ('0.3', 0.3)]:
    print(f'{name:>9} is stored as {x:.20f}')

print('0.1 + 0.2 == 0.3:', 0.1 + 0.2 == 0.3)
print('difference:', (0.1 + 0.2) - 0.3, ' ulp(0.3):', math.ulp(0.3))
print('isclose:', math.isclose(0.1 + 0.2, 0.3))
print('exact fractions:', Fraction(1, 10) + Fraction(2, 10) == Fraction(3, 10))
print('1e16 + 1 == 1e16:', 1e16 + 1 == 1e16, ' ulp(1e16):', math.ulp(1e16))`,
            output: `      0.1 is stored as 0.10000000000000000555
      0.2 is stored as 0.20000000000000001110
0.1 + 0.2 is stored as 0.30000000000000004441
      0.3 is stored as 0.29999999999999998890
0.1 + 0.2 == 0.3: False
difference: 5.551115123125783e-17  ulp(0.3): 5.551115123125783e-17
isclose: True
exact fractions: True
1e16 + 1 == 1e16: True  ulp(1e16): 2.0`,
            explain: [
              'Printing 20 decimal places shows the stored values: 0.1 and 0.2 are slightly too big, their sum is 0.30000000000000004441…, and the double nearest 0.3 is slightly too small. The difference is exactly one ulp.',
              '`math.isclose` compares with a tolerance (by default a relative error of 10⁻⁹), which is how floats should be compared. `Fraction` does exact arithmetic with whole numbers, slowly but with no rounding at all.',
              'The gap between doubles grows with their size: near 10¹⁶ it is 2, so adding 1 changes nothing.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Every value of a toy float with 3 fraction bits',
              xlabel: 'value 1.f × 2ᵉ',
              ylabel: 'exponent e',
              series: [
                {
                  kind: 'scatter',
                  x: [0.5, 0.5625, 0.625, 0.6875, 0.75, 0.8125, 0.875, 0.9375],
                  y: [-1, -1, -1, -1, -1, -1, -1, -1],
                  label: 'e = −1: step 1/16'
                },
                {
                  kind: 'scatter',
                  x: [1, 1.125, 1.25, 1.375, 1.5, 1.625, 1.75, 1.875],
                  y: [0, 0, 0, 0, 0, 0, 0, 0],
                  label: 'e = 0: step 1/8'
                },
                {
                  kind: 'scatter',
                  x: [2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75],
                  y: [1, 1, 1, 1, 1, 1, 1, 1],
                  label: 'e = 1: step 1/4'
                },
                {
                  kind: 'scatter',
                  x: [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5],
                  y: [2, 2, 2, 2, 2, 2, 2, 2],
                  label: 'e = 2: step 1/2'
                }
              ]
            }
          },
          {
            t: 'p',
            text: 'In this toy format with 3 fraction bits, each exponent gives 8 evenly spaced values from 2ᵉ to just below 2ᵉ⁺¹, and the spacing doubles from row to row. Doubles look the same with 2⁵² values per row: the gaps grow with the numbers but keep the same **relative** size.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Rounding error of floating point',
            text: [
              'Between 2ᵉ and 2ᵉ⁺¹ the doubles are evenly spaced, 2^(e − 52) apart.',
              'So rounding a real number x (within range) to the nearest double gives x(1 + δ) with |δ| ≤ 2⁻⁵³ ≈ 1.1 × 10⁻¹⁶. Every single operation (+, −, ×, ÷, √) is correctly rounded: its result is the exact answer rounded in this way.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls: never test floats with == (use `math.isclose` or a tolerance); store things that must be exact as whole numbers (a time in milliseconds, a score in points); adding a tiny number to a huge one may change nothing; subtracting nearly equal numbers cancels significant digits. Python’s `int` never overflows, but fixed-width numbers in NumPy, other languages and hardware do.'
          },
          {
            t: 'p',
            text: 'Next, in the lesson on text, images and sound, the same bits carry letters, colours and music; in the lesson on adders and the ALU you will build this lesson’s adder from logic gates.'
          }
        ],
        practice: [
          {
            q: 'Add 01101101₂ + 01010111₂ in 8 bits. What is the answer read as unsigned, and as two’s complement? Did either overflow?',
            a: 'Column by column from the right: 1 + 1 = 10 (write 0, carry 1); 0 + 1 + 1 = 10 (0, carry 1); 1 + 1 + 1 = 11 (1, carry 1); 1 + 0 + 1 = 10 (0, carry 1); 0 + 1 + 1 = 10 (0, carry 1); 1 + 0 + 1 = 10 (0, carry 1); 1 + 1 + 1 = 11 (1, carry 1); 0 + 0 + 1 = 1 (1, carry 0). The result is 11000100₂ with no carry out. Unsigned: 109 + 87 = 196 = 128 + 64 + 4 ✓, no overflow. Two’s complement: 11000100₂ = −128 + 64 + 4 = −60. Both inputs were positive and the result is negative, so this is signed overflow: the true answer 196 is above 127.'
          },
          {
            q: 'Write −100 in 8-bit two’s complement, then work out 30 − 100 by adding. Check your answer.',
            a: '100 = 01100100₂; inverting gives 10011011₂; adding 1 gives 10011100₂ = −128 + 16 + 8 + 4 = −100 ✓. 30 = 00011110₂. Adding: 00011110₂ + 10011100₂ = 10111010₂ (no carry out). Reading it: −128 + 32 + 16 + 8 + 2 = −70, and 30 − 100 = −70 ✓. No overflow is possible, because the two numbers had opposite signs.'
          },
          {
            q: 'Convert 0.625 and 0.2 to binary by repeated doubling. Which of them can a float store exactly, and why?',
            a: '0.625 × 2 = 1.25 (bit 1, keep 0.25); 0.25 × 2 = 0.5 (bit 0); 0.5 × 2 = 1.0 (bit 1, keep 0, stop). So 0.625 = 0.101₂ = 1/2 + 1/8. For 0.2: 0.4 (0), 0.8 (0), 1.6 (1, keep 0.6), 1.2 (1, keep 0.2), and we are back at 0.2, so 0.2 = 0.001100110011…₂ repeating. 0.625 = 5/8 has a power of 2 as its denominator, so it is stored exactly; 0.2 = 1/5 does not, so it can only be stored approximately.'
          },
          {
            q: 'Encode 10.5 as a single-precision float. Give the three fields and the hex.',
            a: '10.5 = 1010.1₂ = 1.0101₂ × 2³. Sign s = 0 (positive). Exponent field E = 3 + 127 = 130 = 10000010₂. Fraction: the bits after the leading 1, 0101, then 19 zeros. All 32 bits: 0 10000010 01010000000000000000000, which in fours is 0100 0001 0010 1000 0000 0000 0000 0000 = 41280000₁₆.'
          }
        ],
        exercises: [
          {
            task: 'Complete `add_bits(a, b)` for two bit strings of the same length: add column by column from the right and return the result string (same length) and the final carry. Then print the three sums below exactly like `01011011 + 00110110 = 10010001 carry 0`.',
            starter: `def add_bits(a, b):
    result = ''
    carry = 0
    # Loop over the columns from right to left here.
    return result, carry

for x, y in [(91, 54), (200, 100), (255, 1)]:
    a, b = format(x, '08b'), format(y, '08b')
    r, c = add_bits(a, b)
    print(f'{a} + {b} = {r} carry {c}')`,
            hint: 'Loop `for i in range(len(a) - 1, -1, -1)`. In each column, `total = int(a[i]) + int(b[i]) + carry`; write `total % 2` on the left of the result and set `carry = total // 2`.',
            solution: `def add_bits(a, b):
    result = ''
    carry = 0
    for i in range(len(a) - 1, -1, -1):
        total = int(a[i]) + int(b[i]) + carry
        result = str(total % 2) + result
        carry = total // 2
    return result, carry

for x, y in [(91, 54), (200, 100), (255, 1)]:
    a, b = format(x, '08b'), format(y, '08b')
    r, c = add_bits(a, b)
    print(f'{a} + {b} = {r} carry {c}')`,
            output: `01011011 + 00110110 = 10010001 carry 0
11001000 + 01100100 = 00101100 carry 1
11111111 + 00000001 = 00000000 carry 1`
          },
          {
            task: 'Write `twos(x, n)` that returns the n-bit two’s complement pattern of x without using `%`: for x ≥ 0 write x in binary padded to n bits; for x < 0 write −x, invert every bit and add 1 (keeping n bits). Also write `value(bits)` that reads a pattern back. Print each x in [5, -5, -128, 127, -1] with n = 8, exactly like `-5 -> 11111011 -> -5`.',
            starter: `def twos(x, n):
    if x >= 0:
        return format(x, f'0{n}b')
    # invert the bits of -x, then add 1
    return format(0, f'0{n}b')

def value(bits):
    return int(bits, 2)    # fix this for a leading 1

for x in [5, -5, -128, 127, -1]:
    b = twos(x, 8)
    print(f'{x} -> {b} -> {value(b)}')`,
            hint: 'For x < 0: `p = format(-x, f\'0{n}b\')`, flip it with `\'\'.join(\'1\' if c == \'0\' else \'0\' for c in p)`, then add 1 with `int(flipped, 2) + 1` and format it back to n bits. In `value`, subtract `2**len(bits)` when the first bit is 1.',
            solution: `def twos(x, n):
    if x >= 0:
        return format(x, f'0{n}b')
    p = format(-x, f'0{n}b')
    flipped = ''.join('1' if c == '0' else '0' for c in p)
    return format(int(flipped, 2) + 1, f'0{n}b')

def value(bits):
    v = int(bits, 2)
    if bits[0] == '1':
        v -= 2**len(bits)
    return v

for x in [5, -5, -128, 127, -1]:
    b = twos(x, 8)
    print(f'{x} -> {b} -> {value(b)}')`,
            output: `5 -> 00000101 -> 5
-5 -> 11111011 -> -5
-128 -> 10000000 -> -128
127 -> 01111111 -> 127
-1 -> 11111111 -> -1`
          },
          {
            task: 'Write `frac_bits(num, den, k)` that returns the first k bits after the binary point of the fraction num/den (with 0 ≤ num < den), using exact whole-number arithmetic: double num; the next bit is `num // den`; keep `num % den`. Print 1/10, 5/8 and 1/3 to 16 bits, exactly like `1/10 = 0.0001100110011001`.',
            starter: `def frac_bits(num, den, k):
    bits = ''
    for _ in range(k):
        num = 2 * num
        # work out the next bit and what is left over
    return bits

for num, den in [(1, 10), (5, 8), (1, 3)]:
    print(f'{num}/{den} = 0.{frac_bits(num, den, 16)}')`,
            hint: 'Inside the loop add `str(num // den)` to `bits`, then set `num = num % den`. Using whole numbers instead of floats means no rounding error at all.',
            solution: `def frac_bits(num, den, k):
    bits = ''
    for _ in range(k):
        num = 2 * num
        bits += str(num // den)
        num = num % den
    return bits

for num, den in [(1, 10), (5, 8), (1, 3)]:
    print(f'{num}/{den} = 0.{frac_bits(num, den, 16)}')`,
            output: `1/10 = 0.0001100110011001
5/8 = 0.1010000000000000
1/3 = 0.0101010101010101`
          }
        ]
      },
      {
        id: 'cs-text-images-sound',
        title: 'Text, images and sound as bits',
        summary: 'Encode text with ASCII and UTF-8, store images as pixels with RGB colours, turn sound into samples, work out file sizes, and compress data with run-length encoding while knowing the limits of compression.',
        blocks: [
          {
            t: 'p',
            text: 'The byte 01000001 could mean the number 65, the letter A, the brightness of the red part of a pixel or one moment of a sound. Bits have no meaning on their own: the meaning comes from an agreed **encoding** that the writer and the reader of the data both follow. This lesson meets the three most important ones, for text, pictures and sound. Each turns things into numbers, and numbers into bits as in the lesson on bits and binary numbers.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Encodings, character sets and file formats',
            text: [
              'An **encoding** is an agreed rule that turns things (characters, colours, sound levels) into numbers, and so into bits, and back again.',
              'A **character set** lists characters and gives each one a number, its **code point**.',
              'A **file format** says how all the numbers in a file are laid out, usually with a **header** (facts about the data, such as an image’s width and height) before the data itself.'
            ]
          },
          {
            t: 'p',
            text: '**Text.** The most famous character set, **ASCII** (American Standard Code for Information Interchange, 1963), uses 7 bits, so it has 2⁷ = 128 codes. Codes 0 to 31 are invisible **control characters** (10 means “new line” and 9 “tab”), 32 is the space, and then come punctuation, the digits, the capital letters and the small letters. In a computer each ASCII character fills one byte, with a 0 in front.'
          },
          {
            t: 'table',
            caption: 'Some ASCII codes.',
            head: ['character', 'decimal', 'hex', 'binary'],
            rows: [
              ['new line', '10', '0A', '0001010'],
              ['space', '32', '20', '0100000'],
              ['`!`', '33', '21', '0100001'],
              ['`0`', '48', '30', '0110000'],
              ['`7`', '55', '37', '0110111'],
              ['`A`', '65', '41', '1000001'],
              ['`B`', '66', '42', '1000010'],
              ['`Z`', '90', '5A', '1011010'],
              ['`a`', '97', '61', '1100001'],
              ['`z`', '122', '7A', '1111010']
            ]
          },
          {
            t: 'p',
            text: 'The codes were chosen cleverly. The digits `0` to `9` are 48 to 57 (30 to 39 in hex), so a digit’s value is its code minus 48. The letters are in alphabetical order, so sorting by code sorts words alphabetically (within one case). And each small letter is exactly 32 = 2⁵ more than its capital: A = 1000001 and a = 1100001 differ in a single bit, so changing case means flipping one bit.'
          },
          {
            t: 'example',
            title: 'Encoding a short message in ASCII',
            question: 'Write the message Hi! as ASCII bytes in binary and hex.',
            steps: [
              'H is the 8th letter, so its code is 65 + 7 = 72 = 64 + 8 = 01001000₂ = 48₁₆.',
              'i is the 9th letter, so its code is 97 + 8 = 105 = 64 + 32 + 8 + 1 = 01101001₂ = 69₁₆.',
              '! has code 33 = 32 + 1 = 00100001₂ = 21₁₆.',
              'The message is three bytes: 01001000 01101001 00100001, or 48 69 21 in hex. A program that is told these bytes are ASCII text displays Hi!'
            ],
            answer: 'Hi! = 01001000 01101001 00100001₂ = 48 69 21₁₆.'
          },
          {
            t: 'code',
            title: 'Text to numbers and back',
            code: `message = 'Hi! See you at 7'
codes = [ord(ch) for ch in message]     # character -> code point
print(codes)
print(' '.join(format(c, '08b') for c in codes[:3]))
print(''.join(chr(c) for c in codes))   # code point -> character

def swap_case(text):
    out = ''
    for ch in text:
        if 'A' <= ch <= 'Z' or 'a' <= ch <= 'z':
            out += chr(ord(ch) ^ 32)    # flip the bit worth 32
        else:
            out += ch
    return out

print(swap_case('Hello World'))
print(ord('7') - ord('0'), bytes(codes[:3]))`,
            output: `[72, 105, 33, 32, 83, 101, 101, 32, 121, 111, 117, 32, 97, 116, 32, 55]
01001000 01101001 00100001
Hi! See you at 7
hELLO wORLD
7 b'Hi!'`,
            explain: [
              '`ord` gives a character’s code point and `chr` turns a code point back into a character. The first three codes, 72, 105 and 33, are the bytes of the worked example.',
              '`^` is exclusive or (XOR; see the lesson on Boolean logic): `x ^ 32` flips the bit worth 32 and leaves the others alone, so it swaps the case of any ASCII letter.',
              '`ord(\'7\') - ord(\'0\')` is 7: this is how a program turns the typed digit 7 into the number 7. `bytes(...)` shows raw bytes, printed as `b\'Hi!\'`.'
            ]
          },
          {
            t: 'p',
            text: '**Unicode.** ASCII has no é, č, ñ, π, 你 or emoji. For years, different countries used the spare eighth bit for 128 extra characters of their own, so one byte meant é on one computer and a Cyrillic letter on another, and text sent abroad arrived as gibberish (called **mojibake**). **Unicode** fixed this with one list for every writing system: code points from 0 to 10FFFF₁₆ (1 114 112 places), of which over 150 000 are now used, covering more than 160 scripts plus symbols and emoji. Code points are written U+ and hex: U+0041 is A, U+00E9 é, U+03C0 π, U+4F60 你 and U+1F600 😀. The first 128 code points are ASCII.'
          },
          {
            t: 'p',
            text: 'A code point is a number, not yet bytes. Using 4 bytes for every character (called UTF-32) would make English text four times bigger and break every ASCII file. **UTF-8**, designed in 1992 and now used by almost every web page, does better: it uses 1 to 4 bytes per character, as few as each one needs.'
          },
          {
            t: 'table',
            caption: 'UTF-8: the bits of the code point are poured into the x places, left to right.',
            head: ['code points', 'bits needed', 'bytes', 'byte pattern'],
            rows: [
              ['U+0000 to U+007F', '7', '1', '`0xxxxxxx`'],
              ['U+0080 to U+07FF', '11', '2', '`110xxxxx 10xxxxxx`'],
              ['U+0800 to U+FFFF', '16', '3', '`1110xxxx 10xxxxxx 10xxxxxx`'],
              ['U+10000 to U+10FFFF', '21', '4', '`11110xxx 10xxxxxx 10xxxxxx 10xxxxxx`']
            ]
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'How UTF-8 works',
            text: [
              'Find the first row whose range contains the code point, write the code point in binary with as many bits as that row has x places, and pour the bits into the x places from left to right.',
              'ASCII characters stay one byte, unchanged: every ASCII file is already valid UTF-8.',
              'The first byte of a character says how many bytes it has (a leading 0 means one byte; otherwise count its leading 1s), and every continuation byte starts with 10. So a program dropped into the middle of some text can always find where the next character begins.'
            ]
          },
          {
            t: 'example',
            title: 'Encoding é and 你 in UTF-8',
            question: 'Encode é (U+00E9) and 你 (U+4F60) in UTF-8, and say what happens if the bytes of é are read as one character per byte.',
            steps: [
              'é: E9₁₆ = 233 lies between 80₁₆ and 7FF₁₆, so it needs 2 bytes with 11 x places. 233 in 11 bits is 00011101001.',
              'Split 5 + 6: 00011 and 101001. Pour into 110xxxxx 10xxxxxx: 11000011 10101001 = C3 A9.',
              '你: 4F60₁₆ lies between 800₁₆ and FFFF₁₆, so 3 bytes with 16 x places: 0100 1111 0110 0000. Split 4 + 6 + 6: 0100, 111101 and 100000.',
              'Pour into 1110xxxx 10xxxxxx 10xxxxxx: 11100100 10111101 10100000 = E4 BD A0.',
              'A program that wrongly reads C3 A9 as two one-byte characters (the old Latin-1 table) shows Ã and ©, so café appears as cafÃ©: classic mojibake.'
            ],
            answer: 'é = C3 A9 and 你 = E4 BD A0 in UTF-8.'
          },
          {
            t: 'code',
            title: 'A UTF-8 encoder from shifts and masks',
            code: `def utf8_encode(cp):
    if cp < 0x80:                        # 0xxxxxxx
        return bytes([cp])
    if cp < 0x800:                       # 110xxxxx 10xxxxxx
        return bytes([0xC0 | (cp >> 6), 0x80 | (cp & 0x3F)])
    if cp < 0x10000:                     # 1110xxxx 10xxxxxx 10xxxxxx
        return bytes([0xE0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3F),
                      0x80 | (cp & 0x3F)])
    return bytes([0xF0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3F),
                  0x80 | ((cp >> 6) & 0x3F), 0x80 | (cp & 0x3F)])

for ch in 'Aéπ你😀':
    mine = utf8_encode(ord(ch))
    ok = mine == ch.encode('utf-8')
    print(f'{ch} U+{ord(ch):04X} -> {mine.hex(" ")}  matches Python: {ok}')

word = 'café'
print(len(word), 'characters,', len(word.encode('utf-8')), 'bytes')
print(word.encode('utf-8').decode('latin-1'))`,
            output: `A U+0041 -> 41  matches Python: True
é U+00E9 -> c3 a9  matches Python: True
π U+03C0 -> cf 80  matches Python: True
你 U+4F60 -> e4 bd a0  matches Python: True
😀 U+1F600 -> f0 9f 98 80  matches Python: True
4 characters, 5 bytes
cafÃ©`,
            explain: [
              '`cp >> 6` drops the lowest 6 bits (a right shift, from the lesson on binary arithmetic) and `cp & 0x3F` keeps only them, since 3F₁₆ = 111111₂. The `|` with C0₁₆ = 11000000₂ or 80₁₆ = 10000000₂ sets the marker bits at the front of each byte.',
              'Every result matches Python’s own encoder. The last line decodes the UTF-8 bytes of café with the wrong table and produces the mojibake from the worked example.'
            ]
          },
          {
            t: 'check',
            q: 'How many characters and how many UTF-8 bytes are in the word naïve? (ï is U+00EF.)',
            a: 'Five characters: n, a, ï, v, e. The four ASCII letters take 1 byte each, and ï (EF₁₆ = 239, between 80₁₆ and 7FF₁₆) takes 2, so 6 bytes. This is why “length” must say whether it counts characters or bytes.'
          },
          {
            t: 'p',
            text: '**Images.** A digital picture is a grid of tiny squares called **pixels** (picture elements). The number of pixels across and down is the **resolution**, such as 1920 × 1080, and the number of bits stored for each pixel is the **colour depth**. With 1 bit per pixel each pixel is either on or off, so an 8 × 8 picture of a heart fits in 8 bytes, one per row.'
          },
          {
            t: 'p',
            text: 'Screens make colours by mixing red, green and blue light (**RGB**). Each of the three gets one byte, 0 to 255, so a pixel takes 24 bits and there are 2²⁴ = 16 777 216 possible colours, more than the eye can tell apart. Written in hex, the three bytes are the colour codes used on web pages: #FF8800 means red FF = 255, green 88 = 136 and blue 00 = 0, an orange. A grey has equal red, green and blue, so greyscale images need only one byte per pixel.'
          },
          {
            t: 'table',
            caption: 'Colours as three bytes.',
            head: ['colour', 'red', 'green', 'blue', 'hex code'],
            rows: [
              ['black', '0', '0', '0', '#000000'],
              ['white', '255', '255', '255', '#FFFFFF'],
              ['red', '255', '0', '0', '#FF0000'],
              ['yellow (red + green light)', '255', '255', '0', '#FFFF00'],
              ['orange', '255', '136', '0', '#FF8800'],
              ['mid grey', '128', '128', '128', '#808080']
            ]
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'Sizes of uncompressed images and sound',
            text: [
              'Image: **width × height × bits per pixel ÷ 8** bytes.',
              'Sound: **samples per second × bits per sample × channels × seconds ÷ 8** bytes.',
              'A real file adds a small header, and is usually compressed (later in this lesson).'
            ]
          },
          {
            t: 'example',
            title: 'How big is a photo?',
            question: 'Find the uncompressed size of a 1920 × 1080 picture in 24-bit colour, and of a 12-megapixel camera photo (4000 × 3000 pixels).',
            steps: [
              '1920 × 1080 = 2 073 600 pixels. Each takes 24 bits = 3 bytes.',
              'Size: 2 073 600 × 3 = 6 220 800 bytes ≈ 6.2 MB (or 6 220 800 ÷ 2²⁰ ≈ 5.93 MiB).',
              'The camera photo: 4000 × 3000 = 12 000 000 pixels, × 3 bytes = 36 000 000 bytes = 36 MB.',
              'Yet such photos are usually saved as files of a few megabytes, which shows how much compression saves.'
            ],
            answer: 'About 6.2 MB and 36 MB uncompressed.'
          },
          {
            t: 'code',
            title: 'Pictures as numbers',
            code: `heart = [0x00, 0x66, 0xFF, 0xFF, 0xFF, 0x7E, 0x3C, 0x18]
for row in heart:                       # 1 bit per pixel
    bits = format(row, '08b')
    print(bits, ' ', bits.replace('1', '#').replace('0', '.'))

def hex_code(r, g, b):
    return f'#{r:02X}{g:02X}{b:02X}'

def grey(r, g, b):                      # eyes are most sensitive to green
    return round(0.299 * r + 0.587 * g + 0.114 * b)

for rgb in [(255, 136, 0), (40, 90, 200), (255, 255, 255)]:
    print(rgb, hex_code(*rgb), 'grey level', grey(*rgb))

def image_bytes(width, height, bits_per_pixel):
    return width * height * bits_per_pixel // 8

for w, h, bpp in [(8, 8, 1), (1920, 1080, 8), (1920, 1080, 24)]:
    print(f'{w} x {h} pixels, {bpp:2d}-bit: '
          f'{image_bytes(w, h, bpp):,} bytes')`,
            output: `00000000   ........
01100110   .##..##.
11111111   ########
11111111   ########
11111111   ########
01111110   .######.
00111100   ..####..
00011000   ...##...
(255, 136, 0) #FF8800 grey level 156
(40, 90, 200) #285AC8 grey level 88
(255, 255, 255) #FFFFFF grey level 255
8 x 8 pixels,  1-bit: 8 bytes
1920 x 1080 pixels,  8-bit: 2,073,600 bytes
1920 x 1080 pixels, 24-bit: 6,220,800 bytes`,
            explain: [
              'Each byte of `heart` is one row of the picture: the bits that are 1 become `#`. A picture is just numbers that a program agrees to draw.',
              '`{r:02X}` writes a byte as two hex digits, which builds the colour code. `grey` uses the standard weights 0.299, 0.587 and 0.114, which add up to 1, because our eyes find green brightest and blue darkest.',
              'The size rule shows why depth matters: the same 1920 × 1080 picture takes 3 times as many bytes in colour as in greyscale.'
            ]
          },
          {
            t: 'p',
            text: '**Sound.** Sound is a vibration: a wave of air pressure. A microphone turns it into a voltage that rises and falls smoothly, an **analogue** signal. To store it as bits we **sample** it: measure the voltage at regular instants, thousands of times a second (the **sample rate**, in hertz, Hz, meaning “per second”), and round each measurement to one of 2ⁿ levels, where n is the **bit depth**. This rounding is **quantisation**. CD-quality audio uses 44 100 samples per second at 16 bits (65 536 levels), for each of two channels (stereo).'
          },
          {
            t: 'chart',
            chart: {
              title: 'Sampling and quantisation: 16 samples, 8 levels',
              xlabel: 'time (one cycle)',
              ylabel: 'signal',
              series: [
                {
                  kind: 'line',
                  x: [0, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16, 0.17, 0.18, 0.19, 0.2, 0.21, 0.22, 0.23, 0.24, 0.25, 0.26, 0.27, 0.28, 0.29, 0.3, 0.31, 0.32, 0.33, 0.34, 0.35, 0.36, 0.37, 0.38, 0.39, 0.4, 0.41, 0.42, 0.43, 0.44, 0.45, 0.46, 0.47, 0.48, 0.49, 0.5, 0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59, 0.6, 0.61, 0.62, 0.63, 0.64, 0.65, 0.66, 0.67, 0.68, 0.69, 0.7, 0.71, 0.72, 0.73, 0.74, 0.75, 0.76, 0.77, 0.78, 0.79, 0.8, 0.81, 0.82, 0.83, 0.84, 0.85, 0.86, 0.87, 0.88, 0.89, 0.9, 0.91, 0.92, 0.93, 0.94, 0.95, 0.96, 0.97, 0.98, 0.99, 1],
                  y: [0, 0.0628, 0.1253, 0.1874, 0.2487, 0.309, 0.3681, 0.4258, 0.4818, 0.5358, 0.5878, 0.6374, 0.6845, 0.729, 0.7705, 0.809, 0.8443, 0.8763, 0.9048, 0.9298, 0.9511, 0.9686, 0.9823, 0.9921, 0.998, 1, 0.998, 0.9921, 0.9823, 0.9686, 0.9511, 0.9298, 0.9048, 0.8763, 0.8443, 0.809, 0.7705, 0.729, 0.6845, 0.6374, 0.5878, 0.5358, 0.4818, 0.4258, 0.3681, 0.309, 0.2487, 0.1874, 0.1253, 0.0628, 0, -0.0628, -0.1253, -0.1874, -0.2487, -0.309, -0.3681, -0.4258, -0.4818, -0.5358, -0.5878, -0.6374, -0.6845, -0.729, -0.7705, -0.809, -0.8443, -0.8763, -0.9048, -0.9298, -0.9511, -0.9686, -0.9823, -0.9921, -0.998, -1, -0.998, -0.9921, -0.9823, -0.9686, -0.9511, -0.9298, -0.9048, -0.8763, -0.8443, -0.809, -0.7705, -0.729, -0.6845, -0.6374, -0.5878, -0.5358, -0.4818, -0.4258, -0.3681, -0.309, -0.2487, -0.1874, -0.1253, -0.0628, 0],
                  label: 'the true signal'
                },
                {
                  kind: 'scatter',
                  x: [0, 0.0625, 0.125, 0.1875, 0.25, 0.3125, 0.375, 0.4375, 0.5, 0.5625, 0.625, 0.6875, 0.75, 0.8125, 0.875, 0.9375, 1],
                  y: [0.1429, 0.4286, 0.7143, 1, 1, 1, 0.7143, 0.4286, 0.1429, -0.4286, -0.7143, -1, -1, -1, -0.7143, -0.4286, -0.1429],
                  label: 'stored samples, 3 bits'
                }
              ]
            }
          },
          {
            t: 'p',
            text: 'The chart shows one cycle of a wave sampled 16 times and stored with 3 bits, so each sample must snap to one of 8 levels. The gap between a dot and the curve is the **quantisation error**; it is at most half a step. Each extra bit doubles the number of levels and halves the step, which improves the ratio of signal to noise by about 6 decibels (dB) per bit: 16-bit audio reaches about 16 × 6 = 96 dB.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The Nyquist–Shannon sampling theorem',
            text: [
              'If a signal contains no frequencies above f, it can be rebuilt exactly from its samples provided the sample rate is **more than 2f**.',
              'Sampled more slowly, a high frequency is mistaken for a lower one: this is **aliasing**. Human hearing reaches about 20 000 Hz, so 44 100 samples per second is enough, with a margin.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Aliasing: sampling too slowly',
              xlabel: 'time (s)',
              ylabel: 'signal',
              series: [
                {
                  kind: 'line',
                  x: [0, 0.006667, 0.01333, 0.02, 0.02667, 0.03333, 0.04, 0.04667, 0.05333, 0.06, 0.06667, 0.07333, 0.08, 0.08667, 0.09333, 0.1, 0.1067, 0.1133, 0.12, 0.1267, 0.1333, 0.14, 0.1467, 0.1533, 0.16, 0.1667, 0.1733, 0.18, 0.1867, 0.1933, 0.2, 0.2067, 0.2133, 0.22, 0.2267, 0.2333, 0.24, 0.2467, 0.2533, 0.26, 0.2667, 0.2733, 0.28, 0.2867, 0.2933, 0.3, 0.3067, 0.3133, 0.32, 0.3267, 0.3333, 0.34, 0.3467, 0.3533, 0.36, 0.3667, 0.3733, 0.38, 0.3867, 0.3933, 0.4, 0.4067, 0.4133, 0.42, 0.4267, 0.4333, 0.44, 0.4467, 0.4533, 0.46, 0.4667, 0.4733, 0.48, 0.4867, 0.4933, 0.5, 0.5067, 0.5133, 0.52, 0.5267, 0.5333, 0.54, 0.5467, 0.5533, 0.56, 0.5667, 0.5733, 0.58, 0.5867, 0.5933, 0.6, 0.6067, 0.6133, 0.62, 0.6267, 0.6333, 0.64, 0.6467, 0.6533, 0.66, 0.6667, 0.6733, 0.68, 0.6867, 0.6933, 0.7, 0.7067, 0.7133, 0.72, 0.7267, 0.7333, 0.74, 0.7467, 0.7533, 0.76, 0.7667, 0.7733, 0.78, 0.7867, 0.7933, 0.8, 0.8067, 0.8133, 0.82, 0.8267, 0.8333, 0.84, 0.8467, 0.8533, 0.86, 0.8667, 0.8733, 0.88, 0.8867, 0.8933, 0.9, 0.9067, 0.9133, 0.92, 0.9267, 0.9333, 0.94, 0.9467, 0.9533, 0.96, 0.9667, 0.9733, 0.98, 0.9867, 0.9933, 1],
                  y: [0, 0.3681, 0.6845, 0.9048, 0.998, 0.9511, 0.7705, 0.4818, 0.1253, -0.2487, -0.5878, -0.8443, -0.9823, -0.9823, -0.8443, -0.5878, -0.2487, 0.1253, 0.4818, 0.7705, 0.9511, 0.998, 0.9048, 0.6845, 0.3681, 0, -0.3681, -0.6845, -0.9048, -0.998, -0.9511, -0.7705, -0.4818, -0.1253, 0.2487, 0.5878, 0.8443, 0.9823, 0.9823, 0.8443, 0.5878, 0.2487, -0.1253, -0.4818, -0.7705, -0.9511, -0.998, -0.9048, -0.6845, -0.3681, 0, 0.3681, 0.6845, 0.9048, 0.998, 0.9511, 0.7705, 0.4818, 0.1253, -0.2487, -0.5878, -0.8443, -0.9823, -0.9823, -0.8443, -0.5878, -0.2487, 0.1253, 0.4818, 0.7705, 0.9511, 0.998, 0.9048, 0.6845, 0.3681, 0, -0.3681, -0.6845, -0.9048, -0.998, -0.9511, -0.7705, -0.4818, -0.1253, 0.2487, 0.5878, 0.8443, 0.9823, 0.9823, 0.8443, 0.5878, 0.2487, -0.1253, -0.4818, -0.7705, -0.9511, -0.998, -0.9048, -0.6845, -0.3681, 0, 0.3681, 0.6845, 0.9048, 0.998, 0.9511, 0.7705, 0.4818, 0.1253, -0.2487, -0.5878, -0.8443, -0.9823, -0.9823, -0.8443, -0.5878, -0.2487, 0.1253, 0.4818, 0.7705, 0.9511, 0.998, 0.9048, 0.6845, 0.3681, 0, -0.3681, -0.6845, -0.9048, -0.998, -0.9511, -0.7705, -0.4818, -0.1253, 0.2487, 0.5878, 0.8443, 0.9823, 0.9823, 0.8443, 0.5878, 0.2487, -0.1253, -0.4818, -0.7705, -0.9511, -0.998, -0.9048, -0.6845, -0.3681, 0],
                  label: 'a 9 Hz wave'
                },
                {
                  kind: 'scatter',
                  x: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
                  y: [0, -0.5878, -0.9511, -0.9511, -0.5878, 0, 0.5878, 0.9511, 0.9511, 0.5878, 0],
                  label: '10 samples per second'
                },
                {
                  kind: 'line',
                  x: [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12, 0.14, 0.16, 0.18, 0.2, 0.22, 0.24, 0.26, 0.28, 0.3, 0.32, 0.34, 0.36, 0.38, 0.4, 0.42, 0.44, 0.46, 0.48, 0.5, 0.52, 0.54, 0.56, 0.58, 0.6, 0.62, 0.64, 0.66, 0.68, 0.7, 0.72, 0.74, 0.76, 0.78, 0.8, 0.82, 0.84, 0.86, 0.88, 0.9, 0.92, 0.94, 0.96, 0.98, 1],
                  y: [0, -0.1253, -0.2487, -0.3681, -0.4818, -0.5878, -0.6845, -0.7705, -0.8443, -0.9048, -0.9511, -0.9823, -0.998, -0.998, -0.9823, -0.9511, -0.9048, -0.8443, -0.7705, -0.6845, -0.5878, -0.4818, -0.3681, -0.2487, -0.1253, 0, 0.1253, 0.2487, 0.3681, 0.4818, 0.5878, 0.6845, 0.7705, 0.8443, 0.9048, 0.9511, 0.9823, 0.998, 0.998, 0.9823, 0.9511, 0.9048, 0.8443, 0.7705, 0.6845, 0.5878, 0.4818, 0.3681, 0.2487, 0.1253, 0],
                  label: 'what the samples suggest: 1 Hz',
                  dashed: true
                }
              ]
            }
          },
          {
            t: 'p',
            text: 'In the aliasing chart a 9 Hz wave is sampled only 10 times a second, when it needs more than 18. The samples fit a slow 1 Hz wave perfectly, so the recording plays back the wrong note. The same effect makes spinning wheels in films seem to turn slowly backwards.'
          },
          {
            t: 'example',
            title: 'How big is a recording?',
            question: 'Find the uncompressed size of a 3-minute song in CD quality, and of a 1-minute voice message recorded at 8000 samples per second, 8 bits, one channel.',
            steps: [
              'Song: 44 100 samples per second × 16 bits × 2 channels × 180 seconds = 254 016 000 bits.',
              'Divide by 8: 31 752 000 bytes ≈ 31.8 MB.',
              'Voice message: 8000 × 8 × 1 × 60 = 3 840 000 bits = 480 000 bytes = 480 kB.',
              'The voice message is about 22 times smaller per second (64 000 bits against 1 411 200). Its 8000 samples per second can only capture frequencies below 4000 Hz, enough for speech but not for music.'
            ],
            answer: 'About 31.8 MB for the song and 480 kB for the voice message.'
          },
          {
            t: 'code',
            title: 'Sampling and quantising a wave',
            code: `import math

samples = 16       # samples per cycle (few, so we can read them)
depth = 3          # bits per sample: 2**3 = 8 levels
levels = 2**depth

worst, codes = 0, []
for k in range(samples):
    y = math.sin(2 * math.pi * k / samples)    # the true signal
    q = round((y + 1) / 2 * (levels - 1))      # nearest level 0 to 7
    back = q / (levels - 1) * 2 - 1            # what we can rebuild
    worst = max(worst, abs(back - y))
    codes.append(format(q, f'0{depth}b'))
print(' '.join(codes))
print(f'largest error {worst:.3f}, half a step {1 / (levels - 1):.3f}')

def sound_bytes(rate, depth, channels, seconds):
    return rate * depth * channels * seconds // 8

print(f'CD song: {sound_bytes(44100, 16, 2, 180):,} bytes')
print(f'voice message: {sound_bytes(8000, 8, 1, 60):,} bytes')`,
            output: `100 101 110 111 111 111 110 101 100 010 001 000 000 000 001 010
largest error 0.143, half a step 0.143
CD song: 31,752,000 bytes
voice message: 480,000 bytes`,
            explain: [
              'The level q is the signal scaled from the range −1 to 1 onto 0 to 7 and rounded; each level is stored as 3 bits. These 16 three-bit codes are the whole recording, 48 bits.',
              'The largest error equals half a step, as the theory says. Try `depth = 8`: the error falls to about 0.004.'
            ]
          },
          {
            t: 'p',
            text: '**Compression.** Uncompressed media is big, so almost every file is **compressed**: stored in fewer bits. **Lossless** compression rebuilds the exact original, which is essential for text, programs and game saves. **Lossy** compression throws away detail people barely notice, such as sounds hidden by louder ones or tiny colour changes, and is used for photos, music and video because it shrinks files far more.'
          },
          {
            t: 'p',
            text: 'The simplest lossless method is **run-length encoding** (RLE): replace each run of repeated symbols by a count and the symbol. A row of pixels WWWWWWWWBBBWWWWW becomes 8W3B5W, 16 symbols in 6. RLE works brilliantly on pictures with large flat areas, such as icons and diagrams, and badly on data without runs: ABCD becomes 1A1B1C1D, twice as long.'
          },
          {
            t: 'code',
            title: 'Run-length encoding',
            code: `def rle_encode(s):
    out, i = '', 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1                     # j is now the end of the run
        out += f'{j - i}{s[i]}'
        i = j
    return out

def rle_decode(code):
    out, count = '', ''
    for ch in code:
        if ch.isdigit():
            count += ch                # a count can have several digits
        else:
            out += ch * int(count)
            count = ''
    return out

for s in ['WWWWWWWWBBBWWWWW', '..####..', 'ABCD', 'A' * 40]:
    e = rle_encode(s)
    print(f'{len(s):2d} -> {len(e):2d} chars: {e:<10} '
          f'decodes back: {rle_decode(e) == s}')`,
            output: `16 ->  6 chars: 8W3B5W     decodes back: True
 8 ->  6 chars: 2.4#2.     decodes back: True
 4 ->  8 chars: 1A1B1C1D   decodes back: True
40 ->  3 chars: 40A        decodes back: True`,
            explain: [
              'The inner loop moves j to the end of the current run, so `j - i` is the run length. The decoder collects digits until it meets a symbol, which lets counts like 40 have two digits.',
              'This simple version cannot store text that contains digits, because a count and a symbol would look alike; real formats store counts in separate bytes. Every result decodes back exactly: RLE is lossless.'
            ]
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'No lossless method can shrink every file',
            text: [
              'There are 2ⁿ different files of n bits, but only 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1 files that are shorter.',
              'A lossless compressor must give different files different outputs (or it could not undo them), so at least one n-bit file cannot get shorter. Compression works only because real data has patterns.'
            ]
          },
          {
            t: 'p',
            text: 'This counting argument (the pigeonhole principle) uses the sum from the lesson on bits and binary numbers. It ties back to Shannon’s measure of information too: text in a real language has far less than 8 bits of information per character, because letters and words repeat in predictable ways, and good compressors such as the one in ZIP files squeeze out that redundancy. Random data has no patterns, so it does not compress, as the next code shows with Python’s `zlib`.'
          },
          {
            t: 'code',
            title: 'Patterns compress, noise does not',
            code: `import random
import zlib

random.seed(1)
text = ('the club newsletter is out on Friday. ' * 30).encode()
noise = bytes(random.randrange(256) for _ in range(len(text)))

for name, data in [('repeated text', text), ('random bytes', noise)]:
    packed = zlib.compress(data)
    smaller = len(packed) < len(data)
    quarter = len(packed) < len(data) // 4
    same = zlib.decompress(packed) == data
    print(f'{name}: smaller {smaller}, under a quarter {quarter}, '
          f'lossless {same}')`,
            output: `repeated text: smaller True, under a quarter True, lossless True
random bytes: smaller False, under a quarter False, lossless True`,
            explain: [
              '`zlib` is a real lossless compressor (the method inside ZIP and PNG files). The 1140 bytes of repeated text shrink to under a quarter of their size; the 1140 random bytes do not shrink at all (they even grow slightly).',
              'Both decompress back to exactly the original bytes. Lossy formats could not pass that test, and do not try to.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls: a text file is only meaningful with its encoding, so always say which one (use UTF-8); the length of a string in characters is not its size in bytes; image size grows with the square of the resolution (double the width and height and the file is 4 times bigger); and compressing an already compressed file, such as a photo, gains almost nothing.'
          },
          {
            t: 'p',
            text: 'You can now trace a letter, a colour and a sound all the way down to bits. The next unit, on logic gates and circuits, goes one level lower still: how the switches inside a chip combine bits, starting with Boolean logic. Later units reuse this lesson too: text encoding returns in the lesson on the web, and the parity and checksums of the lesson on error detection protect exactly these bytes.'
          }
        ],
        practice: [
          {
            q: 'Decode the ASCII bytes 01000011 01010011 00100001. Then write the code of the small letter c in binary.',
            a: '01000011₂ = 64 + 2 + 1 = 67, which is C (65 is A, so 67 is the third letter). 01010011₂ = 64 + 16 + 2 + 1 = 83, which is S (65 + 18, the 19th letter). 00100001₂ = 33, which is !. The message is CS! The small letter c is 32 more than C: 67 + 32 = 99 = 01100011₂, the same bits as C with the bit worth 32 switched on.'
          },
          {
            q: 'Encode π (U+03C0) in UTF-8. How many characters and how many bytes are there in π = 3.14?',
            a: '3C0₁₆ = 960 lies between 80₁₆ and 7FF₁₆, so 2 bytes with 11 x places. 960 in 11 bits is 01111000000. Split 5 + 6: 01111 and 000000. Pour into 110xxxxx 10xxxxxx: 11001111 10000000 = CF 80. The text π = 3.14 has 8 characters (π, space, =, space, 3, ., 1, 4): π takes 2 bytes and the other 7 are ASCII, 1 byte each, so 9 bytes.'
          },
          {
            q: 'A 640 × 480 picture is stored in 8-bit greyscale and in 24-bit colour. Find both sizes in bytes. What happens to the colour size if the width and height are both halved? And how many bytes does a 10-second mono recording take at 22 050 samples per second and 16 bits?',
            a: 'Greyscale: 640 × 480 = 307 200 pixels × 1 byte = 307 200 bytes. Colour: 307 200 × 3 = 921 600 bytes. Halving both sides gives 320 × 240 = 76 800 pixels, a quarter of the pixels, so 230 400 bytes: a quarter of the size. Sound: 22 050 × 16 × 1 × 10 = 3 528 000 bits ÷ 8 = 441 000 bytes.'
          },
          {
            q: 'Run-length encode WWWWBBBBBBBBBBBBW. Then explain why the scheme in this lesson goes wrong for the text 1112222.',
            a: 'The runs are 4 W, 12 B and 1 W, so the code is 4W12B1W: 7 characters instead of 17. For 1112222 the runs are three 1s and four 2s, giving 3142. But a decoder cannot tell counts from symbols when the symbols are digits: 3142 could mean three 1s and four 2s, or 314 copies of 2. Real formats avoid this by storing each count in its own byte, or by marking where counts start.'
          }
        ],
        exercises: [
          {
            task: 'Write `rle_encode(s)` that replaces each run of a repeated character by its length and the character. Print the codes of the three strings below, one per line, exactly like `WWWWWWWWBBBWWWWW -> 8W3B5W`.',
            starter: `def rle_encode(s):
    out = ''
    # Find each run: where it starts, where it ends, which character.
    return out

for s in ['WWWWWWWWBBBWWWWW', '..####..', 'ABBCCCDDDD']:
    print(f'{s} -> {rle_encode(s)}')`,
            hint: 'Use two positions: i at the start of a run and j moving right while `s[j] == s[i]`. Add `f\'{j - i}{s[i]}\'` to the output, then set i = j.',
            solution: `def rle_encode(s):
    out = ''
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        out += f'{j - i}{s[i]}'
        i = j
    return out

for s in ['WWWWWWWWBBBWWWWW', '..####..', 'ABBCCCDDDD']:
    print(f'{s} -> {rle_encode(s)}')`,
            output: `WWWWWWWWBBBWWWWW -> 8W3B5W
..####.. -> 2.4#2.
ABBCCCDDDD -> 1A2B3C4D`
          },
          {
            task: 'Write `utf8_length(cp)` that returns how many bytes UTF-8 uses for the code point cp (use the four ranges in the table, not `.encode`). Then, for each word below, print the number of characters and the total number of bytes, exactly like `café: 4 characters, 5 bytes`.',
            starter: `def utf8_length(cp):
    # 1, 2, 3 or 4 bytes, depending on the range of cp
    return 1

for word in ['hello', 'café', 'naïve', 'π≈3.14', '你好', '😀!']:
    total = sum(utf8_length(ord(ch)) for ch in word)
    print(f'{word}: {len(word)} characters, {total} bytes')`,
            hint: 'Compare with the range limits in hex: below 0x80 is 1 byte, below 0x800 is 2, below 0x10000 is 3, and everything else is 4.',
            solution: `def utf8_length(cp):
    if cp < 0x80:
        return 1
    if cp < 0x800:
        return 2
    if cp < 0x10000:
        return 3
    return 4

for word in ['hello', 'café', 'naïve', 'π≈3.14', '你好', '😀!']:
    total = sum(utf8_length(ord(ch)) for ch in word)
    print(f'{word}: {len(word)} characters, {total} bytes')`,
            output: `hello: 5 characters, 5 bytes
café: 4 characters, 5 bytes
naïve: 5 characters, 6 bytes
π≈3.14: 6 characters, 9 bytes
你好: 2 characters, 6 bytes
😀!: 2 characters, 5 bytes`
          },
          {
            task: 'Write `hex_code(r, g, b)` that returns a colour code such as `#FF8800`, and `grey(r, g, b)` that returns `round(0.299 * r + 0.587 * g + 0.114 * b)`. Print each colour below exactly like `(255, 136, 0) -> #FF8800, grey 156`.',
            starter: `def hex_code(r, g, b):
    return '#'

def grey(r, g, b):
    return 0

for rgb in [(255, 136, 0), (0, 128, 0), (200, 30, 60), (255, 255, 255)]:
    print(f'{rgb} -> {hex_code(*rgb)}, grey {grey(*rgb)}')`,
            hint: 'The format code `02X` writes a whole number as two capital hex digits, padded with a 0: `f\'{136:02X}\'` is `88` and `f\'{0:02X}\'` is `00`.',
            solution: `def hex_code(r, g, b):
    return f'#{r:02X}{g:02X}{b:02X}'

def grey(r, g, b):
    return round(0.299 * r + 0.587 * g + 0.114 * b)

for rgb in [(255, 136, 0), (0, 128, 0), (200, 30, 60), (255, 255, 255)]:
    print(f'{rgb} -> {hex_code(*rgb)}, grey {grey(*rgb)}')`,
            output: `(255, 136, 0) -> #FF8800, grey 156
(0, 128, 0) -> #008000, grey 75
(200, 30, 60) -> #C81E3C, grey 84
(255, 255, 255) -> #FFFFFF, grey 255`
          }
        ]
      }
    ]
  }
];
