import type { ClassUnit } from './types';

// Computer science: cryptography and security.
export const CS_6: ClassUnit[] = [
  {
    id: 'cs-crypto',
    title: 'Cryptography and security',
    summary: 'Build ciphers, hashes, message authentication codes, key exchange and signatures in Python, break the weak ones you made yourself, and understand what really keeps messages, passwords and websites safe.',
    lessons: [
      {
        id: 'cs-classical-ciphers',
        title: 'Classical ciphers and how they were broken',
        summary: 'Encrypt and decrypt with the Caesar, substitution and Vigenère ciphers, break them with frequency analysis and the index of coincidence, and explain why a large key space is necessary but not enough.',
        blocks: [
          {
            t: 'p',
            text: '**Cryptography** is the science of protecting information while other people can see it, as it crosses a network or sits on a disk. A browser padlock (see the lesson on the web), a phone unlocking and a note sent between friends all rely on it. This unit builds it up from 2000-year-old letter games to the mathematics that protects the internet today, with one aim: to understand how the protection works, so that you can use it well and recognise when it is weak.'
          },
          {
            t: 'p',
            text: 'The readable message is the **plaintext** and the scrambled version the **ciphertext**. Turning one into the other is **encryption**, turning it back is **decryption**, and the method is a **cipher**. By tradition the sender is Alice, the receiver Bob, and the eavesdropper, who can read everything that passes between them, Eve.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Ciphers, keys and Kerckhoffs’s principle',
            text: [
              'A **cipher** is a pair of algorithms that use a secret **key** k: encryption turns a plaintext p into a ciphertext `c = E(k, p)`, and decryption undoes it, so `D(k, E(k, p)) = p` for every key and plaintext.',
              'The **key space** is the set of all possible keys. Its size, often written as a power of 2 (2ⁿ keys means an n-bit key), counts how many keys an attacker might have to try.',
              '**Kerckhoffs’s principle** (1883): a cipher must stay secure even if everything about it except the key is public. Methods leak (programs get copied, devices taken apart); a short key is easy to keep secret and to change.'
            ]
          },
          {
            t: 'p',
            text: 'The best-known early cipher is named after Julius Caesar, who, according to the Roman historian Suetonius, wrote private letters with every letter moved three places along the alphabet: A became D, B became E, and so on. At the end of the alphabet the count wraps round to the start, so X became A, Y became B and Z became C. The key is the size of the shift.'
          },
          {
            t: 'p',
            text: 'To compute with letters, number them A = 0, B = 1, …, Z = 25 (the ASCII code minus 65, from the lesson on text, images and sound). Moving forward k places is adding k, and the wrap-round is **modular arithmetic**: `x mod 26` is the remainder when x is divided by 26, like a clock with 26 hours. So 25 + 3 = 28 and 28 mod 26 = 2, which is C. Modular arithmetic returns in a big way in the lesson on public-key cryptography.'
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'The Caesar cipher',
            text: [
              'Number the letters A = 0, …, Z = 25 and choose a key k from 0 to 25.',
              'Encryption: `c = (p + k) mod 26` for each plaintext letter p. Decryption: `p = (c − k) mod 26`.',
              'Spaces and punctuation are left alone (or removed, which hides the word lengths). Shifting back by k is the same as shifting forward by 26 − k.'
            ]
          },
          {
            t: 'table',
            caption: 'Caesar with key 3, letter by letter',
            head: ['Letter', 'Number p', 'p + 3', '(p + 3) mod 26', 'Cipher letter'],
            rows: [
              ['H', '7', '10', '10', 'K'],
              ['E', '4', '7', '7', 'H'],
              ['L', '11', '14', '14', 'O'],
              ['O', '14', '17', '17', 'R'],
              ['W', '22', '25', '25', 'Z'],
              ['X', '23', '26', '**0**', 'A'],
              ['Y', '24', '27', '**1**', 'B'],
              ['Z', '25', '28', '**2**', 'C']
            ]
          },
          {
            t: 'example',
            title: 'Encrypting and decrypting with Caesar',
            question: 'Encrypt ZEBRA with key 3, then decrypt the result.',
            steps: [
              'Letters to numbers: Z = 25, E = 4, B = 1, R = 17, A = 0.',
              'Add 3 and reduce mod 26: 28 → 2, 7, 4, 20, 3. As letters: CHEUD.',
              'To decrypt, subtract 3: −1, 4, 1, 17, 0.',
              'Reduce mod 26. The remainder of −1 is 25, because −1 = (−1) × 26 + 25. So we get 25, 4, 1, 17, 0, which is ZEBRA.'
            ],
            answer: 'ZEBRA encrypts to CHEUD and decrypts back to ZEBRA: the Z wrapped round to C on the way in and back to Z on the way out.'
          },
          {
            t: 'code',
            title: 'The Caesar cipher, and Eve trying every key',
            code: `def shift_letter(ch, k):
    if 'A' <= ch <= 'Z':
        return chr((ord(ch) - 65 + k) % 26 + 65)
    if 'a' <= ch <= 'z':
        return chr((ord(ch) - 97 + k) % 26 + 97)
    return ch            # spaces, digits and punctuation stay put

def caesar(text, k):
    return ''.join(shift_letter(ch, k) for ch in text)

msg = 'Meet me by the old oak tree at four.'
secret = caesar(msg, 3)
print('ciphertext:', secret)
print('decrypted: ', caesar(secret, -3))
print('shift 23:  ', caesar(secret, 23))

# Eve does not know the key, so she tries all of them
for k in range(1, 26):
    if k <= 4 or k >= 24:
        print(f'key {k:2}: {caesar(secret, -k)}')`,
            output: `ciphertext: Phhw ph eb wkh rog rdn wuhh dw irxu.
decrypted:  Meet me by the old oak tree at four.
shift 23:   Meet me by the old oak tree at four.
key  1: Oggv og da vjg qnf qcm vtgg cv hqwt.
key  2: Nffu nf cz uif pme pbl usff bu gpvs.
key  3: Meet me by the old oak tree at four.
key  4: Ldds ld ax sgd nkc nzj sqdd zs entq.
key 24: Rjjy rj gd ymj tqi tfp ywjj fy ktzw.
key 25: Qiix qi fc xli sph seo xvii ex jsyv.`,
            explain: [
              '`ord(ch) - 65` turns A to Z into 0 to 25, `% 26` wraps round, and `chr(… + 65)` turns the number back into a letter. Small letters work the same way from 97, the ASCII code of a.',
              'Decrypting is encrypting with −k. Python’s `%` gives a result from 0 to 25 even for a negative number: `(2 - 3) % 26` is 25. Shift 23 also decrypts, because −3 and 23 are the same number mod 26.',
              'Eve’s loop tries every key (only a few are printed). With just 25 keys the search is instant, and one line obviously reads as English.'
            ]
          },
          {
            t: 'p',
            text: 'That loop is a **brute-force** attack, or **exhaustive key search**: try every key until one works. To resist it a cipher needs a key space too big to search. The natural improvement is the **substitution cipher**, whose key is any rearrangement of the alphabet (A→Q, B→W, C→E and so on, no two letters sent to the same one).'
          },
          {
            t: 'p',
            text: 'How many keys is that? A can go to any of 26 letters, B to any of the 25 left, C to any of 24, and so on, so there are `26! = 26 × 25 × … × 1 ≈ 4.03 × 10²⁶` keys, about 2⁸⁸. At a billion keys a second, trying them all would take about 13 billion years, roughly the age of the universe. Yet substitution ciphers were broken routinely for a thousand years, without trying keys at all.'
          },
          {
            t: 'p',
            text: 'The trick, first written down by the Arab scholar al-Kindi in the 9th century, is **frequency analysis**. In long English texts E makes up about 12.7% of the letters, T 9.1%, A 8.2% and O 7.5%, while J, Q, X and Z are each well under 1%. A substitution cipher renames the letters but cannot change how often each appears: if Q is the most common ciphertext letter, Q probably stands for E.'
          },
          {
            t: 'code',
            title: 'Frequency analysis on your own text',
            code: `from collections import Counter
from bedrock import bar, show

text = ('Every Thursday after school the astronomy club meets in the '
        'science lab. We set up the old telescope on the roof, wait for '
        'the clouds to clear and take turns looking at the moon, the '
        'planets and any bright star we can find. Last month we watched '
        'Jupiter and counted four of its moons, which looked like tiny '
        'beads on a string. Next term we want to photograph the rings of '
        'Saturn and keep a shared notebook of everything we see, so that '
        'new members can learn from it. If you would like to join, come '
        'to the lab on Thursday and bring a warm coat, because the roof '
        'gets very cold at night.')

letters = [ch for ch in text.upper() if 'A' <= ch <= 'Z']
counts = Counter(letters)
n = len(letters)
print('letters:', n)
for ch, c in counts.most_common(8):
    print(f'{ch}: {c:3}  {100 * c / n:4.1f}%')
missing = [ch for ch in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' if ch not in counts]
print('never used:', ''.join(missing))

abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
bar(list(abc), [100 * counts[ch] / n for ch in abc], label='our text')
show(title='Letter frequencies in the club notice',
     xlabel='letter', ylabel='% of letters')`,
            output: `letters: 462
E:  55  11.9%
T:  50  10.8%
O:  46  10.0%
A:  36   7.8%
N:  35   7.6%
R:  27   5.8%
S:  25   5.4%
H:  24   5.2%
never used: QZ`,
            explain: [
              '`Counter` counts how often each letter appears, and `most_common(8)` lists the eight most frequent with their counts.',
              'With only 462 letters, E and T already lead, close to the typical English order E, T, A, O. A short text wanders from the typical figures: here O beats A, and Q and Z never appear at all.',
              'Try it on your own writing by pasting a paragraph into `text`. Above about 300 letters, the top few are nearly always among E, T, A, O, I and N.'
            ]
          },
          {
            t: 'p',
            text: 'Encrypt the same notice with a Caesar shift of 3 and the whole pattern slides three places to the right: the tall peak of E lands on H and the peak of T lands on W. Lining up the two patterns reveals the key.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Typical English and the Caesar ciphertext (key 3)',
              xlabel: 'letter position (A = 0, B = 1, …, Z = 25)',
              ylabel: '% of letters',
              series: [
                { kind: 'line', x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], y: [8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2.0, 6.1, 7.0, 0.15, 0.77, 4.0, 2.4, 6.7, 7.5, 1.9, 0.095, 6.0, 6.3, 9.1, 2.8, 0.98, 2.4, 0.15, 2.0, 0.074], label: 'typical English plaintext', dashed: true },
                { kind: 'line', x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], y: [0.2, 1.9, 0.0, 7.8, 1.9, 3.5, 3.7, 11.9, 2.4, 1.9, 5.2, 4.3, 0.4, 1.5, 3.7, 2.4, 7.6, 10.0, 1.5, 0.0, 5.8, 5.4, 10.8, 2.8, 0.6, 2.6], label: 'club notice after Caesar 3' }
              ],
              marks: [
                { x: 4, y: 12.7, label: 'E' },
                { x: 7, y: 11.9, label: 'H (was E)' },
                { x: 19, y: 9.1, label: 'T' },
                { x: 22, y: 10.8, label: 'W (was T)' }
              ]
            }
          },
          {
            t: 'p',
            text: 'A computer does the lining up with a score. If a candidate decryption has n letters, letter i should appear about `Eᵢ = n × (English % of letter i) ÷ 100` times. If it actually appears Oᵢ times, the **chi-squared statistic** `χ² = Σ (Oᵢ − Eᵢ)² ÷ Eᵢ` adds up how far the counts are from English. The right key gives the decryption that looks most like English, which is the one with the smallest χ².'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Breaking a Caesar cipher by frequency',
            text: [
              '1. For each key k = 0, 1, …, 25, decrypt with k and compute χ² of the result against typical English.',
              '2. Pick the key with the smallest χ². If it is not clearly below the rest, the text is too short or is not a Caesar cipher.',
              '3. For a substitution cipher, use the counts to guess the common letters (E, T, A, O), then fix the rest from words such as THE and AND.'
            ]
          },
          {
            t: 'code',
            title: 'A computer breaks Caesar by counting',
            code: `from collections import Counter

# Typical % of each letter A-Z in long English texts (approximate)
ENGLISH = [8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2.0, 6.1, 7.0, 0.15, 0.77,
           4.0, 2.4, 6.7, 7.5, 1.9, 0.095, 6.0, 6.3, 9.1, 2.8, 0.98,
           2.4, 0.15, 2.0, 0.074]

def caesar(text, k):
    return ''.join(chr((ord(c) - 65 + k) % 26 + 65) if 'A' <= c <= 'Z'
                   else c for c in text.upper())

def chi_squared(text):
    letters = [c for c in text if 'A' <= c <= 'Z']
    n = len(letters)
    counts = Counter(letters)
    total = 0.0
    for i in range(26):
        expected = n * ENGLISH[i] / 100
        total += (counts[chr(65 + i)] - expected) ** 2 / expected
    return total

secret = caesar('Next term we want to photograph the rings of Saturn '
                'and keep a shared notebook of everything we see.', 11)
print(secret)
scores = sorted((chi_squared(caesar(secret, -k)), k) for k in range(26))
for score, k in scores[:3]:
    print(f'key {k:2}: chi-squared {score:7.1f}  {caesar(secret, -k)[:24]}')
print(f'worst key {scores[-1][1]}: chi-squared {scores[-1][0]:.0f}')`,
            output: `YPIE EPCX HP HLYE EZ ASZEZRCLAS ESP CTYRD ZQ DLEFCY LYO VPPA L DSLCPO YZEPMZZV ZQ PGPCJESTYR HP DPP.
key 11: chi-squared    25.5  NEXT TERM WE WANT TO PHO
key 23: chi-squared   141.6  BSLH HSFA KS KOBH HC DVC
key 22: chi-squared   199.5  CTMI ITGB LT LPCI ID EWD
worst key 16: chi-squared 3410`,
            explain: [
              '`ENGLISH` holds the typical percentages for A to Z. They vary a little between sources, but the method only needs the rough shape.',
              'Dividing by Eᵢ in χ² means a missing rare letter (expected about 0.1 times) hardly matters, while a missing E (expected about 10 times here) adds a lot.',
              'Key 11 scores about 26, far below the runner-up at about 142, and the worst key scores over 3000. The computer found the key without anyone reading a single candidate.'
            ]
          },
          {
            t: 'check',
            q: 'In a long substitution ciphertext the most common letter is R, and the three-letter word JXR appears again and again. What are your first guesses?',
            a: 'R is probably E. The most common three-letter English word is THE, which ends in E, just as JXR ends in R. So guess J = T, X = H and R = E, then look for AND and THAT to fix more letters.'
          },
          {
            t: 'p',
            text: 'The fix that held out for three centuries was to use **several** Caesar shifts in turn. In the **Vigenère cipher** (described by Giovan Battista Bellaso in 1553, later named after Blaise de Vigenère) the key is a word, say COMET. Its letters give the shifts C = 2, O = 14, M = 12, E = 4 and T = 19, used in turn and then repeated. With a key of length L, letter number i (counting from 0) becomes `cᵢ = (pᵢ + kⱼ) mod 26` where `j = i mod L`.'
          },
          {
            t: 'p',
            text: 'Now the same plaintext letter turns into different ciphertext letters depending on where it stands, so the E peak is shared out among several letters and the frequency chart flattens. It was long called le chiffre indéchiffrable, the indecipherable cipher.'
          },
          {
            t: 'example',
            title: 'Vigenère by hand',
            question: 'Encrypt MEET AT NOON with the key SKY. Spaces are kept and do not use up key letters.',
            steps: [
              'The shifts S = 18, K = 10, Y = 24 repeat over the ten letters: S K Y S K Y S K Y S above M E E T A T N O O N.',
              'M (12) + 18 = 30 → 4, E. E (4) + 10 = 14, O. E (4) + 24 = 28 → 2, C.',
              'T (19) + 18 = 37 → 11, L. A (0) + 10 = 10, K. T (19) + 24 = 43 → 17, R.',
              'N (13) + 18 = 31 → 5, F. O (14) + 10 = 24, Y. O (14) + 24 = 38 → 12, M. N (13) + 18 = 31 → 5, F.',
              'With the spaces back: EOCL KR FYMF. The two E’s of MEET became O and C, and the two O’s of NOON became Y and M.'
            ],
            answer: 'MEET AT NOON encrypts to EOCL KR FYMF. Decrypting subtracts the same shifts in the same order.'
          },
          {
            t: 'code',
            title: 'Vigenère, and how it flattens the letter counts',
            code: `from collections import Counter

def vigenere(text, key, sign=1):
    out, i = [], 0
    for ch in text.upper():
        if 'A' <= ch <= 'Z':
            k = ord(key[i % len(key)]) - 65     # shift for this letter
            out.append(chr((ord(ch) - 65 + sign * k) % 26 + 65))
            i += 1
        else:
            out.append(ch)
    return ''.join(out)

plain = 'SEE YOU AT THE TELESCOPE'
secret = vigenere(plain, 'COMET')
print(secret)
print(vigenere(secret, 'COMET', -1))
print('E becomes:', ' '.join(c for p, c in zip(plain, secret) if p == 'E'))

def letters_of(text):
    return [ch for ch in text.upper() if 'A' <= ch <= 'Z']

def ic(text):
    s = letters_of(text)
    n = len(s)
    return sum(c * (c - 1) for c in Counter(s).values()) / (n * (n - 1))

text = ('Every Thursday after school the astronomy club meets in the '
        'science lab. We set up the old telescope on the roof, wait for '
        'the clouds to clear and take turns looking at the moon.')
print(f'IC of the plaintext:   {ic(text):.4f}')
print(f'IC after Caesar 3:     {ic(vigenere(text, "D")):.4f}')
print(f'IC after Vigenere:     {ic(vigenere(text, "COMET")):.4f}')
print(f'IC of uniform letters: {1 / 26:.4f}')`,
            output: `USQ CHW OF XAG HQPXUQATX
SEE YOU AT THE TELESCOPE
E becomes: S Q G Q X X
IC of the plaintext:   0.0685
IC after Caesar 3:     0.0685
IC after Vigenere:     0.0453
IC of uniform letters: 0.0385`,
            explain: [
              '`i` counts letters only, so spaces do not use up key letters, and `sign = -1` decrypts. A one-letter key such as "D" is just a Caesar cipher.',
              'The six E’s become S, Q, G, Q, X and X: one letter, four disguises, so the most common ciphertext letter no longer points at E.',
              'The index of coincidence (IC, defined below) is the same for the plaintext and the Caesar ciphertext, because renaming letters cannot change how often letters repeat. Vigenère pushes it down towards 0.0385, the value for uniformly random letters.'
            ]
          },
          {
            t: 'p',
            text: 'How was it broken? In the 1850s Charles Babbage (who did not publish) and in 1863 Friedrich Kasiski noticed that a common word such as THE, falling twice at the same point in the key cycle, is encrypted the same way twice. The distance between such repeats is a multiple of the key length. In the 1920s William Friedman turned this into statistics with the index of coincidence.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The index of coincidence',
            text: [
              'For a text of N letters in which letter i appears nᵢ times, the **index of coincidence** is `IC = Σ nᵢ(nᵢ − 1) ÷ (N(N − 1))`.',
              'It is the probability that two letters picked from two different random positions in the text are the same letter.',
              'English text has IC ≈ 0.066. Letters chosen uniformly at random have IC ≈ 1/26 ≈ 0.0385. A Caesar or substitution cipher leaves the IC unchanged, because it only renames the letters.'
            ]
          },
          {
            t: 'p',
            text: 'Why these values? Pick two letters from a long text: the chance that both are A is about p_A², both B about p_B², and so on, so `IC ≈ Σ pᵢ²`, where pᵢ is the fraction of letter i. In English a few letters are very common, which makes the sum about 0.066. If all 26 letters were equally likely it would be 26 × (1/26)² = 1/26.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Breaking the Vigenère cipher',
            text: [
              '1. For each guess L = 1, 2, 3, …, split the ciphertext into L columns: column j holds letters j, j + L, j + 2L, ….',
              '2. If L is the key length (or a multiple of it), each column used a single key letter, so it is a Caesar cipher with an English-like IC near 0.066. For wrong guesses the columns mix shifts and stay near 0.04.',
              '3. Break each column as a Caesar cipher with χ². The L winning shifts, written as letters, spell the key.'
            ]
          },
          {
            t: 'code',
            title: 'Breaking a Vigenère cipher with statistics alone',
            code: `from collections import Counter

ENGLISH = [8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2.0, 6.1, 7.0, 0.15, 0.77,
           4.0, 2.4, 6.7, 7.5, 1.9, 0.095, 6.0, 6.3, 9.1, 2.8, 0.98,
           2.4, 0.15, 2.0, 0.074]
secret = ('PPRRPEBHRJOULAWEYESTSIBLKSYNSKCIAODJWYUSXYRTJTHGHVDWVEENYYAS'
          'HYFEKFJGHVZFQTVWYFCFAYBNKSYEOFQQNIKQIETYPWYOLOMGOTWYNRRYXGAB'
          'PNHREDFBOBTHTAKEBRMFZHGHVAFNNVEMNNULHLBITAUTJEUEWVNUAFZYXYAJ'
          'EGBNKSQRWREWUEUUOCIKPLNNUNIHNKPXSOLCISIKDGBOEDQUITSFBOBPXYIB'
          'PNVNPMYNDJZHNSKCCAGEPRGTVCGJENLHGTFABBTFRLNPYEBRRZYAFOWDUGUI'
          'YUADBPYCAJSUEEUYIGESZIXOWPPRRPEBVNXHYFEVDIGHREHRWDPGOEIDWNNC'
          'PUENWCIZIKTZLOLHIHLUWCXEKZDBIENIZEKZNUECLVBNKSOESULSNNUMLVNX'
          'LQNRDNINTSPWNUJPNUEIZISGVEMIEIJWBLULNAIXSN')

def ic(s):
    n = len(s)
    return sum(c * (c - 1) for c in Counter(s).values()) / (n * (n - 1))

# Step 1: the key length L whose columns look most like English
for L in range(1, 9):
    avg = sum(ic(secret[i::L]) for i in range(L)) / L
    print(f'L = {L}: average IC {avg:.4f}')
L = max(range(1, 9),
        key=lambda L: sum(ic(secret[i::L]) for i in range(L)) / L)

# Step 2: each column is a Caesar cipher; pick the best shift
def chi_squared(col, shift):
    counts, n = Counter(col), len(col)
    return sum((counts[chr((i + shift) % 26 + 65)] - n * f / 100) ** 2
               / (n * f / 100) for i, f in enumerate(ENGLISH))

key = ''.join(chr(min(range(26), key=lambda s: chi_squared(secret[i::L], s))
                  + 65) for i in range(L))
plain = ''.join(chr((ord(c) - ord(key[j % L])) % 26 + 65)
                for j, c in enumerate(secret))
print('key length', L, 'key', key)
print(plain[:60])`,
            output: `L = 1: average IC 0.0432
L = 2: average IC 0.0428
L = 3: average IC 0.0433
L = 4: average IC 0.0422
L = 5: average IC 0.0670
L = 6: average IC 0.0410
L = 7: average IC 0.0399
L = 8: average IC 0.0418
key length 5 key LUNAR
EVERYTHURSDAYAFTERSCHOOLTHEASTRONOMYCLUBMEETSINTHESCIENCELAB`,
            explain: [
              'The ciphertext is the club notice encrypted with an unknown key, spaces and punctuation removed. `secret[i::L]` takes every L-th letter from position i: the letters that shared one key letter, if L is right.',
              'Only L = 5 gives English-like columns (about 0.067). A multiple such as 10 would also score high, which is why we try small lengths first.',
              '`chi_squared(col, shift)` compares the column’s count of letter i + shift with the English figure for letter i, so each column’s best shift is its key letter. They spell LUNAR. Nobody read anything: statistics alone broke the indecipherable cipher.'
            ]
          },
          {
            t: 'p',
            text: 'Now compare key spaces. A Vigenère key of L letters gives 26ᴸ keys, so 26⁵ ≈ 1.19 × 10⁷ are searched in 0.012 s at 10⁹ keys per second, while 26! keys take 4.03 × 10¹⁷ s, about 1.3 × 10¹⁰ years (a year is about 3.16 × 10⁷ s).'
          },
          {
            t: 'table',
            caption: 'Key spaces of the classical ciphers (search at 10⁹ keys per second)',
            head: ['Cipher', 'Keys', 'Bits', 'Exhaustive search', 'How it falls'],
            rows: [
              ['Caesar', '26', '4.7', '26 ns', 'try every key'],
              ['Vigenère, key length 5', '26⁵ ≈ 1.19 × 10⁷', '23.5', '0.012 s', 'IC, then χ² per column'],
              ['Vigenère, key length 10', '26¹⁰ ≈ 1.41 × 10¹⁴', '47', 'about 39 hours', 'IC, then χ² per column'],
              ['Substitution', '26! ≈ 4.03 × 10²⁶', '88.4', 'about 13 billion years', 'frequency analysis'],
              ['Vigenère, key length 20', '26²⁰ ≈ 1.99 × 10²⁸', '94', 'about 630 billion years', 'the same, with a longer text']
            ]
          },
          {
            t: 'note',
            text: 'Two lessons from 2000 years of broken ciphers. A key space small enough to search is fatal, so a large key space is **necessary**. But it is **not sufficient**: the substitution cipher has 2⁸⁸ keys and a 20-letter Vigenère 2⁹⁴, yet both fall to counting, because the ciphertext still carries the patterns of the plaintext. A good modern cipher must make its output look completely random to anyone without the key.'
          },
          {
            t: 'check',
            q: 'A friend suggests encrypting twice with Caesar, first with key 5 and then with key 8, to make it twice as strong. Is it stronger?',
            a: 'No. Two shifts in a row make a single shift by 5 + 8 = 13 (mod 26), so the result is just a Caesar cipher with key 13, and there are still only 26 possible keys. Combining weak ciphers often gives nothing new.'
          },
          {
            t: 'p',
            text: 'The next lesson moves from letters to bits. Replace "add the key letter mod 26" by "XOR the key bit", use a truly random key as long as the message, never reuse it, and the Vigenère cipher becomes the one-time pad, a cipher that has been proved unbreakable.'
          }
        ],
        practice: [
          {
            q: 'Encrypt OAK TREE with a Caesar key of 10. Then decrypt WKLV LV IXQ, which was made with key 3.',
            a: 'O (14) + 10 = 24 → Y; A (0) + 10 = 10 → K; K (10) + 10 = 20 → U; T (19) + 10 = 29 → 3 → D; R (17) + 10 = 27 → 1 → B; E (4) + 10 = 14 → O, twice. So OAK TREE → YKU DBOO. For the second, subtract 3 from each letter: W → T, K → H, L → I, V → S, I → F, X → U, Q → N, giving THIS IS FUN.'
          },
          {
            q: 'Decrypt ZKHO, made with the Vigenère key OK (spaces would not use up key letters).',
            a: 'The shifts are O = 14 and K = 10, alternating. Z (25) − 14 = 11 → L; K (10) − 10 = 0 → A; H (7) − 14 = −7, and −7 mod 26 = 19 → T; O (14) − 10 = 4 → E. The plaintext is LATE.'
          },
          {
            q: 'Compute the index of coincidence of BANANA and of ABCDEF. Which one looks more like a language, and why is a 6-letter text far too short to judge?',
            a: 'BANANA: N = 6, with A three times, N twice and B once. Σ nᵢ(nᵢ − 1) = 3 × 2 + 2 × 1 + 1 × 0 = 8, and N(N − 1) = 30, so IC = 8/30 ≈ 0.267. ABCDEF: every letter appears once, so every term is 0 and IC = 0. BANANA repeats letters far more than English (0.066) and ABCDEF far less than random letters (0.0385): with so few letters the IC swings wildly, so it is only meaningful for texts of a few hundred letters or more.'
          },
          {
            q: 'To be extra safe, a club encrypts with Vigenère using the key PLUM (length 4) and then encrypts the result again with Vigenère using the key STARRY (length 6). Explain why this is the same as one Vigenère cipher, and find its key length.',
            a: 'Each letter is shifted by one letter of PLUM and then by one letter of STARRY, which is a single shift by the sum mod 26. The pattern of pairs repeats when both keys are back at their start, after the lowest common multiple of 4 and 6, which is 12 letters. So it is a Vigenère cipher with a 12-letter key (made of the sums of the shifts), and the IC method finds length 12 as easily as any other: a longer key, not a new kind of cipher.'
          }
        ],
        exercises: [
          {
            task: 'Write `caesar(text, k)` that shifts capital and small letters by k places (wrapping round), leaving every other character unchanged. Shift 13, called ROT13, is its own inverse. Print `caesar(msg, 13)` on the first line and `caesar(caesar(msg, 13), 13)` on the second, where msg is the given message.',
            starter: `msg = 'Bring your library book on Friday!'

def caesar(text, k):
    # Shift A-Z and a-z by k places; keep everything else.
    return text

print(caesar(msg, 13))
print(caesar(caesar(msg, 13), 13))`,
            hint: 'For a capital letter use `chr((ord(ch) - 65 + k) % 26 + 65)`, and for a small letter the same with 97. Build the result one character at a time and join it.',
            solution: `msg = 'Bring your library book on Friday!'

def caesar(text, k):
    out = []
    for ch in text:
        if 'A' <= ch <= 'Z':
            out.append(chr((ord(ch) - 65 + k) % 26 + 65))
        elif 'a' <= ch <= 'z':
            out.append(chr((ord(ch) - 97 + k) % 26 + 97))
        else:
            out.append(ch)
    return ''.join(out)

print(caesar(msg, 13))
print(caesar(caesar(msg, 13), 13))`,
            output: `Oevat lbhe yvoenel obbx ba Sevqnl!
Bring your library book on Friday!`
          },
          {
            task: 'Write `vigenere_decrypt(cipher, key)` for capital-letter text: subtract the key letters in turn (A = 0, …, Z = 25, mod 26), keep spaces, and do not use up a key letter on a space. Decrypt the given ciphertext with the key `STAR` and print the plaintext.',
            starter: `cipher = 'LAE TDNB DWXTJ GG TYW KOFX TT VAZHK'

def vigenere_decrypt(cipher, key):
    # Undo the shifts; spaces stay and do not use a key letter.
    return cipher

print(vigenere_decrypt(cipher, 'STAR'))`,
            hint: 'Keep a counter i of letters seen so far. For a letter ch, the shift is `ord(key[i % len(key)]) - 65`, and the plaintext letter is `chr((ord(ch) - 65 - shift) % 26 + 65)`.',
            solution: `cipher = 'LAE TDNB DWXTJ GG TYW KOFX TT VAZHK'

def vigenere_decrypt(cipher, key):
    out, i = [], 0
    for ch in cipher:
        if 'A' <= ch <= 'Z':
            shift = ord(key[i % len(key)]) - 65
            out.append(chr((ord(ch) - 65 - shift) % 26 + 65))
            i += 1
        else:
            out.append(ch)
    return ''.join(out)

print(vigenere_decrypt(cipher, 'STAR'))`,
            output: `THE CLUB MEETS ON THE ROOF AT EIGHT`
          },
          {
            task: 'The ciphertext below is the club notice encrypted with an unknown Vigenère key, spaces removed. Write `ic(s)`, the index of coincidence. For each key length L from 1 to 6, split the text into L columns with `secret[i::L]` and print the average IC of the columns as `L = 1: 0.0427` (4 decimals). Finally print `key length: 4` with the L that has the largest average.',
            starter: `from collections import Counter

secret = ('QVVJKTYMDSUSKAWLQRJUTOFDFHVSETIGZODQOLLTYEVLEIELTEJUUEEUQLRT'
          'IEJWFUGLTEFDPTVDQSTGBEFFFHVJAOWOMIKXARKZQCCGGDJLACCWMRRFPTRC'
          'QTLJZSCGAKZFSAKLTEDGANKZQPCSZEKKMNUSZYSJUGYLETRJIETSZFZFPLRK'
          'FMFFFHNWIAKUTEUBGPZLQRRFPCFMZTVVROLJAFZLEMFGZSNZUCYDAOBWPLZC'
          'QTZFKBVSPSFFMSKJUNXFQXKLQRDOQWRFFTFHTOKGSRRHTTYWDIEYEOWKMTLJ'
          'ZAEVWEVHMSYSDEUFATVTAOBGREMWDYKZUNXOQSVWEOKZMTEWIMVENEIKOAED'
          'QAIFRRFEUTZXKOLOAUCVXIBWFOAGUNTGYEKGFHVDMBFFFHLJEDRQMNUTDIEY'
          'MWRJYCFSFBVUMUJWFHVJAOWYQTJNQRPUALUSFNZYTT')

def ic(s):
    # Sum of n(n - 1) over the letter counts, divided by N(N - 1).
    return 0.0

print(f'IC of the whole text: {ic(secret):.4f}')`,
            hint: '`Counter(s).values()` gives the counts nᵢ. The average for a length L is `sum(ic(secret[i::L]) for i in range(L)) / L`; keep the L with the largest average.',
            solution: `from collections import Counter

secret = ('QVVJKTYMDSUSKAWLQRJUTOFDFHVSETIGZODQOLLTYEVLEIELTEJUUEEUQLRT'
          'IEJWFUGLTEFDPTVDQSTGBEFFFHVJAOWOMIKXARKZQCCGGDJLACCWMRRFPTRC'
          'QTLJZSCGAKZFSAKLTEDGANKZQPCSZEKKMNUSZYSJUGYLETRJIETSZFZFPLRK'
          'FMFFFHNWIAKUTEUBGPZLQRRFPCFMZTVVROLJAFZLEMFGZSNZUCYDAOBWPLZC'
          'QTZFKBVSPSFFMSKJUNXFQXKLQRDOQWRFFTFHTOKGSRRHTTYWDIEYEOWKMTLJ'
          'ZAEVWEVHMSYSDEUFATVTAOBGREMWDYKZUNXOQSVWEOKZMTEWIMVENEIKOAED'
          'QAIFRRFEUTZXKOLOAUCVXIBWFOAGUNTGYEKGFHVDMBFFFHLJEDRQMNUTDIEY'
          'MWRJYCFSFBVUMUJWFHVJAOWYQTJNQRPUALUSFNZYTT')

def ic(s):
    n = len(s)
    return sum(c * (c - 1) for c in Counter(s).values()) / (n * (n - 1))

best, best_avg = 1, 0.0
for L in range(1, 7):
    avg = sum(ic(secret[i::L]) for i in range(L)) / L
    print(f'L = {L}: {avg:.4f}')
    if avg > best_avg:
        best, best_avg = L, avg
print(f'key length: {best}')`,
            output: `L = 1: 0.0427
L = 2: 0.0482
L = 3: 0.0425
L = 4: 0.0632
L = 5: 0.0431
L = 6: 0.0479
key length: 4`
          }
        ]
      },
      {
        id: 'cs-symmetric-crypto',
        title: 'Symmetric encryption: XOR, the one-time pad and modern ciphers',
        summary: 'Encrypt bytes with XOR, prove the one-time pad is perfectly secret and see exactly how it fails when misused, build a toy stream cipher and a toy block cipher, and explain key lengths, modes of operation and why real systems use well-tested ciphers.',
        blocks: [
          {
            t: 'p',
            text: 'Computers do not encrypt letters, they encrypt bytes: text as UTF-8, photos, game saves, network packets (see the lessons on text, images and sound and on networks). Modern ciphers therefore work on bits, and the Caesar idea of "add the key mod 26" becomes "add the key mod 2", which is XOR from the lesson on Boolean logic. This lesson covers **symmetric** ciphers, where Alice and Bob use the **same** secret key to encrypt and to decrypt.'
          },
          {
            t: 'table',
            caption: 'XOR: the key bit decides whether the message bit flips',
            head: ['message bit a', 'key bit b', 'a ⊕ b', 'effect'],
            rows: [
              ['0', '0', '0', 'b = 0 keeps a'],
              ['1', '0', '1', 'b = 0 keeps a'],
              ['0', '1', '1', 'b = 1 flips a'],
              ['1', '1', '0', 'b = 1 flips a']
            ]
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'The laws of XOR that make it a cipher',
            text: [
              '`a ⊕ 0 = a` (a zero key bit changes nothing) and `a ⊕ a = 0` (anything XOR itself vanishes).',
              'XOR is commutative and associative: `a ⊕ b = b ⊕ a` and `(a ⊕ b) ⊕ c = a ⊕ (b ⊕ c)`.',
              'So `(p ⊕ k) ⊕ k = p ⊕ (k ⊕ k) = p ⊕ 0 = p`: XOR with the key encrypts, and XOR with the same key again decrypts.',
              'On bytes, XOR works bit by bit on all 8 bits at once. In Python, `^` is XOR on integers.'
            ]
          },
          {
            t: 'example',
            title: 'Encrypting one byte',
            question: 'Encrypt the letter S with the key byte 0x19, then decrypt.',
            steps: [
              'In ASCII (and UTF-8), S is 83 = 0x53 = 01010011 in binary.',
              'The key byte 0x19 is 00011001.',
              'XOR column by column, writing 1 where the bits differ: 01010011 ⊕ 00011001 = 01001010.',
              'That is 0x4A, which happens to be the code of J: the ciphertext byte.',
              'Decrypt: 01001010 ⊕ 00011001 = 01010011 = 0x53, which is S again.'
            ],
            answer: 'S (0x53) encrypts to 0x4A and decrypts back to 0x53. Each 1 in the key flipped one bit of the message.'
          },
          {
            t: 'code',
            title: 'XOR encryption of bytes, and the one-time pad',
            code: `import random

def xor_bytes(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

msg = 'SEE YOU AT 4'.encode('utf-8')
random.seed(2026)                    # demo only: see the note below
key = random.randbytes(len(msg))     # one random key byte per message byte

ct = xor_bytes(msg, key)
print('message:   ', msg.hex(' '))
print('key:       ', key.hex(' '))
print('ciphertext:', ct.hex(' '))
print('first byte:', format(msg[0], '08b'), 'XOR', format(key[0], '08b'),
      '=', format(ct[0], '08b'))
print('decrypted: ', xor_bytes(ct, key).decode('utf-8'))

# Perfect secrecy: every plaintext byte p with every key byte k
pairs = {}
for p in range(256):
    for k in range(256):
        pair = (p, p ^ k)
        pairs[pair] = pairs.get(pair, 0) + 1
print('(plaintext, ciphertext) pairs:', len(pairs))
print('keys giving each pair:', set(pairs.values()))`,
            output: `message:    53 45 45 20 59 4f 55 20 41 54 20 34
key:        19 a4 7e 1e 70 bc c9 51 5a df a4 80
ciphertext: 4a e1 3b 3e 29 f3 9c 71 1b 8b 84 b4
first byte: 01010011 XOR 00011001 = 01001010
decrypted:  SEE YOU AT 4
(plaintext, ciphertext) pairs: 65536
keys giving each pair: {1}`,
            explain: [
              '`xor_bytes` XORs two byte strings position by position. `.hex(\' \')` shows each byte as two hexadecimal digits, as in the lesson on binary.',
              'The first byte is the worked example: S = 01010011 XOR 00011001 gives 01001010. Decryption is the very same function with the same key.',
              'The double loop checks the heart of the next theorem: each of the 65 536 (plaintext, ciphertext) pairs of bytes is produced by exactly one key. Seeing the ciphertext tells Eve nothing about which plaintext it was.',
              'Seeding `random` makes this page print the same numbers every time. That is exactly what a real key must never do: see the note at the end.'
            ]
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The one-time pad is perfectly secret (Shannon, 1949)',
            text: [
              'Encrypt an n-bit message p as `c = p ⊕ k`, where the key k is chosen **uniformly at random** from all 2ⁿ n-bit strings, is **kept secret**, and is **used only once**.',
              'Then for every ciphertext c and every message p, `P(message = p | ciphertext = c) = P(message = p)`: seeing c does not change Eve’s odds for any message at all, however much computing power she has.',
              'The only thing the ciphertext reveals is the length of the message.'
            ]
          },
          {
            t: 'p',
            text: 'Why is it true? Fix a message p and a ciphertext c. Exactly one key turns p into c, namely `k = p ⊕ c`, and that key is chosen with probability 2⁻ⁿ. So `P(c | p) = 2⁻ⁿ` for **every** p: each message is equally likely to produce each ciphertext, and so the ciphertext carries no information about which message was sent. Put the other way round, every message of the right length is a possible decryption of c, each under its own key, and Eve has no way to prefer one.'
          },
          {
            t: 'p',
            text: 'The pad is a Vigenère cipher on bits with a key as long as the message, and it dodges every attack of the last lesson: there are no columns to split and no frequencies to count, because each bit has its own independent random shift. But all three conditions matter. Break any one and the security collapses, as the next code shows.'
          },
          {
            t: 'code',
            title: 'Every message fits, and two ways to misuse a pad',
            code: `import random

def xor_bytes(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

ct = bytes.fromhex('4ae13b3e29f39c711b8b84b4')   # all Eve sees
for guess in [b'SEE YOU AT 4', b'STAY AT HOME', b'CALL ME AT 9']:
    k = xor_bytes(guess, ct)                      # the key that would fit
    print(guess.decode(), '<- key', k.hex())

# Mistake 1: the same pad used for two messages
random.seed(7)
pad = random.randbytes(20)
c1 = xor_bytes(b'Club meets on Friday', pad)
c2 = xor_bytes(b'Bring a torch, Sam!!', pad)
both = xor_bytes(c1, c2)                    # the pad cancels out
print('c1 XOR c2 = p1 XOR p2:', both.hex()[:24], '...')
known = b'Club meets on Friday'             # Eve guesses or learns p1
print('Eve recovers p2:', xor_bytes(both, known).decode())

# Mistake 2: trusting that nobody changed the ciphertext
change = xor_bytes(b'Friday', b'Monday')
c1_bad = c1[:14] + xor_bytes(c1[14:], change)
print('Bob reads:', xor_bytes(c1_bad, pad).decode())`,
            output: `SEE YOU AT 4 <- key 19a47e1e70bcc9515adfa480
STAY AT HOME <- key 19b57a6709b2c85153c4c9f1
CALL ME AT 9 <- key 09a0777209bed9515adfa48d
c1 XOR c2 = p1 XOR p2: 011e1c0c474d0445001c520c ...
Eve recovers p2: Bring a torch, Sam!!
Bob reads: Club meets on Monday`,
            explain: [
              'The ciphertext from the previous block could be SEE YOU AT 4, STAY AT HOME or CALL ME AT 9: each has a key that fits, and all keys were equally likely. This is perfect secrecy in action.',
              'Reusing the pad: `c1 ⊕ c2 = (p1 ⊕ k) ⊕ (p2 ⊕ k) = p1 ⊕ p2`, so the key disappears. If Eve knows or guesses one message (a greeting, a file header), she reads the other at once. Even without that, p1 ⊕ p2 still carries the patterns of two English texts.',
              'Flipping bits: Eve does not know the key, yet by XORing Friday ⊕ Monday into the right bytes of the ciphertext she changes what Bob reads. Encryption gives **secrecy**, not **integrity**; the lesson on hashing adds a tag that detects such changes.'
            ]
          },
          {
            t: 'example',
            title: 'The two-time pad by hand',
            question: 'Two one-letter messages p1 and p2 were encrypted with the same key byte, giving c1 = 0x1D and c2 = 0x3E. Eve knows that p1 is A (0x41). Find p2.',
            steps: [
              'XOR the ciphertexts: 0x1D ⊕ 0x3E. In binary 00011101 ⊕ 00111110 = 00100011 = 0x23.',
              'Because the key cancels, 0x23 = p1 ⊕ p2.',
              'XOR with the known p1: 0x23 ⊕ 0x41 = 00100011 ⊕ 01000001 = 01100010 = 0x62.',
              '0x62 is the ASCII code of b. As a check, the key was 0x1D ⊕ 0x41 = 0x5C, and 0x62 ⊕ 0x5C = 0x3E = c2 ✓.'
            ],
            answer: 'p2 = b. Eve never needed the key: one known message and a reused pad were enough.'
          },
          {
            t: 'check',
            q: 'A space is 0x20 = 00100000 in ASCII. What happens when you XOR a letter with a space, and why does this help an eavesdropper who sees p1 ⊕ p2 from a reused pad?',
            a: 'Bit 5 (value 32) is the only difference between a capital and a small letter (A = 0x41, a = 0x61), so XOR with 0x20 flips the case: A ⊕ space = a. Wherever one message has a space, p1 ⊕ p2 shows the other message’s letter with its case flipped, so words start to appear without any key.'
          },
          {
            t: 'p',
            text: 'The pad’s real problem is practical: the key must be truly random, as long as everything you will ever send, delivered secretly in advance and destroyed after use. A **stream cipher** keeps the XOR but replaces the pad with a **keystream** computed from a short key, typically 128 or 256 bits, plus a **nonce** ("number used once") that makes each message’s keystream different. If nobody without the key can tell the keystream from true randomness, the ciphertext is as good as a pad for all practical purposes.'
          },
          {
            t: 'p',
            text: 'A first idea for a keystream generator is the **linear feedback shift register** (LFSR): a register (as in the lesson on memory circuits) that shifts one place each step, outputs its lowest bit, and feeds the XOR of a few chosen bits back in at the top. With 16 bits and well-chosen taps it runs through all 65 535 non-zero states before repeating. LFSRs are excellent for error detection (the CRC of the lesson on error detection is computed by one) and terrible for secrecy, as you can test on a toy cipher of our own.'
          },
          {
            t: 'code',
            title: 'A toy stream cipher, and testing it',
            code: `def lfsr_keystream(state, nbytes):
    out = []
    for _ in range(nbytes):
        byte = 0
        for i in range(8):
            byte |= (state & 1) << i          # output the lowest bit
            fb = (state ^ (state >> 2) ^ (state >> 3) ^ (state >> 5)) & 1
            state = (state >> 1) | (fb << 15) # shift, feed back on top
        out.append(byte)
    return bytes(out)

def xor_bytes(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

save = b'SAVE level=7 lives=3 map=caves'
key = 0xACE1                                  # the 16-bit secret key
ks = lfsr_keystream(key, len(save))
ct = xor_bytes(save, ks)
print('keystream: ', ks[:8].hex(' '), '...')
print('ciphertext:', ct[:8].hex(' '), '...')

# Testing our own design: every save file starts with b'SA'
k0, k1 = ct[0] ^ ord('S'), ct[1] ^ ord('A')   # first 2 keystream bytes
state = k0 | (k1 << 8)                        # = the first 16 state bits
print(f'recovered key: {state:#06x}')
print('whole file:', xor_bytes(ct, lfsr_keystream(state, len(ct))).decode())

# How long before the keystream repeats?
s, steps = key, 0
while True:
    fb = (s ^ (s >> 2) ^ (s >> 3) ^ (s >> 5)) & 1
    s = (s >> 1) | (fb << 15)
    steps += 1
    if s == key:
        break
print('period:', steps, 'bits')`,
            output: `keystream:  e1 ac 22 47 37 c4 9d e3 ...
ciphertext: b2 ed 74 02 17 a8 f8 95 ...
recovered key: 0xace1
whole file: SAVE level=7 lives=3 map=caves
period: 65535 bits`,
            explain: [
              'Each step outputs bit 0, computes the feedback bit from bits 0, 2, 3 and 5, shifts right and puts the feedback in bit 15. Eight steps make one keystream byte.',
              'The flaw: the first 16 output bits **are** the 16 bits of the starting state. Every save file begins with SAVE, so XORing the first two ciphertext bytes with S and A gives the first two keystream bytes, the whole key, and then the whole file. This is a **known-plaintext attack**.',
              'Even a 128-bit LFSR falls the same way, because each output bit is a linear (XOR) function of the key bits: a few hundred known bits give a system of linear equations, solvable by elimination. Real stream ciphers such as ChaCha20 mix with addition, rotation and XOR so that no such shortcut is known.'
            ]
          },
          {
            t: 'p',
            text: 'The other family is the **block cipher**: a keyed scrambling of fixed-size blocks. The world standard is **AES**, chosen by the US standards body NIST in 2000 after an open public competition. It encrypts 128-bit blocks with a 128, 192 or 256-bit key, in 10, 12 or 14 **rounds**. Each round mixes in a round key, passes the bytes through a fixed substitution table (an **S-box**) and shuffles and mixes them across the block. Shannon called the two effects **confusion** (each output bit depends on the key in a complicated way) and **diffusion** (each input bit affects many output bits).'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Block ciphers and the Feistel network',
            text: [
              'A **block cipher** with n-bit blocks is a family of permutations E_K of the 2ⁿ possible blocks, one for each key K, with an inverse D_K. Without K, E_K should look like a randomly chosen permutation.',
              'A **Feistel network** splits a block into halves L and R and repeats the round `(L, R) → (R, L ⊕ F(R, kᵢ))`, where F is any mixing function and kᵢ is the round key.',
              'It can always be undone, even when F cannot: from (L′, R′) = (R, L ⊕ F(R, kᵢ)) we get R = L′ and L = R′ ⊕ F(L′, kᵢ). Decryption runs the rounds backwards with the same F.',
              'The **avalanche effect**: flipping one input bit should change each output bit with probability ½, so about half of the output bits.'
            ]
          },
          {
            t: 'code',
            title: 'A toy 16-bit Feistel cipher and its avalanche',
            code: `import random

SBOX = [12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]

def F(r, k):                         # the round function on 8 bits
    x = r ^ k                        # mix in the round key
    x = (SBOX[x >> 4] << 4) | SBOX[x & 15]   # substitution
    return ((x << 3) | (x >> 5)) & 0xFF      # rotate: spreads the bits

def round_keys(key, rounds):
    return [(key >> (3 * i % 9)) & 0xFF for i in range(rounds)]

def encrypt(block, key, rounds=8):
    L, R = block >> 8, block & 0xFF
    for k in round_keys(key, rounds):
        L, R = R, L ^ F(R, k)
    return (L << 8) | R

def decrypt(block, key, rounds=8):
    L, R = block >> 8, block & 0xFF
    for k in reversed(round_keys(key, rounds)):
        L, R = R ^ F(L, k), L
    return (L << 8) | R

key = 0xB7E5
c = encrypt(0x4869, key)             # 'Hi' as a 16-bit block
print(f'0x4869 -> {c:#06x} -> {decrypt(c, key):#06x}')

# Avalanche: flip one input bit, count how many output bits change
random.seed(3)
blocks = [random.getrandbits(16) for _ in range(60)]
for rounds in range(1, 9):
    changed = 0
    for b in blocks:
        c0 = encrypt(b, key, rounds)
        for bit in range(16):
            c1 = encrypt(b ^ (1 << bit), key, rounds)
            changed += bin(c0 ^ c1).count('1')
    print(f'{rounds} rounds: {changed / (16 * len(blocks)):.2f} bits change')`,
            output: `0x4869 -> 0xf85b -> 0x4869
1 rounds: 2.27 bits change
2 rounds: 5.11 bits change
3 rounds: 7.39 bits change
4 rounds: 8.08 bits change
5 rounds: 8.06 bits change
6 rounds: 8.03 bits change
7 rounds: 8.01 bits change
8 rounds: 8.04 bits change`,
            explain: [
              '`SBOX` is a 4-bit substitution table (borrowed from a published lightweight cipher): it gives the **confusion**, because a table lookup is not a simple sum of its input bits. The rotation spreads each changed bit to a new position: **diffusion**.',
              '`decrypt` undoes one round at a time, last round first, with `L = R′ ⊕ F(L′, k)`. It never needs to invert F.',
              'After one round only about 2 of the 16 bits change; from about 4 rounds on, about 8 do, which is the ideal half. Real ciphers use many more rounds than strictly needed, as a safety margin.',
              'This toy has 16-bit blocks and a 16-bit key, so it is trivially weak: an attacker could simply try all 65 536 keys. It shows the structure, not the strength.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Avalanche in the toy Feistel cipher',
              xlabel: 'number of rounds',
              ylabel: 'output bits changed (of 16)',
              series: [
                { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8], y: [2.27, 5.11, 7.39, 8.08, 8.06, 8.03, 8.01, 8.04], label: 'average over 960 single-bit flips' },
                { kind: 'line', x: [1, 8], y: [8, 8], label: 'ideal: half the bits', dashed: true }
              ],
              marks: [
                { x: 1, y: 2.27, label: '1 round: 2.27' },
                { x: 4, y: 8.08, label: 'avalanche reached' }
              ]
            }
          },
          {
            t: 'p',
            text: 'A block cipher alone encrypts one block. To encrypt a whole file you need a **mode of operation**, and choosing the mode is where many real mistakes happen.'
          },
          {
            t: 'table',
            caption: 'Modes of operation in outline',
            head: ['Mode', 'How each block is encrypted', 'Watch out for'],
            rows: [
              ['**ECB** (electronic codebook)', 'each block on its own: `cᵢ = E_K(pᵢ)`', 'equal blocks give equal ciphertext, so patterns show; never use it'],
              ['**CBC** (cipher block chaining)', '`cᵢ = E_K(pᵢ ⊕ cᵢ₋₁)`, starting from a random IV', 'needs an unpredictable IV; no integrity'],
              ['**CTR** (counter)', 'keystream `E_K(nonce + i)`, then `cᵢ = pᵢ ⊕ E_K(nonce + i)`', 'a stream cipher: never repeat a nonce with the same key'],
              ['**GCM** (Galois/counter)', 'CTR plus an authentication tag', 'the usual choice: secrecy and integrity together']
            ]
          },
          {
            t: 'code',
            title: 'ECB shows patterns; counter mode hides them',
            code: `SBOX = [12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]

def F(r, k):
    x = r ^ k
    x = (SBOX[x >> 4] << 4) | SBOX[x & 15]
    return ((x << 3) | (x >> 5)) & 0xFF

def encrypt(block, key):             # the toy 16-bit Feistel cipher
    L, R = block >> 8, block & 0xFF
    for i in range(8):
        L, R = R, L ^ F(R, (key >> (3 * i % 9)) & 0xFF)
    return (L << 8) | R

def blocks_of(data):                 # 2 bytes -> one 16-bit block
    return [int.from_bytes(data[i:i + 2], 'big')
            for i in range(0, len(data), 2)]

key = 0xB7E5
data = b'....####....####....'          # a tiny picture with a pattern
ecb = [encrypt(b, key) for b in blocks_of(data)]
print('ECB:', ' '.join(f'{c:04x}' for c in ecb))

nonce = 0x3A00                          # a new nonce for every message
ctr = [b ^ encrypt(nonce + i, key) for i, b in enumerate(blocks_of(data))]
print('CTR:', ' '.join(f'{c:04x}' for c in ctr))
back = b''.join((c ^ encrypt(nonce + i, key)).to_bytes(2, 'big')
                for i, c in enumerate(ctr))
print('CTR decrypts to:', back.decode())`,
            output: `ECB: 8649 8649 b86c b86c 8649 8649 b86c b86c 8649 8649
CTR: 314b 2c55 69eb 0b12 1cbf bf95 6ef5 0ec9 3d2e 1869
CTR decrypts to: ....####....####....`,
            explain: [
              'In ECB the blocks .. and ## always encrypt to the same two values, so the ciphertext repeats exactly where the picture repeats. Encrypt a real image this way and its outline stays visible.',
              'In CTR mode the cipher encrypts the counter values nonce, nonce + 1, … to make a keystream, which is XORed with the data. Equal data blocks meet different keystream blocks, so the pattern vanishes.',
              'CTR decryption uses `encrypt` again, never `decrypt`: XOR with the same keystream undoes itself. And just like a one-time pad, reusing a nonce with the same key reuses the keystream.'
            ]
          },
          {
            t: 'p',
            text: 'How long should a key be? Against a well-designed cipher the best general attack is to try keys, and every extra bit doubles the work. The table assumes an attacker who tests 10¹² keys per second (an illustrative figure; a large group of computers can do more). The DES standard of 1977 used 56-bit keys, and in 1998 a purpose-built machine searched its key space in a matter of days. A 128-bit key is a different world: 2¹²⁸ ≈ 3.4 × 10³⁸.'
          },
          {
            t: 'table',
            caption: 'Exhaustive key search at 10¹² keys per second (illustrative)',
            head: ['Key length', 'Number of keys', 'Time to try them all', 'Verdict'],
            rows: [
              ['40 bits', '1.1 × 10¹²', 'about 1 second', 'useless'],
              ['56 bits (DES)', '7.2 × 10¹⁶', 'about 20 hours', 'broken'],
              ['64 bits', '1.8 × 10¹⁹', 'about 7 months', 'too short'],
              ['80 bits', '1.2 × 10²⁴', 'about 38 000 years', 'only for old systems'],
              ['128 bits (AES-128)', '3.4 × 10³⁸', 'about 1.1 × 10¹⁹ years', 'safe from brute force'],
              ['256 bits (AES-256)', '1.2 × 10⁷⁷', 'about 3.7 × 10⁵⁷ years', 'safe, with a large margin']
            ]
          },
          {
            t: 'example',
            title: 'What extra key bits are worth',
            question: 'At 10¹² keys per second, how long does a full search of a 56-bit key take, and how much longer for a 128-bit key? The universe is about 1.4 × 10¹⁰ years old.',
            steps: [
              '2⁵⁶ ≈ 7.21 × 10¹⁶ keys, so 7.21 × 10¹⁶ ÷ 10¹² = 7.21 × 10⁴ s, which is 72 100 ÷ 3600 ≈ 20 hours.',
              '2¹²⁸ = 2⁵⁶ × 2⁷², so the search is 2⁷² ≈ 4.7 × 10²¹ times longer.',
              '2¹²⁸ ≈ 3.40 × 10³⁸ keys take 3.40 × 10²⁶ s. A year is about 3.16 × 10⁷ s, so that is about 1.08 × 10¹⁹ years.',
              'Compared with the age of the universe: 1.08 × 10¹⁹ ÷ 1.4 × 10¹⁰ ≈ 7.7 × 10⁸, nearly a billion lifetimes of the universe. On average the key turns up halfway, which hardly helps.'
            ],
            answer: 'About 20 hours for 56 bits and about 10¹⁹ years for 128 bits. Adding 72 bits multiplied the work by about 4.7 × 10²¹, which is why key length grows only slowly while computers keep getting faster.'
          },
          {
            t: 'note',
            text: '**Never roll your own crypto for real use.** Everything in this lesson is for understanding: the toy ciphers are deliberately weak, and even strong ciphers fail through small details such as a repeated nonce, ECB mode, a missing integrity check, or keys from a predictable generator. Python’s `random` is predictable by design (after enough outputs its future values can be computed), so real keys come from the operating system’s secure source (`secrets` in Python). In real programs use a well-reviewed library and an **authenticated** mode such as AES-GCM or ChaCha20-Poly1305. By Kerckhoffs’s principle, the ciphers worth trusting are public ones that experts have attacked for years without success.'
          },
          {
            t: 'p',
            text: 'Two problems remain. Encryption alone does not stop Eve from changing messages, as the bit-flip showed: the next lesson, on hashing, adds integrity checks and safe password storage. And Alice and Bob still need a shared secret key before they start, which is the problem the lesson on public-key cryptography solves.'
          }
        ],
        practice: [
          {
            q: 'Compute 0x5A ⊕ 0x3C in binary and hexadecimal. Then XOR the result with 0x3C again and explain what you get.',
            a: '0x5A = 01011010 and 0x3C = 00111100. XOR, writing 1 where they differ: 01100110 = 0x66. Now 0x66 ⊕ 0x3C = 01100110 ⊕ 00111100 = 01011010 = 0x5A, the original byte, because (a ⊕ k) ⊕ k = a ⊕ (k ⊕ k) = a ⊕ 0 = a.'
          },
          {
            q: 'A 4-bit message was encrypted with a one-time pad and the ciphertext is 0110. Which key would make the message 1111? Which would make it 0000? Why can Eve not decide between them?',
            a: 'The key is k = p ⊕ c. For p = 1111: k = 1111 ⊕ 0110 = 1001. For p = 0000: k = 0000 ⊕ 0110 = 0110. In fact every one of the 16 possible messages has exactly one key that gives 0110, and all 16 keys were equally likely, so the ciphertext gives Eve no reason to prefer any message.'
          },
          {
            q: 'An attacker can test 10¹⁰ keys per second. How long does it take to try every 64-bit key? About how many extra key bits make the search 1000 times longer?',
            a: '2⁶⁴ ≈ 1.84 × 10¹⁹ keys, so 1.84 × 10¹⁹ ÷ 10¹⁰ = 1.84 × 10⁹ s. Dividing by 3.16 × 10⁷ s per year gives about 58 years. Since 2¹⁰ = 1024 ≈ 1000, about 10 extra bits make the search roughly 1000 times longer: a 74-bit key would take about 60 000 years.'
          },
          {
            q: 'A photo of a logo on a plain white background is encrypted with a strong block cipher in ECB mode. Explain why the logo’s outline can still be seen in the encrypted file, and which mode would hide it.',
            a: 'In ECB every block is encrypted separately with the same key, so equal plaintext blocks give equal ciphertext blocks. All the plain white blocks become one repeated ciphertext value, while the blocks along the edges of the logo become different values, so the outline survives. In CTR mode (or CBC with a random IV, or GCM) each block is combined with something different, a counter or the previous ciphertext block, so equal plaintext blocks encrypt to different ciphertext blocks and the picture disappears into noise.'
          }
        ],
        exercises: [
          {
            task: 'Write `xor_bytes(a, b)`. Encrypt the message below with the given key bytes, print the ciphertext with `.hex()` as `ciphertext: 0a775cb0…`, then decrypt it and print `decrypted: …`.',
            starter: `msg = b'Photos from the trip'
key = bytes.fromhex('5a1f33c40be7826d19aa47f05c3e8b21d4097c6e')

def xor_bytes(a, b):
    # XOR the two byte strings position by position.
    return a

ct = xor_bytes(msg, key)
print('ciphertext:', ct.hex())`,
            hint: 'Use `bytes(x ^ y for x, y in zip(a, b))`. Decrypting is `xor_bytes(ct, key)`, and `.decode()` turns the bytes back into text.',
            solution: `msg = b'Photos from the trip'
key = bytes.fromhex('5a1f33c40be7826d19aa47f05c3e8b21d4097c6e')

def xor_bytes(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

ct = xor_bytes(msg, key)
print('ciphertext:', ct.hex())
print('decrypted:', xor_bytes(ct, key).decode())`,
            output: `ciphertext: 0a775cb06494a20b6bc52ad02856ee01a07b151e
decrypted: Photos from the trip`
          },
          {
            task: 'Two messages of the same length were encrypted with the **same** pad. Eve knows the first message, `p1` below. Without the pad, recover the second message and print it as `p2: …`. Then recover the pad itself and print `pad: …` in hex.',
            starter: `c1 = bytes.fromhex('223cf65bedc5fe405095ae4b2aa5')
c2 = bytes.fromhex('2c3bf156e2c5eb5c15dbac4534bb')
p1 = b'Lunch at noon?'

def xor_bytes(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

# c1 XOR c2 = p1 XOR p2, because the pad cancels.
print(xor_bytes(c1, c2).hex())`,
            hint: 'XOR c1 with c2 using `xor_bytes`, then XOR the result with p1 to get p2. The pad is `xor_bytes(p1, c1)`, because one XOR undoes the other.',
            solution: `c1 = bytes.fromhex('223cf65bedc5fe405095ae4b2aa5')
c2 = bytes.fromhex('2c3bf156e2c5eb5c15dbac4534bb')
p1 = b'Lunch at noon?'

def xor_bytes(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

p2 = xor_bytes(xor_bytes(c1, c2), p1)
print('p2:', p2.decode())
print('pad:', xor_bytes(p1, c1).hex())`,
            output: `p2: Bring the map!
pad: 6e49983885e59f3470fbc124449a`
          },
          {
            task: 'Complete `decrypt(block, key)` for the toy Feistel cipher: run the rounds in reverse order, undoing `(L, R) → (R, L ⊕ F(R, k))` each time. Decrypt the ciphertext blocks below with key 0x2C91 and print the message, which is 2 bytes per block: `message: …`.',
            starter: `SBOX = [12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]

def F(r, k):
    x = r ^ k
    x = (SBOX[x >> 4] << 4) | SBOX[x & 15]
    return ((x << 3) | (x >> 5)) & 0xFF

def round_keys(key):
    return [(key >> (3 * i % 9)) & 0xFF for i in range(8)]

def encrypt(block, key):
    L, R = block >> 8, block & 0xFF
    for k in round_keys(key):
        L, R = R, L ^ F(R, k)
    return (L << 8) | R

def decrypt(block, key):
    # Undo the rounds, last round first.
    return block

cipher = [0x8b7f, 0xd5f7, 0xced5, 0x2f33, 0xd286]
msg = b''.join(decrypt(c, 0x2C91).to_bytes(2, 'big') for c in cipher)
print('message:', msg)`,
            hint: 'Go through `reversed(round_keys(key))`. If (L′, R′) is the output of a round, its input was R = L′ and L = R′ ⊕ F(L′, k), so the update is `L, R = R ^ F(L, k), L`.',
            solution: `SBOX = [12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]

def F(r, k):
    x = r ^ k
    x = (SBOX[x >> 4] << 4) | SBOX[x & 15]
    return ((x << 3) | (x >> 5)) & 0xFF

def round_keys(key):
    return [(key >> (3 * i % 9)) & 0xFF for i in range(8)]

def encrypt(block, key):
    L, R = block >> 8, block & 0xFF
    for k in round_keys(key):
        L, R = R, L ^ F(R, k)
    return (L << 8) | R

def decrypt(block, key):
    L, R = block >> 8, block & 0xFF
    for k in reversed(round_keys(key)):
        L, R = R ^ F(L, k), L
    return (L << 8) | R

cipher = [0x8b7f, 0xd5f7, 0xced5, 0x2f33, 0xd286]
msg = b''.join(decrypt(c, 0x2C91).to_bytes(2, 'big') for c in cipher)
print('message:', msg.decode())`,
            output: `message: Game saved`
          }
        ]
      },
      {
        id: 'cs-hashing',
        title: 'Hash functions, message authentication and passwords',
        summary: 'Use SHA-256 from hashlib, explain the properties a cryptographic hash needs and why collisions appear after about 2ⁿᐟ² tries, see why a CRC cannot protect against tampering, build HMAC and PBKDF2 from scratch, and store passwords safely with a salt and a slow hash.',
        blocks: [
          {
            t: 'p',
            text: 'The last lesson ended with Eve changing Friday into Monday inside an encrypted message without ever learning the key. Secrecy is only one goal of security. Just as important are **integrity** (nobody changed the data) and **authenticity** (it really came from who it claims). The main tool for both is the **hash function**, a fingerprint for data. You have met weaker relatives already: the hash functions of hash tables (see the lesson on data structures) and the checksums and CRCs of the lesson on error detection.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'A cryptographic hash function',
            text: [
              'A **hash function** H takes input of any length and returns a fixed-length output, the **digest** or **hash**. SHA-256 always returns 256 bits (32 bytes, 64 hex digits). It is deterministic (same input, same digest) and fast to compute.',
              '**Preimage resistance** (one-way): given a digest d, it is infeasible to find any input x with H(x) = d.',
              '**Second-preimage resistance**: given an input x, it is infeasible to find a different x′ with H(x′) = H(x).',
              '**Collision resistance**: it is infeasible to find any two different inputs with the same digest.',
              '"Infeasible" means no method much faster than blind guessing is known, and guessing would take far longer than the age of the universe.'
            ]
          },
          {
            t: 'code',
            title: 'SHA-256 with hashlib',
            code: `import hashlib

def sha256_hex(data):
    return hashlib.sha256(data).hexdigest()

for msg in [b'hello', b'Hello', b'hello!', b'', b'x' * 100000]:
    label = repr(msg) if len(msg) < 10 else f'{len(msg)} bytes of x'
    print(f'{label:18} {sha256_hex(msg)[:40]}...')

d1 = hashlib.sha256(b'Meet at 4').digest()
d2 = hashlib.sha256(b'Meet at 5').digest()
print('digest size:', len(d1), 'bytes =', 8 * len(d1), 'bits =',
      len(d1.hex()), 'hex digits')
diff = sum(bin(a ^ b).count('1') for a, b in zip(d1, d2))
print('Meet at 4 vs Meet at 5:', diff, 'of 256 bits differ')
print("'4' and '5' in binary:", format(ord('4'), '08b'),
      format(ord('5'), '08b'))`,
            output: `b'hello'           2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c...
b'Hello'           185f8db32271fe25f561a6fc938b2e264306ec30...
b'hello!'          ce06092fb948d9ffac7d1a376e404b26b7575bcc...
b''                e3b0c44298fc1c149afbf4c8996fb92427ae41e4...
100000 bytes of x  d69e68988157833272305aaf21f453c800346e8a...
digest size: 32 bytes = 256 bits = 64 hex digits
Meet at 4 vs Meet at 5: 133 of 256 bits differ
'4' and '5' in binary: 00110100 00110101`,
            explain: [
              '`hashlib.sha256(data)` takes **bytes** (encode text with `.encode(\'utf-8\')` first). `.hexdigest()` gives 64 hex digits and `.digest()` the raw 32 bytes; only the first 40 digits are printed here.',
              'The empty input and 100 000 bytes both give a 256-bit digest: the output length never depends on the input length.',
              'The inputs 4 and 5 differ in a single bit, yet 133 of the 256 digest bits change, close to the ideal half. This is the avalanche effect from the lesson on symmetric encryption: similar inputs give unrelated-looking digests.'
            ]
          },
          {
            t: 'p',
            text: 'Inside, SHA-256 pads the message to a multiple of 512 bits and feeds it in 512-bit blocks through a **compression function**: 64 rounds of additions mod 2³², bit rotations and XORs, mixing each block into a 256-bit running state. The final state is the digest. It was published in 2001 as part of the SHA-2 family and is still unbroken. Its older relatives MD5 and SHA-1 are not: practical collisions were found for MD5 in 2004 and for SHA-1 in 2017, so they must not be used where an attacker might choose the inputs.'
          },
          {
            t: 'p',
            text: 'Collisions must exist. There are infinitely many possible inputs but only 2²⁵⁶ digests, so by the **pigeonhole principle** some inputs share a digest. Security means nobody can **find** one. How hard is that? Surprisingly, much easier than finding a preimage, because of the **birthday paradox**: in a class of just 23 people, two share a birthday with probability over 50%.'
          },
          {
            t: 'p',
            text: 'Why so few? A shared birthday needs only **some pair** to match, and 23 people make 23 × 22 ÷ 2 = 253 pairs. The chance that k people all have different birthdays (out of N = 365) is `(1 − 1/N)(1 − 2/N)…(1 − (k − 1)/N)`. Using 1 − x ≈ e⁻ˣ for small x, this is about `e^(−k(k − 1)/(2N))`, which drops to ½ when k ≈ 1.18√N. For N = 365 that gives k ≈ 22.5.'
          },
          {
            t: 'chart',
            chart: {
              title: 'The birthday paradox: chance that two of k people share a birthday',
              xlabel: 'number of people k',
              ylabel: 'probability of a shared birthday (%)',
              series: [
                { kind: 'line', x: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55, 57, 59, 60], y: [0.0, 0.82, 2.71, 5.62, 9.46, 14.11, 19.44, 25.29, 31.5, 37.91, 44.37, 50.73, 56.87, 62.69, 68.1, 73.05, 77.5, 81.44, 84.87, 87.82, 90.32, 92.39, 94.1, 95.48, 96.58, 97.44, 98.11, 98.63, 99.01, 99.3, 99.41], label: 'exact, N = 365' },
                { kind: 'line', x: [1, 60], y: [50, 50], label: '50%', dashed: true }
              ],
              marks: [
                { x: 23, y: 50.73, label: '23 people: 50.7%' },
                { x: 49, y: 96.58, label: '49 people: 96.6%' }
              ]
            }
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The birthday bound',
            text: [
              'If a hash has n-bit digests that behave like random values, on average about `√(π/2 × 2ⁿ) ≈ 1.25 × 2ⁿᐟ²` inputs are tried before two share a digest (half the time, fewer than about 1.18 × 2ⁿᐟ²).',
              'A preimage, by contrast, needs about 2ⁿ tries.',
              'So an n-bit hash gives only n/2 bits of collision resistance: SHA-256 gives 128 bits, which is why digests are made so long.'
            ]
          },
          {
            t: 'code',
            title: 'Finding collisions in a shortened SHA-256',
            code: `import hashlib
import math

def short_hash(text, nbytes):            # SHA-256 cut down to a few bytes
    return hashlib.sha256(text.encode('utf-8')).digest()[:nbytes]

def tries_until_collision(prefix, nbytes):
    seen = {}
    i = 0
    while True:
        msg = f'{prefix} note {i}'
        h = short_hash(msg, nbytes)
        if h in seen:
            return i + 1, seen[h], msg, h
        seen[h] = msg
        i += 1

n, first, second, h = tries_until_collision('club', 3)
print(f'24-bit collision after {n} tries: {first!r} and {second!r}')
print(f'both hash to {h.hex()}')

for bits in [16, 24]:
    runs = [tries_until_collision(f'run {r}', bits // 8)[0] for r in range(20)]
    expect = math.sqrt(math.pi / 2 * 2 ** bits)
    average = sum(runs) / len(runs)
    print(f'{bits} bits: average {average:.0f} tries over 20 runs,'
          f' theory {expect:.0f}, a full search would need {2 ** bits}')`,
            output: `24-bit collision after 2701 tries: 'club note 2659' and 'club note 2700'
both hash to efe088
16 bits: average 371 tries over 20 runs, theory 321, a full search would need 65536
24 bits: average 4789 tries over 20 runs, theory 5134, a full search would need 16777216`,
            explain: [
              'Keeping only the first 2 or 3 bytes turns SHA-256 into a weak 16 or 24-bit hash, small enough to attack on purpose.',
              '`seen` is a dictionary (a hash table) from digest to message, so each new digest is checked against all earlier ones in one step.',
              'The averages land near the theory, 321 and 5134 tries, far below the 65 536 and 16 777 216 a preimage search needs. For the full 256 bits the same method would need about 2¹²⁸ ≈ 3.4 × 10³⁸ tries.'
            ]
          },
          {
            t: 'example',
            title: 'The birthday bound in numbers',
            question: 'Estimate the probability of a shared birthday among 23 people, and the number of tries needed for a collision in a 64-bit and in a 256-bit hash.',
            steps: [
              'Pairs among 23 people: 23 × 22 ÷ 2 = 253.',
              'Approximation: P(no match) ≈ e^(−253/365) = e^(−0.693) ≈ 0.500, so P(match) ≈ 0.500. The exact product gives 0.507.',
              '64-bit hash: about 1.25 × 2³² ≈ 1.25 × 4.29 × 10⁹ ≈ 5.4 × 10⁹ tries. A laptop hashing 10⁷ inputs per second gets there in about 9 minutes, so 64 bits is far too short.',
              '256-bit hash: about 1.25 × 2¹²⁸ ≈ 4.3 × 10³⁸ tries, hopeless for any computer we can imagine building.'
            ],
            answer: 'About 50% for 23 people (exactly 50.7%). A 64-bit hash collides after about 5 × 10⁹ tries, minutes of work; SHA-256 needs about 4 × 10³⁸.'
          },
          {
            t: 'p',
            text: 'Hashes give simple **integrity checks**. A site offering a download can publish its SHA-256 digest; you hash the file you received and compare. Because of second-preimage resistance, no one can make a different file with that digest. The check is only as trustworthy as the place you read the digest from, though: if an attacker can change the file, they can often change the published digest too. Real protection needs a secret key or a signature.'
          },
          {
            t: 'p',
            text: 'Why not use a CRC from the lesson on error detection? A CRC catches random noise very well, but it is **linear** over XOR, so anyone can predict how it changes. An early Wi-Fi security standard encrypted each packet together with its CRC using a stream cipher, and attackers could flip bits in the message and fix the CRC to match without knowing the key. The next block repeats that mistake on purpose.'
          },
          {
            t: 'code',
            title: 'Why a CRC cannot stop tampering',
            code: `import random
import zlib

def xor_bytes(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

def crc(m):
    return zlib.crc32(m).to_bytes(4, 'big')

# CRC is linear: for equal-length a, b, c the CRCs XOR together
a, b, c = b'park at four', b'lake at nine', b'home by tea!'
print('crc(a^b^c) == crc(a)^crc(b)^crc(c):',
      crc(xor_bytes(xor_bytes(a, b), c)) ==
      xor_bytes(xor_bytes(crc(a), crc(b)), crc(c)))

# Alice encrypts the message AND its CRC with a one-time pad
msg = b'Meet at the park at 4'
random.seed(5)
pad = random.randbytes(len(msg) + 4)
sent = xor_bytes(msg + crc(msg), pad)

# Eve has no pad, but changes 'park' to 'lake' and fixes the CRC
delta = xor_bytes(msg, b'Meet at the lake at 4')
fix = xor_bytes(crc(delta), crc(bytes(len(msg))))
forged = xor_bytes(sent, delta + fix)

got = xor_bytes(forged, pad)                 # Bob decrypts
body, check = got[:-4], got[-4:]
print('Bob reads:', body.decode(), '| CRC ok:', crc(body) == check)`,
            output: `crc(a^b^c) == crc(a)^crc(b)^crc(c): True
Bob reads: Meet at the lake at 4 | CRC ok: True`,
            explain: [
              'For messages of equal length, `crc(x ⊕ y)` equals `crc(x) ⊕ crc(y) ⊕ crc(0…0)`: the CRC is a linear function plus a constant. With three messages the constants cancel, which is what the first check shows.',
              'Eve XORs her change `delta` into the encrypted message and XORs the matching change in the CRC, `crc(delta) ⊕ crc(zeros)`, into the encrypted CRC. She needs neither the pad nor the key.',
              'Bob’s CRC check passes and he reads the forged message. A CRC protects against noise, not against a person; SHA-256 has no such linear structure.'
            ]
          },
          {
            t: 'p',
            text: 'To stop a deliberate attacker, the check value must depend on a **secret key** that Eve does not have. Such a check value is a **message authentication code** (MAC), or **tag**. Alice sends the message with its tag; Bob, who shares the key, recomputes the tag and accepts the message only if they match. Without the key, Eve cannot make a valid tag for any changed message.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'HMAC: a MAC built from a hash',
            text: [
              '`HMAC(K, m) = H((K′ ⊕ opad) ‖ H((K′ ⊕ ipad) ‖ m))`, where ‖ means "followed by".',
              'K′ is the key padded with zero bytes to the hash’s block size (64 bytes for SHA-256), or hashed first if it is longer. ipad is the byte 0x36 repeated and opad the byte 0x5C repeated.',
              'The obvious shortcut `H(K ‖ m)` is unsafe with SHA-256: from the tag of m, an attacker can compute a valid tag for m followed by extra data (a **length-extension attack**), because the digest is the hash’s whole internal state. The outer hash in HMAC hides that state.',
              'Compare tags with a **constant-time** comparison such as `hmac.compare_digest`, so the time taken does not reveal how many leading bytes were right.'
            ]
          },
          {
            t: 'code',
            title: 'HMAC from scratch, checked against Python’s hmac module',
            code: `import hashlib
import hmac

def my_hmac(key, msg):
    block = 64                       # SHA-256 eats 64-byte blocks
    if len(key) > block:
        key = hashlib.sha256(key).digest()
    key = key + bytes(block - len(key))      # pad the key with zero bytes
    ipad = bytes(k ^ 0x36 for k in key)
    opad = bytes(k ^ 0x5C for k in key)
    inner = hashlib.sha256(ipad + msg).digest()
    return hashlib.sha256(opad + inner).digest()

key = b'shared secret of the club committee'
msg = b'Newsletter: the meeting moves to Monday.'
tag = my_hmac(key, msg)
print('tag:', tag.hex()[:32], '...')
print('same as the hmac module:',
      tag == hmac.new(key, msg, hashlib.sha256).digest())

def accept(key, msg, tag):           # what the receiver does
    return hmac.compare_digest(my_hmac(key, msg), tag)

print('genuine message accepted:', accept(key, msg, tag))
edited = b'Newsletter: the meeting moves to Friday.'
print('edited message accepted: ', accept(key, edited, tag))
print('wrong key accepted:      ', accept(b'a guess', msg, tag))`,
            output: `tag: 89b6224f3f7e8f103326db306d53cf71 ...
same as the hmac module: True
genuine message accepted: True
edited message accepted:  False
wrong key accepted:       False`,
            explain: [
              '`bytes(block - len(key))` is a run of zero bytes, so the padded key is exactly 64 bytes long. The two pads differ in several bits, giving two different keys for the inner and the outer hash.',
              'The tag equals the one from `hmac.new`, so the formula is right. Writing it yourself shows that HMAC is just two SHA-256 calls.',
              'Changing one word, or using the wrong key, gives a completely different tag. In a real system Alice would also encrypt, and Bob would check the tag **before** decrypting (encrypt-then-MAC); authenticated modes such as AES-GCM do both in one step.'
            ]
          },
          {
            t: 'check',
            q: 'Why can Eve recompute a plain SHA-256 digest after changing a message, but not an HMAC tag?',
            a: 'SHA-256 has no secret: anyone can hash the changed message and replace the digest. An HMAC tag also depends on the secret key, and without it Eve cannot compute the tag of her changed message; guessing a 256-bit tag succeeds with probability 2⁻²⁵⁶.'
          },
          {
            t: 'p',
            text: 'Hashes also protect **passwords**. A website or a school’s login server must check your password without storing it, because stored data leaks: servers get copied, backups get lost. The first idea is to store only H(password) and compare hashes at login. Test that design on a toy system of our own with 4-digit PINs.'
          },
          {
            t: 'code',
            title: 'Testing a weak design: unsalted, fast hashes',
            code: `import hashlib

def fast_hash(pin):
    return hashlib.sha256(pin.encode('utf-8')).hexdigest()

# A weak design: 4-digit PINs stored as plain SHA-256, no salt
stored = {'ada': fast_hash('4096'), 'sam': fast_hash('1234'),
          'kim': fast_hash('4096')}
for name, h in stored.items():
    print(f'{name}: {h[:20]}...')
print('ada and kim match:', stored['ada'] == stored['kim'])

# Testing our own design: one table of all 10 000 PINs
table = {fast_hash(f'{n:04d}'): f'{n:04d}' for n in range(10000)}
print('table entries:', len(table))
for name, h in stored.items():
    print(f'{name} -> {table[h]}')`,
            output: `ada: 8b926d75599a618e21f1...
sam: 03ac674216f3e15c761e...
kim: 8b926d75599a618e21f1...
ada and kim match: True
table entries: 10000
ada -> 4096
sam -> 1234
kim -> 4096`,
            explain: [
              'Equal passwords give equal hashes, so anyone who sees the stored data learns that ada and kim chose the same PIN.',
              'Worse, SHA-256 is fast, so a table of the hashes of every likely password is built **once** and then reverses every account at the same time. Here 10 000 hashes undo all three PINs.',
              'Both flaws have standard fixes: a **salt** makes each account’s hash different, and a **slow** hash makes each guess expensive.'
            ]
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Storing passwords properly',
            text: [
              '1. For each account, pick a fresh random **salt** (16 bytes from a secure source). It is not secret; it is stored next to the hash.',
              '2. Compute a **slow, salted** hash such as PBKDF2-HMAC-SHA256 with a high iteration count, or a memory-hard function such as Argon2id, scrypt or bcrypt.',
              '3. Store (algorithm, iteration count, salt, hash). Never store the password itself, nor a reversible encryption of it.',
              '4. At login, recompute with the stored salt and count, and compare with `hmac.compare_digest`. When the recommended count rises, re-hash at the next successful login.'
            ]
          },
          {
            t: 'p',
            text: '**PBKDF2** (password-based key derivation function 2) simply runs HMAC over and over, with the password as the HMAC key: `U₁ = HMAC(P, S ‖ 1)` (the block number 1 written as 4 bytes), then `Uⱼ = HMAC(P, Uⱼ₋₁)` for j = 2, …, c, and the result is `U₁ ⊕ U₂ ⊕ … ⊕ U_c`. The iteration count c is the **work factor**: logging in takes c HMACs (unnoticeable once), but an attacker must do c HMACs for **every** guess, for **every** salt. Current guidance asks for hundreds of thousands of iterations; 600 000 is a widely quoted figure for PBKDF2-HMAC-SHA256.'
          },
          {
            t: 'code',
            title: 'PBKDF2 from HMAC, and a salted password store',
            code: `import hashlib
import hmac

def pbkdf2_sha256(password, salt, iterations):
    mac = hmac.new(password, digestmod=hashlib.sha256)   # keyed once
    def prf(data):
        h = mac.copy()
        h.update(data)
        return h.digest()
    u = prf(salt + (1).to_bytes(4, 'big'))   # U1 = HMAC(P, S || 1)
    t = int.from_bytes(u, 'big')
    for _ in range(iterations - 1):
        u = prf(u)                           # Uj = HMAC(P, U(j-1))
        t ^= int.from_bytes(u, 'big')        # T = U1 xor U2 xor ...
    return t.to_bytes(32, 'big')

# Check against a published test vector before trusting the code
print(pbkdf2_sha256(b'passwd', b'salt', 1).hex()[:32])
print('55ac046e56e3089fec1691c22544b605  <- published value')

ITER = 5000                       # demo only: real systems use far more
users = {}
def register(name, password, salt):
    users[name] = (salt, ITER, pbkdf2_sha256(password, salt, ITER))

def login(name, password):
    salt, n, stored = users[name]
    return hmac.compare_digest(pbkdf2_sha256(password, salt, n), stored)

register('ada', b'blue-otter-sings', bytes.fromhex('8f3c19a2d47e6b05'))
register('sam', b'blue-otter-sings', bytes.fromhex('21b6e0c95f7a3d84'))
for name, (salt, n, stored) in users.items():
    print(f'{name}: salt {salt.hex()}  stored {stored.hex()[:24]}...')
print('ada, right password:', login('ada', b'blue-otter-sings'))
print('ada, wrong password:', login('ada', b'blue-otter-sing'))`,
            output: `55ac046e56e3089fec1691c22544b605
55ac046e56e3089fec1691c22544b605  <- published value
ada: salt 8f3c19a2d47e6b05  stored 5cb58df2764a9739bb6c875d...
sam: salt 21b6e0c95f7a3d84  stored aa5e75dff358bbf8def26062...
ada, right password: True
ada, wrong password: False`,
            explain: [
              'The HMAC object is keyed with the password once and copied for each step, so each iteration takes two SHA-256 compressions. Desktop Python has this built in as `hashlib.pbkdf2_hmac`; the browser’s Python leaves it out, and building it is the best way to see how it works.',
              'The first 16 bytes match the published test vector for PBKDF2-HMAC-SHA256 (password passwd, salt salt, 1 iteration). Testing against known answers is how real cryptographic code is checked.',
              'Ada and Sam chose the same password, but their salts differ, so their stored hashes look unrelated: no shared table works on both. The salts here are fixed so the page prints the same output every time; real ones come from `secrets.token_bytes(16)`.'
            ]
          },
          {
            t: 'example',
            title: 'How much the work factor helps the defender',
            question: 'An attacker holds a copy of 1000 stored password hashes and can compute 10¹⁰ SHA-256 hashes per second (illustrative). How long does it take to test a list of the 10⁶ most common passwords against every account if the store used unsalted SHA-256, and if it used salted PBKDF2 with 600 000 iterations?',
            steps: [
              'Unsalted SHA-256: hash each of the 10⁶ candidates once and look every account up in the resulting table: 10⁶ ÷ 10¹⁰ = 10⁻⁴ s for all 1000 accounts together.',
              'PBKDF2: each guess needs 600 000 HMACs, about 1.2 × 10⁶ SHA-256 computations, so one account takes 10⁶ × 1.2 × 10⁶ ÷ 10¹⁰ = 120 s.',
              'Each account has its own salt, so nothing carries over: 1000 accounts take 1.2 × 10⁵ s ≈ 33 hours.',
              'A password made of 4 words chosen at random from a list of 7776 has 7776⁴ ≈ 3.7 × 10¹⁵ possibilities. With PBKDF2, searching them for one account takes about 4.4 × 10¹¹ s, roughly 14 000 years.'
            ],
            answer: 'From a tenth of a millisecond to about 33 hours for the common-password list, and thousands of years for a random 4-word password. Salt and slowness do not save a password on the common list, but they win time and protect everyone else.'
          },
          {
            t: 'note',
            text: 'Defending passwords in practice: use a long, unique password for each service, ideally random words or a password manager; turn on two-factor login where offered; and as a developer, never invent your own scheme. Use a maintained library’s Argon2id, scrypt, bcrypt or PBKDF2 with current settings, and never log, email or store passwords in plain text. MD5, SHA-1 or a single fast SHA-256 are not password hashes.'
          },
          {
            t: 'p',
            text: 'HMAC has one limit: verifying a tag needs the same secret key that makes tags, so anyone who can check a message could also forge one. To let **anyone** check that a message came from you, without being able to imitate you, needs a key that is half public and half private. That is the subject of the lesson on public-key cryptography, where hashes reappear inside digital signatures.'
          }
        ],
        practice: [
          {
            q: 'A hash function has 40-bit digests. Roughly how many random inputs must be hashed to find a collision, and to find an input matching one given digest? At 10⁶ hashes per second, how long does each take?',
            a: 'Collision: about 1.25 × 2²⁰ ≈ 1.25 × 1.05 × 10⁶ ≈ 1.3 × 10⁶ inputs, about 1.3 seconds. Preimage: about 2⁴⁰ ≈ 1.1 × 10¹² inputs, about 1.1 × 10⁶ seconds, which is roughly 13 days. The birthday bound makes collisions far easier, and both are far too easy for security.'
          },
          {
            q: 'A school server stores each password as SHA-256(password) with no salt. Name two separate problems with this, and what fixes each.',
            a: 'First, equal passwords give equal stored hashes, and a single table of hashes of common passwords, computed once, reverses every account at the same time: a unique random salt per account fixes this, because the table would have to be rebuilt for every salt. Second, SHA-256 is fast, so an attacker can test billions of guesses per second: a deliberately slow hash (PBKDF2 with a high iteration count, or Argon2id, scrypt or bcrypt) fixes this by making every guess expensive.'
          },
          {
            q: 'Why is the salt stored in plain text next to the hash? Would it be safer to keep it secret?',
            a: 'The server needs the salt to recompute the hash at login, so it must be stored. Its job is not secrecy but uniqueness: it makes each account’s hash different, so one precomputed table cannot cover many accounts and equal passwords do not show. An attacker who knows the salt still has to do the full slow computation for every guess on every account. Keeping it secret would add little; a separate secret key (sometimes called a pepper) is an optional extra, not a replacement.'
          },
          {
            q: 'A game stores a player’s save file together with SHA-256 of the file, to stop cheating by editing the save. Why does this not work, and what would work better?',
            a: 'SHA-256 has no key: a player who edits the save can simply hash the edited file and replace the stored digest, and the game cannot tell. An HMAC with a key the player does not know would stop this, because a valid tag cannot be computed without the key. (If the key has to sit inside the game on the player’s own device, a determined player may dig it out, so the strongest protection keeps important saves on a server.)'
          }
        ],
        exercises: [
          {
            task: 'Hash the two messages below with SHA-256. Print the first 16 hex digits of each digest, one per line, then count how many of the 256 bits differ and print `differing bits: 136` (your count).',
            starter: `import hashlib

m1 = b'Level 1 complete'
m2 = b'Level 2 complete'

d1 = hashlib.sha256(m1).digest()
# Hash m2, print both prefixes, then count the differing bits.
print(d1.hex()[:16])`,
            hint: '`d.hex()[:16]` gives the first 16 hex digits. For the count, XOR the digests byte by byte and count the 1s: `sum(bin(a ^ b).count(\'1\') for a, b in zip(d1, d2))`.',
            solution: `import hashlib

m1 = b'Level 1 complete'
m2 = b'Level 2 complete'

d1 = hashlib.sha256(m1).digest()
d2 = hashlib.sha256(m2).digest()
print(d1.hex()[:16])
print(d2.hex()[:16])
diff = sum(bin(a ^ b).count('1') for a, b in zip(d1, d2))
print(f'differing bits: {diff}')`,
            output: `cad3eb1613d3f192
7d1ed0a2ad595348
differing bits: 136`
          },
          {
            task: 'A game server tags every save with HMAC-SHA256 under the key below. For each (save, tag) pair, recompute the tag with `hmac.new(KEY, save, hashlib.sha256)`, compare with `hmac.compare_digest`, and print `OK: ` or `REJECTED: ` followed by the save decoded as text.',
            starter: `import hashlib
import hmac

KEY = b'game-server-key-7'
received = [
    (b'save: level=3 lives=2',
     'bc05a33fd1efb1a1f1cd9a16d1dfe00a9271857292cbe1dd69ce21747a828a8c'),
    (b'save: level=9 lives=99',
     '3eaa386ceda68e88a2bd7bad8e82618db980873fbfd4e082740bdb9c4140502e'),
    (b'save: level=4 lives=5',
     '3eaa386ceda68e88a2bd7bad8e82618db980873fbfd4e082740bdb9c4140502e'),
]

for save, tag in received:
    # Recompute the tag and compare.
    print(save.decode())`,
            hint: 'The tags are hex strings, so compare `hmac.new(KEY, save, hashlib.sha256).hexdigest()` with `tag`, or compare `.digest()` with `bytes.fromhex(tag)`.',
            solution: `import hashlib
import hmac

KEY = b'game-server-key-7'
received = [
    (b'save: level=3 lives=2',
     'bc05a33fd1efb1a1f1cd9a16d1dfe00a9271857292cbe1dd69ce21747a828a8c'),
    (b'save: level=9 lives=99',
     '3eaa386ceda68e88a2bd7bad8e82618db980873fbfd4e082740bdb9c4140502e'),
    (b'save: level=4 lives=5',
     '3eaa386ceda68e88a2bd7bad8e82618db980873fbfd4e082740bdb9c4140502e'),
]

for save, tag in received:
    good = hmac.new(KEY, save, hashlib.sha256).hexdigest()
    if hmac.compare_digest(good, tag):
        print('OK:', save.decode())
    else:
        print('REJECTED:', save.decode())`,
            output: `OK: save: level=3 lives=2
REJECTED: save: level=9 lives=99
OK: save: level=4 lives=5`
          },
          {
            task: 'Complete `pbkdf2_sha256` (one 32-byte block): U₁ = prf(salt + 4-byte counter 1), then U₂, U₃, … each the prf of the previous U, XORing them all together. Then check three login attempts against the stored record and print `quiet-maple-river: True` and so on, one line per attempt.',
            starter: `import hashlib
import hmac

def pbkdf2_sha256(password, salt, iterations):
    mac = hmac.new(password, digestmod=hashlib.sha256)
    def prf(data):
        h = mac.copy()
        h.update(data)
        return h.digest()
    u = prf(salt + (1).to_bytes(4, 'big'))
    t = int.from_bytes(u, 'big')
    # Add the other iterations here.
    return t.to_bytes(32, 'big')

salt = bytes.fromhex('c41d7a09e2b35f68')
iterations = 2000
stored = bytes.fromhex('ec36f91a6d04cbe299630a3a4095174b'
                       'aaf7920f24c35500fae130964d98316c')

guesses = [b'quiet-maple-river', b'Quiet-maple-river', b'quiet maple river']
for guess in guesses:
    print(guess.decode(), pbkdf2_sha256(guess, salt, iterations).hex()[:8])`,
            hint: 'Loop `iterations - 1` times: `u = prf(u)` then `t ^= int.from_bytes(u, \'big\')`. To check a guess, compare its result with `stored` using `hmac.compare_digest`.',
            solution: `import hashlib
import hmac

def pbkdf2_sha256(password, salt, iterations):
    mac = hmac.new(password, digestmod=hashlib.sha256)
    def prf(data):
        h = mac.copy()
        h.update(data)
        return h.digest()
    u = prf(salt + (1).to_bytes(4, 'big'))
    t = int.from_bytes(u, 'big')
    for _ in range(iterations - 1):
        u = prf(u)
        t ^= int.from_bytes(u, 'big')
    return t.to_bytes(32, 'big')

salt = bytes.fromhex('c41d7a09e2b35f68')
iterations = 2000
stored = bytes.fromhex('ec36f91a6d04cbe299630a3a4095174b'
                       'aaf7920f24c35500fae130964d98316c')

guesses = [b'quiet-maple-river', b'Quiet-maple-river', b'quiet maple river']
for guess in guesses:
    ok = hmac.compare_digest(pbkdf2_sha256(guess, salt, iterations), stored)
    print(f'{guess.decode()}: {ok}')`,
            output: `quiet-maple-river: True
Quiet-maple-river: False
quiet maple river: False`
          }
        ]
      },
      {
        id: 'cs-public-key',
        title: 'Public-key cryptography: key exchange, RSA and signatures',
        summary: 'Compute with modular arithmetic and fast modular powers, agree a shared key with Diffie–Hellman, build RSA end to end with small primes, sign and verify messages, and explain why large primes, padding and certificates make it work in practice.',
        blocks: [
          {
            t: 'p',
            text: 'Every cipher so far needs Alice and Bob to share a secret key **before** they talk. For two friends that is easy: meet and swap a key. For a website and millions of visitors who have never met, it is impossible, and with symmetric keys alone every pair of people needs its own key: for 1000 people that is 1000 × 999 ÷ 2 = 499 500 keys. This is the **key distribution problem**.'
          },
          {
            t: 'p',
            text: 'In 1976 Whitfield Diffie and Martin Hellman published a way for two strangers to agree a secret over an open line, and in 1977 Ron Rivest, Adi Shamir and Leonard Adleman published **RSA**. (British government cryptographers had found both ideas a few years earlier, but their work stayed secret until 1997.) The idea is a key in two halves: a **public key** anyone may know and a **private key** only its owner has. Think of Bob handing out open padlocks: anyone can snap one shut on a box, but only Bob holds the key that opens them.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Modular arithmetic',
            text: [
              '`a mod n` is the remainder when a is divided by n, a number from 0 to n − 1. Two numbers are **congruent modulo n**, written `a ≡ b (mod n)`, when they have the same remainder, that is when n divides a − b. For example 38 ≡ 3 (mod 7).',
              'You may reduce at any point of a sum or product: `(a + b) mod n` and `(a × b) mod n` can be found from a mod n and b mod n. So numbers never need to grow beyond n².',
              'The **inverse** of a modulo n is a number d with `a × d ≡ 1 (mod n)`. It exists exactly when gcd(a, n) = 1, and the extended Euclidean algorithm finds it. In Python: `pow(a, -1, n)`.',
              '**Euler’s φ function**: φ(n) counts the numbers from 1 to n that share no factor with n. For a prime p, φ(p) = p − 1, and for two different primes, φ(pq) = (p − 1)(q − 1).'
            ]
          },
          {
            t: 'p',
            text: 'Public-key cryptography rests on operations that are easy one way and hard to undo. Computing a power `gˣ mod p` is easy even when x has hundreds of digits, thanks to **square-and-multiply**: write the exponent in binary, square repeatedly to get g, g², g⁴, g⁸, … (each the square of the last, reduced mod p), and multiply together the powers where the exponent has a 1 bit. A k-bit exponent needs at most about 2k multiplications instead of 2ᵏ.'
          },
          {
            t: 'example',
            title: 'Square-and-multiply by hand',
            question: 'Compute 5¹³ mod 23.',
            steps: [
              'In binary 13 = 1101, that is 8 + 4 + 1, so 5¹³ = 5⁸ × 5⁴ × 5¹.',
              'Square repeatedly, reducing mod 23 each time: 5¹ = 5; 5² = 25 ≡ 2; 5⁴ ≡ 2² = 4; 5⁸ ≡ 4² = 16.',
              'Multiply the needed powers: 16 × 4 = 64 ≡ 64 − 46 = 18, then 18 × 5 = 90 ≡ 90 − 69 = 21.',
              'That took 3 squarings and 2 multiplications (5 in all; the code below also counts the first multiplication by 1), instead of the 12 multiplications of 5 × 5 × … × 5.'
            ],
            answer: '5¹³ ≡ 21 (mod 23). Python’s `pow(5, 13, 23)` gives 21 too.'
          },
          {
            t: 'code',
            title: 'Fast modular powers by square-and-multiply',
            code: `def power_mod(base, exp, mod):
    result, mults = 1, 0
    base %= mod
    while exp > 0:
        if exp & 1:                     # this binary digit of exp is 1
            result = result * base % mod
            mults += 1
        exp >>= 1
        if exp:
            base = base * base % mod    # square for the next digit
            mults += 1
    return result, mults

print('5^13 mod 23 =', power_mod(5, 13, 23), '(value, multiplications)')
print('pow(5, 13, 23) =', pow(5, 13, 23))

for bits in [8, 64, 256, 2048]:
    exp = 2 ** bits - 1                 # an exponent with all bits set
    value, mults = power_mod(7, exp, 1000003)
    assert value == pow(7, exp, 1000003)
    print(f'{bits:5}-bit exponent: {mults:5} multiplications '
          f'(naive: about 10^{len(str(exp - 1)) - 1})')`,
            output: `5^13 mod 23 = (21, 6) (value, multiplications)
pow(5, 13, 23) = 21
    8-bit exponent:    15 multiplications (naive: about 10^2)
   64-bit exponent:   127 multiplications (naive: about 10^19)
  256-bit exponent:   511 multiplications (naive: about 10^77)
 2048-bit exponent:  4095 multiplications (naive: about 10^616)`,
            explain: [
              '`exp & 1` reads the lowest binary digit of the exponent and `exp >>= 1` shifts it away (the shifts of the lesson on binary arithmetic). `base` runs through g, g², g⁴, …, each reduced mod `mod`.',
              'Every product is reduced with `% mod` straight away, so the numbers stay small. Python’s built-in `pow(base, exp, mod)` uses the same idea.',
              'A 2048-bit exponent needs only 4095 multiplications, while multiplying one factor at a time would need a number of steps with 617 digits. Fast exponentiation is what makes public-key cryptography usable at all.'
            ]
          },
          {
            t: 'p',
            text: 'Going backwards is another matter. Given g, p and `h = gˣ mod p`, finding x is the **discrete logarithm problem**. The powers jump around the range with no visible pattern, so knowing that 2ˣ mod 101 = 27 does not tell you that x is near anything in particular (here x = 7).'
          },
          {
            t: 'chart',
            chart: {
              title: 'The powers 2ˣ mod 101 look scattered',
              xlabel: 'x',
              ylabel: '2ˣ mod 101',
              series: [
                { kind: 'scatter', x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99], y: [1, 2, 4, 8, 16, 32, 64, 27, 54, 7, 14, 28, 56, 11, 22, 44, 88, 75, 49, 98, 95, 89, 77, 53, 5, 10, 20, 40, 80, 59, 17, 34, 68, 35, 70, 39, 78, 55, 9, 18, 36, 72, 43, 86, 71, 41, 82, 63, 25, 50, 100, 99, 97, 93, 85, 69, 37, 74, 47, 94, 87, 73, 45, 90, 79, 57, 13, 26, 52, 3, 6, 12, 24, 48, 96, 91, 81, 61, 21, 42, 84, 67, 33, 66, 31, 62, 23, 46, 92, 83, 65, 29, 58, 15, 30, 60, 19, 38, 76, 51], label: '2ˣ mod 101' }
              ],
              marks: [
                { x: 7, y: 27, label: '2⁷ = 128 ≡ 27' },
                { x: 50, y: 100, label: '2⁵⁰ ≡ 100' }
              ]
            }
          },
          {
            t: 'box',
            kind: 'model',
            title: 'Diffie–Hellman key exchange',
            text: [
              '**Public**: a large prime p and a number g (a generator, whose powers run through all of 1, …, p − 1).',
              'Alice picks a secret a and sends `A = gᵃ mod p`. Bob picks a secret b and sends `B = gᵇ mod p`.',
              'Alice computes `Bᵃ mod p` and Bob computes `Aᵇ mod p`. Both equal `gᵃᵇ mod p`, because (gᵇ)ᵃ = (gᵃ)ᵇ = gᵃᵇ: this is their **shared secret**, from which they derive a symmetric key.',
              'Eve sees p, g, A and B. To find the secret she must, as far as anyone knows, solve a discrete logarithm.'
            ]
          },
          {
            t: 'example',
            title: 'A Diffie–Hellman exchange with small numbers',
            question: 'With p = 23 and g = 5, Alice picks a = 6 and Bob picks b = 15. Find A, B and the shared secret.',
            steps: [
              'Using 5² ≡ 2, 5⁴ ≡ 4 and 5⁸ ≡ 16 (mod 23) from the last example: A = 5⁶ = 5⁴ × 5² ≡ 4 × 2 = 8.',
              'B = 5¹⁵ = 5⁸ × 5⁴ × 5² × 5¹ ≡ 16 × 4 × 2 × 5 = 640, and 640 − 27 × 23 = 640 − 621 = 19. So B = 19.',
              'Alice computes Bᵃ = 19⁶ mod 23. Since 19 ≡ −4, this is (−4)⁶ = 4096, and 4096 − 178 × 23 = 4096 − 4094 = 2.',
              'Bob computes Aᵇ = 8¹⁵ mod 23; the code below confirms that it is 2 as well.',
              'Only A = 8 and B = 19 crossed the network. Eve would need a = 6 or b = 15 to compute the secret.'
            ],
            answer: 'A = 8, B = 19 and the shared secret is 2 = 5⁹⁰ mod 23.'
          },
          {
            t: 'code',
            title: 'Diffie–Hellman, and Eve’s search for the secret',
            code: `import random

p, g = 23, 5                          # public: everyone may know these
a, b = 6, 15                          # private: Alice's and Bob's secrets
A = pow(g, a, p)                      # Alice sends A
B = pow(g, b, p)                      # Bob sends B
print('public  p =', p, ' g =', g, ' A =', A, ' B =', B)
print('Alice computes B^a mod p =', pow(B, a, p))
print('Bob computes   A^b mod p =', pow(A, b, p))

def discrete_log(g, h, p):            # Eve: try x = 1, 2, 3, ...
    value, x = g % p, 1
    while value != h:
        value = value * g % p
        x += 1
    return x                          # steps taken = the secret

print('Eve finds a =', discrete_log(g, A, p), 'from A alone')

random.seed(4)
for p, g in [(1019, 2), (65537, 3), (1048573, 2)]:
    a = random.randrange(2, p - 1)
    found = discrete_log(g, pow(g, a, p), p)
    print(f'{p.bit_length():2}-bit p: Eve needed {found:7} steps '
          f'(up to {p - 2}), correct: {found == a}')`,
            output: `public  p = 23  g = 5  A = 8  B = 19
Alice computes B^a mod p = 2
Bob computes   A^b mod p = 2
Eve finds a = 6 from A alone
10-bit p: Eve needed     243 steps (up to 1017), correct: True
17-bit p: Eve needed   19878 steps (up to 65535), correct: True
20-bit p: Eve needed  108179 steps (up to 1048571), correct: True`,
            explain: [
              'Both sides reach the same number, 2, although neither secret exponent was ever sent.',
              'Eve’s search multiplies by g until she meets A. For a 20-bit prime that already takes about 10⁵ steps; on average it takes about p/2, and every extra bit of p doubles it.',
              'Cleverer algorithms do much better than this search, so real Diffie–Hellman uses primes of 2048 bits or more, or the same idea on an **elliptic curve** (such as X25519), where 256-bit numbers are enough.'
            ]
          },
          {
            t: 'check',
            q: 'Eve cannot solve discrete logarithms, but she can intercept and replace messages on the network. How could she still read everything Alice sends to Bob?',
            a: 'She runs a **man-in-the-middle** attack: she does one Diffie–Hellman exchange with Alice (pretending to be Bob) and another with Bob (pretending to be Alice). Each side ends up sharing a key with Eve, who decrypts, reads, re-encrypts and forwards everything. Diffie–Hellman alone gives secrecy against a listener, not proof of who is at the other end; that needs signatures and certificates, later in this lesson.'
          },
          {
            t: 'p',
            text: 'RSA uses a different hard problem: **factoring**. Multiplying two primes is easy, but recovering them from their product is, for large numbers, far beyond any known method. The theorem that makes RSA work goes back to Euler.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Euler’s theorem, and why RSA decrypts correctly',
            text: [
              '**Euler’s theorem**: if gcd(m, n) = 1 then `m^φ(n) ≡ 1 (mod n)`. For a prime n = p this is **Fermat’s little theorem**, `m^(p−1) ≡ 1 (mod p)`.',
              'In RSA, e and d are chosen with `ed ≡ 1 (mod φ(n))`, so `ed = 1 + kφ(n)` for some whole number k.',
              'Then `(mᵉ)ᵈ = m^(1 + kφ(n)) = m × (m^φ(n))ᵏ ≡ m × 1ᵏ = m (mod n)`: decrypting undoes encrypting. (With n = pq the result also holds for the rare m that share a factor with n.)'
            ]
          },
          {
            t: 'box',
            kind: 'method',
            title: 'RSA, step by step',
            text: [
              '**Key generation (Bob)**: choose two large random primes p and q; compute n = pq and φ(n) = (p − 1)(q − 1); choose e with gcd(e, φ(n)) = 1 (often 65537); compute d = e⁻¹ mod φ(n).',
              'Publish the **public key** (n, e). Keep d, and p, q and φ(n), **private**.',
              '**Encrypt (anyone)**: turn the message into a number m with 0 ≤ m < n and send `c = mᵉ mod n`.',
              '**Decrypt (Bob)**: `m = cᵈ mod n`.'
            ]
          },
          {
            t: 'example',
            title: 'RSA by hand with tiny primes',
            question: 'Make an RSA key from p = 5, q = 11 and e = 3, encrypt m = 7, and decrypt the result.',
            steps: [
              'n = 5 × 11 = 55 and φ(n) = 4 × 10 = 40. gcd(3, 40) = 1, so e = 3 is allowed.',
              'Find d with 3d ≡ 1 (mod 40) by Euclid’s algorithm: 40 = 13 × 3 + 1, so 1 = 40 − 13 × 3, and d ≡ −13 ≡ 27 (mod 40). Check: 3 × 27 = 81 = 2 × 40 + 1 ✓.',
              'Encrypt: c = 7³ mod 55 = 343 mod 55 = 343 − 330 = 13.',
              'Decrypt c = 13 with d = 27 = 16 + 8 + 2 + 1. Squares mod 55: 13² = 169 ≡ 4, 13⁴ ≡ 16, 13⁸ ≡ 256 ≡ 36, 13¹⁶ ≡ 36² = 1296 ≡ 31.',
              'Multiply: 31 × 36 = 1116 ≡ 16; 16 × 4 = 64 ≡ 9; 9 × 13 = 117 ≡ 7.'
            ],
            answer: 'Public key (55, 3), private key d = 27. The message 7 encrypts to 13 and decrypts back to 7.'
          },
          {
            t: 'code',
            title: 'RSA end to end',
            code: `from math import gcd

def egcd(a, b):                  # returns (g, x, y) with a*x + b*y = g
    if b == 0:
        return a, 1, 0
    g, x, y = egcd(b, a % b)
    return g, y, x - (a // b) * y

# Key generation (Bob)
p, q = 61, 53                    # two secret primes
n = p * q                        # public modulus
phi = (p - 1) * (q - 1)          # secret: Euler's phi of n
e = 17                           # public exponent, gcd(e, phi) = 1
g, x, _ = egcd(e, phi)
d = x % phi                      # private exponent: e*d = 1 (mod phi)
print(f'n = {n}, phi = {phi}, gcd(e, phi) = {gcd(e, phi)}')
print(f'd = {d}, check e*d mod phi = {e * d % phi}, pow: {pow(e, -1, phi)}')

# Alice encrypts with the public key (n, e); Bob decrypts with d
m = 1234
c = pow(m, e, n)
print(f'm = {m} -> c = {c} -> decrypted {pow(c, d, n)}')

# Textbook RSA on single letters is a substitution cipher!
word = 'BOOK CLUB'
print([pow(ord(ch), e, n) for ch in word])`,
            output: `n = 3233, phi = 3120, gcd(e, phi) = 1
d = 2753, check e*d mod phi = 1, pow: 2753
m = 1234 -> c = 2183 -> decrypted 1234
[524, 1307, 1307, 597, 1992, 641, 2726, 2310, 524]`,
            explain: [
              '`egcd` is the extended Euclidean algorithm: it finds x with 17x + 3120y = 1, so x mod 3120 is the inverse of 17. Python’s `pow(e, -1, phi)` gives the same d = 2753.',
              'Encrypting 1234 gives 2183, and raising 2183 to the power d brings back 1234, as Euler’s theorem promises.',
              'Encrypting letter by letter is a disaster: both O’s give 1307 and both B’s give 524, so it is just a substitution cipher open to the frequency analysis of the first lesson. RSA with no randomness is **deterministic**: anyone can encrypt likely messages and compare. Real RSA first adds random **padding** (OAEP), so the same message encrypts differently every time.'
            ]
          },
          {
            t: 'p',
            text: 'Anyone who factors n can compute φ(n) = (p − 1)(q − 1) and then d, exactly as Bob did. So RSA is only as strong as factoring is hard. The simplest method, **trial division**, tries every odd number up to √n. Watch how the work grows as the primes grow.'
          },
          {
            t: 'code',
            title: 'Why big primes: factoring by trial division',
            code: `import math

def factor(n):                   # trial division, counting the steps
    steps = 0
    for f in range(3, math.isqrt(n) + 1, 2):
        steps += 1
        if n % f == 0:
            return f, n // f, steps
    return None

for p, q in [(61, 53), (1009, 1013), (10007, 10009), (100003, 100019)]:
    n = p * q
    a, b, steps = factor(n)
    print(f'n = {n:>11} ({n.bit_length():2} bits): {a} x {b}'
          f' after {steps:6} divisions')

bits = 2048
print(f'a {bits}-bit n: about 2^{bits // 2 - 1} divisions,'
      f' a number with {len(str(2 ** (bits // 2 - 1)))} digits')`,
            output: `n =        3233 (12 bits): 53 x 61 after     26 divisions
n =     1022117 (20 bits): 1009 x 1013 after    504 divisions
n =   100160063 (27 bits): 10007 x 10009 after   5003 divisions
n = 10002200057 (34 bits): 100003 x 100019 after  50001 divisions
a 2048-bit n: about 2^1023 divisions, a number with 308 digits`,
            explain: [
              'Each extra decimal digit in the primes multiplies the work by about 10: the number of divisions is about √n ÷ 2, so every 2 extra bits of n double it.',
              'For a 2048-bit n, trial division needs a number of steps with 308 digits. Far better algorithms exist (the general number field sieve), yet factoring RSA-250, a public challenge number 829 bits long, took about 2700 computer-core-years in 2020.',
              'That is why RSA keys are 2048 bits or more today, and why p and q must come from a secure random source: primes that are small, close together or reused would make factoring easy.'
            ]
          },
          {
            t: 'table',
            caption: 'Key sizes of similar strength (widely used guidance)',
            head: ['Security level', 'Symmetric key', 'RSA or Diffie–Hellman modulus', 'Elliptic curve'],
            rows: [
              ['112 bits', '112 bits', '2048 bits', '224 bits'],
              ['128 bits', '128 bits (AES-128)', '3072 bits', '256 bits'],
              ['192 bits', '192 bits', '7680 bits', '384 bits'],
              ['256 bits', '256 bits (AES-256)', '15 360 bits', '512 bits']
            ]
          },
          {
            t: 'p',
            text: 'Run RSA the other way round and you get a **digital signature**. Bob applies his **private** exponent to a hash of the message; anyone can apply his **public** exponent and check that the hash comes out. Only the holder of d could have made a value that passes, so a valid signature shows who signed and that the message is unchanged since.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Digital signatures (hash, then sign)',
            text: [
              '**Sign** (private key d): compute h = H(m), a hash of the message turned into a number below n, and `s = hᵈ mod n`. Send m together with s.',
              '**Verify** (public key n, e): accept if `sᵉ mod n = H(m)`. This works because `(hᵈ)ᵉ ≡ h (mod n)`, by the same theorem as decryption.',
              'Unlike an HMAC tag (see the lesson on hashing), anyone can verify a signature but only the private key can create one. So a signature also proves origin to third parties, and the signer cannot later deny it.'
            ]
          },
          {
            t: 'code',
            title: 'Signing a club notice and verifying it',
            code: `import hashlib

# Bob's toy key: real keys use primes hundreds of digits long
p, q = 1000003, 1000033
n, e = p * q, 65537                  # public key, published
d = pow(e, -1, (p - 1) * (q - 1))    # private key, kept by Bob

def digest(msg):                     # SHA-256, reduced to a number below n
    return int.from_bytes(hashlib.sha256(msg).digest(), 'big') % n

def sign(msg):                       # needs the private key d
    return pow(digest(msg), d, n)

def verify(msg, sig):                # needs only the public (n, e)
    return pow(sig, e, n) == digest(msg)

notice = b'Club newsletter, issue 12: trip to the coast on 3 May.'
sig = sign(notice)
print('signature:', sig)
print('genuine notice verifies:', verify(notice, sig))
edited = notice.replace(b'3 May', b'4 May')
print('edited notice verifies: ', verify(edited, sig))
print('made-up signature:      ', verify(notice, 123456789))`,
            output: `signature: 859460047731
genuine notice verifies: True
edited notice verifies:  False
made-up signature:       False`,
            explain: [
              '`sign` uses d and `verify` uses only n and e, so Bob can publish (n, e) and anyone can check his notices.',
              'Changing one character changes the SHA-256 digest completely, so the old signature fails. A made-up number fails too: making a valid one without d would mean solving an RSA problem.',
              'Toy weaknesses: n has only 40 bits (factored in a moment), and reducing the hash mod n throws most of it away, so collisions would be easy to find. Real signatures use 2048-bit or larger keys with a padding scheme (PSS), or elliptic-curve signatures such as Ed25519.'
            ]
          },
          {
            t: 'p',
            text: 'One gap remains: how do you know that a public key really belongs to the website you meant to visit, and not to Eve in the middle? A **certificate** is a short document saying "this public key belongs to this name (for example a website’s domain), valid until this date", signed by a **certificate authority** (CA). Your browser or phone ships with the public keys of a few trusted root CAs and checks the chain of signatures from the site’s certificate up to one of them.'
          },
          {
            t: 'p',
            text: 'Visiting a site over HTTPS (see the lesson on the web) uses the whole unit at once. The browser and the server run an elliptic-curve **Diffie–Hellman** exchange; the server **signs** the exchange with the key in its **certificate**, which the browser checks against its CAs; both sides derive symmetric keys from the shared secret with a **hash**-based function; and the page itself travels under **AES-GCM** or **ChaCha20-Poly1305**, which encrypt and attach an authentication tag. Public-key cryptography is slow, so it is used only to agree and authenticate keys: this pattern is called **hybrid encryption**.'
          },
          {
            t: 'table',
            caption: 'Which tool gives which protection',
            head: ['Tool', 'Secrecy', 'Integrity', 'Who can check it'],
            rows: [
              ['Hash (SHA-256)', 'no', 'only if the digest arrives safely', 'anyone'],
              ['HMAC', 'no', 'yes', 'holders of the shared key'],
              ['AES-GCM, ChaCha20-Poly1305', 'yes', 'yes', 'holders of the shared key'],
              ['Diffie–Hellman', 'agrees a key', 'no (needs signatures)', 'n/a'],
              ['Digital signature', 'no', 'yes, and proves the signer', 'anyone with the public key']
            ]
          },
          {
            t: 'note',
            text: 'Textbook RSA, as built here, must never be used as it stands: it is deterministic, it leaks patterns, and products of ciphertexts decrypt to products of messages. Real systems use well-reviewed libraries with padding (OAEP for encryption, PSS for signatures), large keys from secure randomness, and usually elliptic curves (X25519, Ed25519). Looking ahead, a large quantum computer running Shor’s algorithm could factor and solve discrete logarithms quickly, breaking RSA and Diffie–Hellman; new **post-quantum** standards built on other hard problems, such as ML-KEM and ML-DSA (published in 2024), are being rolled out now. See the lesson on quantum computing.'
          },
          {
            t: 'p',
            text: 'Notice what the security of the whole internet rests on: problems such as factoring that nobody has proved hard, only failed to solve quickly. A proposed factorisation is easy to **check** (multiply the factors) but seems hard to **find**, which is exactly the gap between verifying and finding studied in the lesson on complexity theory.'
          }
        ],
        practice: [
          {
            q: 'Compute 3¹³ mod 7 in two ways: by square-and-multiply, and by Fermat’s little theorem.',
            a: 'Square-and-multiply: 13 = 8 + 4 + 1. 3² = 9 ≡ 2, 3⁴ ≡ 4, 3⁸ ≡ 16 ≡ 2 (mod 7). So 3¹³ ≡ 2 × 4 × 3 = 24 ≡ 3. Fermat: 7 is prime and gcd(3, 7) = 1, so 3⁶ ≡ 1 (mod 7); then 3¹³ = (3⁶)² × 3 ≡ 1 × 3 = 3. Both give 3.'
          },
          {
            q: 'Alice and Bob use Diffie–Hellman with p = 11 and g = 2. Alice’s secret is a = 3 and Bob’s is b = 4. Find A, B and the shared secret, computed both ways.',
            a: 'A = 2³ = 8. B = 2⁴ = 16 ≡ 5 (mod 11). Alice computes Bᵃ = 5³ = 125 = 11 × 11 + 4 ≡ 4. Bob computes Aᵇ = 8⁴ = 4096 = 372 × 11 + 4 ≡ 4. The shared secret is 4, which is also 2¹² = 4096 ≡ 4 (mod 11).'
          },
          {
            q: 'An RSA key has p = 3, q = 11 and e = 3. Find n, φ(n) and d, encrypt m = 4, and decrypt your answer.',
            a: 'n = 33 and φ(n) = 2 × 10 = 20; gcd(3, 20) = 1. d = 3⁻¹ mod 20 = 7, because 3 × 7 = 21 ≡ 1. Encrypt: c = 4³ = 64 ≡ 64 − 33 = 31 (mod 33). Decrypt: 31 ≡ −2 (mod 33), so 31⁷ ≡ (−2)⁷ = −128 ≡ −128 + 132 = 4. The message 4 comes back.'
          },
          {
            q: 'A toy public key is n = 391, e = 3. Show how Eve can find the private key, and find it.',
            a: 'Factor n by trial division: 391 is not divisible by 3, 5, 7, 11 or 13, but 391 = 17 × 23. Then φ(n) = 16 × 22 = 352, and d = 3⁻¹ mod 352. Since 3 × 235 = 705 = 2 × 352 + 1, d = 235. With a 3-digit n this takes seconds by hand; with a 617-digit n (2048 bits) nobody knows how to do it.'
          }
        ],
        exercises: [
          {
            task: 'Diffie–Hellman with p = 467 and g = 2: Alice’s secret is a = 153 and Bob’s is b = 197. Compute A and B with `pow`, then the shared secret from each side. Print `A = 224, B = 87` (your values) on the first line and `Alice: 367, Bob: 367` on the second.',
            starter: `p, g = 467, 2
a, b = 153, 197

A = 0      # Alice sends g^a mod p
B = 0      # Bob sends g^b mod p
print(f'A = {A}, B = {B}')`,
            hint: '`pow(g, a, p)` computes gᵃ mod p quickly. Alice’s secret is `pow(B, a, p)` and Bob’s is `pow(A, b, p)`.',
            solution: `p, g = 467, 2
a, b = 153, 197

A = pow(g, a, p)
B = pow(g, b, p)
print(f'A = {A}, B = {B}')
print(f'Alice: {pow(B, a, p)}, Bob: {pow(A, b, p)}')`,
            output: `A = 224, B = 87
Alice: 367, Bob: 367`
          },
          {
            task: 'Build an RSA key from p = 101, q = 113 and e = 3: compute n, φ(n) and d = e⁻¹ mod φ(n). Encrypt m = 1234 and decrypt the result. Print `n = 11413, phi = 11200, d = 7467` on the first line and `c = 10345, decrypted = 1234` on the second.',
            starter: `p, q, e = 101, 113, 3
m = 1234

n = 0
phi = 0
d = 0      # the inverse of e modulo phi
print(f'n = {n}, phi = {phi}, d = {d}')`,
            hint: 'n = p × q and φ = (p − 1)(q − 1). `pow(e, -1, phi)` gives the inverse. Encrypt with `pow(m, e, n)` and decrypt with `pow(c, d, n)`.',
            solution: `p, q, e = 101, 113, 3
m = 1234

n = p * q
phi = (p - 1) * (q - 1)
d = pow(e, -1, phi)
print(f'n = {n}, phi = {phi}, d = {d}')
c = pow(m, e, n)
print(f'c = {c}, decrypted = {pow(c, d, n)}')`,
            output: `n = 11413, phi = 11200, d = 7467
c = 10345, decrypted = 1234`
          },
          {
            task: 'The club’s public key is n = 1000019999371, e = 65537. A message is signed by computing h = SHA-256 of the message as a number, reduced mod n, and s = hᵈ mod n. Write `verify(msg, sig)` that returns `pow(sig, e, n) == h`, and for each (message, signature) below print `valid: ` or `INVALID: ` followed by the message.',
            starter: `import hashlib

n, e = 1000019999371, 65537
received = [
    (b'Photo competition winner: Ada', 732536721136),
    (b'Photo competition winner: Sam', 732536721136),
    (b'Library closes at 5 today', 425544970203),
    (b'Library closes at 6 today', 425544970203),
]

def verify(msg, sig):
    # Compare sig^e mod n with the hash of msg reduced mod n.
    return False

for msg, sig in received:
    print(msg.decode(), verify(msg, sig))`,
            hint: 'The hash as a number is `int.from_bytes(hashlib.sha256(msg).digest(), \'big\') % n`. Then print with `\'valid:\' if verify(msg, sig) else \'INVALID:\'`.',
            solution: `import hashlib

n, e = 1000019999371, 65537
received = [
    (b'Photo competition winner: Ada', 732536721136),
    (b'Photo competition winner: Sam', 732536721136),
    (b'Library closes at 5 today', 425544970203),
    (b'Library closes at 6 today', 425544970203),
]

def verify(msg, sig):
    h = int.from_bytes(hashlib.sha256(msg).digest(), 'big') % n
    return pow(sig, e, n) == h

for msg, sig in received:
    label = 'valid:' if verify(msg, sig) else 'INVALID:'
    print(label, msg.decode())`,
            output: `valid: Photo competition winner: Ada
INVALID: Photo competition winner: Sam
valid: Library closes at 5 today
INVALID: Library closes at 6 today`
          }
        ]
      }
    ]
  }
];
