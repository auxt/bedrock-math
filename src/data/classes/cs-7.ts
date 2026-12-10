import type { ClassUnit } from './types';

// Computer science: theory and advanced ideas.
// Generated content: every code output below was produced by running the code.
export const CS_7: ClassUnit[] = [
  {
    id: 'cs-theory',
    title: 'Theory and advanced ideas',
    summary: "Find the limits of computation and the ideas at its frontier: finite state machines and regular expressions, Turing machines and the halting problem, P and NP, machines that learn from examples, and quantum computing with vectors and matrices.",
    lessons: [
      {
        id: "cs-automata",
        title: "Finite state machines and regular expressions",
        summary: "Design and simulate finite state machines, describe patterns in text with regular expressions, and prove that no finite machine can check balanced brackets.",
        blocks: [
          { t: 'p', text: "You have now built a computer from the bottom up: bits and bytes (the lesson on binary), logic gates, memory circuits, a CPU, machine code and the software that runs on it, then algorithms, networks and cryptography on top. This last unit steps back and asks bigger questions. What exactly is a computation? What can a computer do in principle, and what can it do in a reasonable time? And where do the newest ideas, machines that learn and machines built on quantum physics, fit in? We start with the simplest model of a computer there is: a machine with a fixed, finite number of states." },
          { t: 'p', text: "Think of a pedestrian crossing. At any moment it is in one of a few situations: cars have green, the lights are changing, walkers have green. Pressing the button, or a timer running out, moves it from one situation to the next. It does not need to remember how many times the button was pressed yesterday: the situation it is in now is all it needs. Each situation is called a **state**, and a device like this is a **finite state machine** (FSM), also called a **finite automaton** (plural: automata)." },
          { t: 'p', text: "Finite state machines are everywhere: the controller of a lift, the programme dial of a washing machine, a digital watch, a keypad lock, the tokeniser that splits source code into words (the lesson on compilers and interpreters), and network protocols such as TCP, whose connections move between states with names like LISTEN, ESTABLISHED and CLOSED (the lesson on networks and the internet). Even a whole computer is one: k flip-flops (the lesson on memory circuits) can hold 2ᵏ patterns, so a computer with fixed memory has finitely many states, just an astronomically large number of them." },
          {
            t: 'box',
            kind: 'definition',
            title: "Deterministic finite automaton (DFA)",
            text: [
              "A DFA has a finite set of **states** Q, an **alphabet** Σ of input symbols, a **transition function** δ giving the next state `δ(q, a)` for every state q and every symbol a, a **start state** q₀, and a set F of **accepting states**.",
              "It reads its input string one symbol at a time, starting in q₀ and following one transition per symbol. It has no other memory: only the state it is in.",
              "It **accepts** the string if it finishes in an accepting state and **rejects** it otherwise. The set of all strings it accepts is the **language** of the machine, and we say the machine **recognises** that language.",
              "**Deterministic** means there is exactly one next state for each state and symbol, so the input completely decides the run."
            ]
          },
          { t: 'p', text: "Our first machine reads strings of 0s and 1s and checks whether the number of 1s is even: the parity check from the lesson on error detection. Reading a 0 changes nothing; reading a 1 swaps even and odd. So two states are enough: EVEN, which is the start state and the only accepting state, and ODD. A machine is usually given as a **transition table**, with one row per state and one column per symbol." },
          {
            t: 'table',
            caption: "The parity machine: start in EVEN; accept if the run ends in EVEN",
            head: ["state", "read 0", "read 1"],
            rows: [
              ["**EVEN** (start, accepting)", "EVEN", "ODD"],
              ["ODD", "ODD", "EVEN"]
            ]
          },
          {
            t: 'example',
            title: "Tracing the parity machine",
            question: "Run the parity machine on 10110 and on 1001. Which does it accept?",
            steps: [
              "Start in EVEN. Read 1 → ODD. Read 0 → ODD. Read 1 → EVEN. Read 1 → ODD. Read 0 → ODD.",
              "10110 ends in ODD, which is not accepting, so it is rejected. Check: it has three 1s, an odd number.",
              "For 1001: EVEN → (read 1) ODD → (read 0) ODD → (read 0) ODD → (read 1) EVEN. It ends in EVEN, so it is accepted: it has two 1s.",
              "Notice what each state means: after any first part (prefix) of the input, the state says whether that prefix contains an even or an odd number of 1s. Designing a DFA is deciding what each state should remember."
            ],
            answer: "10110 is rejected (three 1s) and 1001 is accepted (two 1s)."
          },
          {
            t: 'code',
            title: "A finite state machine in a few lines",
            code: `# The transition function: (state, symbol) -> next state
parity = {
    ('EVEN', '0'): 'EVEN', ('EVEN', '1'): 'ODD',
    ('ODD', '0'): 'ODD', ('ODD', '1'): 'EVEN',
}

def run_dfa(delta, start, accepting, word):
    state = start
    path = [state]
    for symbol in word:
        state = delta[(state, symbol)]
        path.append(state)
    print(' -> '.join(path))
    return state in accepting

for w in ['10110', '1001', '', '111111']:
    ok = run_dfa(parity, 'EVEN', {'EVEN'}, w)
    print(f'  {w!r} is', 'accepted' if ok else 'rejected')`,
            output: `EVEN -> ODD -> ODD -> EVEN -> ODD -> ODD
  '10110' is rejected
EVEN -> ODD -> ODD -> ODD -> EVEN
  '1001' is accepted
EVEN
  '' is accepted
EVEN -> ODD -> EVEN -> ODD -> EVEN -> ODD -> EVEN
  '111111' is accepted`,
            explain: [
              "The dictionary `parity` is the transition function δ: each key is a pair (state, symbol) and its value is the next state. Any finite machine can be stored like this.",
              "`run_dfa` simulates every DFA: the same loop runs whatever table you give it. The variable `state` is the machine’s only memory, and `path` records the run so we can see it.",
              "The empty string `''` is accepted: it contains zero 1s, which is even, and the machine never leaves its start state. Testing the empty string is a good habit with any machine."
            ]
          },
          { t: 'p', text: "Now a harder task: decide whether a binary number is divisible by 3, reading its bits from left to right. The number may be a million bits long, so the machine cannot store it, but it does not need to. When one more bit b arrives, the number read so far, n, becomes 2n + b: appending a bit doubles the number and adds the bit (the lesson on binary). So its remainder on division by 3 becomes (2r + b) mod 3, where r was the old remainder. The remainder is all the machine has to remember, and it has only three possible values." },
          {
            t: 'box',
            kind: 'method',
            title: "Designing a DFA",
            text: [
              "Decide what the machine must remember about the part of the input read so far, and keep it as small as possible: a parity, a remainder, how much of a pattern has been seen.",
              "Make one state for each possible value of that memory. The start state is the value for the empty string.",
              "For each state and each symbol, work out the new value: this fills the transition table. Every cell must be filled.",
              "Mark as accepting the states whose value means \"yes\". Test the machine on short strings, including the empty string."
            ]
          },
          {
            t: 'table',
            caption: "Divisible by 3: the state is the remainder of the bits read so far",
            head: ["state r", "read 0: (2r) mod 3", "read 1: (2r + 1) mod 3"],
            rows: [
              ["**0** (start, accepting)", "0", "1"],
              ["1", "2", "0"],
              ["2", "1", "2"]
            ]
          },
          {
            t: 'example',
            title: "Divisibility by 3 without storing the number",
            question: "Use the remainder machine to decide whether 1101 (thirteen) and 10010 (eighteen) are divisible by 3.",
            steps: [
              "Start with r = 0. For 1101: read 1 → (0 + 1) mod 3 = 1; read 1 → (2 + 1) mod 3 = 0; read 0 → 0; read 1 → (0 + 1) mod 3 = 1.",
              "The final state is 1, so 1101 leaves remainder 1 and is rejected. Check: 13 = 4 × 3 + 1.",
              "For 10010: read 1 → 1; read 0 → 2; read 0 → 4 mod 3 = 1; read 1 → 3 mod 3 = 0; read 0 → 0. The final state is 0, so it is accepted. Check: 18 = 6 × 3.",
              "Each state is the remainder of the prefix read so far: the prefixes 1, 10, 100, 1001 and 10010 are one, two, four, nine and eighteen, with remainders 1, 2, 1, 0 and 0, exactly the states visited."
            ],
            answer: "1101 is rejected (remainder 1) and 10010 is accepted (remainder 0)."
          },
          {
            t: 'code',
            title: "Build the remainder machine and test it on every short string",
            code: `from itertools import product

def remainder_dfa(m):
    delta = {}
    for r in range(m):
        for b in '01':
            delta[(r, b)] = (2 * r + int(b)) % m
    return delta

def accepts(delta, word):
    state = 0
    for symbol in word:
        state = delta[(state, symbol)]
    return state == 0

delta3 = remainder_dfa(3)
tested = wrong = 0
for length in range(1, 11):
    for bits in product('01', repeat=length):
        word = ''.join(bits)
        tested += 1
        if accepts(delta3, word) != (int(word, 2) % 3 == 0):
            wrong += 1
print(f'tested {tested} strings, {wrong} disagreements')
ok = [n for n in range(1, 31) if accepts(delta3, format(n, 'b'))]
print('accepted from 1 to 30:', ok)`,
            output: `tested 2046 strings, 0 disagreements
accepted from 1 to 30: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30]`,
            explain: [
              "`remainder_dfa(m)` fills the transition table from the rule r → (2r + b) mod m, so the same function builds a machine with m states for any divisor m.",
              "`product('01', repeat=length)` lists every bit string of that length. All 2046 strings of length 1 to 10 are checked against Python’s own arithmetic, `int(word, 2) % 3`, and the machine never disagrees.",
              "`format(n, 'b')` writes n in binary. The accepted numbers are exactly the multiples of 3, as the remainder argument promised."
            ]
          },
          { t: 'check', q: "How many states does the remainder method need to test divisibility by 7, and where does the machine go from state 5 on reading a 1?", a: "Seven states, one for each remainder 0 to 6. From state 5, reading 1 gives (2 × 5 + 1) mod 7 = 11 mod 7 = 4." },
          { t: 'p', text: "Drawing machines is a clumsy way to describe patterns in text, so programmers use a compact notation instead: **regular expressions** (regexes for short). Search boxes that allow wildcards, text editors and data-cleaning scripts all use them. A regular expression is built from single symbols with just three operations; everything else is shorthand." },
          {
            t: 'box',
            kind: 'definition',
            title: "Regular expressions",
            text: [
              "A single symbol such as `a` matches just that symbol.",
              "**Concatenation** `RS` matches a match of R followed by a match of S: `ab` matches only ab.",
              "**Alternation** `R|S` matches anything that R or S matches: `cat|dog`.",
              "**Star** `R*` matches zero or more matches of R one after another: `(ab)*` matches the empty string, ab, abab, ababab and so on.",
              "Shorthands: `R+` (one or more), `R?` (zero or one), `[0-9]` (any one digit), `.` (any one symbol), `R{3}` (exactly three). Brackets group as in algebra; star binds tighter than concatenation, which binds tighter than `|`."
            ]
          },
          {
            t: 'box',
            kind: 'theorem',
            title: "Kleene’s theorem (1956)",
            text: [
              "A language can be described by a regular expression if and only if some finite state machine recognises it. Such languages are called **regular**.",
              "There are algorithms that turn any regular expression into a DFA and any DFA into a regular expression, so the two are different notations for the same idea. Many search tools turn a regex into a machine like this before they search."
            ]
          },
          { t: 'p', text: "Here is the parity language as a regex. A string with an even number of 1s is some 0s, then any number of blocks, each containing exactly two 1s with 0s after each: `0*(10*10*)*`. In Python, `re.fullmatch(pattern, text)` asks whether the whole text matches the pattern. The next program checks that this regex and the two-state machine agree on every string up to length 12, then uses a regex to pull room codes out of a note." },
          {
            t: 'code',
            title: "A regex and a machine for the same language",
            code: `import re
from itertools import product

parity = {('E', '0'): 'E', ('E', '1'): 'O',
          ('O', '0'): 'O', ('O', '1'): 'E'}

def dfa_even(word):
    state = 'E'
    for s in word:
        state = parity[(state, s)]
    return state == 'E'

pattern = re.compile(r'0*(10*10*)*')
agree = total = 0
for n in range(13):
    for bits in product('01', repeat=n):
        w = ''.join(bits)
        total += 1
        agree += (pattern.fullmatch(w) is not None) == dfa_even(w)
print(f'{agree} of {total} strings agree')

note = 'Maths in B12, then science in LAB3, art in C7, then B12.'
print(re.findall(r'\\b[A-Z]{1,3}[0-9]{1,2}\\b', note))`,
            output: `8191 of 8191 strings agree
['B12', 'LAB3', 'C7', 'B12']`,
            explain: [
              "The `r` before each pattern makes a raw string, so backslashes reach the regex engine unchanged. `re.compile` prepares a pattern once so it can be used many times.",
              "All 8191 strings of length 0 to 12 get the same answer from the regex and from the machine: a small, checked instance of Kleene’s theorem.",
              "`re.findall` returns every match in the text, in order. `[A-Z]{1,3}[0-9]{1,2}` means one to three capital letters followed by one or two digits, and `\\b` marks the edge of a word, so a code is never cut out of the middle of a longer word."
            ]
          },
          { t: 'p', text: "Finite machines and regexes are powerful, but there is a simple job they cannot do: check that brackets are balanced, as in `(()(()))`. To check brackets you must remember how many are still open, and that number can be as large as you like. A machine with finitely many states can only tell apart finitely many situations. The proof turns this feeling into a certainty, using the **pigeonhole principle**: if k + 1 letters go into k pigeonholes, some pigeonhole gets two letters." },
          {
            t: 'box',
            kind: 'theorem',
            title: "Balanced brackets are not regular",
            text: [
              "No finite state machine, and so no regular expression, accepts exactly the strings of balanced brackets.",
              "Proof. Suppose a DFA with k states did. Feed it the k + 1 strings made of 1, 2, …, k + 1 opening brackets. There are only k states, so by the pigeonhole principle two of these strings, with i and j opening brackets where i < j, leave the machine in the same state.",
              "Now add i closing brackets to both. From the same state, the same symbols lead to the same final state, so the machine gives the same answer for \"i opening, then i closing\" and for \"j opening, then i closing\". The first is balanced and the second is not (j − i brackets are never closed), so the machine is wrong about one of them. This contradiction shows that no such DFA exists."
            ]
          },
          { t: 'p', text: "The same argument, stated in general as the **pumping lemma**, shows that the language of n a’s followed by exactly n b’s, the language of palindromes, and correctly nested HTML tags are not regular either. The cure is more memory. One counter that can grow without limit handles a single kind of bracket, and a **stack** (the lesson on data structures) handles nested brackets of several kinds; a finite machine with a stack is called a **pushdown automaton**, and parsers for programming languages are built on it (the lesson on compilers and interpreters)." },
          {
            t: 'code',
            title: "More memory beats more states",
            code: `def balanced(s):
    depth = 0                    # one unbounded counter
    for ch in s:
        depth += 1 if ch == '(' else -1
        if depth < 0:
            return False         # a ')' with nothing open
    return depth == 0

def capped(s, k):
    # A genuine DFA: states 0, 1, ..., k and a DEAD state.
    state = 0
    for ch in s:
        if state == 'DEAD':
            break
        state += 1 if ch == '(' else -1
        if state < 0 or state > k:
            state = 'DEAD'
    return state == 0

print('string         counter  5-state DFA')
for s in ['(()())', '())(()', '((()))', '(((())))', '(((()))']:
    print(f'{s:14} {balanced(s)!s:8} {capped(s, 3)}')`,
            output: `string         counter  5-state DFA
(()())         True     True
())(()         False    False
((()))         True     True
(((())))       True     False
(((()))        False    False`,
            explain: [
              "`balanced` keeps a single whole number, the count of brackets still open. Because that number can grow without limit, this is not a finite state machine.",
              "`capped(s, 3)` is a true DFA with 5 states: depths 0 to 3 and a DEAD state for errors. It is correct on every string that never nests deeper than 3.",
              "It wrongly rejects (((()))), which nests 4 deep. Any fixed k fails on some string nested k + 1 deep, exactly as the pigeonhole proof says."
            ]
          },
          {
            t: 'table',
            caption: "More memory, more power",
            head: ["machine", "memory", "can recognise", "cannot recognise"],
            rows: [
              ["finite state machine", "a fixed, finite set of states", "parity, divisibility by 3, anything a regex describes", "balanced brackets, aⁿbⁿ"],
              ["pushdown automaton", "states plus one unbounded stack", "balanced brackets, aⁿbⁿ, the grammar of most programming languages", "aⁿbⁿcⁿ"],
              ["Turing machine (next lesson)", "states plus an unbounded tape it can read and rewrite", "anything any computer can compute", "the halting problem (next lesson)"]
            ]
          },
          { t: 'note', text: "Pitfalls. `re.search` finds a match anywhere in the text and `re.match` only at the start; use `re.fullmatch` when the whole text must fit the pattern. Python’s `re` adds extras such as back-references (`(a+)b\\1` means \"the same a’s again\"), which go beyond regular languages, and its backtracking search can become extremely slow on some patterns. Keep patterns simple, and never use a regex to parse nested data such as HTML or JSON: use a real parser, like Python’s `json` module." },
          { t: 'p', text: "A finite machine is the right model when memory is fixed and small: controllers, protocols, tokenisers, pattern search. The next lesson removes the limit on memory and arrives at the Turing machine, the model of everything a computer can do." }
        ],
        practice: [
          {
            q: "Design a DFA over the alphabet {a, b} that accepts exactly the strings ending in ab. Give its transition table, say what each state remembers, and test it on abab and aba.",
            a: "Three states. S0: the input so far ends in neither a nor ab (the start state). S1: it ends in a. S2: it ends in ab (the only accepting state). From S0: a → S1, b → S0. From S1: a → S1 (it still ends in a), b → S2. From S2: a → S1, b → S0 (abb ends in neither). abab: S0 → S1 → S2 → S1 → S2, accepted. aba: S0 → S1 → S2 → S1, rejected. The empty string stays in S0 and is rejected, as it should be."
          },
          {
            q: "Use the remainder machine for divisibility by 3 to test 111001 (fifty-seven). Give the state after each bit.",
            a: "Start at r = 0. Read 1: (0 + 1) mod 3 = 1. Read 1: (2 + 1) mod 3 = 0. Read 1: (0 + 1) mod 3 = 1. Read 0: 2 mod 3 = 2. Read 0: 4 mod 3 = 1. Read 1: (2 + 1) mod 3 = 0. The final state is 0, so the machine accepts. Check: 57 = 19 × 3."
          },
          {
            q: "Which of these strings match the regex `a(b|c)*a` in full: aa, abca, abc, acbbca, abab? Then write a regex for the binary strings that contain 00 somewhere.",
            a: "The regex means: an a, then any mixture of b’s and c’s (possibly none), then an a. aa matches (no middle symbols), abca matches, abc does not (it does not end in a), acbbca matches, and abab does not (it ends in b, and an a cannot appear in the middle). For the second part: `(0|1)*00(0|1)*`, meaning anything, then 00, then anything."
          },
          {
            q: "Use the pigeonhole argument to show that no DFA recognises the language of strings aⁿbⁿ (n a’s followed by exactly n b’s, for n = 0, 1, 2, …).",
            a: "Suppose a DFA with k states recognises it. Among the k + 1 strings of 0, 1, …, k a’s, two (with i and j a’s, i < j) must end in the same state. Append i b’s to both. The machine reaches the same final state on aⁱbⁱ and on aʲbⁱ, so it gives the same answer for both. But aⁱbⁱ is in the language and aʲbⁱ is not, because j ≠ i. This contradiction shows that no DFA recognises the language: it is not regular."
          }
        ],
        exercises: [
          {
            task: "Use the remainder idea to build a DFA that accepts the binary strings whose value is divisible by 5. Fill in `delta` so that `delta[(r, b)]` is the next state for remainder r (0 to 4) and bit b (`'0'` or `'1'`). Print the numbers from 1 to 40 whose binary form the machine accepts, on one line separated by spaces (`5 10 15 20 25 30 35 40`). Then compare the machine with `int(word, 2) % 5 == 0` on every bit string of length 1 to 8 and print `checked 510 strings, 0 disagreements`.",
            starter: `from itertools import product

delta = {}
# Fill delta[(r, b)] for r in 0..4 and b in '0', '1'.

def accepts(word):
    state = 0
    for b in word:
        state = delta.get((state, b), 0)
    return state == 0

print(' '.join(str(n) for n in range(1, 41)
               if accepts(format(n, 'b'))))
# Now test every bit string of length 1 to 8.`,
            hint: "Reading bit b turns the number n into 2n + b, so the remainder r becomes `(2 * r + int(b)) % 5`. Two nested loops, over r in `range(5)` and b in `'01'`, fill all 10 cells. For the test, loop over `product('01', repeat=length)` for each length.",
            solution: `from itertools import product

delta = {}
for r in range(5):
    for b in '01':
        delta[(r, b)] = (2 * r + int(b)) % 5

def accepts(word):
    state = 0
    for b in word:
        state = delta[(state, b)]
    return state == 0

print(' '.join(str(n) for n in range(1, 41)
               if accepts(format(n, 'b'))))
total = wrong = 0
for length in range(1, 9):
    for bits in product('01', repeat=length):
        word = ''.join(bits)
        total += 1
        wrong += accepts(word) != (int(word, 2) % 5 == 0)
print(f'checked {total} strings, {wrong} disagreements')`,
            output: `5 10 15 20 25 30 35 40
checked 510 strings, 0 disagreements`
          },
          {
            task: "Write a regular expression for 24-hour clock times HH:MM from 00:00 to 23:59, always with two digits for the hours and two for the minutes. Test each string in `times` with `re.fullmatch` and print one line per string, for example `07:30 valid` or `24:00 not valid`.",
            starter: `import re

times = ['07:30', '23:59', '24:00', '9:15', '12:60', '00:00', '19:5']
pattern = r'[0-9]+:[0-9]+'      # far too generous: fix it
for t in times:
    ok = re.fullmatch(pattern, t) is not None
    print(t, 'valid' if ok else 'not valid')`,
            hint: "Split the hours into two cases with `|`: a first digit 0 or 1 followed by any digit, or a 2 followed by a digit from 0 to 3. Put the two cases in brackets. The minutes are a digit from 0 to 5 followed by any digit.",
            solution: `import re

times = ['07:30', '23:59', '24:00', '9:15', '12:60', '00:00', '19:5']
pattern = r'([01][0-9]|2[0-3]):[0-5][0-9]'
for t in times:
    ok = re.fullmatch(pattern, t) is not None
    print(t, 'valid' if ok else 'not valid')`,
            output: `07:30 valid
23:59 valid
24:00 not valid
9:15 not valid
12:60 not valid
00:00 valid
19:5 not valid`
          },
          {
            task: "Build a DFA over {a, b} that accepts the strings containing aba somewhere. Use states 0, 1, 2 and 3 for \"how much of aba has just been seen\" (3 means aba has been seen, and the machine then stays in 3). Fill in `delta` and print each word followed by `accept` or `reject`, for example `abba reject`.",
            starter: `words = ['aba', 'abba', 'bbabab', 'aab', 'baaba', 'abab']

delta = {(0, 'a'): 1, (0, 'b'): 0}   # add the other six rules

def run(word):
    state = 0
    for ch in word:
        state = delta.get((state, ch), 0)
    return state == 3

for w in words:
    print(w, 'accept' if run(w) else 'reject')`,
            hint: "From state 1 (just seen a): another a still leaves \"a\" as the useful end, so stay in 1; a b moves to 2. From state 2 (just seen ab): an a completes aba; a b breaks the pattern completely. State 3 goes to 3 on both symbols.",
            solution: `words = ['aba', 'abba', 'bbabab', 'aab', 'baaba', 'abab']

delta = {(0, 'a'): 1, (0, 'b'): 0,
         (1, 'a'): 1, (1, 'b'): 2,
         (2, 'a'): 3, (2, 'b'): 0,
         (3, 'a'): 3, (3, 'b'): 3}

def run(word):
    state = 0
    for ch in word:
        state = delta[(state, ch)]
    return state == 3

for w in words:
    print(w, 'accept' if run(w) else 'reject')`,
            output: `aba accept
abba reject
bbabab accept
aab reject
baaba accept
abab accept`
          }
        ]
      },
      {
        id: "cs-computability",
        title: "Turing machines and the halting problem",
        summary: "Simulate Turing machines in Python, explain why they capture everything a computer can compute, and prove that no program can decide, for every program and input, whether it halts.",
        blocks: [
          { t: 'p', text: "The finite state machines of the last lesson have a fixed amount of memory, which is why they cannot even check brackets. In 1936, years before the first electronic computers, the British mathematician Alan Turing asked what a person working out a calculation with pencil and paper really does. They look at a few symbols at a time, they are in some state of mind (which step of the method they are on), they write a symbol, and they move their attention a little to the left or right. Paper never runs out: they can always take another sheet. Turing turned this into a precise mathematical machine, now called a **Turing machine**." },
          { t: 'p', text: "A Turing machine is a finite state machine with a notebook. The notebook is a **tape** that goes on for ever in both directions, divided into cells that each hold one symbol, and a **head** sits over one cell at a time. At the start the input is written on the tape and every other cell is blank (written `_`). At each step the machine looks at two things, its current state and the symbol under the head, and its rule table tells it three things: what to write in that cell, whether to move one cell left or right, and which state to go to next. That is all a Turing machine can do." },
          {
            t: 'box',
            kind: 'definition',
            title: "Turing machine",
            text: [
              "A Turing machine has a finite set of **states**, including a start state and one or more **halting states**; a tape **alphabet** that includes the blank `_`; and a **rule table** δ.",
              "A rule `δ(q, s) = (s′, d, q′)` means: in state q, reading symbol s, write s′, move the head one cell in direction d (L or R), and go to state q′.",
              "A **configuration** is a snapshot of the machine: the tape contents, the head position and the state. Each step turns one configuration into the next.",
              "The machine **halts** when it reaches a halting state (or when no rule applies). It may also run for ever. Its output is whatever is left on the tape, or for a yes/no question, whether it halts in an accepting state."
            ]
          },
          { t: 'p', text: "Our first machine adds 1 to a binary number, the job of an incrementer built from adders in the logic unit. The head starts on the rightmost bit, in state CARRY, because there is a 1 to add. A 1 plus the carry gives 0 with the carry passed on to the left; a 0, or a blank beyond the left end, plus the carry gives 1, and the job is done." },
          {
            t: 'table',
            caption: "The binary incrementer: start in CARRY on the rightmost bit; DONE is the halting state",
            head: ["state", "read", "write", "move", "next state"],
            rows: [
              ["CARRY", "1", "0", "L", "CARRY"],
              ["CARRY", "0", "1", "L", "DONE"],
              ["CARRY", "_", "1", "L", "DONE"]
            ]
          },
          {
            t: 'example',
            title: "Tracing the incrementer",
            question: "Run the incrementer on the tape 1011 (eleven). Show each configuration, with the cell under the head in square brackets.",
            steps: [
              "Start: 101[1] in state CARRY. Rule (CARRY, 1): write 0, move left, stay in CARRY. The tape is now 10[1]0.",
              "Rule (CARRY, 1) again: write 0, move left. The tape is 1[0]00, still in CARRY.",
              "Rule (CARRY, 0): write 1, move left, go to DONE. The tape is [_]1100 and the machine halts.",
              "The tape reads 1100, which is twelve. It took 3 steps: one for each 1 at the right-hand end, plus one more."
            ],
            answer: "1011 becomes 1100 in 3 steps. On 111 the carry runs off the left end onto a blank, which becomes 1, so 111 becomes 1000."
          },
          {
            t: 'code',
            title: "A Turing machine simulator",
            code: `def run_tm(rules, tape, head, state, halt, show=False):
    cells = dict(enumerate(tape))       # position -> symbol
    steps = 0
    while state not in halt:
        if show:
            lo = min(min(cells), head)
            hi = max(max(cells), head)
            row = ''
            for i in range(lo, hi + 1):
                sym = cells.get(i, '_')
                row += f'[{sym}]' if i == head else sym
            print(f'{state:5} {row}')
        write, move, state = rules[(state, cells.get(head, '_'))]
        cells[head] = write
        head += 1 if move == 'R' else -1
        steps += 1
    tape = ''.join(cells[i] for i in sorted(cells)).strip('_')
    return tape, steps

inc = {('CARRY', '1'): ('0', 'L', 'CARRY'),
       ('CARRY', '0'): ('1', 'L', 'DONE'),
       ('CARRY', '_'): ('1', 'L', 'DONE')}

tape, steps = run_tm(inc, '1011', 3, 'CARRY', {'DONE'}, show=True)
print(f'DONE  {tape} after {steps} steps')
for x in ['111', '1001', '10011']:
    tape, steps = run_tm(inc, x, len(x) - 1, 'CARRY', {'DONE'})
    print(f'{x} + 1 = {tape}  ({steps} steps)')`,
            output: `CARRY 101[1]
CARRY 10[1]0
CARRY 1[0]00
DONE  1100 after 3 steps
111 + 1 = 1000  (4 steps)
1001 + 1 = 1010  (2 steps)
10011 + 1 = 10100  (3 steps)`,
            explain: [
              "The tape is a dictionary from positions to symbols, so it can grow as far as needed in either direction: a cell that was never written reads as the blank `_`. This is the unlimited supply of paper.",
              "The `while` loop is the whole machine: look up `(state, symbol)` in the rule table, write, move, change state. The same simulator runs any Turing machine you give it as data.",
              "The step counts show how the work depends on the input: the incrementer takes one step for each 1 at the right-hand end, plus one."
            ]
          },
          { t: 'p', text: "The incrementer does nothing a finite machine with an output could not. Here is a machine that does what the last lesson proved impossible for any finite machine: decide whether the input is some 0s followed by the same number of 1s, such as 000111 (the language 0ⁿ1ⁿ). The idea is to pair the symbols off. Cross off the leftmost 0 by writing X, run right to the first 1 not yet crossed off and cross it off by writing Y, run back left to the last X, and repeat. If the 0s and the 1s run out together, accept." },
          {
            t: 'table',
            caption: "The pairing machine for 0ⁿ1ⁿ: start in S on the leftmost symbol; a missing rule means reject",
            head: ["state", "read", "write", "move", "next", "meaning"],
            rows: [
              ["S", "0", "X", "R", "R1", "cross off a 0"],
              ["S", "Y", "Y", "R", "CHECK", "no 0s left: check the rest"],
              ["S", "_", "_", "R", "ACCEPT", "empty input"],
              ["R1", "0 or Y", "the same", "R", "R1", "run right"],
              ["R1", "1", "Y", "L", "BACK", "cross off a matching 1"],
              ["BACK", "0 or Y", "the same", "L", "BACK", "run back left"],
              ["BACK", "X", "X", "R", "S", "start the next round"],
              ["CHECK", "Y", "Y", "R", "CHECK", "skip crossed-off 1s"],
              ["CHECK", "_", "_", "R", "ACCEPT", "everything matched"]
            ]
          },
          {
            t: 'code',
            title: "Pairing off 0s and 1s, and counting the steps",
            code: `from bedrock import plot, show

def run_tm(rules, tape, state='S', max_steps=100_000):
    cells, head, steps = dict(enumerate(tape)), 0, 0
    while state not in ('ACCEPT', 'REJECT') and steps < max_steps:
        key = (state, cells.get(head, '_'))
        if key not in rules:
            state = 'REJECT'            # no rule: halt and reject
            break
        write, move, state = rules[key]
        cells[head] = write
        head += 1 if move == 'R' else -1
        steps += 1
    return state, steps

R = {('S', '0'): ('X', 'R', 'R1'), ('S', 'Y'): ('Y', 'R', 'CHECK'),
     ('S', '_'): ('_', 'R', 'ACCEPT'), ('R1', '1'): ('Y', 'L', 'BACK'),
     ('BACK', 'X'): ('X', 'R', 'S'), ('CHECK', 'Y'): ('Y', 'R', 'CHECK'),
     ('CHECK', '_'): ('_', 'R', 'ACCEPT')}
for s in '0Y':
    R[('R1', s)] = (s, 'R', 'R1')
    R[('BACK', s)] = (s, 'L', 'BACK')

for w in ['0011', '000111', '00111', '0101', '']:
    print(f'{w!r:9} {run_tm(R, w)[0]}')

ns = list(range(1, 21))
steps = [run_tm(R, '0' * n + '1' * n)[1] for n in ns]
print('steps for n = 1 to 6:', steps[:6])
print('steps for n = 20:', steps[-1])
plot(ns, steps, label='steps on 0ⁿ1ⁿ')
show(title='The pairing machine', xlabel='n', ylabel='steps')`,
            output: `'0011'    ACCEPT
'000111'  ACCEPT
'00111'   REJECT
'0101'    REJECT
''        ACCEPT
steps for n = 1 to 6: [5, 13, 25, 41, 61, 85]
steps for n = 20: 841`,
            explain: [
              "Missing rules mean reject. On 0101 the machine pairs off the first 0 and 1, finds no 0 at the front, and then meets a 0 in state CHECK, where no rule applies; on 00111 it meets a leftover 1 in state CHECK.",
              "Each round crosses off one 0 and one 1 and walks across the input and back, about 2n steps, and there are n rounds. Counting exactly gives 2n² + 2n + 1 steps: 5, 13, 25, … and 841 for n = 20.",
              "Having only one tape forces all this walking. A real computer jumps straight to any memory address (the lesson on memory circuits), which changes the speed but never what can be computed."
            ]
          },
          {
            t: 'chart',
            chart: {
              title: "Steps of the pairing machine grow like 2n²",
              xlabel: "n (the input is n 0s then n 1s)",
              ylabel: "steps",
              series: [
                { kind: 'scatter', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], y: [5, 13, 25, 41, 61, 85, 113, 145, 181, 221, 265, 313, 365, 421, 481, 545, 613, 685, 761, 841], label: "measured steps" },
                { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], y: [2, 8, 18, 32, 50, 72, 98, 128, 162, 200, 242, 288, 338, 392, 450, 512, 578, 648, 722, 800], label: "2n²", dashed: true }
              ]
            }
          },
          { t: 'p', text: "Turing machines look feeble: one tape, one head, one cell at a time. Yet every serious attempt to pin down what \"computable\" means has led to exactly the same set of problems. Alonzo Church’s lambda calculus (from the early 1930s), Turing’s machines, register machines like the CPU of the lesson on the CPU, and every programming language given unlimited memory can all simulate each other. A machine with several tapes, or with memory it can jump around in, can be simulated by a one-tape machine; it only runs more slowly." },
          {
            t: 'box',
            kind: 'model',
            title: "The Church–Turing thesis",
            text: [
              "Anything that can be computed by a step-by-step method that needs no insight or guesswork (an **algorithm**) can be computed by a Turing machine.",
              "It is a **thesis**, not a theorem: \"step-by-step method\" is an informal idea, so it cannot be proved. It is supported by the fact that every model of computation ever proposed computes exactly the same functions.",
              "A system that can simulate any Turing machine, given unlimited memory, is **Turing complete**. Python, the toy CPU of the lesson on machine code with unlimited memory, and even John Conway’s Game of Life are Turing complete."
            ]
          },
          { t: 'p', text: "Our `run_tm` function is an example of Turing’s most important idea: the **universal machine**, one fixed program that takes the description of any other machine as data and runs it. Turing showed that a universal Turing machine exists. Every computer you use is a universal machine in this sense: programs are just data in memory, which is the stored-program idea of the lesson on computer parts. That is why one phone can be a camera, a calculator and a game, without any change to its hardware." },
          { t: 'p', text: "A universal machine can run any program. Could some program look at any program and its input and predict, without getting stuck itself, whether it will eventually stop? Such a **halting checker** would be enormously useful: it would catch every accidental infinite loop before it happened. The obvious method, \"run it and see\", does not work. If the program has not stopped after a million steps, it might stop at the next step, or never. Waiting is not deciding." },
          { t: 'p', text: "Here is a three-line program whose running time nobody can predict. Start with a whole number n. If it is even, halve it; if it is odd, replace it with 3n + 1. Stop when you reach 1. This is the **Collatz problem**. Every starting number ever tried (computers have checked far beyond 10¹⁸) eventually reaches 1, but nobody has proved that every number does, and the number of steps jumps about with no visible pattern." },
          {
            t: 'code',
            title: "Waiting is not deciding",
            code: `from bedrock import bar, show

def collatz_steps(n):
    steps = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        steps += 1
    return steps

counts = [collatz_steps(n) for n in range(1, 31)]
print('steps for n = 1 to 10:', counts[:10])
print('n = 26:', collatz_steps(26), 'steps;',
      'n = 27:', collatz_steps(27), 'steps')
longest = max(range(1, 10001), key=collatz_steps)
print(f'longest start up to 10000: n = {longest},',
      f'{collatz_steps(longest)} steps')
bar(range(1, 31), counts, label='steps to reach 1')
show(title='Collatz: when does it stop?',
     xlabel='starting number n', ylabel='steps')`,
            output: `steps for n = 1 to 10: [0, 1, 7, 2, 5, 8, 16, 3, 19, 6]
n = 26: 10 steps; n = 27: 111 steps
longest start up to 10000: n = 6171, 261 steps`,
            explain: [
              "`collatz_steps` halts exactly when the sequence reaches 1. If some starting number never reached 1, the loop would run for ever: whether this program halts on every input is an unsolved problem in mathematics.",
              "Neighbouring starts behave completely differently: 26 needs 10 steps but 27 needs 111, climbing as high as 9232 before falling back. Nothing in the input hints at how long to wait.",
              "Running a program tells you it halts once it has halted. It can never, by itself, tell you that a program will not halt."
            ]
          },
          { t: 'p', text: "A perfect halting checker would even settle open questions in mathematics. Goldbach’s conjecture says every even number from 4 upwards is the sum of two primes; it has been checked far into the billions of billions but never proved. A short program can test 4, 6, 8, … in turn and stop if it ever finds an even number that is not a sum of two primes. That program halts if and only if the conjecture is false, so asking a halting checker about it would answer a question mathematicians have worked on since 1742. In 1936 Turing proved that no such checker can exist." },
          {
            t: 'box',
            kind: 'theorem',
            title: "The halting problem is undecidable (Turing, 1936)",
            text: [
              "There is no program H that, given any program P and any input x, always halts and correctly answers whether P halts when run on x.",
              "Proof. Suppose H exists. Build a new program D that takes a program P as its input and does the opposite of what H predicts about P run on its own text: if H(P, P) says \"halts\", D loops for ever; if H(P, P) says \"runs for ever\", D halts at once.",
              "Now run D on its own text. If D(D) halts, then H(D, D) must have said \"runs for ever\", since that is the only case in which D halts: so H was wrong. If D(D) runs for ever, then H(D, D) said \"halts\": wrong again. Either way H gives a wrong answer about the input (D, D), contradicting the assumption that H is always right. So no such H exists."
            ]
          },
          {
            t: 'example',
            title: "The contrary program, step by step",
            question: "A friend claims to have written `halts(program, data)`, which always returns True or False, correctly. Use it to build a program that proves them wrong.",
            steps: [
              "Write a program `contrary(p)` that first calls `halts(p, p)`. If the answer is True it enters an endless loop, `while True: pass`; if the answer is False it returns at once. It only uses `halts` and a loop, so if `halts` exists, so does `contrary`.",
              "A program is text, so it can be given its own text as data, just as a compiler can compile its own source code. Ask what `contrary(contrary)` does.",
              "Case 1: `halts(contrary, contrary)` returns True. Then `contrary(contrary)` enters the endless loop, so it does not halt. The answer True was wrong.",
              "Case 2: it returns False. Then `contrary(contrary)` returns at once, so it does halt. The answer False was wrong.",
              "Both cases contradict the promise that `halts` is always right. The only assumption we made was that `halts` exists, so it cannot exist."
            ],
            answer: "Every claimed halting checker either gives a wrong answer or never answers on at least one input, for example its own contrary program. Feeding a program its own description and doing the opposite is called **diagonalisation**."
          },
          { t: 'p', text: "Why \"diagonal\"? Imagine a table with one row for every program and one column for every possible input, where the inputs are themselves program texts. Each cell says whether that program halts on that input. The contrary program is built to differ from row i in column i, the diagonal cell, for every i, so it cannot be any row of the table. But the table was supposed to list every program. The next code shows the same construction on a table of five programs." },
          {
            t: 'code',
            title: "Diagonalisation in a table",
            code: `# Five programs, each described by whether it halts on input n.
# Input n stands for "the text of program n".
programs = [
    ('stops at once', lambda n: True),
    ('loops for ever', lambda n: False),
    ('halts if n is even', lambda n: n % 2 == 0),
    ('halts if n < 2', lambda n: n < 2),
    ('halts if n is odd', lambda n: n % 2 == 1),
]
k = len(programs)
print(' ' * 21 + ' '.join(f'in{j}' for j in range(k)))
for i, (name, halts) in enumerate(programs):
    cells = []
    for j in range(k):
        mark = 'H' if halts(j) else 'L'
        cells.append(f'[{mark}]' if i == j else f' {mark} ')
    print(f'{i} {name:19}' + ' '.join(cells))

def contrary(n):            # the opposite of program n on input n
    return not programs[n][1](n)

row = ' '.join(f' {"H" if contrary(j) else "L"} ' for j in range(k))
print('  contrary           ' + row)
print('differs from every row on the diagonal:',
      all(contrary(i) != programs[i][1](i) for i in range(k)))`,
            output: `                     in0 in1 in2 in3 in4
0 stops at once      [H]  H   H   H   H
1 loops for ever      L  [L]  L   L   L
2 halts if n is even  H   L  [H]  L   H
3 halts if n < 2      H   H   L  [L]  L
4 halts if n is odd   L   H   L   H  [L]
  contrary            L   H   L   H   H
differs from every row on the diagonal: True`,
            explain: [
              "H means \"halts\" and L means \"loops for ever\". Row i, column j says what program i does when given the text of program j. The bracketed cells on the diagonal are each program run on itself.",
              "`contrary` flips the diagonal: it halts on input n exactly when program n does not halt on input n. So it differs from program 0 in column 0, from program 1 in column 1, and so on: it is not in the list.",
              "With five listed programs this is no paradox: contrary is simply a sixth program. But a halting checker would let us build contrary for the list of all programs, giving a program that is not on the list of all programs: the contradiction in the proof."
            ]
          },
          { t: 'p', text: "The same trick shows that almost every question about what programs do is undecidable. **Rice’s theorem** says that no algorithm can answer, for every program, any non-trivial question about its behaviour: does it ever print hello? does it always give the right answer? do these two programs do the same thing? This is why no tool can find every bug, and why compilers warn about some infinite loops but never all of them. The usual method of proof is a **reduction**: show that a checker for the new question could be used to build a halting checker (practice question 3 does this), which cannot exist." },
          { t: 'p', text: "Undecidability is not just a curiosity. The **busy beaver** question asks: among all Turing machines with n states and the symbols 0 and 1 that eventually halt when started on a blank tape, which runs longest? For n = 5 the answer, 47,176,870 steps, was only proved in 2024, by an online collaboration with a computer-checked proof. The answers grow faster than any function a program can compute, and for large enough n they cannot even be proved from the standard axioms of mathematics." },
          { t: 'p', text: "None of this makes checking programs hopeless. Real tools answer one of three things, \"definitely fine\", \"definitely a problem\" or \"don’t know\", and they are useful because the \"don’t know\" cases are rare in sensible code. Testing (the lesson on software engineering), type checkers, careful reasoning about loops and simple timeouts are all practical answers to a question that has no perfect answer." },
          { t: 'note', text: "Read the theorem carefully. It does not say that we cannot tell whether a particular program halts: for most programs we can, often at a glance. It says that no single algorithm gets every program right. It is not about speed either: even with unlimited time and memory, no halting checker exists. The next lesson asks the opposite kind of question: among the problems that can be solved, which can be solved in a reasonable time?" },
          { t: 'check', q: "A program has run for ten billion steps without stopping. Does this prove it never halts? What would a correct halting checker have to do instead of running it?", a: "No: it could halt at step ten billion and one. A checker would have to reason about what the program does rather than just run it, and the halting theorem says that no single checker can do that correctly for every program." }
        ],
        practice: [
          {
            q: "Trace the incrementer on the tape 111, starting on the rightmost 1. Give each configuration and the number of steps.",
            a: "Start 11[1] in CARRY. Step 1: read 1, write 0, move left: 1[1]0. Step 2: read 1, write 0, move left: [1]00. Step 3: read 1, write 0, move left onto the blank: [_]000. Step 4: read _, write 1, move left, go to DONE: the tape is 1000. Four steps, and 7 + 1 = 8, which is 1000 in binary."
          },
          {
            q: "Design a Turing machine that flips every bit of a binary string (0 becomes 1 and 1 becomes 0), starting on the leftmost bit, and halts when it reaches the blank after the last bit. How many steps does it take on a string of n bits?",
            a: "One working state, FLIP. Rules: (FLIP, 0) → write 1, move R, stay in FLIP; (FLIP, 1) → write 0, move R, stay in FLIP; (FLIP, _) → write _, move R, go to DONE. The head passes over each of the n bits once and then reads the blank, so it takes n + 1 steps. On 10110 it leaves 01001 after 6 steps."
          },
          {
            q: "Show that no program can decide, for every program P and input x, whether P prints hello when run on x. Use a reduction from the halting problem.",
            a: "Suppose a program PH(P, x) always answered correctly. Given any program P and input x, build a program Q that ignores its own input, runs P on x with all of P’s printing switched off, and then prints hello. Q prints hello exactly when P halts on x. So PH(Q, anything) would tell us whether P halts on x, giving a halting checker, which the theorem says cannot exist. So PH cannot exist either."
          },
          {
            q: "Show that the pairing machine takes exactly 2n² + 2n + 1 steps on the input of n 0s followed by n 1s.",
            a: "In round i (i = 1, …, n) the head starts on the leftmost 0 that is left. One step crosses it off. In state R1 it then passes over the n − i remaining 0s and i − 1 Ys, which is n − 1 steps, and one more step crosses off a 1 and turns left. In BACK it passes back over the same n − 1 cells and spends one step on the X. That is 1 + (n − 1) + 1 + (n − 1) + 1 = 2n + 1 steps per round, so n(2n + 1) = 2n² + n for all rounds. Finally S reads the first Y (1 step), CHECK passes the other n − 1 Ys and then reads the blank (n steps): n + 1 steps. The total is 2n² + n + n + 1 = 2n² + 2n + 1, which gives 5 for n = 1 and 841 for n = 20, as the simulator found."
          }
        ],
        exercises: [
          {
            task: "Complete the rule table `flip` for a Turing machine that starts on the leftmost bit in state FLIP, changes every 0 to 1 and every 1 to 0, and halts in state DONE when it reads the blank. The simulator is given. Print `10110 -> 01001 in 6 steps`, then the same line for 111000.",
            starter: `def run_tm(rules, tape, state, halt):
    cells, head, steps = dict(enumerate(tape)), 0, 0
    while state not in halt:
        key = (state, cells.get(head, '_'))
        if key not in rules:
            break                        # no rule: stop
        write, move, state = rules[key]
        cells[head] = write
        head += 1 if move == 'R' else -1
        steps += 1
    out = ''.join(cells[i] for i in sorted(cells)).strip('_')
    return out, steps

flip = {}    # (state, read) -> (write, move, next state)

for x in ['10110', '111000']:
    out, steps = run_tm(flip, x, 'FLIP', {'DONE'})
    print(f'{x} -> {out} in {steps} steps')`,
            hint: "You need three rules, all for state FLIP: one for reading 0, one for reading 1 (both write the other bit, move R and stay in FLIP), and one for reading `'_'`, which goes to DONE.",
            solution: `def run_tm(rules, tape, state, halt):
    cells, head, steps = dict(enumerate(tape)), 0, 0
    while state not in halt:
        key = (state, cells.get(head, '_'))
        if key not in rules:
            break                        # no rule: stop
        write, move, state = rules[key]
        cells[head] = write
        head += 1 if move == 'R' else -1
        steps += 1
    out = ''.join(cells[i] for i in sorted(cells)).strip('_')
    return out, steps

flip = {('FLIP', '0'): ('1', 'R', 'FLIP'),
        ('FLIP', '1'): ('0', 'R', 'FLIP'),
        ('FLIP', '_'): ('_', 'R', 'DONE')}

for x in ['10110', '111000']:
    out, steps = run_tm(flip, x, 'FLIP', {'DONE'})
    print(f'{x} -> {out} in {steps} steps')`,
            output: `10110 -> 01001 in 6 steps
111000 -> 000111 in 7 steps`
          },
          {
            task: "In unary a number n is written as n 1s, so 3 + 2 is the tape `111+11`. Complete the rules for a machine that adds: in state SCAN it moves right over 1s; on `+` it writes 1 and keeps moving right; on the blank at the end it moves left into state ERASE; in ERASE it writes a blank over the last 1 and halts in DONE. Print `111+11 -> 11111 (8 steps)` and the same for `1+1` and `11+111`.",
            starter: `def run_tm(rules, tape, state, halt):
    cells, head, steps = dict(enumerate(tape)), 0, 0
    while state not in halt:
        key = (state, cells.get(head, '_'))
        if key not in rules:
            break                        # no rule: stop
        write, move, state = rules[key]
        cells[head] = write
        head += 1 if move == 'R' else -1
        steps += 1
    out = ''.join(cells[i] for i in sorted(cells)).strip('_')
    return out, steps

add = {('SCAN', '1'): ('1', 'R', 'SCAN')}   # three rules missing

for x in ['111+11', '1+1', '11+111']:
    out, steps = run_tm(add, x, 'SCAN', {'DONE'})
    print(f'{x} -> {out} ({steps} steps)')`,
            hint: "The missing rules are (SCAN, `+`) → write 1, move R, stay in SCAN; (SCAN, `_`) → write `_`, move L, go to ERASE; and (ERASE, 1) → write `_`, move L (either direction will do), go to DONE. Turning + into 1 makes one 1 too many, which is why the last 1 is erased.",
            solution: `def run_tm(rules, tape, state, halt):
    cells, head, steps = dict(enumerate(tape)), 0, 0
    while state not in halt:
        key = (state, cells.get(head, '_'))
        if key not in rules:
            break                        # no rule: stop
        write, move, state = rules[key]
        cells[head] = write
        head += 1 if move == 'R' else -1
        steps += 1
    out = ''.join(cells[i] for i in sorted(cells)).strip('_')
    return out, steps

add = {('SCAN', '1'): ('1', 'R', 'SCAN'),
       ('SCAN', '+'): ('1', 'R', 'SCAN'),
       ('SCAN', '_'): ('_', 'L', 'ERASE'),
       ('ERASE', '1'): ('_', 'L', 'DONE')}

for x in ['111+11', '1+1', '11+111']:
    out, steps = run_tm(add, x, 'SCAN', {'DONE'})
    print(f'{x} -> {out} ({steps} steps)')`,
            output: `111+11 -> 11111 (8 steps)
1+1 -> 11 (5 steps)
11+111 -> 11111 (8 steps)`
          },
          {
            task: "Write `collatz_steps(n)`, the number of steps for n to reach 1 (halve if even, 3n + 1 if odd). For the starting numbers 1 to 49, print the one that takes longest as `longest below 50: n = 27, 111 steps`, then print the list of starting numbers below 50 that need more than 100 steps as `over 100 steps: [27, 31, 41, 47]`.",
            starter: `def collatz_steps(n):
    steps = 0
    # repeat until n is 1: halve n if even, else 3n + 1
    return steps

starts = range(1, 50)
print(collatz_steps(6))`,
            hint: "Use `while n != 1:` with `n = n // 2 if n % 2 == 0 else 3 * n + 1` and count the steps; `collatz_steps(6)` should be 8. Then `max(starts, key=collatz_steps)` finds the longest, and a list comprehension with `if collatz_steps(n) > 100` builds the list.",
            solution: `def collatz_steps(n):
    steps = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        steps += 1
    return steps

starts = range(1, 50)
best = max(starts, key=collatz_steps)
print(f'longest below 50: n = {best}, {collatz_steps(best)} steps')
print('over 100 steps:', [n for n in starts if collatz_steps(n) > 100])`,
            output: `longest below 50: n = 27, 111 steps
over 100 steps: [27, 31, 41, 47]`
          }
        ]
      },
      {
        id: "cs-complexity-theory",
        title: "P, NP and hard problems",
        summary: "Tell problems that are quick to solve from problems that are only quick to check, brute-force a small travelling salesperson problem, and compare fast heuristics with the exact answer.",
        blocks: [
          { t: 'p', text: "The halting problem cannot be solved at all. Most problems we meet can be solved, and the question is how fast. In the lesson on complexity you counted steps and described their growth in big O notation: sorting n items takes about n log n comparisons (the lesson on searching and sorting), and Dijkstra’s algorithm finds shortest routes in a road network of n junctions in about n² steps or better (the lesson on graphs). But for some problems nobody knows a method much better than trying every possibility, and the number of possibilities explodes." },
          { t: 'p', text: "Here is the most famous one. A minibus leaves the school, must call at each of several villages exactly once to collect pupils for a field trip, and then return to the school. Which order gives the shortest round trip? This is the **travelling salesperson problem** (TSP). With n places in total, fix the school as the start: the other n − 1 places can be visited in (n − 1)! orders, and each round trip is counted twice, once in each direction. So there are (n − 1)!/2 different tours." },
          {
            t: 'table',
            caption: "How the number of different tours grows (time if a computer measures 10⁹ tours per second)",
            head: ["places n", "tours (n − 1)!/2", "time to try them all"],
            rows: [
              ["5", "12", "instant"],
              ["8", "2,520", "instant"],
              ["10", "181,440", "under a millisecond"],
              ["15", "43,589,145,600", "about 44 seconds"],
              ["20", "6.08 × 10¹⁶", "about 1.9 years"],
              ["25", "3.10 × 10²³", "about 9.8 million years"]
            ]
          },
          { t: 'p', text: "Faster computers do not rescue brute force. A computer a thousand times faster gains only about two extra places at this size, because each extra place multiplies the number of tours by roughly n (going from 20 to 22 places multiplies it by 20 × 21 = 420). Compare that with a method taking n³ steps: a thousand times more speed lets it handle ten times as many places. The chart shows why on a logarithmic scale, where each step up the vertical axis means ten times more work." },
          {
            t: 'chart',
            chart: {
              title: "Polynomial against exponential growth",
              xlabel: "input size n",
              ylabel: "log₁₀(number of steps)",
              series: [
                { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], y: [0, 0.602, 0.954, 1.204, 1.398, 1.556, 1.69, 1.806, 1.908, 2, 2.083, 2.158, 2.228, 2.292, 2.352, 2.408, 2.461, 2.511, 2.558, 2.602, 2.644, 2.685, 2.723, 2.76, 2.796], label: "n²" },
                { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], y: [0, 0.903, 1.431, 1.806, 2.097, 2.334, 2.535, 2.709, 2.863, 3, 3.124, 3.238, 3.342, 3.438, 3.528, 3.612, 3.691, 3.766, 3.836, 3.903, 3.967, 4.027, 4.085, 4.141, 4.194], label: "n³" },
                { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], y: [0.301, 0.602, 0.903, 1.204, 1.505, 1.806, 2.107, 2.408, 2.709, 3.01, 3.311, 3.612, 3.913, 4.214, 4.515, 4.816, 5.118, 5.419, 5.72, 6.021, 6.322, 6.623, 6.924, 7.225, 7.526], label: "2ⁿ" },
                { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], y: [0, 0.301, 0.778, 1.38, 2.079, 2.857, 3.702, 4.606, 5.56, 6.56, 7.601, 8.68, 9.794, 10.94, 12.12, 13.32, 14.55, 15.81, 17.09, 18.39, 19.71, 21.05, 22.41, 23.79, 25.19], label: "n!" }
              ],
              marks: [
                { x: 25, y: 25.19, label: "25! ≈ 1.55 × 10²⁵" }
              ]
            }
          },
          {
            t: 'box',
            kind: 'definition',
            title: "Polynomial time and the class P",
            text: [
              "An algorithm runs in **polynomial time** if, on inputs of size n, it takes at most about nᵏ steps for some fixed power k: O(n), O(n log n), O(n²) and O(n³) all count.",
              "A **decision problem** is a question with a yes or no answer, such as \"is there a tour of length at most 30 km?\".",
              "**P** is the class of decision problems that can be solved in polynomial time. Examples: is this list sorted? is there a route from A to B? is this number prime?",
              "Polynomial time is the usual meaning of \"efficient\": doubling n multiplies the work by a fixed factor, 2ᵏ. For an **exponential** algorithm taking 2ⁿ or n! steps, each extra item doubles the work or worse."
            ]
          },
          { t: 'p', text: "Many hard-looking problems share a striking feature: finding an answer seems hard, but checking a proposed answer is easy. Given a claimed tour of length at most 30 km, you add up n distances and compare: n steps. Given a filled-in Sudoku grid, you check each row, column and box. Given an exam timetable, you check that no pupil has two exams at the same time. The proposed answer is called a **certificate** (or witness), and checking it is called **verifying**." },
          {
            t: 'box',
            kind: 'definition',
            title: "The class NP",
            text: [
              "A decision problem is in **NP** if every \"yes\" instance has a certificate that can be checked in polynomial time.",
              "NP stands for **nondeterministic polynomial time**: a machine that could magically guess the right certificate would then solve the problem quickly. It does not mean \"not polynomial\".",
              "Every problem in P is also in NP, since the checker can ignore the certificate and solve the problem itself. The great open question is whether **P = NP**: is every problem whose answers are quick to check also quick to solve?"
            ]
          },
          {
            t: 'example',
            title: "Checking is quick, searching is slow",
            question: "A hiker has items weighing 3, 34, 4, 12, 5 and 2 kg and wants to pack exactly 9 kg (the **subset sum** problem). (a) Check the certificate {4, 5}. (b) How many subsets might a brute-force search try, and how does that grow?",
            steps: [
              "Checking {4, 5}: both weights are on the list, and 4 + 5 = 9. That is two look-ups, one addition and one comparison: the work grows only in proportion to the size of the certificate.",
              "Searching: each of the 6 items is either packed or not, so there are 2⁶ = 64 subsets. A brute-force search tries them until one weighs 9 kg; if the answer is \"no\", it must try all 64.",
              "With 50 items there are 2⁵⁰ ≈ 1.1 × 10¹⁵ subsets. At 10⁹ checks per second that is about 13 days, and each extra item doubles it.",
              "Nobody knows a method for subset sum that is polynomial in the size of the input for all inputs. (There is a clever method that is fast when the weights are small whole numbers, but it slows down as the weights get longer.)"
            ],
            answer: "The certificate {4, 5} is checked in a moment, but the search space has 2ⁿ subsets. This gap between verifying and finding is what P versus NP is about."
          },
          {
            t: 'code',
            title: "Checking against searching",
            code: `from itertools import combinations

def check(items, chosen, target):
    pool = list(items)
    for c in chosen:
        if c not in pool:
            return False
        pool.remove(c)          # each item can be used once
    return sum(chosen) == target

def search(items, target):
    tried = 0
    for size in range(len(items) + 1):
        for subset in combinations(items, size):
            tried += 1
            if sum(subset) == target:
                return list(subset), tried
    return None, tried

items = [3, 34, 4, 12, 5, 2]
print('check [4, 5]:', check(items, [4, 5], 9))
print('check [3, 5]:', check(items, [3, 5], 9))
print('search for 9:  ', search(items, 9))
print('search for 100:', search(items, 100))`,
            output: `check [4, 5]: True
check [3, 5]: False
search for 9:   ([4, 5], 18)
search for 100: (None, 64)`,
            explain: [
              "`check` does work proportional to the length of the certificate (each `remove` scans a short list): verifying is easy. The second certificate fails because 3 + 5 = 8.",
              "`search` tries subsets in order of size with `itertools.combinations`. It finds [4, 5] after 18 tries, but when the answer is \"no\" (all six items together weigh only 60 kg, so 100 is impossible) it must try all 2⁶ = 64.",
              "Brute force is slow but always right, which makes it the perfect reference for testing faster methods on small inputs."
            ]
          },
          { t: 'p', text: "Now brute-force the travelling salesperson. The school (place 0) and seven villages sit on a map grid, with distances in kilometres. The program tries every tour that starts at the school, measures it, and keeps the shortest." },
          {
            t: 'code',
            title: "Brute force on eight places",
            code: `from itertools import permutations
from math import dist

pts = [(0, 0), (2, 6), (5, 2), (6, 6), (8, 3), (1, 3), (7, 0), (4, 4)]

def tour_length(order):
    return sum(dist(pts[order[i]], pts[order[i - 1]])
               for i in range(len(order)))

best, best_len, tried = None, float('inf'), 0
for rest in permutations(range(1, len(pts))):
    if rest[0] > rest[-1]:
        continue                  # the same tour run backwards
    tried += 1
    order = (0,) + rest
    length = tour_length(order)
    if length < best_len:
        best, best_len = order, length
print(f'tours tried: {tried}')
print(f'shortest: {best}, length {best_len:.2f} km')`,
            output: `tours tried: 2520
shortest: (0, 2, 6, 4, 3, 7, 1, 5), length 26.96 km`,
            explain: [
              "`math.dist` gives the straight-line distance between two points (Pythagoras’ theorem). In `tour_length`, when i = 0 the term `order[i - 1]` is the last place, so the sum includes the drive back to the school.",
              "Fixing place 0 as the start removes the rotations of each tour, and skipping orders whose first village is numbered higher than the last removes each tour’s mirror image. That leaves 7!/2 = 2520 tours.",
              "This is guaranteed to find the shortest tour, 26.96 km, but each extra place multiplies the work: 9 places need 20,160 tours and 20 places 6 × 10¹⁶."
            ]
          },
          { t: 'p', text: "When exact search is hopeless we use a **heuristic**: a fast rule of thumb that usually gives a good answer, with no promise that it is the best. The simplest for the TSP is **nearest neighbour**: from where you are, always drive to the closest place not yet visited. It takes about n² steps. It is greedy, and greed can paint you into a corner, so the last few legs are often long." },
          { t: 'p', text: "A second heuristic improves any tour. In a **2-opt** move you take two legs of the tour, A→B and C→D, and replace them with A→C and B→D, which means driving the stretch from B to C in reverse. If the new tour is shorter, keep it, and repeat until no such move helps. A tour that crosses itself can always be shortened this way (in a quadrilateral, the diagonals are together longer than two opposite sides), so 2-opt removes every crossing." },
          {
            t: 'box',
            kind: 'method',
            title: "Two heuristics for the travelling salesperson",
            text: [
              "**Nearest neighbour**: start at the base; repeatedly go to the closest unvisited place; finally return to the base. About n² steps.",
              "**2-opt**: look for two legs A→B and C→D with AC + BD < AB + CD. If you find them, reverse the stretch from B to C. Repeat until no such pair exists. Each pass checks about n²/2 pairs of legs.",
              "Neither guarantees the shortest tour. Test heuristics against brute force on small cases, and against each other on large ones."
            ]
          },
          {
            t: 'table',
            caption: "Distances in km between five places (A is the base)",
            head: ["", "A", "B", "C", "D", "E"],
            rows: [
              ["**A**", "–", "4", "9", "3", "4"],
              ["**B**", "4", "–", "7", "7", "4"],
              ["**C**", "9", "7", "–", "7", "5"],
              ["**D**", "3", "7", "7", "–", "6"],
              ["**E**", "4", "4", "5", "6", "–"]
            ]
          },
          {
            t: 'example',
            title: "Nearest neighbour and 2-opt by hand",
            question: "Use the table to build the nearest-neighbour tour from A, then improve it with 2-opt moves. Brute force over all 4!/2 = 12 tours shows that the shortest is 23 km.",
            steps: [
              "From A the nearest place is D (3). From D: B 7, C 7, E 6, so go to E (6). From E: B 4, C 5, so go to B (4). From B only C is left (7), then return C→A (9).",
              "Nearest-neighbour tour: A→D→E→B→C→A, length 3 + 6 + 4 + 7 + 9 = 29 km. The cheap first legs forced the 9 km drive home at the end.",
              "A 2-opt move: replace the legs D→E (6) and C→A (9) by D→C (7) and E→A (4), reversing the stretch E→B→C. The change is 7 + 4 − 6 − 9 = −4, giving A→D→C→B→E→A of length 3 + 7 + 7 + 4 + 4 = 25 km.",
              "Another move: replace C→B (7) and E→A (4) by C→E (5) and B→A (4), reversing B→E. The change is 5 + 4 − 7 − 4 = −2, giving A→D→C→E→B→A of length 3 + 7 + 5 + 4 + 4 = 23 km.",
              "No further 2-opt move shortens this tour, and 23 km is the brute-force optimum, so here 2-opt found the best tour. It does not always: it can get stuck in a tour that no single move improves but that is still not the best."
            ],
            answer: "Nearest neighbour gives 29 km, 26% longer than the best; two 2-opt moves bring it down to the optimal 23 km tour A→D→C→E→B→A."
          },
          {
            t: 'code',
            title: "Heuristics against the exact answer",
            code: `import random
from math import dist

def tour_length(pts, order):
    return sum(dist(pts[order[i]], pts[order[i - 1]])
               for i in range(len(order)))

def nearest_neighbour(pts):
    order, left = [0], set(range(1, len(pts)))
    while left:
        here = pts[order[-1]]
        nxt = min(sorted(left), key=lambda j: dist(here, pts[j]))
        order.append(nxt)
        left.remove(nxt)
    return order

def two_opt(pts, order):
    order, n, improved = list(order), len(order), True
    while improved:
        improved = False
        for i in range(1, n - 1):
            for j in range(i + 1, n):
                a, b = pts[order[i - 1]], pts[order[i]]
                c, d = pts[order[j]], pts[order[(j + 1) % n]]
                if dist(a, c) + dist(b, d) < dist(a, b) + dist(c, d) - 1e-9:
                    order[i:j + 1] = order[i:j + 1][::-1]
                    improved = True
    return order

pts = [(0, 0), (2, 6), (5, 2), (6, 6), (8, 3), (1, 3), (7, 0), (4, 4)]
nn = nearest_neighbour(pts)
print('nearest neighbour:', nn, f'{tour_length(pts, nn):.2f} km')
nn2 = two_opt(pts, nn)
print('then 2-opt:       ', nn2, f'{tour_length(pts, nn2):.2f} km')

random.seed(1)
big = [(random.uniform(0, 100), random.uniform(0, 100)) for _ in range(60)]
a = tour_length(big, nearest_neighbour(big))
b = tour_length(big, two_opt(big, nearest_neighbour(big)))
print(f'60 places: nearest neighbour {a:.1f} km, 2-opt {b:.1f} km,',
      f'{100 * (a - b) / a:.1f}% shorter')`,
            output: `nearest neighbour: [0, 5, 1, 7, 2, 6, 4, 3] 29.47 km
then 2-opt:        [0, 5, 1, 3, 4, 6, 2, 7] 27.81 km
60 places: nearest neighbour 758.7 km, 2-opt 682.0 km, 10.1% shorter`,
            explain: [
              "For the eight places, nearest neighbour gives 29.47 km, 9.3% longer than the optimum of 26.96 km found by brute force. 2-opt improves it to 27.81 km, which is still 3.2% too long: a good answer, but not the best one.",
              "In `two_opt`, reversing `order[i:j + 1]` is the 2-opt move: the legs a→b and c→d become a→c and b→d. The `- 1e-9` stops the loop from swapping back and forth over rounding errors.",
              "For 60 random places brute force would need 59!/2 ≈ 7 × 10⁷⁹ tours, but the two heuristics take a fraction of a second. Without the exact answer we can only compare them with each other: 2-opt cuts the nearest-neighbour tour by about a tenth. Large studies of random maps find nearest-neighbour tours typically about 25% longer than the best, and 2-opt tours about 5% longer."
            ]
          },
          {
            t: 'chart',
            chart: {
              title: "The best tour and the nearest-neighbour tour (8 places)",
              xlabel: "east (km)",
              ylabel: "north (km)",
              series: [
                { kind: 'line', x: [0, 5, 7, 8, 6, 4, 2, 1, 0], y: [0, 2, 0, 3, 6, 4, 6, 3, 0], label: "shortest tour, 26.96 km" },
                { kind: 'line', x: [0, 1, 2, 4, 5, 7, 8, 6, 0], y: [0, 3, 6, 4, 2, 0, 3, 6, 0], label: "nearest neighbour, 29.47 km", dashed: true },
                { kind: 'scatter', x: [0, 2, 5, 6, 8, 1, 7, 4], y: [0, 6, 2, 6, 3, 3, 0, 4], label: "places" }
              ],
              marks: [
                { x: 0, y: 0, label: "school" }
              ]
            }
          },
          { t: 'check', q: "You are given a claimed colouring of a map’s regions with 3 colours, for a map with 1000 regions and 5000 borders between neighbouring regions. Roughly how much work is it to check that no two neighbours share a colour, and why does this put \"can this map be 3-coloured?\" in NP?", a: "Go through the 5000 borders and compare the colours on each side, and check that only 3 colours are used: about 6000 simple steps, which is polynomial in the size of the map. Every \"yes\" map has such a quickly checkable certificate, so the problem is in NP. Finding a colouring may still be very hard." },
          { t: 'p', text: "Why do so many different problems (packing, touring, timetabling, Sudoku) feel equally hard? In 1971 Stephen Cook proved, and Leonid Levin independently discovered, that one problem is as hard as anything in NP: **SAT**, which asks whether a logical formula such as (a OR NOT b) AND (b OR c) AND (NOT a OR NOT c) can be made true by some choice of true and false for its variables (the lesson on Boolean logic). The next year Richard Karp showed that 21 other well-known problems, including colouring graphs, packing a knapsack and finding a round trip through every point of a network, are just as hard." },
          {
            t: 'box',
            kind: 'theorem',
            title: "Reductions and NP-complete problems",
            text: [
              "A problem X **reduces** to a problem Y if every instance of X can be turned, in polynomial time, into an instance of Y with the same yes or no answer. Then a fast method for Y gives a fast method for X: Y is at least as hard as X.",
              "A problem is **NP-complete** if it is in NP and every problem in NP reduces to it. SAT, 3-colouring, subset sum, Sudoku on n² × n² grids and the decision version of the TSP are all NP-complete.",
              "**Cook–Levin theorem**: SAT is NP-complete. So if any one NP-complete problem has a polynomial-time algorithm, then every problem in NP does, and P = NP.",
              "A problem at least as hard as the NP-complete ones, but not necessarily in NP itself, is **NP-hard**. Finding the shortest tour (rather than answering yes or no) is NP-hard."
            ]
          },
          {
            t: 'example',
            title: "A reduction: round trips to the TSP",
            question: "The **round-trip problem** asks whether a network (a graph, as in the lesson on graphs) has a cycle that visits every vertex exactly once. Show that it reduces to the decision version of the TSP.",
            steps: [
              "Start with any network with n vertices. Make a TSP instance with the same n places, and set the distance between two places to 1 if they are joined by an edge, and to 2 if they are not.",
              "Building the distance table takes about n² steps: polynomial time.",
              "Ask the TSP question: is there a tour of length at most n? Every tour has n legs, each of length 1 or 2, so a tour has length n exactly when every leg is an edge of the network.",
              "So the TSP answer is \"yes\" exactly when the network has a round trip. A fast TSP solver would give a fast round-trip solver, so the TSP is at least as hard as the round-trip problem, which is one of Karp’s NP-complete problems."
            ],
            answer: "Distances 1 (edge) and 2 (no edge) with bound n turn any round-trip question into a TSP question with the same answer, in polynomial time. Since the TSP decision problem is also in NP (a tour is a certificate), it is NP-complete."
          },
          {
            t: 'table',
            caption: "Where some problems sit, as far as anyone knows",
            head: ["problem", "class", "best known general method"],
            rows: [
              ["sorting a list", "P", "about n log n comparisons (merge sort)"],
              ["shortest route in a road network", "P", "Dijkstra: about n² steps or better"],
              ["solving a linear system Ax = b", "P", "Gaussian elimination: about n³ steps"],
              ["is this number prime?", "P (proved in 2002)", "polynomial in the number of digits"],
              ["3-colouring a map or graph", "NP-complete", "exponential in the worst case"],
              ["travelling salesperson (decision)", "NP-complete", "exponential: about n² 2ⁿ steps by dynamic programming"],
              ["SAT", "NP-complete", "exponential in the worst case; often fast in practice"],
              ["factoring a whole number", "NP, not known to be NP-complete", "faster than brute force, but not polynomial"]
            ]
          },
          { t: 'p', text: "Factoring is the problem behind RSA (the lesson on public-key cryptography): multiplying two large primes is easy, but recovering them from their product seems very hard. Much of modern cryptography rests on problems that are easy to check and believed hard to solve, so a proof that P = NP with a practical algorithm would shake it badly. Most computer scientists believe that P ≠ NP, but nobody has proved it either way: it is one of the seven Millennium Problems chosen by the Clay Mathematics Institute in 2000 as the most important open questions in mathematics." },
          { t: 'note', text: "Pitfalls. NP does not mean \"not polynomial\": P sits inside NP. NP-complete is about the worst case: many real instances are solved quickly, and SAT solvers routinely handle formulas with millions of variables from chip design, while TSP instances with tens of thousands of places have been solved exactly by clever methods. And a heuristic answer is not a proof of optimality. Some heuristics come with a guarantee: for distances on a map, Christofides’ algorithm (1976) always finds a tour at most 1.5 times the length of the shortest, a guarantee called an **approximation ratio**." }
        ],
        practice: [
          {
            q: "How many different tours are there through 6 places? Through 12? If a computer measures 10⁹ tours per second, roughly how long does brute force take for 16 places?",
            a: "For 6 places: 5!/2 = 120/2 = 60 tours. For 12 places: 11!/2 = 39,916,800/2 = 19,958,400 tours. For 16 places: 15!/2 = 1,307,674,368,000/2 = 653,837,184,000 ≈ 6.5 × 10¹¹ tours, which takes about 654 seconds, roughly 11 minutes. Each extra place multiplies this again: 20 places would take about 1.9 years."
          },
          {
            q: "Four places have distances AB = 4, AC = 3, AD = 9, BC = 5, BD = 7 and CD = 6 (km). Find the nearest-neighbour tour from A, then list all (4 − 1)!/2 = 3 tours and find the shortest.",
            a: "Nearest neighbour: from A the closest is C (3); from C, B (5) beats D (6); from B only D is left (7); then D→A (9). Tour A→C→B→D→A has length 3 + 5 + 7 + 9 = 24 km. The three tours: A→B→C→D→A = 4 + 5 + 6 + 9 = 24; A→B→D→C→A = 4 + 7 + 6 + 3 = 20; A→C→B→D→A = 3 + 5 + 7 + 9 = 24. The shortest is A→B→D→C→A at 20 km; the greedy first step to C left the long 9 km leg for the end."
          },
          {
            q: "Items weigh 7, 11, 3, 8 and 5 kg. Is there a subset weighing exactly 19 kg? Exactly 6 kg? Give a certificate, or explain why there is none.",
            a: "19 kg: yes, {11, 8} (11 + 8 = 19); {3, 5, 11} works too. 6 kg: no. Any subset containing 7, 8 or 11 already weighs more than 6, so only 3 and 5 could be used, and their subsets weigh 0, 3, 5 or 8, never 6. Notice that the \"yes\" answer has a short certificate, while the \"no\" answer needed an argument covering every case."
          },
          {
            q: "Explain why every problem in P is also in NP. Then explain what would follow if someone found a polynomial-time algorithm for SAT.",
            a: "If a problem is in P, a checker can ignore any certificate and simply solve the problem in polynomial time, then answer; so \"yes\" instances can be verified in polynomial time, which is the definition of NP. SAT is NP-complete, so every problem in NP reduces to it in polynomial time. A polynomial algorithm for SAT, combined with those reductions, would solve every problem in NP in polynomial time: P would equal NP, and the TSP, 3-colouring, subset sum and the rest would all become efficiently solvable."
          }
        ],
        exercises: [
          {
            task: "Items weigh `[8, 6, 7, 5, 3, 10, 9]` kg. By brute force, find every subset weighing exactly 15 kg. Try subsets in order of size, using `combinations(weights, size)` for size 0, 1, 2, …, 7, and count every subset you try. Print `subsets tried: 128`, then each solution as a list on its own line, in the order found.",
            starter: `from itertools import combinations

weights = [8, 6, 7, 5, 3, 10, 9]
target = 15
tried = 0
solutions = []
# Loop over sizes, then over combinations of that size.

print(f'subsets tried: {tried}')`,
            hint: "Use two loops: `for size in range(len(weights) + 1):` and inside it `for subset in combinations(weights, size):`. Add 1 to `tried` every time, and append `list(subset)` when `sum(subset) == target`.",
            solution: `from itertools import combinations

weights = [8, 6, 7, 5, 3, 10, 9]
target = 15
tried = 0
solutions = []
for size in range(len(weights) + 1):
    for subset in combinations(weights, size):
        tried += 1
        if sum(subset) == target:
            solutions.append(list(subset))

print(f'subsets tried: {tried}')
for s in solutions:
    print(s)`,
            output: `subsets tried: 128
[8, 7]
[6, 9]
[5, 10]
[7, 5, 3]`
          },
          {
            task: "Seven places are given in `pts`, with place 0 the base. Write `tour_length(order)` (including the return to the start) and find the shortest tour by brute force: fix place 0 first and skip each order whose first place is numbered higher than its last. Print `tours tried: 360` and `best: (0, 1, 2, 6, 3, 4, 5), length 24.66` (your tour and its length to 2 decimal places).",
            starter: `from itertools import permutations
from math import dist

pts = [(0, 0), (4, 1), (7, 3), (6, 7), (2, 6), (3, 3), (8, 6)]

def tour_length(order):
    return 0.0          # sum the legs, including the way back

tried = 0
best, best_len = None, float('inf')
# try every order of places 1 to 6 after place 0

print(f'tours tried: {tried}')`,
            hint: "The legs are `dist(pts[order[i]], pts[order[i - 1]])` for i from 0 to len(order) − 1; i = 0 pairs the first place with the last. Loop over `permutations(range(1, 7))`, `continue` when `rest[0] > rest[-1]`, and keep the shortest `(0,) + rest`.",
            solution: `from itertools import permutations
from math import dist

pts = [(0, 0), (4, 1), (7, 3), (6, 7), (2, 6), (3, 3), (8, 6)]

def tour_length(order):
    return sum(dist(pts[order[i]], pts[order[i - 1]])
               for i in range(len(order)))

tried = 0
best, best_len = None, float('inf')
for rest in permutations(range(1, 7)):
    if rest[0] > rest[-1]:
        continue
    tried += 1
    order = (0,) + rest
    if tour_length(order) < best_len:
        best, best_len = order, tour_length(order)

print(f'tours tried: {tried}')
print(f'best: {best}, length {best_len:.2f}')`,
            output: `tours tried: 360
best: (0, 1, 2, 6, 3, 4, 5), length 24.66`
          },
          {
            task: "For the same seven places, write `nearest_neighbour()` that starts at place 0 and always moves to the closest unvisited place (use `min(sorted(left), key=...)` so ties are broken the same way every time). Print `nearest neighbour: [0, 1, 5, 4, 3, 6, 2], length 26.66` and then `8.1% longer than the best (24.66)`.",
            starter: `from math import dist

pts = [(0, 0), (4, 1), (7, 3), (6, 7), (2, 6), (3, 3), (8, 6)]
BEST = 24.66

def tour_length(order):
    return sum(dist(pts[order[i]], pts[order[i - 1]])
               for i in range(len(order)))

def nearest_neighbour():
    order, left = [0], set(range(1, len(pts)))
    # move to the closest place in left until left is empty
    return order + sorted(left)

order = nearest_neighbour()
print(f'nearest neighbour: {order}, length {tour_length(order):.2f}')`,
            hint: "Inside `while left:` take `here = pts[order[-1]]`, find `nxt = min(sorted(left), key=lambda j: dist(here, pts[j]))`, append it to `order` and remove it from `left`. The percentage is `100 * (length - BEST) / BEST`.",
            solution: `from math import dist

pts = [(0, 0), (4, 1), (7, 3), (6, 7), (2, 6), (3, 3), (8, 6)]
BEST = 24.66

def tour_length(order):
    return sum(dist(pts[order[i]], pts[order[i - 1]])
               for i in range(len(order)))

def nearest_neighbour():
    order, left = [0], set(range(1, len(pts)))
    while left:
        here = pts[order[-1]]
        nxt = min(sorted(left), key=lambda j: dist(here, pts[j]))
        order.append(nxt)
        left.remove(nxt)
    return order

order = nearest_neighbour()
length = tour_length(order)
print(f'nearest neighbour: {order}, length {length:.2f}')
print(f'{100 * (length - BEST) / BEST:.1f}% longer than the best',
      f'({BEST})')`,
            output: `nearest neighbour: [0, 1, 5, 4, 3, 6, 2], length 26.66
8.1% longer than the best (24.66)`
          }
        ]
      },
      {
        id: "cs-machine-learning",
        title: "Machine learning: from perceptrons to neural networks",
        summary: "Train a perceptron that learns AND, prove why no perceptron can compute XOR, and build and train a small neural network with numpy and gradient descent.",
        blocks: [
          { t: 'p', text: "Every program so far was written by hand: you decided the rules and the computer followed them. Some tasks resist this. Try writing exact rules that tell a photo of a cat from a photo of a dog, or turn handwriting into text: there are too many cases and exceptions. **Machine learning** turns the problem round: you give the computer many **examples** with the right answers, and a method for adjusting its own rules until it gets the examples right." },
          {
            t: 'box',
            kind: 'definition',
            title: "Supervised learning",
            text: [
              "The **training data** is a list of examples (xᵢ, yᵢ): an input xᵢ, usually a vector of numbers called **features**, and the correct output yᵢ, called the **label**.",
              "A **model** is a function f(x; w) whose behaviour depends on adjustable numbers w, called **parameters** or **weights**.",
              "A **loss** L(w) measures how wrong the model is on the training data, for example the mean of (f(xᵢ; w) − yᵢ)² over all the examples.",
              "**Training** means adjusting w to make the loss small. The real test is **generalisation**: doing well on new examples that were not used in training."
            ]
          },
          { t: 'p', text: "You have met one learning method already: fitting a line by least squares (the lesson on least squares, and Linear regression in the Learn tab) picks the two weights, gradient and intercept, that make the squared errors smallest. This lesson goes from one artificial neuron to a small network of them, the building block of modern AI." },
          { t: 'p', text: "In 1958 the psychologist Frank Rosenblatt described the **perceptron**, a much simplified model of a brain cell. It takes inputs x₁, …, xₙ, multiplies each by a weight, adds a number b called the **bias**, and fires (outputs 1) if the total is positive: `ŷ = step(w·x + b)`, where step(z) = 1 if z > 0 and 0 otherwise. The weights say how much each input matters, and the bias sets how easily the neuron fires." },
          { t: 'p', text: "There is a picture behind the formula. The points x with w·x + b = 0 form a straight line in the plane (a plane in three dimensions, a **hyperplane** in more), and the weight vector w is at right angles to it (the lesson on the dot product). The perceptron outputs 1 on one side of the line and 0 on the other, so it is a **linear classifier**: it can only ever separate two groups of points with a straight cut." },
          {
            t: 'example',
            title: "A perceptron that computes AND",
            question: "Show that the perceptron with weights w = (1, 1) and bias b = −1.5 computes x₁ AND x₂ on the inputs 0 and 1. What does changing the bias to −0.5 do?",
            steps: [
              "Input (0, 0): z = 0 + 0 − 1.5 = −1.5, which is not positive, so ŷ = 0.",
              "Inputs (0, 1) and (1, 0): z = 1 − 1.5 = −0.5, so ŷ = 0.",
              "Input (1, 1): z = 1 + 1 − 1.5 = 0.5 > 0, so ŷ = 1. This is the AND truth table from the lesson on Boolean logic.",
              "The dividing line is x₁ + x₂ = 1.5: it cuts the corner (1, 1) off the unit square. With b = −0.5 the line becomes x₁ + x₂ = 0.5, which cuts off only (0, 0), so the neuron fires unless both inputs are 0: that is OR."
            ],
            answer: "With w = (1, 1) and b = −1.5 the perceptron is an AND gate; with b = −0.5 it is an OR gate. One neuron is one gate."
          },
          {
            t: 'box',
            kind: 'method',
            title: "The perceptron learning rule",
            text: [
              "We chose those weights by thinking; the perceptron can find them itself, from examples. Start with all weights and the bias at 0 and choose a **learning rate** η > 0 (here η = 1).",
              "Go through the training examples one at a time. For each, compute ŷ = step(w·x + b) and the error e = y − ŷ, which is 0, +1 or −1.",
              "Update `w ← w + η e x` and `b ← b + η e`. If the answer was right (e = 0) nothing changes. If the neuron should have fired but did not (e = +1), w moves towards x; if it fired wrongly (e = −1), w moves away from x.",
              "One pass through all the examples is an **epoch**. Repeat epochs until a whole epoch has no mistakes."
            ]
          },
          { t: 'p', text: "Why does the update help? After an update with e = +1, the total for the same input becomes (w + ηx)·x + (b + η) = (w·x + b) + η(‖x‖² + 1), larger than before, so the neuron is closer to firing on x, as it should. With e = −1 the total falls by the same amount. Each mistake turns and shifts the line towards classifying that point correctly." },
          {
            t: 'example',
            title: "Learning AND by hand",
            question: "Train a perceptron on AND with η = 1, starting from w = (0, 0) and b = 0, taking the examples in the order (0, 0), (0, 1), (1, 0), (1, 1). Work through the first two epochs.",
            steps: [
              "Epoch 1. For (0, 0), (0, 1) and (1, 0) the total is 0, so ŷ = 0, which is correct: no change. For (1, 1), y = 1 but z = 0 gives ŷ = 0, so e = +1: w = (0, 0) + (1, 1) = (1, 1) and b = 0 + 1 = 1.",
              "Epoch 2, example (0, 0): z = 1 > 0 so ŷ = 1, but y = 0, so e = −1: w stays (1, 1) (since x = (0, 0)) and b = 0.",
              "Example (0, 1): z = 0 + 1 + 0 = 1, ŷ = 1, y = 0, e = −1: w = (1, 1) − (0, 1) = (1, 0), b = −1.",
              "Example (1, 0): z = 1 − 1 = 0, ŷ = 0 = y: no change. Example (1, 1): z = 1 + 0 − 1 = 0, ŷ = 0 but y = 1, e = +1: w = (2, 1), b = 0.",
              "After two epochs w = (2, 1) and b = 0, with 1 and then 3 mistakes. Carrying on (as the code below does), the rule settles in epoch 6 on w = (2, 1), b = −2, which is right on all four inputs."
            ],
            answer: "After epoch 1: w = (1, 1), b = 1. After epoch 2: w = (2, 1), b = 0. The final line 2x₁ + x₂ = 2 separates (1, 1) from the other corners."
          },
          {
            t: 'code',
            title: "A perceptron learns AND",
            code: `import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
y = np.array([0, 0, 0, 1])            # AND

def train_perceptron(X, y, eta=1, epochs=20):
    w, b = np.zeros(2), 0.0
    for epoch in range(1, epochs + 1):
        mistakes = 0
        for xi, yi in zip(X, y):
            y_hat = 1 if xi @ w + b > 0 else 0
            e = yi - y_hat
            if e != 0:
                w, b = w + eta * e * xi, b + eta * e
                mistakes += 1
        print(f'epoch {epoch}: w = ({w[0]:.0f}, {w[1]:.0f}),',
              f'b = {b:.0f}, mistakes {mistakes}')
        if mistakes == 0:
            break
    return w, b

w, b = train_perceptron(X, y)
print('outputs:', [1 if xi @ w + b > 0 else 0 for xi in X])`,
            output: `epoch 1: w = (1, 1), b = 1, mistakes 1
epoch 2: w = (2, 1), b = 0, mistakes 3
epoch 3: w = (2, 1), b = -1, mistakes 3
epoch 4: w = (2, 2), b = -1, mistakes 2
epoch 5: w = (2, 1), b = -2, mistakes 1
epoch 6: w = (2, 1), b = -2, mistakes 0
outputs: [0, 0, 0, 1]`,
            explain: [
              "Each pass of the inner loop applies the learning rule once: predict, compare with the label, and nudge w and b by η e x and η e.",
              "Epochs 1 and 2 match the worked example. Training stops at epoch 6, the first epoch with no mistakes, with w = (2, 1) and b = −2.",
              "These are not the weights we chose by hand, but any line that separates (1, 1) from the other corners will do, and the rule finds one."
            ]
          },
          {
            t: 'box',
            kind: 'theorem',
            title: "The perceptron convergence theorem",
            text: [
              "If the training data are **linearly separable**, meaning some line (or plane, or hyperplane) puts every example labelled 1 on one side and every example labelled 0 on the other, then the perceptron learning rule stops after a finite number of mistakes.",
              "If the data are not linearly separable, the rule never stops: it keeps making mistakes for ever."
            ]
          },
          { t: 'p', text: "Now try XOR, which outputs 1 when exactly one input is 1 (the lesson on Boolean logic). On the unit square, (0, 1) and (1, 0) should give 1 and sit at opposite corners; (0, 0) and (1, 1) should give 0, at the other two. Try to draw one straight line with each pair on its own side: it cannot be done, and here is the proof." },
          {
            t: 'box',
            kind: 'theorem',
            title: "No perceptron computes XOR",
            text: [
              "There are no weights w₁, w₂ and bias b such that step(w₁x₁ + w₂x₂ + b) equals x₁ XOR x₂ on all four inputs.",
              "Proof. Suppose there were. Input (0, 0) must give 0, so b ≤ 0. Inputs (1, 0) and (0, 1) must give 1, so w₁ + b > 0 and w₂ + b > 0. Input (1, 1) must give 0, so w₁ + w₂ + b ≤ 0.",
              "Add the two middle inequalities: w₁ + w₂ + 2b > 0, so w₁ + w₂ + b > −b ≥ 0. This contradicts w₁ + w₂ + b ≤ 0. So no such perceptron exists."
            ]
          },
          {
            t: 'code',
            title: "The perceptron fails at XOR",
            code: `import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
y = np.array([0, 1, 1, 0])            # XOR

w, b = np.zeros(2), 0.0
history = []
for epoch in range(1, 13):
    mistakes = 0
    for xi, yi in zip(X, y):
        e = yi - (1 if xi @ w + b > 0 else 0)
        if e != 0:
            w, b = w + e * xi, b + e
            mistakes += 1
    history.append(mistakes)
print('mistakes in epochs 1 to 12:', history)
print(f'weights now: w = ({w[0]:.0f}, {w[1]:.0f}), b = {b:.0f}')
print('outputs:', [1 if xi @ w + b > 0 else 0 for xi in X],
      'wanted', y.tolist())`,
            output: `mistakes in epochs 1 to 12: [2, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]
weights now: w = (-1, 0), b = 1
outputs: [1, 1, 0, 0] wanted [0, 1, 1, 0]`,
            explain: [
              "This is the same rule as before, run for 12 epochs on XOR. There is never a clean epoch, exactly as the convergence theorem predicts for data that are not linearly separable.",
              "From epoch 3 onwards the weights go round in a cycle that gets all four examples wrong in every epoch: each correction for one corner undoes the correction for another.",
              "Marvin Minsky and Seymour Papert’s 1969 book Perceptrons made limits like this famous, and interest in neural networks faded for years. The way out was already known in principle: use more than one layer."
            ]
          },
          { t: 'p', text: "From the lesson on logic gates, XOR can be built out of other gates: x₁ XOR x₂ = (x₁ OR x₂) AND (x₁ NAND x₂). OR, NAND and AND are each one perceptron. So two layers of perceptrons compute XOR: a **hidden layer** with an OR neuron (w = (1, 1), b = −0.5) and a NAND neuron (w = (−1, −1), b = 1.5), feeding an **output layer** with an AND neuron (w = (1, 1), b = −1.5). The layer is called hidden because its outputs h₁ and h₂ are neither inputs nor final answers." },
          {
            t: 'table',
            caption: "XOR from three perceptrons",
            head: ["x₁", "x₂", "h₁ = x₁ OR x₂", "h₂ = x₁ NAND x₂", "ŷ = h₁ AND h₂"],
            rows: [
              ["0", "0", "0", "1", "**0**"],
              ["0", "1", "1", "1", "**1**"],
              ["1", "0", "1", "1", "**1**"],
              ["1", "1", "1", "0", "**0**"]
            ]
          },
          { t: 'p', text: "Geometrically, the hidden layer draws two parallel lines, x₁ + x₂ = 0.5 and x₁ + x₂ = 1.5, and the output neuron fires only between them. Put another way, the hidden layer changes the coordinates: in the new coordinates (h₁, h₂) the four inputs become (0, 1), (1, 1), (1, 1) and (1, 0), which one straight line can separate. Learning useful new coordinates is what hidden layers are for." },
          {
            t: 'chart',
            chart: {
              title: "XOR needs two lines: the band between them is the 1s",
              xlabel: "x₁",
              ylabel: "x₂",
              series: [
                { kind: 'scatter', x: [0, 1], y: [1, 0], label: "XOR = 1" },
                { kind: 'scatter', x: [0, 1], y: [0, 1], label: "XOR = 0" },
                { kind: 'line', x: [-0.2, 0.7], y: [0.7, -0.2], label: "OR neuron: x₁ + x₂ = 0.5", dashed: true },
                { kind: 'line', x: [0.3, 1.2], y: [1.2, 0.3], label: "NAND neuron: x₁ + x₂ = 1.5", dashed: true }
              ]
            }
          },
          { t: 'p', text: "We built that network by hand. To make a network learn its hidden layer by itself, we need to know which way to change each weight, and that needs derivatives. The step function is useless for this: its derivative is 0 everywhere except at the jump, so a small change in a weight usually changes nothing at all. The fix is to replace the step with a smooth S-shaped curve, the **sigmoid** σ(z) = 1/(1 + e⁻ᶻ), which rises from 0 to 1 and has the handy derivative σ′(z) = σ(z)(1 − σ(z)). (Differentiate with the chain rule: σ′(z) = e⁻ᶻ/(1 + e⁻ᶻ)², and 1 − σ(z) = e⁻ᶻ/(1 + e⁻ᶻ).)" },
          {
            t: 'box',
            kind: 'method',
            title: "Gradient descent and backpropagation",
            text: [
              "Write the loss L as a function of all the weights. Its gradient ∇L points uphill (The gradient, the chain rule and implicit functions, in the Calculus class), so take a small step downhill: `w ← w − η ∇L(w)`, with learning rate η. Repeat many times.",
              "In a network the loss depends on a weight through a chain: weights → hidden totals → hidden outputs → output total → prediction → loss. The chain rule gives each partial derivative as the product of the local derivatives along the chain.",
              "**Backpropagation** organises this: compute the error at the output, then pass it backwards one layer at a time, multiplying by that layer’s weights and by σ′. The gradient for each weight is (the error arriving at its neuron) × (the input that the weight multiplies), averaged over the examples."
            ]
          },
          {
            t: 'example',
            title: "One gradient step for one neuron",
            question: "A single sigmoid neuron has w = (0, 0) and b = 0. One training example has x = (1, 1) and y = 1, and the loss is L = (ŷ − y)². Find ∂L/∂w₁, ∂L/∂w₂ and ∂L/∂b, take one gradient step with η = 1, and compare the loss before and after.",
            steps: [
              "Forward: z = 0, so ŷ = σ(0) = 0.5 and L = (0.5 − 1)² = 0.25.",
              "Chain rule: ∂L/∂w₁ = (∂L/∂ŷ)(dŷ/dz)(∂z/∂w₁). Here ∂L/∂ŷ = 2(ŷ − y) = −1, dŷ/dz = σ(0)(1 − σ(0)) = 0.25, and ∂z/∂w₁ = x₁ = 1. So ∂L/∂w₁ = −1 × 0.25 × 1 = −0.25.",
              "In the same way ∂L/∂w₂ = −0.25 × x₂ = −0.25 and ∂L/∂b = −0.25 × 1 = −0.25 (the bias acts like a weight on an input that is always 1).",
              "Step: each parameter becomes 0 − 1 × (−0.25) = 0.25, so w = (0.25, 0.25) and b = 0.25.",
              "Forward again: z = 0.25 + 0.25 + 0.25 = 0.75, ŷ = σ(0.75) ≈ 0.679, and L ≈ (0.679 − 1)² ≈ 0.103. The loss fell from 0.25 to about 0.103."
            ],
            answer: "All three partial derivatives are −0.25; after one step w = (0.25, 0.25), b = 0.25, and the loss falls from 0.25 to about 0.103."
          },
          { t: 'p', text: "A network does this for every weight at once, with the training examples stacked into one matrix so that each layer is a single matrix product (the lesson on matrix operations). The next program trains a network with 2 inputs, 2 hidden sigmoid neurons and 1 output neuron on XOR, from small random weights." },
          {
            t: 'code',
            title: "A tiny neural network learns XOR",
            code: `import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([[0], [1], [1], [0]], dtype=float)

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

rng = np.random.default_rng(1)
W1, b1 = rng.uniform(-1, 1, (2, 2)), np.zeros((1, 2))
W2, b2 = rng.uniform(-1, 1, (2, 1)), np.zeros((1, 1))
eta = 2.0
for step in range(1, 5001):
    h = sigmoid(X @ W1 + b1)            # hidden layer: 4 x 2
    out = sigmoid(h @ W2 + b2)          # output layer: 4 x 1
    loss = np.mean((out - y) ** 2)
    # backpropagation: errors at the output, then the hidden layer
    d_out = 2 * (out - y) / len(X) * out * (1 - out)
    d_h = (d_out @ W2.T) * h * (1 - h)
    W2 -= eta * h.T @ d_out
    b2 -= eta * d_out.sum(axis=0, keepdims=True)
    W1 -= eta * X.T @ d_h
    b1 -= eta * d_h.sum(axis=0, keepdims=True)
    if step in (1, 10, 100, 500, 1000, 5000):
        print(f'step {step:4}: loss {loss:.4f}')
print('outputs:', ', '.join(f'{v:.3f}' for v in out.ravel()))
print('rounded:', [int(v > 0.5) for v in out.ravel()])`,
            output: `step    1: loss 0.2549
step   10: loss 0.2500
step  100: loss 0.2474
step  500: loss 0.0398
step 1000: loss 0.0032
step 5000: loss 0.0003
outputs: 0.019, 0.983, 0.983, 0.017
rounded: [0, 1, 1, 0]`,
            explain: [
              "Each row of X is one example, so `X @ W1 + b1` gives the hidden totals for all four examples at once, and `sigmoid` acts on every entry.",
              "`d_out` is ∂L/∂(output total) for each example: 2(ŷ − y)/4 from the mean squared loss, times σ′ = ŷ(1 − ŷ). Multiplying by `W2.T` and by h(1 − h) carries the error back to the hidden layer, which is the chain rule written with matrices.",
              "The gradient for W2 is `h.T @ d_out`: each weight’s input times the error at its neuron, summed over the examples. The loss sits near 0.25 for a few hundred steps (every output is about 0.5), then drops as the hidden neurons find two useful lines; the outputs end close to 0, 1, 1, 0."
            ]
          },
          {
            t: 'chart',
            chart: {
              title: "Training loss of the XOR network",
              xlabel: "gradient descent step",
              ylabel: "mean squared loss",
              series: [
                { kind: 'line', x: [1, 25, 50, 75, 100, 125, 150, 175, 200, 225, 250, 275, 300, 325, 350, 375, 400, 425, 450, 475, 500, 525, 550, 575, 600, 625, 650, 675, 700, 725, 750, 775, 800, 825, 850, 875, 900, 925, 950, 975, 1000, 1025, 1050, 1075, 1100, 1125, 1150, 1175, 1200, 1225, 1250, 1275, 1300, 1325, 1350, 1375, 1400, 1425, 1450, 1475, 1500, 1525, 1550, 1575, 1600, 1625, 1650, 1675, 1700, 1725, 1750, 1775, 1800, 1825, 1850, 1875, 1900, 1925, 1950, 1975, 2000, 2025, 2050, 2075, 2100, 2125, 2150, 2175, 2200, 2225, 2250, 2275, 2300, 2325, 2350, 2375, 2400, 2425, 2450, 2475, 2500, 2525, 2550, 2575, 2600, 2625, 2650, 2675, 2700, 2725, 2750, 2775, 2800, 2825, 2850, 2875, 2900, 2925, 2950, 2975, 3000], y: [0.2549, 0.2498, 0.2493, 0.2485, 0.2474, 0.2453, 0.242, 0.2368, 0.2294, 0.2201, 0.2099, 0.1999, 0.1905, 0.1814, 0.172, 0.1605, 0.143, 0.1161, 0.0842, 0.0575, 0.0398, 0.0289, 0.022, 0.0175, 0.0143, 0.0121, 0.0103, 0.009, 0.008, 0.0072, 0.0065, 0.0059, 0.0054, 0.005, 0.0046, 0.0043, 0.004, 0.0038, 0.0036, 0.0034, 0.0032, 0.003, 0.0029, 0.0027, 0.0026, 0.0025, 0.0024, 0.0023, 0.0022, 0.0021, 0.0021, 0.002, 0.0019, 0.0019, 0.0018, 0.0017, 0.0017, 0.0016, 0.0016, 0.0016, 0.0015, 0.0015, 0.0014, 0.0014, 0.0014, 0.0013, 0.0013, 0.0013, 0.0012, 0.0012, 0.0012, 0.0012, 0.0011, 0.0011, 0.0011, 0.0011, 0.0011, 0.001, 0.001, 0.001, 0.001, 0.001, 0.0009, 0.0009, 0.0009, 0.0009, 0.0009, 0.0009, 0.0009, 0.0008, 0.0008, 0.0008, 0.0008, 0.0008, 0.0008, 0.0008, 0.0008, 0.0007, 0.0007, 0.0007, 0.0007, 0.0007, 0.0007, 0.0007, 0.0007, 0.0007, 0.0007, 0.0007, 0.0006, 0.0006, 0.0006, 0.0006, 0.0006, 0.0006, 0.0006, 0.0006, 0.0006, 0.0006, 0.0006, 0.0006, 0.0006], label: "loss" }
              ]
            }
          },
          { t: 'check', q: "Why do the weights of a network with a hidden layer start at small random values rather than all at 0?", a: "If all the weights start equal, every hidden neuron computes the same output and receives the same gradient, so they stay identical for ever and the hidden layer acts like a single neuron, which cannot compute XOR. Random starting values break the symmetry." },
          { t: 'p', text: "The same recipe, scaled up enormously, drives modern AI. Image classifiers have millions of weights in many layers; large language models have billions, trained on huge collections of text to predict the next word. They are still functions with weights trained by gradient descent and backpropagation, and most of the arithmetic is matrix products like `X @ W1`." },
          { t: 'p', text: "Three cautions. **Overfitting**: a model with many weights can memorise its training examples, noise and all, and then do badly on new data, so a **test set** that the model never trains on is kept back to judge it. **Bias in, bias out**: a model learns whatever patterns are in its data, including unfair or accidental ones. **No understanding is guaranteed**: a network that scores well can fail, sometimes confidently, on inputs unlike its training data." },
          { t: 'note', text: "Pitfalls in training. If the learning rate is too large the loss jumps about or grows; if it is too small, training crawls (the same trade-off as in Stationary points, the Hessian and gradient descent, in the Calculus class). A loss on a plateau, like the first few hundred steps above, is not necessarily stuck. Always test a trained model on examples it has not seen." }
        ],
        practice: [
          {
            q: "A perceptron has w = (2, −1) and b = −1. Find its output for the inputs (1, 0), (0, 1), (1, 1) and (2, 1), and describe its dividing line.",
            a: "z = 2x₁ − x₂ − 1. (1, 0): z = 1 > 0, output 1. (0, 1): z = −2, output 0. (1, 1): z = 0, which is not positive, output 0. (2, 1): z = 2, output 1. The dividing line is 2x₁ − x₂ = 1, that is x₂ = 2x₁ − 1. The neuron fires on the side below and to the right of this line, and (1, 1) lies exactly on it."
          },
          {
            q: "Train a perceptron on OR (outputs 0, 1, 1, 1 for the inputs (0, 0), (0, 1), (1, 0), (1, 1)) with η = 1, starting from w = (0, 0) and b = 0, taking the examples in that order. Give w and b at the end of each epoch until an epoch has no mistakes.",
            a: "Epoch 1: (0, 0) correct; (0, 1) gives z = 0 so ŷ = 0, e = +1: w = (0, 1), b = 1; (1, 0) gives z = 1, correct; (1, 1) correct. End: w = (0, 1), b = 1. Epoch 2: (0, 0) gives z = 1, ŷ = 1, e = −1: b = 0; (0, 1) gives z = 1, correct; (1, 0) gives z = 0, e = +1: w = (1, 1), b = 1; (1, 1) correct. End: w = (1, 1), b = 1. Epoch 3: (0, 0) gives z = 1, e = −1: b = 0; the rest are correct. End: w = (1, 1), b = 0. Epoch 4: (0, 0) gives z = 0, ŷ = 0, correct, and the others give z = 1, 1, 2, all correct. No mistakes: w = (1, 1), b = 0."
          },
          {
            q: "Find σ(0), σ′(0) and σ(2) to 3 decimal places, where σ(z) = 1/(1 + e⁻ᶻ). Then explain why σ′(z) is small when z is large and positive, and what that means for training.",
            a: "σ(0) = 1/(1 + 1) = 0.5. σ′(0) = σ(0)(1 − σ(0)) = 0.25. σ(2) = 1/(1 + e⁻²) = 1/1.1353 ≈ 0.881. When z is large, σ(z) is close to 1, so σ′(z) = σ(z)(1 − σ(z)) is close to 0. A neuron whose total is far from 0 is **saturated**: the gradients passing through it are tiny, so its weights barely change and learning slows down. This is one reason networks start with small weights."
          },
          {
            q: "Find weights and a bias for a one-input perceptron that computes NOT x, and for a two-input perceptron that computes NAND. Explain why layers of perceptrons can then compute any Boolean function.",
            a: "NOT: w = −1, b = 0.5 (x = 0 gives z = 0.5, output 1; x = 1 gives z = −0.5, output 0). NAND: w = (−1, −1), b = 1.5 (z = 1.5, 0.5, 0.5, −0.5 for the inputs 00, 01, 10, 11, giving 1, 1, 1, 0). From the lesson on logic gates, NAND is universal: every Boolean function can be built from NAND gates alone. Replacing each gate of such a circuit with a NAND perceptron gives a layered network that computes the same function."
          }
        ],
        exercises: [
          {
            task: "Train a perceptron on OR in plain Python, with η = 1, w = [0, 0] and b = 0 at the start and the examples in the order given. Stop after the first epoch with no mistakes. Print `epochs: 4`, then `w = (1, 1), b = 0`, then `outputs: [0, 1, 1, 1]`.",
            starter: `X = [(0, 0), (0, 1), (1, 0), (1, 1)]
Y = [0, 1, 1, 1]                      # OR

def predict(w, b, x):
    return 1 if w[0] * x[0] + w[1] * x[1] + b > 0 else 0

w, b = [0, 0], 0
epochs = 0
# Repeat epochs: for each example, compute e = y - prediction,
# then w[i] += e * x[i] and b += e. Stop after a clean epoch.

print(f'epochs: {epochs}')
print(f'w = ({w[0]}, {w[1]}), b = {b}')`,
            hint: "Use `while True:` with `epochs += 1` and `mistakes = 0` at the start of each epoch. After the inner loop over `zip(X, Y)`, `break` if `mistakes == 0`. The outputs are `[predict(w, b, x) for x in X]`.",
            solution: `X = [(0, 0), (0, 1), (1, 0), (1, 1)]
Y = [0, 1, 1, 1]                      # OR

def predict(w, b, x):
    return 1 if w[0] * x[0] + w[1] * x[1] + b > 0 else 0

w, b = [0, 0], 0
epochs = 0
while True:
    epochs += 1
    mistakes = 0
    for x, y in zip(X, Y):
        e = y - predict(w, b, x)
        if e != 0:
            w[0] += e * x[0]
            w[1] += e * x[1]
            b += e
            mistakes += 1
    if mistakes == 0:
        break

print(f'epochs: {epochs}')
print(f'w = ({w[0]}, {w[1]}), b = {b}')
print('outputs:', [predict(w, b, x) for x in X])`,
            output: `epochs: 4
w = (1, 1), b = 0
outputs: [0, 1, 1, 1]`
          },
          {
            task: "Fit the line y ≈ wx + b to the five points below by gradient descent on the mean squared error L = mean((wx + b − y)²), starting from w = b = 0 with learning rate 0.05 for 1000 steps. The gradients are ∂L/∂w = mean(2ex) and ∂L/∂b = mean(2e), where e = wx + b − y. Then solve the same problem with `np.linalg.lstsq` and print both: `gradient descent: w = 1.960, b = 1.100` and `least squares:    w = 1.960, b = 1.100`.",
            starter: `import numpy as np

x = np.array([0.0, 1.0, 2.0, 3.0, 4.0])
y = np.array([1.1, 2.9, 5.2, 7.1, 8.8])

w, b = 0.0, 0.0
for step in range(1000):
    e = w * x + b - y
    # update w and b using the two gradients

print(f'gradient descent: w = {w:.3f}, b = {b:.3f}')`,
            hint: "Inside the loop: `w -= 0.05 * np.mean(2 * e * x)` and `b -= 0.05 * np.mean(2 * e)`. For least squares, build `A = np.column_stack([x, np.ones(5)])` and take `np.linalg.lstsq(A, y, rcond=None)[0]`.",
            solution: `import numpy as np

x = np.array([0.0, 1.0, 2.0, 3.0, 4.0])
y = np.array([1.1, 2.9, 5.2, 7.1, 8.8])

w, b = 0.0, 0.0
for step in range(1000):
    e = w * x + b - y
    w -= 0.05 * np.mean(2 * e * x)
    b -= 0.05 * np.mean(2 * e)

print(f'gradient descent: w = {w:.3f}, b = {b:.3f}')
A = np.column_stack([x, np.ones(5)])
ws, bs = np.linalg.lstsq(A, y, rcond=None)[0]
print(f'least squares:    w = {ws:.3f}, b = {bs:.3f}')`,
            output: `gradient descent: w = 1.960, b = 1.100
least squares:    w = 1.960, b = 1.100`
          },
          {
            task: "Write the hand-built XOR network with matrices. Column 1 of `W1` holds the OR neuron’s weights (1, 1) and column 2 the NAND neuron’s (−1, −1); `b1` holds their biases −0.5 and 1.5. The output neuron is AND, with weights (1, 1) and bias −1.5. Using `step(z) = (z > 0).astype(int)`, compute `H = step(X @ W1 + b1)` and `out = step(H @ W2 + b2)`. Print `hidden: [[0, 1], [1, 1], [1, 1], [1, 0]]` and `output: [0, 1, 1, 0]` (convert with `.tolist()`).",
            starter: `import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])

def step(z):
    return (z > 0).astype(int)

W1 = np.zeros((2, 2))      # columns: OR neuron, NAND neuron
b1 = np.zeros(2)
W2 = np.zeros((2, 1))      # the AND neuron
b2 = np.zeros(1)

H = step(X @ W1 + b1)
out = step(H @ W2 + b2)
print('hidden:', H.tolist())
print('output:', out.ravel().tolist())`,
            hint: "`W1 = np.array([[1, -1], [1, -1]])`: row 1 holds the weights on x₁ for both neurons and row 2 the weights on x₂. Then `b1 = np.array([-0.5, 1.5])`, `W2 = np.array([[1], [1]])` and `b2 = np.array([-1.5])`.",
            solution: `import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])

def step(z):
    return (z > 0).astype(int)

W1 = np.array([[1, -1], [1, -1]])   # columns: OR neuron, NAND neuron
b1 = np.array([-0.5, 1.5])
W2 = np.array([[1], [1]])           # the AND neuron
b2 = np.array([-1.5])

H = step(X @ W1 + b1)
out = step(H @ W2 + b2)
print('hidden:', H.tolist())
print('output:', out.ravel().tolist())`,
            output: `hidden: [[0, 1], [1, 1], [1, 1], [1, 0]]
output: [0, 1, 1, 0]`
          }
        ]
      },
      {
        id: "cs-quantum-computing",
        title: "Quantum computing with vectors and matrices",
        summary: "Describe qubits as unit vectors and quantum gates as matrices, simulate superposition, measurement and an entangled Bell pair with numpy, and judge what quantum computers can and cannot do.",
        blocks: [
          { t: 'p', text: "Every machine in this class, from the adders of the logic unit to the neural networks of the last lesson, works with bits that are definitely 0 or definitely 1. Nature at the scale of single atoms and particles of light does not work like that, and since the early 1980s people have asked what happens if you compute with that behaviour directly. The answer is **quantum computing**. It has a reputation for mystery, but its mathematics is the matrix algebra you already know: states are vectors, operations are matrices, and probabilities are squared lengths." },
          { t: 'p', text: "A classical bit is in state 0 or state 1. Write these two states as the vectors |0⟩ = (1, 0) and |1⟩ = (0, 1). The bracket |…⟩, called a **ket**, is just the physicists’ name for a column vector. A **qubit** (quantum bit) can be in any state of the form |ψ⟩ = α|0⟩ + β|1⟩ = (α, β), provided |α|² + |β|² = 1. The numbers α and β are called **amplitudes**. They can be negative, and in general they are complex numbers (Complex numbers in the Learn tab), where |α| means the modulus." },
          {
            t: 'box',
            kind: 'definition',
            title: "Qubits and measurement",
            text: [
              "A **qubit state** is a unit vector (α, β) with complex entries: |α|² + |β|² = 1. The **basis states** are |0⟩ = (1, 0) and |1⟩ = (0, 1).",
              "When both amplitudes are non-zero the qubit is in a **superposition** of 0 and 1.",
              "**Measuring** the qubit gives 0 with probability |α|² and 1 with probability |β|² (the **Born rule**). The two probabilities add up to 1 because the state is a unit vector.",
              "Measurement changes the state: after the result 0 the qubit is in state |0⟩, after 1 it is in |1⟩. You never see α and β directly; you only ever see a 0 or a 1."
            ]
          },
          {
            t: 'example',
            title: "Probabilities from amplitudes",
            question: "Is (0.6, 0.8) a valid qubit state, and what are its measurement probabilities? Answer the same questions for (1/√2, −1/√2).",
            steps: [
              "0.6² + 0.8² = 0.36 + 0.64 = 1, so (0.6, 0.8) is a unit vector: a valid state.",
              "P(0) = 0.6² = 0.36 and P(1) = 0.8² = 0.64. Measuring 1000 qubits prepared in this state would give roughly 360 zeros and 640 ones.",
              "For (1/√2, −1/√2): (1/√2)² + (−1/√2)² = 1/2 + 1/2 = 1, so it is valid, and P(0) = P(1) = 1/2.",
              "The states (1/√2, 1/√2) and (1/√2, −1/√2) give exactly the same probabilities, yet they are different states. The minus sign cannot be seen by measuring straight away, but the next example shows a gate turning it into a visible difference."
            ],
            answer: "Both are valid. (0.6, 0.8) gives 0 with probability 0.36 and 1 with probability 0.64; (1/√2, −1/√2) gives each result with probability 1/2."
          },
          { t: 'p', text: "A quantum **gate** changes the state. It must turn every unit vector into a unit vector, or the probabilities would stop adding up to 1. The linear maps that preserve length are given by **unitary** matrices: U*U = I, where U* is the conjugate transpose (transpose, then replace each entry by its complex conjugate). For a real matrix this just says UᵀU = I: U is **orthogonal**, a rotation or a reflection (the lesson on symmetric matrices and quadratic forms). A unitary gate can always be undone by U*, so quantum gates are reversible, unlike AND and OR, which throw information away." },
          {
            t: 'table',
            caption: "Three single-qubit gates",
            head: ["gate", "matrix (rows)", "on |0⟩", "on |1⟩", "in words"],
            rows: [
              ["X (NOT)", "(0, 1), (1, 0)", "|1⟩", "|0⟩", "swaps the two amplitudes: the quantum NOT"],
              ["Z (phase flip)", "(1, 0), (0, −1)", "|0⟩", "−|1⟩", "changes the sign of the |1⟩ amplitude"],
              ["H (Hadamard)", "(1/√2) × (1, 1), (1, −1)", "(|0⟩ + |1⟩)/√2", "(|0⟩ − |1⟩)/√2", "makes an equal superposition, and undoes it"]
            ]
          },
          {
            t: 'matrix',
            label: "H = (1/√2) ×",
            rows: [
              ["1", "1"],
              ["1", "−1"]
            ]
          },
          {
            t: 'example',
            title: "Interference: the Hadamard gate twice",
            question: "Apply H to |0⟩, then apply H again. Compare with tossing a fair coin twice.",
            steps: [
              "H|0⟩ = (1/√2)(1 × 1 + 1 × 0, 1 × 1 + (−1) × 0) = (1/√2, 1/√2). Measuring now gives 0 or 1 with probability 1/2 each, just like a fair coin.",
              "Apply H again: H(1/√2, 1/√2) = (1/√2)(1/√2 + 1/√2, 1/√2 − 1/√2) = (1/√2)(2/√2, 0) = (1, 0) = |0⟩.",
              "So two Hadamards bring back |0⟩ with certainty: H² = I. A coin tossed twice is still random. The difference is that amplitudes, unlike probabilities, can be negative: the two routes to |1⟩ contribute +1/2 and −1/2, and they cancel.",
              "This cancelling and reinforcing of amplitudes is called **interference**. Every quantum algorithm works by arranging for the amplitudes of wrong answers to cancel and the amplitudes of right answers to add up."
            ],
            answer: "HH|0⟩ = |0⟩: the randomness made by the first H is exactly undone by the second, which no coin can do. Starting instead from H|1⟩ = (1/√2, −1/√2), the same steps give |1⟩, so the hidden minus sign becomes a visible difference."
          },
          {
            t: 'code',
            title: "Qubits and gates with numpy",
            code: `import numpy as np

ket0 = np.array([1, 0], dtype=complex)
ket1 = np.array([0, 1], dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)

def show_state(name, psi):
    amps = ', '.join(f'{round(a.real, 4) + 0.0:+.4f}' for a in psi)
    probs = ', '.join(f'{abs(a) ** 2:.2f}' for a in psi)
    print(f'{name:6} amplitudes ({amps})   P(0), P(1) = {probs}')

show_state('|0>', ket0)
show_state('X|0>', X @ ket0)
show_state('H|0>', H @ ket0)
show_state('H|1>', H @ ket1)
show_state('HH|0>', H @ H @ ket0)
show_state('HH|1>', H @ H @ ket1)
for name, U in [('X', X), ('Z', Z), ('H', H)]:
    ok = np.allclose(U.conj().T @ U, np.eye(2))
    print(f'{name} is unitary: {ok}')`,
            output: `|0>    amplitudes (+1.0000, +0.0000)   P(0), P(1) = 1.00, 0.00
X|0>   amplitudes (+0.0000, +1.0000)   P(0), P(1) = 0.00, 1.00
H|0>   amplitudes (+0.7071, +0.7071)   P(0), P(1) = 0.50, 0.50
H|1>   amplitudes (+0.7071, -0.7071)   P(0), P(1) = 0.50, 0.50
HH|0>  amplitudes (+1.0000, +0.0000)   P(0), P(1) = 1.00, 0.00
HH|1>  amplitudes (+0.0000, +1.0000)   P(0), P(1) = 0.00, 1.00
X is unitary: True
Z is unitary: True
H is unitary: True`,
            explain: [
              "States are numpy vectors with complex entries (`dtype=complex`) and gates are 2 × 2 matrices. Applying a gate is the matrix–vector product `@`; applying several is a product of matrices, read from right to left as in the lesson on matrices as transformations.",
              "The probabilities are the squared moduli `abs(a) ** 2`. H|0⟩ and H|1⟩ have the same probabilities but different signs, and a second H turns that difference into the certain results 0 and 1.",
              "`U.conj().T` is the conjugate transpose U*, and `np.allclose` compares U*U with the identity, allowing for rounding errors. All three gates are unitary. (Printing only the real parts is safe here because every amplitude is real.)"
            ]
          },
          { t: 'p', text: "A simulator can imitate measurement with random numbers: draw a random number r between 0 and 1 and report 0 if r < |α|², otherwise 1. Real quantum computers are used in the same way: the same circuit is run thousands of times (each run is called a **shot**) and the results are counted, because one run gives just one random outcome." },
          {
            t: 'code',
            title: "Measuring many times",
            code: `import numpy as np

rng = np.random.default_rng(1)
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)

def measure(psi, shots):
    p0 = abs(psi[0]) ** 2
    zeros = int(np.sum(rng.random(shots) < p0))
    return zeros, shots - zeros

states = [('|0>', np.array([1.0, 0.0])),
          ('H|0>', H @ np.array([1.0, 0.0])),
          ('(0.6, 0.8)', np.array([0.6, 0.8]))]
for name, psi in states:
    zeros, ones = measure(psi, 1000)
    print(f'{name:11} 1000 shots: {zeros} zeros, {ones} ones')`,
            output: `|0>         1000 shots: 1000 zeros, 0 ones
H|0>        1000 shots: 495 zeros, 505 ones
(0.6, 0.8)  1000 shots: 387 zeros, 613 ones`,
            explain: [
              "`rng.random(shots) < p0` makes 1000 random numbers and marks those below P(0); `np.sum` counts them. The generator is seeded, so the run is the same every time.",
              "|0⟩ gives 0 every time. H|0⟩ gives close to 500 of each: the count of zeros has standard deviation √(1000 × 0.5 × 0.5) ≈ 16, so results between about 470 and 530 are normal.",
              "For (0.6, 0.8) the Born rule predicts about 360 zeros, with a standard deviation of √(1000 × 0.36 × 0.64) ≈ 15; 387 is within two standard deviations. Estimating probabilities from shots is the only way to learn about a state you did not prepare yourself."
            ]
          },
          { t: 'check', q: "A qubit is in state (0.8, −0.6). What are its measurement probabilities? Apply H: what is the new state, and what are the new probabilities?", a: "P(0) = 0.64 and P(1) = 0.36. H(0.8, −0.6) = (1/√2)(0.8 − 0.6, 0.8 + 0.6) = (0.2/√2, 1.4/√2) ≈ (0.141, 0.990). The new probabilities are 0.04/2 = 0.02 and 1.96/2 = 0.98: interference has made 1 almost certain." },
          { t: 'p', text: "Two classical bits take one of four values, 00, 01, 10 and 11. Two qubits have a state with four amplitudes, one for each: (a₀₀, a₀₁, a₁₀, a₁₁), with |a₀₀|² + |a₀₁|² + |a₁₀|² + |a₁₁|² = 1, and measuring both qubits gives 01, say, with probability |a₀₁|². If the two qubits are prepared separately, in states u = (u₀, u₁) and v = (v₀, v₁), the joint state is the **tensor product** (or Kronecker product) u ⊗ v = (u₀v₀, u₀v₁, u₁v₀, u₁v₁): every amplitude of the first times every amplitude of the second. In numpy it is `np.kron(u, v)`." },
          { t: 'p', text: "Gates on two qubits are 4 × 4 unitary matrices. A gate H acting on the first qubit alone is the matrix H ⊗ I, also built with `np.kron`. The key two-qubit gate is the **controlled NOT**, CNOT: it flips the second qubit when the first is 1 and leaves it alone otherwise, so it swaps the amplitudes of |10⟩ and |11⟩. On the basis states it is the reversible map (a, b) → (a, a XOR b) from the lesson on logic gates." },
          {
            t: 'matrix',
            label: "CNOT =",
            rows: [
              ["1", "0", "0", "0"],
              ["0", "1", "0", "0"],
              ["0", "0", "0", "1"],
              ["0", "0", "1", "0"]
            ]
          },
          {
            t: 'example',
            title: "Making a Bell pair",
            question: "Start two qubits in |00⟩, apply H to the first qubit, then apply CNOT. Find the final state and its measurement probabilities.",
            steps: [
              "|00⟩ = |0⟩ ⊗ |0⟩ = (1, 0, 0, 0).",
              "H on the first qubit: (H|0⟩) ⊗ |0⟩ = (1/√2, 1/√2) ⊗ (1, 0) = (1/√2, 0, 1/√2, 0), that is (|00⟩ + |10⟩)/√2.",
              "CNOT swaps the amplitudes of |10⟩ and |11⟩: the state becomes (1/√2, 0, 0, 1/√2) = (|00⟩ + |11⟩)/√2. This is a **Bell state**, named after the physicist John Bell.",
              "Measuring both qubits gives 00 with probability 1/2 and 11 with probability 1/2, and never 01 or 10. Each qubit on its own behaves like a fair coin, yet the two coins always agree."
            ],
            answer: "The Bell pair (|00⟩ + |11⟩)/√2: results 00 and 11, each with probability 1/2, perfectly correlated."
          },
          {
            t: 'box',
            kind: 'theorem',
            title: "The Bell pair is entangled",
            text: [
              "A two-qubit state is a **product state** if it equals u ⊗ v for some single-qubit states u and v. Otherwise it is **entangled**.",
              "The Bell state (1/√2, 0, 0, 1/√2) is entangled. Proof: if it were u ⊗ v, then u₀v₀ = 1/√2 and u₁v₁ = 1/√2, so all four numbers u₀, v₀, u₁, v₁ are non-zero. But then u₀v₁, the amplitude of |01⟩, is non-zero too, while the Bell state has 0 there. This contradiction shows no such u and v exist.",
              "So the pair cannot be described as \"this qubit is in one state and that qubit is in another\": only the pair as a whole has a state. Measuring either qubit settles what the other will show."
            ]
          },
          {
            t: 'code',
            title: "A Bell pair, simulated",
            code: `import numpy as np

rng = np.random.default_rng(1)
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
I2 = np.eye(2)
CNOT = np.array([[1, 0, 0, 0], [0, 1, 0, 0],
                 [0, 0, 0, 1], [0, 0, 1, 0]])
ket00 = np.array([1.0, 0.0, 0.0, 0.0])

bell = CNOT @ np.kron(H, I2) @ ket00
labels = ['00', '01', '10', '11']
for lab, a in zip(labels, bell):
    print(f'{lab}: amplitude {round(a, 4) + 0.0:+.4f},',
          f'probability {a ** 2:.2f}')

probs = np.abs(bell) ** 2
shots = rng.choice(4, size=1000, p=probs / probs.sum())
counts = {lab: int(np.sum(shots == k)) for k, lab in enumerate(labels)}
print('1000 shots:', counts)
a, b = np.array([1.0, 0.0]), H @ np.array([1.0, 0.0])
print('product |0> and H|0>:', np.round(np.kron(a, b), 4).tolist())`,
            output: `00: amplitude +0.7071, probability 0.50
01: amplitude +0.0000, probability 0.00
10: amplitude +0.0000, probability 0.00
11: amplitude +0.7071, probability 0.50
1000 shots: {'00': 507, '01': 0, '10': 0, '11': 493}
product |0> and H|0>: [0.7071, 0.7071, 0.0, 0.0]`,
            explain: [
              "`np.kron(H, I2)` is the 4 × 4 matrix H ⊗ I, which applies H to the first qubit and leaves the second alone. The circuit is read from right to left: first H ⊗ I, then CNOT.",
              "The state has amplitude 1/√2 ≈ 0.7071 on 00 and 11 and 0 on 01 and 10, as in the worked example. In 1000 simulated shots only 00 and 11 appear, in roughly equal numbers.",
              "For contrast, the last line builds a product state with `np.kron`: (1, 0) ⊗ (1/√2, 1/√2) has non-zero amplitudes on 00 and 01 only, and each qubit can be described on its own."
            ]
          },
          { t: 'p', text: "Entanglement does not let anyone send messages faster than light: each person holding one qubit of a Bell pair sees only random 0s and 1s, and the agreement shows up only when the results are compared by ordinary means. It is still a real resource. Protocols for sharing secret keys (the lesson on symmetric cryptography explains why keys must be shared securely) and quantum teleportation of states both use entangled pairs." },
          { t: 'p', text: "Here is where both the power and the difficulty come from. n classical bits hold one of 2ⁿ values at a time. The state of n qubits is a vector of 2ⁿ amplitudes, built by repeated tensor products, and a gate on even one qubit changes all of them. Our simulator stores every amplitude, at 16 bytes per complex number, so its memory doubles with each extra qubit." },
          {
            t: 'table',
            caption: "Memory needed to store the state of n qubits (16 bytes per amplitude)",
            head: ["qubits n", "amplitudes 2ⁿ", "memory"],
            rows: [
              ["1", "2", "32 bytes"],
              ["10", "1,024", "about 16 kB"],
              ["20", "1,048,576", "about 17 MB"],
              ["30", "1.07 × 10⁹", "about 17 GB"],
              ["40", "1.10 × 10¹²", "about 18 TB"],
              ["50", "1.13 × 10¹⁵", "about 18 PB (18 million GB)"]
            ]
          },
          { t: 'p', text: "But measurement only ever returns n bits, chosen at random. You cannot read out the 2ⁿ amplitudes, so a quantum computer is not simply 2ⁿ classical computers working side by side. A quantum algorithm must use interference to make the useful answer likely before it measures, and that is only possible for problems with special structure. The smallest example is **Grover’s search** (1996). One of N items is marked, and the only way to find it is to test items one at a time. Classically you need about N/2 tests on average. Grover’s method starts from the equal superposition of all N items, flips the sign of the marked item’s amplitude (the **oracle** step), then reflects every amplitude about their average (the **diffusion** step), and repeats." },
          {
            t: 'code',
            title: "Grover’s search on four items",
            code: `import numpy as np

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
HH = np.kron(H, H)
s = HH @ np.array([1.0, 0.0, 0.0, 0.0])   # equal superposition
marked = 3                                # the item |11>

oracle = np.eye(4)
oracle[marked, marked] = -1               # flip the marked sign
diffusion = 2 * np.outer(s, s) - np.eye(4)

def fmt(v):
    return ', '.join(f'{round(a, 3) + 0.0:+.3f}' for a in v)

print('start:      ', fmt(s))
tagged = oracle @ s
print('oracle:     ', fmt(tagged))
final = diffusion @ tagged
print('diffusion:  ', fmt(final))
print('probabilities:', ', '.join(f'{p:.3f}' for p in final ** 2))`,
            output: `start:       +0.500, +0.500, +0.500, +0.500
oracle:      +0.500, +0.500, +0.500, -0.500
diffusion:   +0.000, +0.000, +0.000, +1.000
probabilities: 0.000, 0.000, 0.000, 1.000`,
            explain: [
              "For two qubits, H ⊗ H turns |00⟩ into the equal superposition s = (1/2, 1/2, 1/2, 1/2), so each of the 4 items has amplitude 1/2.",
              "The oracle is the identity with −1 at the marked position: it tags the answer with a sign, which a measurement alone could not see.",
              "`2 * np.outer(s, s) - np.eye(4)` reflects in the direction s, sending each amplitude a to 2 × (mean) − a. The mean of the tagged amplitudes is 1/4, so the unmarked 1/2s become 0 and the marked −1/2 becomes 1: one round finds the item with certainty.",
              "For N items Grover needs about (π/4)√N rounds instead of about N/2 tests: 10⁶ items need about 785 rounds rather than 500,000 tests. That is a square-root speed-up, not an exponential one."
            ]
          },
          { t: 'p', text: "So what might quantum computers do well? The clearest case is **Shor’s algorithm** (1994), which factors whole numbers in polynomial time. Factoring is exactly the hard problem behind RSA (the lesson on public-key cryptography), and Shor’s method also breaks Diffie–Hellman, so a large, reliable quantum computer would make today’s public-key cryptography insecure. That is why new **post-quantum** public-key methods, built on problems believed to be hard even for quantum computers, are being standardised and adopted now, well before such machines exist. The second natural use, suggested by Richard Feynman in 1982, is simulating molecules and materials, which are quantum systems themselves: exactly the problem that needs 2ⁿ numbers on an ordinary computer." },
          { t: 'p', text: "What can they not do? They are not faster at everything: for editing a document, sorting a list or showing a web page they offer nothing. Grover’s square-root speed-up is provably the best possible for unstructured search, and nobody knows how to solve NP-complete problems such as the travelling salesperson in polynomial time on a quantum computer; most researchers believe it is impossible. And qubits are fragile: tiny disturbances from their surroundings (**decoherence**) spoil the amplitudes, so practical machines need **quantum error correction**, which spreads one reliable \"logical\" qubit across many physical ones, a quantum cousin of the Hamming codes in the lesson on error detection. Today’s machines are still small and noisy, and how soon they will be large enough to run Shor’s algorithm on real key sizes is an open engineering question." },
          { t: 'note', text: "One more surprise: there is no quantum copying machine. The **no-cloning theorem** says that no gate turns (unknown state) ⊗ |0⟩ into (unknown state) ⊗ (the same state) for every state. Copying would send (α, β) to amplitudes containing α², αβ and β², which is not a linear map, while every gate is linear. Classical bits can be copied freely; quantum states cannot. This complicates error correction, and it is also why an eavesdropper cannot secretly copy qubits sent in a quantum key-sharing protocol." }
        ],
        practice: [
          {
            q: "Check that (3/5, 4i/5) is a valid qubit state and find its measurement probabilities. Then apply Z: do the probabilities change?",
            a: "|3/5|² + |4i/5|² = 9/25 + 16/25 = 1, using |i| = 1, so it is a unit vector. P(0) = 9/25 = 0.36 and P(1) = 16/25 = 0.64. Z gives (3/5, −4i/5), and |−4i/5|² = 16/25, so the probabilities are unchanged. Z only changes a sign (a **phase**), which becomes visible only after further gates such as H."
          },
          {
            q: "Multiply out HZH and show that it equals X. What does this say about the relationship between the phase flip Z and the bit flip X?",
            a: "HZ = (1/√2)[(1, 1), (1, −1)] × [(1, 0), (0, −1)] = (1/√2)[(1, −1), (1, 1)] (rows). Then HZH = (1/2)[(1, −1), (1, 1)] × [(1, 1), (1, −1)] = (1/2)[(1 − 1, 1 + 1), (1 + 1, 1 − 1)] = [(0, 1), (1, 0)] = X. So a bit flip is a phase flip seen through Hadamards: H changes between the basis |0⟩, |1⟩ and the basis (|0⟩ ± |1⟩)/√2, and in the second basis Z acts as X does in the first."
          },
          {
            q: "Compute (H ⊗ H)|00⟩ and explain why it is a product state. Then prove that (|01⟩ + |10⟩)/√2 is entangled.",
            a: "(H ⊗ H)|00⟩ = (H|0⟩) ⊗ (H|0⟩) = (1/√2, 1/√2) ⊗ (1/√2, 1/√2) = (1/2, 1/2, 1/2, 1/2): a product state by construction, giving each of 00, 01, 10, 11 with probability 1/4. For (0, 1/√2, 1/√2, 0): if it were u ⊗ v, then u₀v₁ = 1/√2 and u₁v₀ = 1/√2, so u₀, v₁, u₁ and v₀ are all non-zero. Then u₀v₀ ≠ 0, but the amplitude of |00⟩ is 0. Contradiction, so the state is entangled."
          },
          {
            q: "How many bytes does a simulator need to store the state of 35 qubits, at 16 bytes per amplitude? Using this method, how many qubits at most can a computer with 16 GB (16 × 10⁹ bytes) of memory simulate?",
            a: "2³⁵ = 34,359,738,368 amplitudes × 16 bytes = 549,755,813,888 bytes, about 550 GB. For 16 GB we need 16 × 2ⁿ ≤ 16 × 10⁹, so 2ⁿ ≤ 10⁹. Since 2²⁹ ≈ 5.4 × 10⁸ and 2³⁰ ≈ 1.07 × 10⁹, the answer is 29 qubits (using about 8.6 GB); each extra qubit doubles the memory."
          }
        ],
        exercises: [
          {
            task: "Build X, Z and H as numpy arrays. Use `np.allclose` to check that HZH equals X and print `HZH equals X: True`. Then compute the state H X |0⟩ and print its amplitudes and probabilities exactly as `amplitudes: +0.7071, -0.7071` and `probabilities: 0.50, 0.50`.",
            starter: `import numpy as np

ket0 = np.array([1.0, 0.0])
X = np.array([[0, 1], [1, 0]])
Z = np.eye(2)          # fix: the phase flip
H = np.eye(2)          # fix: the Hadamard gate

print('HZH equals X:', np.allclose(H @ Z @ H, X))
psi = ket0             # fix: apply X, then H`,
            hint: "`Z = np.array([[1, 0], [0, -1]])` and `H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)`. The gate applied first is written on the right: `psi = H @ X @ ket0`. Format each amplitude with `f'{a:+.4f}'` and each probability with `f'{a ** 2:.2f}'`.",
            solution: `import numpy as np

ket0 = np.array([1.0, 0.0])
X = np.array([[0, 1], [1, 0]])
Z = np.array([[1, 0], [0, -1]])
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)

print('HZH equals X:', np.allclose(H @ Z @ H, X))
psi = H @ X @ ket0
print('amplitudes:', ', '.join(f'{a:+.4f}' for a in psi))
print('probabilities:', ', '.join(f'{a ** 2:.2f}' for a in psi))`,
            output: `HZH equals X: True
amplitudes: +0.7071, -0.7071
probabilities: 0.50, 0.50`
          },
          {
            task: "Make the Bell state (|01⟩ + |10⟩)/√2: start from |00⟩, apply X to the second qubit (the matrix I ⊗ X), then H to the first qubit (H ⊗ I), then CNOT. Print the probability of each outcome on its own line as `00: 0.00`, `01: 0.50`, `10: 0.50`, `11: 0.00`.",
            starter: `import numpy as np

I2 = np.eye(2)
X = np.array([[0, 1], [1, 0]])
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
CNOT = np.array([[1, 0, 0, 0], [0, 1, 0, 0],
                 [0, 0, 0, 1], [0, 0, 1, 0]])
ket00 = np.array([1.0, 0.0, 0.0, 0.0])

state = ket00          # apply the three gates in order
for lab, a in zip(['00', '01', '10', '11'], state):
    print(f'{lab}: {a ** 2:.2f}')`,
            hint: "Build the 4 × 4 gates with `np.kron(I2, X)` and `np.kron(H, I2)`. The first gate goes on the right: `CNOT @ np.kron(H, I2) @ np.kron(I2, X) @ ket00`.",
            solution: `import numpy as np

I2 = np.eye(2)
X = np.array([[0, 1], [1, 0]])
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
CNOT = np.array([[1, 0, 0, 0], [0, 1, 0, 0],
                 [0, 0, 0, 1], [0, 0, 1, 0]])
ket00 = np.array([1.0, 0.0, 0.0, 0.0])

state = CNOT @ np.kron(H, I2) @ np.kron(I2, X) @ ket00
for lab, a in zip(['00', '01', '10', '11'], state):
    print(f'{lab}: {a ** 2:.2f}')`,
            output: `00: 0.00
01: 0.50
10: 0.50
11: 0.00`
          },
          {
            task: "Run Grover’s search on four items with the marked item 2 (the state |10⟩). Print the probabilities after one round as `after 1 round: 0.00, 0.00, 1.00, 0.00`, then apply a second round (oracle, then diffusion again) and print `after 2 rounds: P(marked) = 0.25`. Too many rounds overshoot the answer.",
            starter: `import numpy as np

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
s = np.kron(H, H) @ np.array([1.0, 0.0, 0.0, 0.0])
marked = 2

oracle = np.eye(4)     # fix: -1 at the marked position
diffusion = 2 * np.outer(s, s) - np.eye(4)

state = s              # fix: one round is diffusion @ oracle @ state
probs = state ** 2
print('after 1 round:', ', '.join(f'{p:.2f}' for p in probs))`,
            hint: "Set `oracle[marked, marked] = -1`. One round is `state = diffusion @ (oracle @ state)`; do it once, print, then do it again and print `state[marked] ** 2`.",
            solution: `import numpy as np

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
s = np.kron(H, H) @ np.array([1.0, 0.0, 0.0, 0.0])
marked = 2

oracle = np.eye(4)
oracle[marked, marked] = -1
diffusion = 2 * np.outer(s, s) - np.eye(4)

state = diffusion @ (oracle @ s)
probs = state ** 2
print('after 1 round:', ', '.join(f'{p:.2f}' for p in probs))
state = diffusion @ (oracle @ state)
print(f'after 2 rounds: P(marked) = {state[marked] ** 2:.2f}')`,
            output: `after 1 round: 0.00, 0.00, 1.00, 0.00
after 2 rounds: P(marked) = 0.25`
          }
        ]
      }
    ]
  }
];
