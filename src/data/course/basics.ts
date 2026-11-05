import type { CourseUnit } from './types';

// Units 1–5: first steps. print("Hello World!"), variables, decisions, loops and functions.
export const UNITS_A: CourseUnit[] = [
  // ───────────────────────── Unit 1 ─────────────────────────
  {
    id: 'getting-started',
    title: 'Getting started',
    level: 'basics',
    summary: 'Write your first program, use Python as a calculator, and learn to read error messages.',
    lessons: [
      {
        id: 'hello-world',
        title: 'Hello World!',
        summary: 'Write and run your very first program, and make Python print anything you like.',
        blocks: [
          {
            t: 'p',
            text: 'A **program** is a list of instructions for a computer. **Python** is a language for writing those instructions, and it is one of the most popular in the world: scientists, engineers and game designers all use it. Python instructions look a lot like English, so you can often read them out loud and guess what they do. By tradition, the very first program anyone writes in a new language makes the computer say hello to the world. Press **Run** under the code below and watch what appears.'
          },
          {
            t: 'code',
            title: 'Your first program',
            code: `print("Hello World!")`,
            output: `Hello World!`,
            explain: [
              '`print` is an instruction that tells Python to show something on the screen. The round brackets `( )` hold whatever you want shown.',
              'The quotation marks tell Python that `Hello World!` is a piece of text, not an instruction. Programmers call a piece of text a **string**, because it is a string of letters joined together.',
              'The quotation marks themselves are not printed, only what is between them.'
            ]
          },
          {
            t: 'p',
            text: 'You are allowed to change the code. Click into it, change `World` to your own name, and press Run again. You have just edited a program! Nothing you type here can harm the computer, so experiment freely: if something goes wrong, you can always change it back. A program can have as many lines as you like, and Python follows them in order.'
          },
          {
            t: 'code',
            title: 'Several lines',
            code: `print("Hello World!")
print("My name is Python.")
print("I can count: 1, 2, 3")
print()
print("That empty line was on purpose.")`,
            output: `Hello World!
My name is Python.
I can count: 1, 2, 3

That empty line was on purpose.`,
            explain: [
              'Python runs a program from top to bottom, one line at a time, so the lines appear in the same order as the code.',
              'Each `print` starts a new line. An empty `print()` prints a blank line, which is handy for spacing things out.',
              '`I can count: 1, 2, 3` is all inside the quotation marks, so Python treats the digits as text and prints them exactly as written.'
            ]
          },
          {
            t: 'p',
            text: '`print` can show numbers as well as text. Numbers do not need quotation marks, and if you give Python a sum, it works out the answer before printing it. You can also give `print` several things at once, separated by commas, and it prints them in order with a space between each one.'
          },
          {
            t: 'code',
            title: 'Text, numbers and sums',
            code: `print(7)
print(7 + 5)
print("7 + 5")
print("7 + 5 =", 7 + 5)
print("I am", 10, "years old")`,
            output: `7
12
7 + 5
7 + 5 = 12
I am 10 years old`,
            explain: [
              '`print(7 + 5)` has no quotation marks, so Python treats `7 + 5` as a sum and prints the answer, 12.',
              '`print("7 + 5")` has quotation marks, so it is text, and Python prints it exactly as typed without working anything out.',
              'The last two lines give `print` two or three things separated by commas. Mixing text and numbers like this is how you label your answers, so that anyone reading the output knows what each number means.'
            ]
          },
          {
            t: 'note',
            text: 'Python is fussy about spelling and punctuation. `print` must be all lower case, every opening bracket needs a closing bracket, and every opening quotation mark needs a closing one. You can use double quotes `"Hi"` or single quotes `\'Hi\'`, as long as both ends match. One more thing: a line that starts with `#` is a **comment**, a note for humans that Python skips. The exercises use comments to tell you what to do.'
          }
        ],
        exercises: [
          {
            task: 'Write a program that prints two lines: first `Hello, Bedrock!` and then `I am learning Python.`',
            starter: `# Write your two print lines below
print("Hello")`,
            hint: 'You need two `print` lines, one for each line of output. Check the comma, the full stop and the capital letters.',
            solution: `print("Hello, Bedrock!")
print("I am learning Python.")`,
            output: `Hello, Bedrock!
I am learning Python.`
          },
          {
            task: 'Print a triangle of stars five lines tall. The first line is `*`, the second is `**`, and each line has one more star than the line above, down to `*****`.',
            starter: `print("*")
print("**")`,
            hint: 'Each line of the picture is its own `print`, with the stars inside quotation marks.',
            solution: `print("*")
print("**")
print("***")
print("****")
print("*****")`,
            output: `*
**
***
****
*****`
          },
          {
            task: 'Use a single `print` with a comma to show `10 + 15 = 25`, letting Python work out the 25 for itself.',
            starter: `print("10 + 15 =")`,
            hint: 'Put the text in quotation marks, then a comma, then the sum without quotation marks.',
            solution: `print("10 + 15 =", 10 + 15)`,
            output: `10 + 15 = 25`
          }
        ]
      },
      {
        id: 'python-calculator',
        title: 'Python as a calculator',
        summary: 'Add, subtract, multiply, divide and raise to powers, and see how Python decides which part of a sum to do first.',
        blocks: [
          {
            t: 'p',
            text: 'Computers were first built to do sums, and Python makes a superb calculator. The symbols are mostly the ones you know, with two changes: multiplication is a star `*`, because there is no × key on most keyboards, and division is a forward slash `/`.'
          },
          {
            t: 'code',
            title: 'The four operations',
            code: `print(8 + 4)
print(8 - 4)
print(8 * 4)
print(8 / 4)
print(7 / 2)
print(2 - 9)`,
            output: `12
4
32
2.0
3.5
-7`,
            explain: [
              'Adding, subtracting and multiplying whole numbers gives whole numbers, just as on paper.',
              'Dividing with `/` always gives a decimal answer, even when it comes out whole: `8 / 4` prints `2.0`. Python calls numbers with a decimal point **floats** and whole numbers **integers**. You will meet both properly in unit 2.',
              '`2 - 9` gives −7. Python handles negative numbers without any fuss (look up **Negative numbers** in the Learn tab if they are new to you).'
            ]
          },
          {
            t: 'p',
            text: 'Sometimes you want a whole-number answer and a remainder, the way you first learned to divide. Share 17 marbles between 5 friends: each friend gets 3, and 2 are left over. Python has a symbol for each half of that answer. It also has a symbol for powers.'
          },
          {
            t: 'code',
            title: 'Whole-number division, remainders and powers',
            code: `print(17 // 5)
print(17 % 5)
print("Each friend gets", 17 // 5, "marbles")
print("Left over:", 17 % 5)
print(2 ** 3)
print(10 ** 6)`,
            output: `3
2
Each friend gets 3 marbles
Left over: 2
8
1000000`,
            explain: [
              '`//` is **whole-number division**: it divides and then rounds down to a whole number, so `17 // 5` is 3 (17 ÷ 5 is 3.4).',
              '`%` gives the **remainder**, what is left after taking out as many fives as possible, so `17 % 5` is 2. Check: 5 × 3 + 2 = 17.',
              '`**` means "to the power of": `2 ** 3` is 2 × 2 × 2 = 8, and `10 ** 6` is a million. Powers are covered in **Laws of indices** in the Learn tab.'
            ]
          },
          {
            t: 'p',
            text: 'When a sum has several operations, Python follows the same order as maths lessons, often remembered as **BIDMAS**: Brackets first, then Indices (powers), then Division and Multiplication, then Addition and Subtraction. Operations of the same rank, like two subtractions, are worked from left to right. Predict each answer below before you press Run.'
          },
          {
            t: 'code',
            title: 'Order of operations',
            code: `print(2 + 3 * 4)
print((2 + 3) * 4)
print(10 - 4 - 3)
print(10 - (4 - 3))
print(2 * 3 ** 2)`,
            output: `14
20
3
9
18`,
            explain: [
              '`2 + 3 * 4` is 14, not 20: the multiplication happens first, so it is 2 + 12. Put brackets round the part you want done first, and `(2 + 3) * 4` becomes 5 × 4 = 20.',
              '`10 - 4 - 3` is worked left to right: 10 − 4 = 6, then 6 − 3 = 3. The brackets in `10 - (4 - 3)` change it to 10 − 1 = 9.',
              '`2 * 3 ** 2` does the power first: 3² = 9, then 2 × 9 = 18.'
            ]
          },
          {
            t: 'note',
            text: 'If you are ever unsure what Python will do first, add brackets. They never hurt, and they make your sum easier for a human to read. Spaces around the symbols are optional: `2+3` works just as well as `2 + 3`, but the spaces make code easier on the eye.'
          }
        ],
        exercises: [
          {
            task: 'There are 60 seconds in a minute, 60 minutes in an hour and 24 hours in a day. Use one `print` to show `Seconds in a day: 86400`, letting Python do the multiplying.',
            starter: `print("Seconds in a day:", 60)`,
            hint: 'After the comma, multiply the three numbers together using `*`.',
            solution: `print("Seconds in a day:", 60 * 60 * 24)`,
            output: `Seconds in a day: 86400`
          },
          {
            task: 'A film lasts 135 minutes. Use `//` and `%` to print `135 minutes is 2 hours and 15 minutes`.',
            starter: `print("135 minutes is", 135 // 60, "hours")`,
            hint: 'There are 60 minutes in an hour. `135 // 60` gives the whole hours. Which symbol gives the minutes left over?',
            solution: `print("135 minutes is", 135 // 60, "hours and", 135 % 60, "minutes")`,
            output: `135 minutes is 2 hours and 15 minutes`
          },
          {
            task: 'The starter prints 24. Add one pair of brackets, without changing any numbers or symbols, so that it prints `48`.',
            starter: `print(6 + 4 * 5 - 2)`,
            hint: 'To get a bigger answer, something must happen before the multiplication. Which addition could you do first?',
            solution: `print((6 + 4) * 5 - 2)`,
            output: `48`
          }
        ]
      },
      {
        id: 'reading-errors',
        title: 'Reading error messages',
        summary: 'Mistakes are normal: learn what Python’s error messages mean and how to use them to fix your code.',
        blocks: [
          {
            t: 'p',
            text: 'Every programmer, including the best in the world, makes mistakes all the time. When Python cannot follow your instructions, it stops and prints an **error message**. These look alarming at first, but they are Python trying to help: they tell you **what** went wrong and **where**. First, one useful tool. Anything after a `#` is a **comment**, which Python skips completely. Programmers use comments to explain their code, and also to switch a line off for a while without deleting it.'
          },
          {
            t: 'code',
            title: 'Comments',
            code: `# This is a comment. Python ignores it.
print("Line one")
# print("This line is switched off")
print("Line three")  # a comment can go at the end of a line`,
            output: `Line one
Line three`,
            explain: [
              'Line 3 is a whole `print` instruction, but the `#` at the start turns it into a comment, so it never runs. Delete the `#` and run again to switch it back on.',
              'Everything after a `#` is ignored, which is why the note at the end of the last line is not printed.'
            ]
          },
          {
            t: 'p',
            text: 'Now meet the three errors you will see most often. The code below works. For each error described underneath, make the change, press Run, read the message, then put the code back. The **last line** of an error message matters most: it names the kind of error and describes it. Just above it, Python shows the line number and the line of code where it got stuck.'
          },
          {
            t: 'code',
            title: 'Three errors to try',
            code: `print("Hello World!")
print(100 / 4)`,
            output: `Hello World!
25.0`,
            explain: [
              '**SyntaxError.** Delete the closing quotation mark in line 1 and run. Python says `SyntaxError: unterminated string literal`. "Syntax" means the grammar of a language, and a "string literal" is text typed into your code, so this means "your text never ends". Leave out a closing bracket instead and you get `\'(\' was never closed`.',
              '**NameError.** Change the first `print` to `pront` and run. Python says `NameError: name \'pront\' is not defined`, because it does not know that word. It even suggests the word you probably meant: `Did you mean: \'print\'?`',
              '**ZeroDivisionError.** Change the `4` in line 2 to `0`. Python says `ZeroDivisionError: division by zero`, because nobody, not even a computer, can split 100 into zero equal groups. Notice that line 1 still printed: Python ran every line until it reached one it could not do.'
            ]
          },
          {
            t: 'p',
            text: 'There is a sneakier kind of mistake, where Python shows no error at all. The program runs, but the answer is wrong, because the code says something different from what you meant. These are called **bugs**, or logic errors. Python cannot spot them for you, so the only way to catch them is to check your answers.'
          },
          {
            t: 'code',
            title: 'A bug with no error message',
            code: `# The mean of 4 and 6 should be 5
print(4 + 6 / 2)
print((4 + 6) / 2)`,
            output: `7.0
5.0`,
            explain: [
              'The first `print` has a bug. Because division comes before addition, Python works out 6 ÷ 2 = 3 first, then 4 + 3 = 7.',
              'The brackets in the second line make the addition happen first: 10 ÷ 2 = 5, which is the right answer. To find the mean, add the numbers, then divide by how many there are (see **Mean, median and mode** in the Learn tab).'
            ]
          },
          {
            t: 'note',
            text: 'A good habit: before you run a program, guess what it will print. If the output surprises you, either your guess or your code has a mistake, and working out which one is how you learn. When there is an error message, read it slowly, look at the line number, and fix one thing at a time.'
          }
        ],
        exercises: [
          {
            task: 'The starter has a line switched off with `#`, and that line contains two mistakes. Remove the `#`, run it, read the error message, and fix the line so that the program prints `Bugs are normal!`',
            starter: `# pritn("Bugs are normal!"`,
            hint: 'Fix one error at a time. Python reports the missing bracket first; once that is fixed, it tells you about the spelling.',
            solution: `print("Bugs are normal!")`,
            output: `Bugs are normal!`
          },
          {
            task: 'This program should work out how many legs 3 cats and 2 birds have altogether (a cat has 4 legs and a bird has 2), but it has a bug: it prints `Legs: 28`. Fix it so that it prints `Legs: 16`.',
            starter: `print("Legs:", (3 * 4 + 2) * 2)`,
            hint: 'Work out the cats’ legs (3 × 4) and the birds’ legs (2 × 2) separately, then add them. Are the brackets helping or getting in the way?',
            solution: `print("Legs:", 3 * 4 + 2 * 2)`,
            output: `Legs: 16`
          }
        ]
      }
    ]
  },

  // ───────────────────────── Unit 2 ─────────────────────────
  {
    id: 'variables',
    title: 'Variables and types',
    level: 'basics',
    summary: 'Store values in named variables, meet the main kinds of data, show answers neatly, and ask the user questions.',
    lessons: [
      {
        id: 'variables-and-updating',
        title: 'Variables: naming your numbers',
        summary: 'Give values names, use them in calculations, and update them as a program runs.',
        blocks: [
          {
            t: 'p',
            text: 'So far every number has been typed straight into a `print`. Real programs need to remember things: a score, a temperature, the length of a side. A **variable** is a name that Python attaches to a value so that you can use it later. Think of it as a label stuck on a box with the value inside.'
          },
          {
            t: 'code',
            title: 'Storing and using values',
            code: `width = 8
height = 5
area = width * height
print("Width:", width)
print("Height:", height)
print("Area:", area)`,
            output: `Width: 8
Height: 5
Area: 40`,
            explain: [
              '`width = 8` creates a variable called `width` and stores 8 in it. Nothing is printed: storing is silent.',
              'Line 3 works out `width * height` using the stored values, 8 × 5 = 40, and stores the answer in a new variable called `area`. This is the area of a rectangle (see **Area of rectangles and triangles** in the Learn tab).',
              'Change `width` to 12 and run again. Every line that uses `width` now uses 12, so you only had to change one thing.'
            ]
          },
          {
            t: 'p',
            text: 'In maths, `=` says that both sides are equal, like a balance (see **The equals sign as a balance**). In Python, `=` means something different: **work out the right-hand side, then store the answer under the name on the left**. That is why `steps = steps + 250` makes sense in Python, even though it would be nonsense as an equation. It means "take the value of `steps`, add 250, and store the result back in `steps`".'
          },
          {
            t: 'code',
            title: 'Updating a variable',
            code: `steps = 0
print("Start:", steps)
steps = steps + 250
print("After the walk to school:", steps)
steps = steps + 1200
print("After playtime:", steps)
steps += 300
print("After the walk home:", steps)`,
            output: `Start: 0
After the walk to school: 250
After playtime: 1450
After the walk home: 1750`,
            explain: [
              'A variable can change as the program runs: that is why it is called a variable. Each `steps = steps + ...` line reads the old value, adds to it and stores the new total.',
              '`steps += 300` is a shortcut for `steps = steps + 300`. There are matching shortcuts `-=`, `*=` and `/=`.',
              'Python runs from top to bottom, so each `print` shows the value at that moment, not the final one.'
            ]
          },
          {
            t: 'note',
            text: 'Rules for names: use letters, digits and underscores `_`, with no spaces, and do not start with a digit. So `side_length` and `area2` are fine, but `side length` and `2area` are not. Capitals matter: `Area` and `area` are two different variables. Choose names that say what the value means, so that your code reads like a description of the problem.'
          },
          {
            t: 'code',
            title: 'Names that explain a formula',
            code: `length = 4
width = 3
height = 2
volume = length * width * height
surface = 2 * (length * width + length * height + width * height)
print("Volume:", volume)
print("Surface area:", surface)`,
            output: `Volume: 24
Surface area: 52`,
            explain: [
              'With good names you can check the code against the formula straight away: volume = length × width × height = 4 × 3 × 2 = 24.',
              'A cuboid has six faces in three matching pairs. The surface area adds one face from each pair, 12 + 8 + 6 = 26, then doubles it to 52.',
              'Try a cube: make all three measurements 5. The volume should be 125 and the surface area 150.'
            ]
          }
        ],
        exercises: [
          {
            task: 'A rectangle has `length = 7` and `width = 3`. Make variables called `perimeter` and `area`, then print `Perimeter: 20` and `Area: 21` on two lines.',
            starter: `length = 7
width = 3
# make perimeter and area here, then print them`,
            hint: 'The perimeter is the distance all the way round: two lengths and two widths, so `2 * (length + width)`.',
            solution: `length = 7
width = 3
perimeter = 2 * (length + width)
area = length * width
print("Perimeter:", perimeter)
print("Area:", area)`,
            output: `Perimeter: 20
Area: 21`
          },
          {
            task: 'A sunflower is 12 cm tall and grows 3 cm every week. Start with `height = 12`, then use `+=` three times, printing after each one, to show `Week 1: 15`, `Week 2: 18` and `Week 3: 21` on separate lines.',
            starter: `height = 12
height += 3
print("Week 1:", height)`,
            hint: 'Repeat the pair of lines: add 3, then print with the right week number.',
            solution: `height = 12
height += 3
print("Week 1:", height)
height += 3
print("Week 2:", height)
height += 3
print("Week 3:", height)`,
            output: `Week 1: 15
Week 2: 18
Week 3: 21`
          }
        ]
      },
      {
        id: 'types-and-conversions',
        title: 'Integers, floats and strings',
        summary: 'Meet the three basic kinds of value, see why they behave differently, and convert one into another.',
        blocks: [
          {
            t: 'p',
            text: 'Every value in Python has a **type**, which decides what you can do with it. The three you will use most are **integers** (`int`), whole numbers such as 7 or −40; **floats** (`float`), numbers with a decimal point such as 2.5 or 7.0; and **strings** (`str`), text in quotation marks. The `type` function tells you which is which.'
          },
          {
            t: 'code',
            title: 'Asking for the type',
            code: `print(type(7))
print(type(7.0))
print(type("7"))
print(type(10 / 2))
print(type(10 // 2))`,
            output: `<class 'int'>
<class 'float'>
<class 'str'>
<class 'float'>
<class 'int'>`,
            explain: [
              '`7`, `7.0` and `"7"` look alike to us but are three different things to Python: a whole number, a decimal number, and a piece of text that happens to contain the digit 7.',
              'Ordinary division `/` always gives a float, even for 10 ÷ 2. Whole-number division `//` of two integers gives an integer.',
              '"class" is Python’s word for a type. You can ignore it for now.'
            ]
          },
          {
            t: 'p',
            text: 'Types matter because the same symbol can mean different things. With numbers, `+` adds. With strings, `+` **joins** them end to end, and `*` repeats a string. Python refuses to add a string to a number, because it cannot guess whether you meant joining or adding.'
          },
          {
            t: 'code',
            title: 'Strings behave differently',
            code: `print(5 + 3)
print("5" + "3")
print("ha" * 3)
print("=" * 20)
print("Bed" + "rock")
print(len("Bedrock"))`,
            output: `8
53
hahaha
====================
Bedrock
7`,
            explain: [
              '`5 + 3` adds two integers to give 8, but `"5" + "3"` joins two strings to give the text `53`.',
              'A string times a whole number repeats it, which is a quick way to draw a line of `=` signs.',
              '`len` gives the **length** of a string, the number of characters in it: `Bedrock` has 7 letters.',
              'Try `print("5" + 3)`. You get `TypeError: can only concatenate str (not "int") to str`. "Concatenate" is a long word for joining.'
            ]
          },
          {
            t: 'p',
            text: 'You can convert between types. `int()` turns a string of digits, or a float, into an integer; `float()` turns a value into a float; and `str()` turns anything into a string. Converting a float with `int()` simply chops off everything after the decimal point, which is not the same as rounding. For rounding, use `round()`.'
          },
          {
            t: 'code',
            title: 'Converting',
            code: `print(int("42") + 8)
print(float("2.5") * 2)
print(str(42) + "!")
print(int(3.9))
print(round(3.9))
print(round(3.14159, 2))`,
            output: `50
5.0
42!
3
4
3.14`,
            explain: [
              '`int("42")` turns the text `42` into the number 42, so it can be added to 8. This matters in the next lesson, where everything the user types arrives as a string.',
              '`int(3.9)` gives 3 because it throws away the decimal part. `round(3.9)` gives 4, the nearest whole number.',
              '`round(3.14159, 2)` rounds to 2 decimal places: the second number says how many places to keep.'
            ]
          },
          {
            t: 'note',
            text: 'Converting only works when it makes sense. `int("12")` is fine, but `int("twelve")` and `int("2.5")` both stop with a `ValueError`, because neither string is written as a whole number. To turn `"2.5"` into an integer, convert it to a float first: `int(float("2.5"))` gives 2.'
          }
        ],
        exercises: [
          {
            task: 'Two lengths have been stored as strings, `a = "12"` and `b = "30"`. The starter prints `Total length: 1230`, which is wrong. Fix it so that it prints `Total length: 42`.',
            starter: `a = "12"
b = "30"
print("Total length:", a + b)`,
            hint: 'Right now `a + b` joins two strings. Turn each one into a number with `int()` before adding.',
            solution: `a = "12"
b = "30"
print("Total length:", int(a) + int(b))`,
            output: `Total length: 42`
          },
          {
            task: 'A rope is 7.8 metres long. Store `rope = 7.8`, then print three lines: `Chopped: 7` (using `int`), `Rounded: 8` (using `round`) and `Doubled: 15.6`.',
            starter: `rope = 7.8
print("Chopped:", rope)`,
            hint: 'Use `int(rope)`, `round(rope)` and `rope * 2`, each after a comma in its own `print`.',
            solution: `rope = 7.8
print("Chopped:", int(rope))
print("Rounded:", round(rope))
print("Doubled:", rope * 2)`,
            output: `Chopped: 7
Rounded: 8
Doubled: 15.6`
          },
          {
            task: 'Use string repetition to print a row of 12 stars, then the word `Bedrock`, then another row of 12 stars, on three lines.',
            starter: `print("*")`,
            hint: '`"*" * 12` makes a string of 12 stars.',
            solution: `print("*" * 12)
print("Bedrock")
print("*" * 12)`,
            output: `************
Bedrock
************`
          }
        ]
      },
      {
        id: 'f-strings-and-input',
        title: 'f-strings and input',
        summary: 'Build neat sentences with f-strings, choose how many decimal places to show, and write programs that ask questions.',
        blocks: [
          {
            t: 'p',
            text: 'Printing with commas works, but it always puts a space between items, and long chains of commas are hard to read. An **f-string** is a neater way to mix text and values. Put the letter `f` just before the opening quotation mark, and anything inside curly brackets `{ }` is worked out and dropped into the text.'
          },
          {
            t: 'code',
            title: 'Your first f-strings',
            code: `name = "Ada"
age = 10
print(f"{name} is {age} years old.")
print(f"Next year {name} will be {age + 1}.")
print(f"{age} squared is {age ** 2}.")`,
            output: `Ada is 10 years old.
Next year Ada will be 11.
10 squared is 100.`,
            explain: [
              'The `f` in front makes a formatted string. `{name}` is replaced by the value of `name`, and `{age}` by the value of `age`.',
              'Any calculation can go inside the curly brackets, such as `{age + 1}`. Python works it out first, then puts the answer into the text.',
              'Notice that each full stop sits right after the number, with no gap. With commas, `print("...", age, ".")` would put a space before it.'
            ]
          },
          {
            t: 'p',
            text: 'Floats often have far more decimal places than you want. Inside the curly brackets, after the value, a colon and a **format** such as `.2f` mean "show this as a float with 2 decimal places". The number itself is not changed, only the way it is shown. Here is the speed of a sprinter who runs 100 metres in 9.58 seconds, worked out as distance ÷ time.'
          },
          {
            t: 'code',
            title: 'Choosing decimal places',
            code: `distance = 100
seconds = 9.58
speed = distance / seconds
print(speed)
print(f"Speed: {speed:.2f} m/s")
print(f"Speed: {speed:.1f} m/s")
print(f"One third is about {1 / 3:.4f}")`,
            output: `10.438413361169102
Speed: 10.44 m/s
Speed: 10.4 m/s
One third is about 0.3333`,
            explain: [
              'Plain `print(speed)` shows every decimal place Python has, far too many to be useful.',
              '`{speed:.2f}` rounds to 2 decimal places for display, so 10.438… is shown as 10.44. Change it to `.1f` or `.3f` to see the difference.',
              'The format works on calculations too: `{1 / 3:.4f}` shows one third to 4 decimal places.'
            ]
          },
          {
            t: 'p',
            text: 'Programs become far more fun when they can ask questions. `input()` waits for the user to type a line, then gives back what they typed. In Bedrock you type your answers into the **Input** box before pressing Run, one answer per line. Python shows each question followed by the answer it read, like a conversation. Everything `input()` gives back is a **string**, even if the user types digits, so to do maths with it, convert it with `int()` or `float()` straight away.'
          },
          {
            t: 'code',
            title: 'Asking a question',
            code: `name = input("What is your name? ")
print(f"Hello, {name}! Welcome to Python.")`,
            stdin: 'Sam\n',
            output: `What is your name? Sam
Hello, Sam! Welcome to Python.`,
            explain: [
              'The text inside `input( )` is the question, called a **prompt**. The space at its end stops the answer touching the question mark.',
              'Whatever the user typed is stored in `name` as a string. Change `Sam` in the Input box to your own name and run again.'
            ]
          },
          {
            t: 'code',
            title: 'Asking for numbers',
            code: `length = float(input("Length in cm? "))
width = float(input("Width in cm? "))
area = length * width
print(f"The area is {area:.1f} square centimetres.")`,
            stdin: '12\n7\n',
            output: `Length in cm? 12
Width in cm? 7
The area is 84.0 square centimetres.`,
            explain: [
              '`input(...)` gives back a string such as `"12"`, and the `float(...)` wrapped round it turns that into the number 12.0. Wrapping one function round another like this is very common.',
              'Each `input()` reads the next line of the Input box, so the first line is the length and the second is the width.',
              'Using `float` rather than `int` means decimals such as 2.5 work too. Try it.'
            ]
          }
        ],
        exercises: [
          {
            task: 'The Input box contains 7. Read it with `input("Number? ")`, convert it to an integer, and print `7 squared is 49 and cubed is 343` using an f-string. The output starts with the line `Number? 7`, which Python shows when it reads the input.',
            stdin: '7\n',
            starter: `n = input("Number? ")
print(n)`,
            hint: 'Wrap `input(...)` in `int(...)`, then use `**` inside the curly brackets of an f-string.',
            solution: `n = int(input("Number? "))
print(f"{n} squared is {n ** 2} and cubed is {n ** 3}")`,
            output: `Number? 7
7 squared is 49 and cubed is 343`
          },
          {
            task: 'A circle’s circumference is π × diameter, and π is about 3.14159. The Input box contains 2.5. Read it with `input("Diameter? ")`, then print `Circumference: 7.85`, showing exactly 2 decimal places.',
            stdin: '2.5\n',
            starter: `d = input("Diameter? ")
print(f"Circumference: {d}")`,
            hint: 'Convert with `float(...)`, multiply by 3.14159 inside the curly brackets, and add `:.2f` before the closing bracket.',
            solution: `d = float(input("Diameter? "))
print(f"Circumference: {3.14159 * d:.2f}")`,
            output: `Diameter? 2.5
Circumference: 7.85`
          },
          {
            task: 'The Input box contains 200. Read it with `input("Minutes? ")`, then use `//` and `%` to print `200 minutes is 3 h 20 min`.',
            stdin: '200\n',
            starter: `m = int(input("Minutes? "))
print(f"{m} minutes")`,
            hint: 'There are 60 minutes in an hour: `m // 60` is the whole hours and `m % 60` is the minutes left over.',
            solution: `m = int(input("Minutes? "))
print(f"{m} minutes is {m // 60} h {m % 60} min")`,
            output: `Minutes? 200
200 minutes is 3 h 20 min`
          }
        ]
      }
    ]
  },

  // ───────────────────────── Unit 3 ─────────────────────────
  {
    id: 'decisions',
    title: 'Making decisions',
    level: 'basics',
    summary: 'Compare values, choose what to do with if, elif and else, combine conditions, and compare decimals safely.',
    lessons: [
      {
        id: 'comparisons-and-if',
        title: 'True, False and if',
        summary: 'Ask Python yes-or-no questions with comparisons, and use if and else to run code only when something is true.',
        blocks: [
          {
            t: 'p',
            text: 'Programs often need to choose. Is the number even? Is the water freezing? Has the player reached the finish? Every choice starts with a **comparison**, a question whose answer is either `True` or `False`. These two values have their own type, called `bool`, short for **Boolean**, after the mathematician George Boole, who worked out the rules of true-or-false logic.'
          },
          {
            t: 'code',
            title: 'Comparisons',
            code: `print(5 > 3)
print(5 < 3)
print(4 == 4)
print(4 != 4)
print(7 >= 7)
print(10 % 2 == 0)`,
            output: `True
False
True
False
True
True`,
            explain: [
              '`>` and `<` mean greater than and less than. `>=` means greater than or equal to (≥) and `<=` means less than or equal to (≤).',
              '`==` asks "are these equal?" and `!=` asks "are these different?". The double equals is not a typo: a single `=` stores a value, while `==` compares two values.',
              '`10 % 2 == 0` asks whether the remainder after dividing by 2 is zero, which is exactly the test for an even number.'
            ]
          },
          {
            t: 'p',
            text: 'An `if` statement runs some code only when a condition is `True`. The `if` line ends with a colon, and the lines that belong to it are **indented**: pushed in by 4 spaces. Indentation is how Python knows which lines are inside the `if` and which come after it.'
          },
          {
            t: 'code',
            title: 'if',
            code: `temperature = -3
if temperature < 0:
    print("Below freezing: watch out for ice!")
    print("Wear gloves.")
print(f"The temperature is {temperature} degrees.")`,
            output: `Below freezing: watch out for ice!
Wear gloves.
The temperature is -3 degrees.`,
            explain: [
              'The condition `temperature < 0` is `True` for −3, so both indented lines run.',
              'The last line is not indented, so it is not part of the `if`: it always runs.',
              'Change `temperature` to 12 and run again. The condition is now `False`, the indented lines are skipped, and only the last line prints.'
            ]
          },
          {
            t: 'p',
            text: 'Often you want one thing to happen if the condition is true and something else if it is not. That is what `else` is for. Exactly one of the two indented blocks runs, never both and never neither.'
          },
          {
            t: 'code',
            title: 'if and else',
            code: `n = 17
if n % 2 == 0:
    print(f"{n} is even")
else:
    print(f"{n} is odd")`,
            output: `17 is odd`,
            explain: [
              'For 17, `n % 2` is 1, so `n % 2 == 0` is `False` and Python jumps to the `else` block.',
              '`else` has no condition of its own: it catches every case the `if` did not. It needs its own colon and its own indented block.',
              'Try `n = 0` and `n = -4`. Zero and negative even numbers leave no remainder either, so they count as even.'
            ]
          },
          {
            t: 'note',
            text: 'Indent with 4 spaces and be consistent. If you forget to indent the line after an `if`, Python stops with `IndentationError: expected an indented block`. If one line in a block is pushed in further than the others, you get an `IndentationError` too.'
          }
        ],
        exercises: [
          {
            task: 'The Input box contains 42. Read it with `input("Number? ")`, convert it to an integer, and print `42 is even` or `42 is odd` as appropriate. (Change the Input box to 9 to test the other case.)',
            stdin: '42\n',
            starter: `n = int(input("Number? "))
# decide whether n is even or odd`,
            hint: 'Use `if n % 2 == 0:` with an indented `print`, then `else:` with another.',
            solution: `n = int(input("Number? "))
if n % 2 == 0:
    print(f"{n} is even")
else:
    print(f"{n} is odd")`,
            output: `Number? 42
42 is even`
          },
          {
            task: 'A lift can carry at most 8 people. With `people = 11`, print `Too many: 3 must wait` if there are more than 8 people (working out the 3 in your code), and otherwise print `Everyone fits`.',
            starter: `people = 11
# your if and else here`,
            hint: 'Test `people > 8`. The number who must wait is `people - 8`, which you can put inside an f-string.',
            solution: `people = 11
if people > 8:
    print(f"Too many: {people - 8} must wait")
else:
    print("Everyone fits")`,
            output: `Too many: 3 must wait`
          }
        ]
      },
      {
        id: 'elif-and-logic',
        title: 'elif, and, or, not',
        summary: 'Choose between many options with elif, and combine conditions with and, or and not.',
        blocks: [
          {
            t: 'p',
            text: 'When there are more than two possibilities, use `elif`, short for "else if". Python checks the conditions from the top down, runs the block for the **first** one that is `True`, and skips all the rest. If none of them is true, the `else` block runs.'
          },
          {
            t: 'code',
            title: 'A chain of choices',
            code: `temperature = 18
if temperature < 0:
    print("Freezing")
elif temperature < 10:
    print("Cold")
elif temperature < 20:
    print("Mild")
else:
    print("Warm")`,
            output: `Mild`,
            explain: [
              'For 18, the first test (18 < 0) is false and so is the second (18 < 10). The third (18 < 20) is true, so Python prints `Mild` and skips the rest.',
              'Because the tests are checked in order, the `Mild` test does not need to say "and at least 10": anything below 10 was already caught higher up.',
              'Try 0, 9, 10, 25 and −5, predicting each answer first. Which word does exactly 20 give?'
            ]
          },
          {
            t: 'p',
            text: 'Sometimes a decision depends on two facts at once. `and` is true only when **both** sides are true. `or` is true when **at least one** side is true. `not` flips `True` to `False` and `False` to `True`.'
          },
          {
            t: 'code',
            title: 'and, or, not',
            code: `age = 11
height = 135
print(age >= 8 and height >= 140)
print(age >= 8 or height >= 140)
print(not height >= 140)
if age >= 8 and height >= 140:
    print("You can go on the big rollercoaster.")
else:
    print("Not this ride yet: try the small one.")`,
            output: `False
True
True
Not this ride yet: try the small one.`,
            explain: [
              'The ride needs both an age of at least 8 and a height of at least 140 cm. The age test is true but the height test is false, so `and` gives `False`.',
              'With `or`, one true side is enough, so the second line is `True`.',
              '`not height >= 140` is `not False`, which is `True`. Change `height` to 142 and see which answers change.'
            ]
          },
          {
            t: 'p',
            text: 'A real example: the calendar. A year is a **leap year** if it divides exactly by 4, except that years dividing by 100 are not, except that years dividing by 400 are. So 2024 is a leap year, 1900 was not, and 2000 was. On average these rules give 365 + 1/4 − 1/100 + 1/400 = 365.2425 days per year, very close to the 365.2422 days that the seasons take to come round again.'
          },
          {
            t: 'code',
            title: 'Leap years',
            code: `year = 1900
by4 = year % 4 == 0
by100 = year % 100 == 0
by400 = year % 400 == 0
if by400 or (by4 and not by100):
    print(f"{year} is a leap year")
else:
    print(f"{year} is not a leap year")`,
            output: `1900 is not a leap year`,
            explain: [
              'A comparison gives `True` or `False`, and you can store that in a variable like any other value. Names like `by4` make the final rule easy to read.',
              'For 1900, `by4` and `by100` are both `True` but `by400` is `False`. So `by4 and not by100` is `False`, and `False or False` is `False`.',
              'Python does `not` first, then `and`, then `or`, but brackets make your meaning clear to a human reader. Try 2024, 2000, 2100 and 2023.'
            ]
          }
        ],
        exercises: [
          {
            task: 'Classify a triangle from its side lengths `a`, `b` and `c`: print `equilateral` if all three are equal, `isosceles` if exactly two are equal, and `scalene` if all are different. With `a = 5`, `b = 8` and `c = 5` it should print `isosceles`.',
            starter: `a = 5
b = 8
c = 5
# use if, elif and else`,
            hint: 'Test for equilateral first with `a == b and b == c`. If that fails, any one matching pair means isosceles: use `or` to check all three pairs.',
            solution: `a = 5
b = 8
c = 5
if a == b and b == c:
    print("equilateral")
elif a == b or b == c or a == c:
    print("isosceles")
else:
    print("scalene")`,
            output: `isosceles`
          },
          {
            task: 'Three sticks make a triangle only if each one is shorter than the other two put together. With `a = 3`, `b = 4` and `c = 9`, print `Triangle` if they can make one and `Not a triangle` if they cannot.',
            starter: `a = 3
b = 4
c = 9
# check all three sticks`,
            hint: 'You need three tests joined with `and`: `a < b + c`, and the same for `b` and for `c`.',
            solution: `a = 3
b = 4
c = 9
if a < b + c and b < a + c and c < a + b:
    print("Triangle")
else:
    print("Not a triangle")`,
            output: `Not a triangle`
          }
        ]
      },
      {
        id: 'comparing-floats',
        title: 'Comparing decimals safely',
        summary: 'Find out why 0.1 + 0.2 is not quite 0.3 in Python, and how to compare decimals with a tolerance.',
        blocks: [
          {
            t: 'p',
            text: 'Here is a surprise that catches out even experienced programmers. Run the code and look closely at the first line of output.'
          },
          {
            t: 'code',
            title: 'A famous surprise',
            code: `print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(0.5 + 0.25 == 0.75)`,
            output: `0.30000000000000004
False
True`,
            explain: [
              'Python says 0.1 + 0.2 is 0.30000000000000004, a tiny bit more than 0.3, so the comparison with 0.3 is `False`.',
              'Yet 0.5 + 0.25 == 0.75 is `True`. Something about tenths is different from halves and quarters.'
            ]
          },
          {
            t: 'p',
            text: 'This is not a mistake in Python: almost every programming language does the same. Computers store numbers in **binary** (base two), using only the digits 0 and 1. In base ten, 1/3 = 0.3333… goes on for ever, so any decimal you write down for it is slightly off. In binary, the same thing happens to 1/10, so Python stores the nearest number it can, a tiny bit off. Halves and quarters are made from powers of two, so they are stored exactly. (**Place value and decimals** in the Learn tab explains places in base ten; binary works the same way with twos.)'
          },
          {
            t: 'p',
            text: 'The cure is never to ask whether two floats are exactly equal. Instead, ask whether they are **close enough**: whether the gap between them is smaller than a tiny **tolerance**. The function `abs` gives the size of a number without its sign, called its absolute value, so `abs(a - b)` is the distance between `a` and `b` whichever is bigger.'
          },
          {
            t: 'code',
            title: 'Close enough',
            code: `a = 0.1 + 0.2
b = 0.3
print(abs(a - b))
print(abs(-7), abs(7))
tolerance = 1e-9
if abs(a - b) < tolerance:
    print("Equal, within the tolerance")
else:
    print("Different")`,
            output: `5.551115123125783e-17
7 7
Equal, within the tolerance`,
            explain: [
              'The gap is about 5.6 × 10⁻¹⁷, a tiny amount. Python writes very small numbers in **standard form**: `e-17` means "times 10 to the power −17" (see **Standard form** in the Learn tab).',
              '`1e-9` is 0.000000001, one billionth. Any gap smaller than this counts as equal.',
              '`abs(-7)` and `abs(7)` are both 7. Because `abs` removes the minus sign, it does not matter which of `a` and `b` is bigger.'
            ]
          },
          {
            t: 'p',
            text: 'This matters whenever you check a maths result. Take a right-angled triangle with sides 0.5, 1.2 and 1.3 metres. By **Pythagoras’ theorem**, 0.5² + 1.2² should equal 1.3², since 0.25 + 1.44 = 1.69.'
          },
          {
            t: 'code',
            title: 'Checking Pythagoras',
            code: `a = 0.5
b = 1.2
c = 1.3
left = a ** 2 + b ** 2
right = c ** 2
print(f"a² + b² = {left}")
print(f"c² = {right}")
print("Exactly equal?", left == right)
print("Equal within tolerance?", abs(left - right) < 1e-9)`,
            output: `a² + b² = 1.69
c² = 1.6900000000000002
Exactly equal? False
Equal within tolerance? True`,
            explain: [
              'The exact comparison says no, even though the triangle really is right-angled. Neither 1.2 nor 1.3 can be stored exactly in binary, and the tiny errors come out differently on the two sides.',
              'The tolerance check gives the right answer. Choose a tolerance much smaller than any difference you care about, but much bigger than the storage errors. For numbers of everyday size, 1e-9 does both.',
              'Integers never have this problem, because Python stores whole numbers exactly, however big. `==` is perfectly safe for integers and strings; only floats need care. Later, in unit 7, you will meet `math.isclose`, a ready-made tool for the same job.'
            ]
          }
        ],
        exercises: [
          {
            task: 'Store `x = 0.1 * 3`. Print `Exact: ` followed by the result of comparing `x` with 0.3 using `==`, then `Close: ` followed by the result of comparing them with a tolerance of `1e-9`. You should see `Exact: False` and `Close: True`.',
            starter: `x = 0.1 * 3
print("Exact:", x == 0.3)`,
            hint: 'The second comparison is `abs(x - 0.3) < 1e-9`, printed after `"Close:"` and a comma.',
            solution: `x = 0.1 * 3
print("Exact:", x == 0.3)
print("Close:", abs(x - 0.3) < 1e-9)`,
            output: `Exact: False
Close: True`
          },
          {
            task: 'A triangle has sides `a = 0.8`, `b = 1.5` and `c = 1.7`. Use Pythagoras with a tolerance of `1e-9` to print `Right-angled` or `Not right-angled`. (Try `==` first and see what goes wrong.)',
            starter: `a = 0.8
b = 1.5
c = 1.7
if a ** 2 + b ** 2 == c ** 2:
    print("Right-angled")
else:
    print("Not right-angled")`,
            hint: 'Replace the `==` test with `abs(a ** 2 + b ** 2 - c ** 2) < 1e-9`.',
            solution: `a = 0.8
b = 1.5
c = 1.7
if abs(a ** 2 + b ** 2 - c ** 2) < 1e-9:
    print("Right-angled")
else:
    print("Not right-angled")`,
            output: `Right-angled`
          }
        ]
      }
    ]
  },

  // ───────────────────────── Unit 4 ─────────────────────────
  {
    id: 'loops',
    title: 'Loops',
    level: 'basics',
    summary: 'Repeat instructions with for and while, and use loop patterns to add up, count, find the biggest and build tables.',
    lessons: [
      {
        id: 'for-and-range',
        title: 'Repeating with for',
        summary: 'Use a for loop and range to repeat code a set number of times, counting as you go.',
        blocks: [
          {
            t: 'p',
            text: 'Imagine printing the 7 times table. You could write ten `print` lines, but what about the first hundred square numbers? Programmers dislike repeating themselves, so every language has **loops**: a way to run the same lines again and again. The most common is the `for` loop.'
          },
          {
            t: 'code',
            title: 'A first loop',
            code: `for i in range(5):
    print("Hello!", i)
print("Done")`,
            output: `Hello! 0
Hello! 1
Hello! 2
Hello! 3
Hello! 4
Done`,
            explain: [
              '`range(5)` produces the numbers 0, 1, 2, 3 and 4: five numbers, starting from 0. Python, like most programming languages, starts counting at 0.',
              'The `for` line takes each number in turn, stores it in the variable `i`, and runs the indented block once for each. So the block runs five times, and `i` goes up by one each time.',
              'Like `if`, the `for` line ends with a colon and the repeated lines are indented. `Done` is not indented, so it prints once, after the loop has finished.'
            ]
          },
          {
            t: 'p',
            text: '`range` can start somewhere other than 0, and count in steps other than 1. `range(start, stop)` counts from `start` up to, but **not including**, `stop`. `range(start, stop, step)` adds `step` each time, and a negative step counts down.'
          },
          {
            t: 'code',
            title: 'Starting, stopping and stepping',
            code: `for n in range(1, 6):
    print(n, end=" ")
print()
for n in range(0, 21, 5):
    print(n, end=" ")
print()
for n in range(10, 0, -1):
    print(n, end=" ")
print("Lift off!")`,
            output: `1 2 3 4 5
0 5 10 15 20
10 9 8 7 6 5 4 3 2 1 Lift off!`,
            explain: [
              '`range(1, 6)` gives 1 to 5. The stop value is never included, which is why you write 6 to get up to 5.',
              '`end=" "` tells `print` to finish with a space instead of starting a new line, so the numbers sit side by side. The empty `print()` then ends the line.',
              '`range(0, 21, 5)` counts in fives, and `range(10, 0, -1)` counts down from 10, stopping before it reaches 0.'
            ]
          },
          {
            t: 'p',
            text: 'The loop variable is an ordinary variable, so you can calculate with it. Here is a times table (see **Multiplication facts** in the Learn tab), built by one short loop.'
          },
          {
            t: 'code',
            title: 'A times table',
            code: `table = 7
for n in range(1, 11):
    print(f"{n} x {table} = {n * table}")`,
            output: `1 x 7 = 7
2 x 7 = 14
3 x 7 = 21
4 x 7 = 28
5 x 7 = 35
6 x 7 = 42
7 x 7 = 49
8 x 7 = 56
9 x 7 = 63
10 x 7 = 70`,
            explain: [
              'The f-string is rebuilt each time round the loop with the new value of `n`, so each line is different.',
              'The letter `x` stands in for × because it is easy to type. The actual multiplying is done by `*`.',
              'Change `table` to 12 for a different table, or `range(1, 11)` to `range(1, 21)` for a longer one. One small change, and the loop does all the work.'
            ]
          },
          {
            t: 'note',
            text: 'A `for` loop can go through more than numbers. `for letter in "maths":` goes through a string one character at a time, so `letter` is `m`, then `a`, and so on. In unit 6 you will use exactly the same kind of loop to go through lists of values.'
          }
        ],
        exercises: [
          {
            task: 'Use a `for` loop to print the 9 times table from `1 x 9 = 9` to `10 x 9 = 90`, one line each, in exactly that form.',
            starter: `for n in range(1, 4):
    print(n)`,
            hint: 'Loop `n` over `range(1, 11)` and print an f-string like `f"{n} x 9 = {n * 9}"`.',
            solution: `for n in range(1, 11):
    print(f"{n} x 9 = {n * 9}")`,
            output: `1 x 9 = 9
2 x 9 = 18
3 x 9 = 27
4 x 9 = 36
5 x 9 = 45
6 x 9 = 54
7 x 9 = 63
8 x 9 = 72
9 x 9 = 81
10 x 9 = 90`
          },
          {
            task: 'Print the first ten square numbers on one line, separated by spaces: `1 4 9 16 25 36 49 64 81 100`.',
            starter: `for n in range(1, 11):
    print(n, end=" ")
print()`,
            hint: 'Print `n * n` (or `n ** 2`) instead of `n`.',
            solution: `for n in range(1, 11):
    print(n * n, end=" ")
print()`,
            output: `1 4 9 16 25 36 49 64 81 100`
          },
          {
            task: 'Count down in threes from 30 to 3 on one line, separated by spaces: `30 27 24 21 18 15 12 9 6 3`.',
            starter: `for n in range(30, 0):
    print(n, end=" ")
print()`,
            hint: 'Counting down needs a negative step as the third number in `range`. The stop value is not included.',
            solution: `for n in range(30, 0, -3):
    print(n, end=" ")
print()`,
            output: `30 27 24 21 18 15 12 9 6 3`
          }
        ]
      },
      {
        id: 'while-loops',
        title: 'Repeating with while',
        summary: 'Use a while loop to keep going until something changes, when you cannot know in advance how many steps it will take.',
        blocks: [
          {
            t: 'p',
            text: 'A `for` loop is perfect when you know how many times to repeat. Sometimes you don’t: how many times must you double 1 before it passes 1000? A `while` loop keeps repeating **as long as** its condition is `True`, checking the condition again before every round.'
          },
          {
            t: 'code',
            title: 'Doubling until we pass 1000',
            code: `n = 1
doublings = 0
while n <= 1000:
    n = n * 2
    doublings += 1
    print(doublings, n)
print(f"{doublings} doublings take 1 past 1000.")`,
            output: `1 2
2 4
3 8
4 16
5 32
6 64
7 128
8 256
9 512
10 1024
10 doublings take 1 past 1000.`,
            explain: [
              'Before each round Python checks `n <= 1000`. While it is true, the indented block runs: double `n`, add one to the count, print both.',
              'After the tenth doubling `n` is 1024, the condition is false, and the loop stops. Python carries on with the first line after the loop.',
              'Each step multiplies by the same amount, which is **exponential growth** (see the Learn tab). Change 1000 to 1000000: a thousand times further takes only 10 more doublings.'
            ]
          },
          {
            t: 'p',
            text: 'The danger with `while` is a condition that never becomes false. Then the loop runs for ever and the program never finishes: an **infinite loop**. Something inside the loop must change the condition. If a program seems stuck, look for the variable that should be changing but isn’t.'
          },
          {
            t: 'p',
            text: 'Here is a famous puzzle. Pick a whole number. If it is even, halve it; if it is odd, multiply it by 3 and add 1. Repeat until you reach 1. Mathematicians believe that every starting number reaches 1 in the end, but nobody has ever proved it. It is called the **Collatz conjecture**.'
          },
          {
            t: 'code',
            title: 'The Collatz puzzle',
            code: `n = 6
steps = 0
print(n, end=" ")
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    steps += 1
    print(n, end=" ")
print()
print(f"Reached 1 in {steps} steps")`,
            output: `6 3 10 5 16 8 4 2 1
Reached 1 in 8 steps`,
            explain: [
              'The loop keeps going while `n != 1`. Nobody can say in advance how many steps it will take, which is exactly when `while` beats `for`.',
              'The `if` inside the loop is indented twice: once for the loop and once more for the `if`.',
              'Using `//` keeps `n` a whole number; `/` would turn it into a float and print `3.0`. Try starting from 7, then from 27, which takes 111 steps and climbs as high as 9232 before falling back to 1.'
            ]
          },
          {
            t: 'code',
            title: 'A guessing game',
            code: `secret = 7
guess = int(input("Guess my number (1 to 10): "))
while guess != secret:
    if guess < secret:
        print("Too low!")
    else:
        print("Too high!")
    guess = int(input("Try again: "))
print("Got it!")`,
            stdin: '3\n9\n7\n',
            output: `Guess my number (1 to 10): 3
Too low!
Try again: 9
Too high!
Try again: 7
Got it!`,
            explain: [
              'The loop repeats until the guess is right. Each round reads the next line of the Input box.',
              'If the Input box runs out of lines before the right guess, `input()` has nothing left to read and the program stops with an error, so put a few guesses in the box, one per line.',
              'Change `secret` and the guesses. With "too low" and "too high" clues, always guessing halfway between the limits finds any number from 1 to 10 in at most 4 guesses.'
            ]
          }
        ],
        exercises: [
          {
            task: 'A patch of moss triples in area every week, starting at 1 square centimetre. Use a `while` loop to find how many weeks it takes to grow bigger than 10000 square centimetres, and print `Weeks: ` followed by that number.',
            starter: `area = 1
weeks = 0
# loop while the area is not yet bigger than 10000
print("Weeks:", weeks)`,
            hint: 'Loop `while area <= 10000:`, and inside the loop multiply `area` by 3 and add 1 to `weeks`.',
            solution: `area = 1
weeks = 0
while area <= 10000:
    area = area * 3
    weeks += 1
print("Weeks:", weeks)`,
            output: `Weeks: 9`
          },
          {
            task: 'Run the Collatz puzzle starting from `n = 9`, without printing each number, and print `Steps: ` followed by the number of steps it takes to reach 1.',
            starter: `n = 9
steps = 0
print("Steps:", steps)`,
            hint: 'Copy the `while` loop from the lesson but leave out the `print` lines inside it. Print the steps once, after the loop.',
            solution: `n = 9
steps = 0
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    steps += 1
print("Steps:", steps)`,
            output: `Steps: 19`
          }
        ]
      },
      {
        id: 'loop-patterns',
        title: 'Loop patterns: totals, counts and tables',
        summary: 'Use loops to add up, count, find the biggest value, and build a table with one loop inside another.',
        blocks: [
          {
            t: 'p',
            text: 'Most loops follow a handful of patterns, and once you know these four you can tackle a huge range of problems. Each uses a variable that is set up **before** the loop and updated **inside** it. Pattern 1 is the **running total**. A story goes that when the mathematician Carl Friedrich Gauss was a boy, his teacher told the class to add up all the numbers from 1 to 100, hoping for some peace and quiet. Gauss had the answer in moments.'
          },
          {
            t: 'code',
            title: 'Pattern 1: a running total',
            code: `total = 0
for n in range(1, 101):
    total += n
print(f"1 + 2 + ... + 100 = {total}")
print(f"Gauss's shortcut: {100 * 101 // 2}")`,
            output: `1 + 2 + ... + 100 = 5050
Gauss's shortcut: 5050`,
            explain: [
              '`total` starts at 0 before the loop. Each time round, the next number is added, so after the loop it holds the sum of them all.',
              'Gauss noticed that the numbers pair up: 1 + 100, 2 + 99, 3 + 98 and so on, 50 pairs that each make 101. So the total is 100 × 101 ÷ 2 = 5050.',
              'Indent the first `print` so it is inside the loop, and watch the total grow. Then put it back.'
            ]
          },
          {
            t: 'code',
            title: 'Pattern 2: counting',
            code: `count = 0
for n in range(1, 101):
    if n % 7 == 0:
        count += 1
print(f"Multiples of 7 from 1 to 100: {count}")`,
            output: `Multiples of 7 from 1 to 100: 14`,
            explain: [
              'To count, start a counter at 0 and add 1 only when a condition is true. The `if` inside the loop acts as a filter.',
              'Check it by hand: 7 × 14 = 98 and 7 × 15 = 105, so there are 14 multiples of 7 up to 100.'
            ]
          },
          {
            t: 'p',
            text: 'Pattern 3 is **finding the biggest**: keep the best value seen so far, and replace it whenever a new value beats it. Here the numbers come from the Input box: the top temperature on each day of a week.'
          },
          {
            t: 'code',
            title: 'Pattern 3: the biggest so far',
            code: `best = float(input("Day 1? "))
best_day = 1
for day in range(2, 8):
    t = float(input(f"Day {day}? "))
    if t > best:
        best = t
        best_day = day
print(f"Warmest: day {best_day}, {best} degrees")`,
            stdin: '14.5\n17\n12\n19.5\n16\n18\n13\n',
            output: `Day 1? 14.5
Day 2? 17
Day 3? 12
Day 4? 19.5
Day 5? 16
Day 6? 18
Day 7? 13
Warmest: day 4, 19.5 degrees`,
            explain: [
              'The first reading becomes the best so far, so there is always something to compare with.',
              'Each new reading is compared with the best so far. If it is bigger it takes over, and `best_day` remembers when it happened.',
              'Change a number in the Input box to 25 and run again. To find the coldest day instead, which one symbol would you change?'
            ]
          },
          {
            t: 'p',
            text: 'Pattern 4 is **a loop inside a loop**. For every turn of the outer loop, the inner loop runs all the way through. That is exactly what a table needs: an outer loop for the rows and an inner loop for the columns.'
          },
          {
            t: 'code',
            title: 'Pattern 4: a multiplication grid',
            code: `for row in range(1, 6):
    for col in range(1, 6):
        print(f"{row * col:4}", end="")
    print()`,
            output: `   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15
   4   8  12  16  20
   5  10  15  20  25`,
            explain: [
              'The outer loop runs 5 times. Each time, the inner loop runs 5 times, so the multiplication happens 5 × 5 = 25 times in all.',
              '`{row * col:4}` pads each number with spaces to 4 characters wide, so the columns line up however many digits a number has.',
              'The empty `print()` is inside the outer loop but not the inner one, so it runs once per row, ending the row.'
            ]
          }
        ],
        exercises: [
          {
            task: 'Add up the odd numbers from 1 to 99 with a running total, and print `Sum of odd numbers: ` followed by the total.',
            starter: `total = 0
print("Sum of odd numbers:", total)`,
            hint: '`range(1, 100, 2)` gives only the odd numbers. Add each one to `total` inside the loop.',
            solution: `total = 0
for n in range(1, 100, 2):
    total += n
print("Sum of odd numbers:", total)`,
            output: `Sum of odd numbers: 2500`
          },
          {
            task: 'Count how many whole numbers from 1 to 200 are multiples of 3 or of 5 (or both), and print `Count: ` followed by the answer.',
            starter: `count = 0
for n in range(1, 201):
    if n % 3 == 0:
        count += 1
print("Count:", count)`,
            hint: 'The starter only counts multiples of 3. A multiple of 5 leaves no remainder when divided by 5: join that test to the first one with `or`.',
            solution: `count = 0
for n in range(1, 201):
    if n % 3 == 0 or n % 5 == 0:
        count += 1
print("Count:", count)`,
            output: `Count: 93`
          },
          {
            task: 'Print a table with 3 rows and 4 columns, both numbered from 1, where each entry is `row + col` shown 3 characters wide using `:3` in an f-string. The first row holds 2, 3, 4 and 5, and the last row holds 4, 5, 6 and 7.',
            starter: `for row in range(1, 4):
    print(row)`,
            hint: 'Put a second loop, `for col in range(1, 5):`, inside the first, printing with `end=""`. Then end each row with `print()`.',
            solution: `for row in range(1, 4):
    for col in range(1, 5):
        print(f"{row + col:3}", end="")
    print()`,
            output: `  2  3  4  5
  3  4  5  6
  4  5  6  7`
          }
        ]
      }
    ]
  },

  // ───────────────────────── Unit 5 ─────────────────────────
  {
    id: 'functions',
    title: 'Functions',
    level: 'basics',
    summary: 'Package code into reusable functions, treat them like the f(x) of maths, and build programs from small pieces that work together.',
    lessons: [
      {
        id: 'def-and-return',
        title: 'Making your own functions',
        summary: 'Define functions with def, give them inputs, and send answers back with return.',
        blocks: [
          {
            t: 'p',
            text: 'You have already used plenty of functions: `print`, `input`, `int`, `round`, `abs` and `len`. Each has a name, takes something in its brackets and does a job. Now you will make your own. A **function** is a named set of instructions that you write once and then use as often as you like.'
          },
          {
            t: 'code',
            title: 'Defining and calling',
            code: `def greet(name):
    print(f"Hello, {name}!")
    print("Ready for some maths?")

greet("Ada")
greet("Alan")`,
            output: `Hello, Ada!
Ready for some maths?
Hello, Alan!
Ready for some maths?`,
            explain: [
              '`def` is short for "define". `def greet(name):` creates a function called `greet` with one input called `name`. The indented lines underneath are the function’s **body**.',
              'Defining a function does not run it. The body runs only when you **call** the function, by writing its name with brackets, as in `greet("Ada")`.',
              'Each call puts a different value into `name`: first `"Ada"`, then `"Alan"`. The value in the brackets of a call is an **argument**, and the name in the `def` line that receives it is a **parameter**.'
            ]
          },
          {
            t: 'p',
            text: 'Most useful functions do not print their answer: they **return** it, handing the value back to the code that called them. The call then stands for that value, so you can store it, print it or use it in a bigger calculation, just as `abs(-7)` stands for 7.'
          },
          {
            t: 'code',
            title: 'Returning a value',
            code: `def rectangle_area(width, height):
    return width * height

a = rectangle_area(8, 5)
print(a)
print(rectangle_area(3, 4) + rectangle_area(2, 2))
print(f"A 2.5 by 4 rectangle has area {rectangle_area(2.5, 4)}")`,
            output: `40
16
A 2.5 by 4 rectangle has area 10.0`,
            explain: [
              'A function can have several parameters, separated by commas. The arguments are matched up in order, so 8 goes to `width` and 5 to `height`.',
              '`return` sends the answer back, and the function stops at that moment. After that, `rectangle_area(8, 5)` behaves just like the number 40.',
              'Because the function returns a number, you can add the results of two calls: 12 + 4 = 16. A float argument gives a float answer, 10.0.'
            ]
          },
          {
            t: 'p',
            text: 'The difference between `print` and `return` trips up many beginners. `print` shows a value on the screen for a human to read, and then it is gone. `return` gives the value back to the program so it can keep working with it. A function with no `return` gives back a special value, `None`, which means "nothing".'
          },
          {
            t: 'code',
            title: 'print is not return',
            code: `def double_print(x):
    print(x * 2)

def double_return(x):
    return x * 2

result = double_return(6)
print("Returned:", result + 1)
other = double_print(6)
print("double_print gave back:", other)`,
            output: `Returned: 13
12
double_print gave back: None`,
            explain: [
              '`double_return(6)` hands back 12 without printing anything, so `result + 1` is 13.',
              '`double_print(6)` prints 12 itself but returns nothing, so `other` is `None`. Trying `other + 1` would stop with a `TypeError`.',
              'A good rule: if the answer might be needed for more calculation, `return` it, and do the printing outside the function.'
            ]
          }
        ],
        exercises: [
          {
            task: 'Write a function `square(n)` that returns `n * n`. Then print `square(7)` and `square(12)` on separate lines, which should show `49` and `144`.',
            starter: `def square(n):
    return 0

print(square(7))`,
            hint: 'Change what the function returns, then add a second `print` for 12.',
            solution: `def square(n):
    return n * n

print(square(7))
print(square(12))`,
            output: `49
144`
          },
          {
            task: 'Finish `perimeter(width, height)` so that it returns the perimeter of a rectangle. The last line should then print `Perimeter: 26` for a 5 by 8 rectangle.',
            starter: `def perimeter(width, height):
    return 0

print(f"Perimeter: {perimeter(5, 8)}")`,
            hint: 'Going all the way round passes two widths and two heights.',
            solution: `def perimeter(width, height):
    return 2 * (width + height)

print(f"Perimeter: {perimeter(5, 8)}")`,
            output: `Perimeter: 26`
          },
          {
            task: 'Write `mean3(a, b, c)` that returns the mean of three numbers: add them up and divide by 3. Print `Mean: 7.0` by calling it with 4, 8 and 9.',
            starter: `def mean3(a, b, c):
    return a + b + c

print("Mean:", mean3(4, 8, 9))`,
            hint: 'Watch the order of operations: the adding must happen before the dividing, so it needs brackets.',
            solution: `def mean3(a, b, c):
    return (a + b + c) / 3

print("Mean:", mean3(4, 8, 9))`,
            output: `Mean: 7.0`
          }
        ]
      },
      {
        id: 'functions-as-maths',
        title: 'Functions like f(x)',
        summary: 'Write maths functions such as f(x) = x² − 3x + 2, make tables of values, and use default values and docstrings.',
        blocks: [
          {
            t: 'p',
            text: 'In maths you meet functions written like f(x) = 2x + 1: a rule that turns an input x into an output. Python functions work the same way, and the notation even looks alike: f(3) in maths is `f(3)` in Python. (See **Functions and graphs** in the Learn tab.)'
          },
          {
            t: 'code',
            title: 'f(x) = 2x + 1',
            code: `def f(x):
    return 2 * x + 1

print(f(3))
print(f(0))
print(f(-2))
print(f(f(1)))`,
            output: `7
1
-3
7`,
            explain: [
              'Python needs the `*` in `2 * x`. Writing `2x` as you would in algebra gives a `SyntaxError`.',
              'f(3) = 2 × 3 + 1 = 7, f(0) = 1 and f(−2) = −4 + 1 = −3.',
              '`f(f(1))` works from the inside out: f(1) = 3, and then f(3) = 7. Feeding one function’s output into another like this makes a **composite function**.'
            ]
          },
          {
            t: 'p',
            text: 'A function plus a loop gives a **table of values**, the first step in drawing a graph. Here is the quadratic f(x) = x² − 3x + 2 (see **Expanding brackets and quadratics** in the Learn tab).'
          },
          {
            t: 'code',
            title: 'A table of values',
            code: `def f(x):
    return x ** 2 - 3 * x + 2

for x in range(-1, 5):
    y = f(x)
    if y == 0:
        print(f"f({x}) = {y}   a root!")
    else:
        print(f"f({x}) = {y}")`,
            output: `f(-1) = 6
f(0) = 2
f(1) = 0   a root!
f(2) = 0   a root!
f(3) = 2
f(4) = 6`,
            explain: [
              'Don’t mix up the f’s. The `f` just before the quotation mark makes an f-string. Inside the string, `f(` and `)` are just text printed round the value of `{x}`; it is `y = f(x)`, the line above, that actually calls the function.',
              'f(1) and f(2) are both 0, so x = 1 and x = 2 are the **roots**, where the graph crosses the x-axis. That fits the factorised form, (x − 1)(x − 2).',
              'The values 6, 2, 0, 0, 2, 6 are symmetrical about x = 1.5, halfway between the roots, where the lowest point of the curve is. Add `print(f(1.5))` to find how low it goes.'
            ]
          },
          {
            t: 'p',
            text: 'A parameter can have a **default value**, which is used whenever the caller leaves it out. A straight line y = mx + c (see **Linear graphs**) has a gradient m and an intercept c, and here they default to 2 and 1. The text in triple quotation marks just under the `def` line is a **docstring**, a short description of what the function does. Writing one is good manners: it helps anyone using the function, including you next week.'
          },
          {
            t: 'code',
            title: 'Default values and a docstring',
            code: `def line(x, m=2, c=1):
    """Return y on the straight line y = m*x + c."""
    return m * x + c

print(line(3))
print(line(3, 5))
print(line(3, 5, -4))
print(line(3, c=10))
print(line.__doc__)`,
            output: `7
16
11
16
Return y on the straight line y = m*x + c.`,
            explain: [
              '`line(3)` gives only x, so m and c take their defaults: 2 × 3 + 1 = 7.',
              '`line(3, 5)` sets m = 5 and keeps c = 1, giving 16. `line(3, 5, -4)` sets all three: 15 − 4 = 11.',
              '`line(3, c=10)` names the parameter it sets, so m keeps its default: 2 × 3 + 10 = 16. Parameters with defaults must come after the ones without.',
              'The docstring is stored with the function, and `line.__doc__` gives it back.'
            ]
          }
        ],
        exercises: [
          {
            task: 'Write `g(x)` returning 3x² − 12, then use a loop to print g(x) for every whole number x from −3 to 3, one per line, in the form `g(-3) = 15`.',
            starter: `def g(x):
    return 0

print(f"g(-3) = {g(-3)}")`,
            hint: 'In Python 3x² − 12 is `3 * x ** 2 - 12`. Loop with `for x in range(-3, 4):` and print `f"g({x}) = {g(x)}"`.',
            solution: `def g(x):
    return 3 * x ** 2 - 12

for x in range(-3, 4):
    print(f"g({x}) = {g(x)}")`,
            output: `g(-3) = 15
g(-2) = 0
g(-1) = -9
g(0) = -12
g(1) = -9
g(2) = 0
g(3) = 15`
          },
          {
            task: 'Write `volume(length, width=1, height=1)` that returns length × width × height. Print `volume(5)`, `volume(5, 2)` and `volume(5, 2, 3)` on three lines, which should give `5`, `10` and `30`.',
            starter: `def volume(length):
    return length

print(volume(5))`,
            hint: 'Put the defaults in the `def` line, like `width=1`, and multiply all three in the `return`.',
            solution: `def volume(length, width=1, height=1):
    return length * width * height

print(volume(5))
print(volume(5, 2))
print(volume(5, 2, 3))`,
            output: `5
10
30`
          },
          {
            task: 'Write `h(x)` returning x² − 10x + 21. Loop x over the whole numbers from 0 to 10 and, for each x where h(x) is 0, print `Root: ` followed by x.',
            starter: `def h(x):
    return x ** 2 - 10 * x + 21

for x in range(0, 11):
    print(x, h(x))`,
            hint: 'Inside the loop, use `if h(x) == 0:` and print only then. Comparing with `==` is safe here because everything is an integer.',
            solution: `def h(x):
    return x ** 2 - 10 * x + 21

for x in range(0, 11):
    if h(x) == 0:
        print("Root:", x)`,
            output: `Root: 3
Root: 7`
          }
        ]
      },
      {
        id: 'functions-working-together',
        title: 'Functions working together',
        summary: 'Understand local variables, and build bigger programs from small functions that call each other.',
        blocks: [
          {
            t: 'p',
            text: 'Variables created inside a function are **local**: they exist only while the function is running, and they are separate from any variables outside it, even ones with the same name. This is a good thing. It means you can use a function without worrying about what names it uses inside, just as you use `print` without knowing how it works.'
          },
          {
            t: 'code',
            title: 'Local variables',
            code: `def cube(n):
    result = n ** 3
    return result

result = 100
print(cube(4))
print(result)`,
            output: `64
100`,
            explain: [
              'Inside `cube`, `result` is a local variable holding 64. It is a different variable from the `result = 100` outside, which is left untouched.',
              'When the function returns, its local variables are thrown away. Delete the line `result = 100` and the last `print` stops with `NameError: name \'result\' is not defined`, because the one inside never existed out here.',
              'Parameters are local too: `n` exists only inside `cube`. The way information should leave a function is through `return`.'
            ]
          },
          {
            t: 'p',
            text: 'Functions can call other functions. This lets you build a big job out of small, tested pieces, each with a clear name. Here **Pythagoras’ theorem** (see the Learn tab) gives the longest side of a right-angled triangle, and a second function uses it to find the straight-line distance between two points on a grid.'
          },
          {
            t: 'code',
            title: 'Functions calling functions',
            code: `def square(x):
    return x * x

def hypotenuse(a, b):
    """Longest side of a right-angled triangle with shorter sides a, b."""
    return (square(a) + square(b)) ** 0.5

def distance(x1, y1, x2, y2):
    """Straight-line distance from the point (x1, y1) to (x2, y2)."""
    return hypotenuse(x2 - x1, y2 - y1)

print(hypotenuse(3, 4))
print(distance(1, 2, 7, 10))
print(f"{distance(0, 0, 1, 1):.4f}")`,
            output: `5.0
10.0
1.4142`,
            explain: [
              '`** 0.5` raises a number to the power one half, which is the same as taking its square root: √25 = 5. Unit 7 introduces `math.sqrt`, which does the same job.',
              '`distance` does not repeat the Pythagoras working. It finds how far across (7 − 1 = 6) and how far up (10 − 2 = 8) the second point is and hands those to `hypotenuse`, which hands each one to `square`: √(36 + 64) = 10.',
              'The last line is the diagonal of a 1 by 1 square, √2 ≈ 1.4142. If there were a mistake in `square`, fixing it once would fix every function that uses it.'
            ]
          },
          {
            t: 'p',
            text: 'Here is a longer example built from three small functions, using the `//` and `%` tricks from unit 1. The **digit sum** of 4072 is 4 + 0 + 7 + 2 = 13. Keep taking digit sums until one digit is left and you reach the **digital root**: 13 gives 1 + 3 = 4. A positive whole number is a multiple of 9 exactly when its digital root is 9, an old trick for checking multiplication by hand.'
          },
          {
            t: 'code',
            title: 'Digit sums and digital roots',
            code: `def last_digit(n):
    return n % 10

def digit_sum(n):
    total = 0
    while n > 0:
        total += last_digit(n)
        n = n // 10
    return total

def digital_root(n):
    while n >= 10:
        n = digit_sum(n)
    return n

print(digit_sum(4072))
print(digital_root(4072))
print(digital_root(9 * 1234))`,
            output: `13
4
9`,
            explain: [
              '`n % 10` is the last digit and `n // 10` removes it (see **Place value and decimals**). `digit_sum` peels the digits off one at a time and adds them up.',
              '`digital_root` keeps calling `digit_sum` until a single digit remains. Each function is short enough to check by eye.',
              '9 × 1234 = 11106, whose digit sum is 1 + 1 + 1 + 0 + 6 = 9: a multiple of 9, as promised. Inside `digit_sum`, `n` shrinks to 0, but that is the function’s own local copy; the number you passed in is unchanged.'
            ]
          },
          {
            t: 'note',
            text: 'A good function does one job, has a name that says what that job is, takes what it needs as parameters, and returns its answer. If you cannot describe a function in one short sentence, try splitting it into two. These habits matter more and more as the course goes on and the programs grow.'
          }
        ],
        exercises: [
          {
            task: 'Finish `perimeter`, which takes the corners (x1, y1), (x2, y2) and (x3, y3) of a triangle, so that it returns the perimeter by calling `distance` three times, once for each side. The last line should then print `Perimeter: 12.0`.',
            starter: `def distance(x1, y1, x2, y2):
    return ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5

def perimeter(x1, y1, x2, y2, x3, y3):
    return 0

print(f"Perimeter: {perimeter(0, 0, 4, 0, 4, 3)}")`,
            hint: 'The three sides join corner 1 to corner 2, corner 2 to corner 3, and corner 3 back to corner 1. Add up the three distances.',
            solution: `def distance(x1, y1, x2, y2):
    return ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5

def perimeter(x1, y1, x2, y2, x3, y3):
    side1 = distance(x1, y1, x2, y2)
    side2 = distance(x2, y2, x3, y3)
    side3 = distance(x3, y3, x1, y1)
    return side1 + side2 + side3

print(f"Perimeter: {perimeter(0, 0, 4, 0, 4, 3)}")`,
            output: `Perimeter: 12.0`
          },
          {
            task: 'Write `f(x)` returning x² + 1 and `g(x)` returning 2x. Print `f(g(3)) = 37` and then `g(f(3)) = 20`, working out both answers by calling the functions. Does the order of a composite function matter?',
            starter: `def f(x):
    return x ** 2 + 1

def g(x):
    return 0

print(f"f(g(3)) = {f(g(3))}")`,
            hint: 'Finish `g`, then add a second `print` with the functions the other way round. Work from the inside out: g(3) = 6, so f(g(3)) = f(6).',
            solution: `def f(x):
    return x ** 2 + 1

def g(x):
    return 2 * x

print(f"f(g(3)) = {f(g(3))}")
print(f"g(f(3)) = {g(f(3))}")`,
            output: `f(g(3)) = 37
g(f(3)) = 20`
          },
          {
            task: 'Write `count_digits(n)` that returns how many digits a positive whole number has, by knocking off the last digit with `// 10` until nothing is left. Print `count_digits(7)`, `count_digits(4072)` and `count_digits(2 ** 20)` on three lines: `1`, `4` and `7`.',
            starter: `def count_digits(n):
    count = 0
    return count

print(count_digits(7))`,
            hint: 'Use `while n > 0:` with `n = n // 10` and `count += 1` inside, like `digit_sum` in the lesson.',
            solution: `def count_digits(n):
    count = 0
    while n > 0:
        n = n // 10
        count += 1
    return count

print(count_digits(7))
print(count_digits(4072))
print(count_digits(2 ** 20))`,
            output: `1
4
7`
          }
        ]
      }
    ]
  }
];
