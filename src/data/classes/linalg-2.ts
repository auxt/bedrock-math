import type { ClassUnit } from './types';

// Matrix algebra: linear systems, determinants and inverses.
export const LA_2: ClassUnit[] = [
  {
    id: 'la-systems',
    title: 'Linear systems',
    summary: 'Write any set of linear equations as Ax = b, picture it, solve it reliably by elimination, and describe every possible solution set, including none and infinitely many.',
    lessons: [
      {
        id: 'la-linear-systems',
        title: 'Linear systems and Ax = b',
        summary: 'Write a set of linear equations as Ax = b and as an augmented matrix, picture it as meeting lines, as a combination of columns and as a transformation run backwards, and change it with row operations without changing its solutions.',
        blocks: [
          {
            t: 'p',
            text: 'A **linear equation** in the unknowns x₁, x₂, …, xₙ has the form `a₁x₁ + a₂x₂ + … + aₙxₙ = b`, where the **coefficients** a₁, …, aₙ and the **right-hand side** b are fixed numbers. Each unknown appears on its own, times a constant: so 3x − 2y + z = 7 is linear, while xy = 4, x² + y = 1 and sin x + y = 0 are not. A **linear system** is a collection of linear equations that must all hold at the same time.'
          },
          {
            t: 'p',
            text: 'You have met the two-equation case in Simultaneous equations (Learn tab), solved by substitution or by adding multiples of one equation to another. This unit turns that school method into a systematic algorithm that works just as well for 3 or 3 million unknowns, and that a computer can run without thinking.'
          },
          {
            t: 'p',
            text: 'Start with a concrete question. A ball is thrown straight up and a sensor records its height: 17 m after 1 s, 22 m after 2 s and 17 m after 3 s. Physics says the height is a quadratic in time, `h(t) = c₀ + c₁t + c₂t²`, where c₀ is the launch height, c₁ the launch speed and c₂ = −g/2. Which quadratic fits the measurements? Substituting each measurement gives one equation: `c₀ + c₁ + c₂ = 17`, `c₀ + 2c₁ + 4c₂ = 22` and `c₀ + 3c₁ + 9c₂ = 17`.'
          },
          {
            t: 'p',
            text: 'The graph of h against t is a curve, yet these three equations are **linear**. The unknowns are the coefficients c₀, c₁, c₂, and each is multiplied by a known number (1, t or t²). Linearity depends on how the **unknowns** appear, not on the shape of the graph, which is why fitting curves to data is linear algebra (more in the lesson on least squares).'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'A linear system in matrix form',
            text: [
              'A system of m linear equations in n unknowns, `aᵢ₁x₁ + aᵢ₂x₂ + … + aᵢₙxₙ = bᵢ` for i = 1, …, m, is written `Ax = b`.',
              'A is the m × n **coefficient matrix**: row i holds the coefficients of equation i, column j those of the unknown xⱼ. x is the column of unknowns and b the column of right-hand sides.',
              'The **augmented matrix** `[A | b]` is A with b attached as an extra column. It holds everything about the system.',
              'A **solution** is a vector x that satisfies every equation at once. The **solution set** is the set of all solutions, and two systems are **equivalent** if they have the same solution set.'
            ]
          },
          {
            t: 'matrix',
            label: 'A =',
            rows: [
              ['1', '1', '1'],
              ['1', '2', '4'],
              ['1', '3', '9']
            ]
          },
          {
            t: 'matrix',
            label: '[A | b] =',
            rows: [
              ['1', '1', '1', '17'],
              ['1', '2', '4', '22'],
              ['1', '3', '9', '17']
            ],
            aug: 3
          },
          {
            t: 'p',
            text: 'Why does one matrix equation say the same as three ordinary ones? Row i of Ax is the dot product of row i of A with x (see the lesson on matrix operations), which is exactly the left-hand side of equation i.'
          },
          {
            t: 'example',
            title: 'Setting up and checking a system',
            question: 'Write the ball system as Ac = b, check that c = (2, 20, −5) is a solution, and interpret the numbers.',
            steps: [
              'The unknown vector is c = (c₀, c₁, c₂). Each row of A is (1, t, t²) for one measurement time: (1, 1, 1), (1, 2, 4) and (1, 3, 9). The right-hand side is b = (17, 22, 17).',
              'Row 1 of Ac: 1 × 2 + 1 × 20 + 1 × (−5) = 17 ✓',
              'Row 2 of Ac: 1 × 2 + 2 × 20 + 4 × (−5) = 2 + 40 − 20 = 22 ✓',
              'Row 3 of Ac: 1 × 2 + 3 × 20 + 9 × (−5) = 2 + 60 − 45 = 17 ✓',
              'So h(t) = 2 + 20t − 5t². The launch height is c₀ = 2 m, the launch speed is c₁ = 20 m/s, and c₂ = −g/2 = −5 gives g = 10 m/s². The measurements were rounded; the true value of g is about 9.81 m/s².'
            ],
            answer: 'c = (2, 20, −5) satisfies all three equations, so h(t) = 2 + 20t − 5t². In the lesson on solution sets you will see why it is the only solution.'
          },
          {
            t: 'p',
            text: 'Checking a candidate is easy; finding one is the real work of this unit. In code the check is one line: the **residual** `b − Ac` should be zero (or, with decimals, tiny).'
          },
          {
            t: 'code',
            title: 'Set up Ax = b and test a candidate',
            code: `import numpy as np

# Heights h(t) = c0 + c1*t + c2*t**2 measured at t = 1, 2, 3 s
t = np.array([1.0, 2.0, 3.0])
h = np.array([17.0, 22.0, 17.0])

A = np.column_stack([np.ones(3), t, t**2])   # columns 1, t, t²
print('A =')
print(A)
print('b =', h)

c = np.array([2.0, 20.0, -5.0])    # a candidate solution
print('A @ c =', A @ c)
print('residual b - A @ c =', h - A @ c)`,
            output: `A =
[[1. 1. 1.]
 [1. 2. 4.]
 [1. 3. 9.]]
b = [17. 22. 17.]
A @ c = [17. 22. 17.]
residual b - A @ c = [0. 0. 0.]`,
            explain: [
              '`np.column_stack` builds A one column at a time: a column of ones (multiplying c₀), the times t (multiplying c₁) and the squares t² (multiplying c₂). Each column belongs to one unknown.',
              '`A @ c` is the matrix–vector product Ac: row by row it computes c₀ + c₁t + c₂t² at each measurement time.',
              'The residual b − Ac is (0, 0, 0), so c satisfies every equation. With measured data that is not exactly quadratic the residual would not be zero, which is the starting point of the lesson on least squares.'
            ]
          },
          {
            t: 'p',
            text: 'There are three ways to picture `Ax = b`, and each one is useful later. Take the small system x + 2y = 5 and 3x − y = 1.'
          },
          {
            t: 'p',
            text: '**The row picture.** Each equation is a line in the (x, y) plane, and a solution must lie on both lines, so it is where they cross. Here they cross at (1, 2): 1 + 2 × 2 = 5 and 3 × 1 − 2 = 1. With three unknowns each equation is a **plane** in space, and the solution is the point (or line, or nothing) where all the planes meet. With n unknowns we can no longer draw it, but the algebra does not change.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Row picture: each equation is a line',
              xlabel: 'x',
              ylabel: 'y',
              series: [
                { kind: 'line', x: [-1, 3], y: [3, 1], label: 'x + 2y = 5' },
                { kind: 'line', x: [-1, 3], y: [-4, 8], label: '3x − y = 1' }
              ],
              marks: [
                { x: 1, y: 2, label: 'solution (1, 2)' }
              ]
            }
          },
          {
            t: 'p',
            text: '**The column picture.** Read Ax as a combination of the columns of A, as in the lesson on matrix operations: `x(1, 3) + y(2, −1) = (5, 1)`. The question becomes: how much of column 1 and how much of column 2 add up to b? The answer x = 1, y = 2 says that one copy of (1, 3) followed by two copies of (2, −1) lands exactly on (5, 1).'
          },
          {
            t: 'chart',
            chart: {
              title: 'Column picture: b as a combination of the columns',
              xlabel: 'first component',
              ylabel: 'second component',
              series: [
                { kind: 'line', x: [0, 1], y: [0, 3], label: 'column 1 = (1, 3)' },
                { kind: 'line', x: [0, 2], y: [0, -1], label: 'column 2 = (2, −1)' },
                { kind: 'line', x: [1, 5], y: [3, 1], label: '2 × column 2', dashed: true },
                { kind: 'line', x: [0, 5], y: [0, 1], label: 'b = (5, 1)' }
              ],
              marks: [
                { x: 5, y: 1, label: 'b' },
                { x: 1, y: 3, label: '1 × column 1' }
              ]
            }
          },
          {
            t: 'p',
            text: 'So `Ax = b` has a solution exactly when b lies in the **span** of the columns of A (see the lesson on span). This picture explains how systems fail: if the columns all lie along one line, every combination of them stays on that line, and any b off the line is out of reach.'
          },
          {
            t: 'p',
            text: '**The transformation picture.** From the lesson on matrices as transformations (and Matrices as transformations in the Learn tab), A is a machine that moves every input vector x to an output Ax. Solving Ax = b runs the machine backwards: which input lands on b? If A squashes the plane onto a line, some outputs are never produced (no solution) and others come from many inputs (infinitely many solutions). The determinant, in the next unit, measures this squashing.'
          },
          {
            t: 'check',
            q: 'Without solving, explain why x + 2y = 5 and 2x + 4y = 3 has no solution, using the row picture and then the column picture.',
            a: 'Row picture: both lines have gradient −1/2 but cross the y-axis at 5/2 and 3/4, so they are parallel and never meet. Column picture: the columns (1, 2) and (2, 4) point along the same line, so every combination of them lies on the line y = 2x, and b = (5, 3) is not on it because 3 ≠ 2 × 5.'
          },
          {
            t: 'p',
            text: 'To solve a system we change it, step by step, into a simpler system with the same solutions. The school moves on whole equations become **row operations** on the augmented matrix, and only three kinds are needed.'
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'The three elementary row operations',
            text: [
              '**Swap**: exchange two rows, `Rᵢ ↔ Rⱼ`.',
              '**Scale**: multiply a row by a non-zero number k, `Rᵢ → kRᵢ` with k ≠ 0.',
              '**Replace**: add a multiple of a different row, `Rᵢ → Rᵢ + kRⱼ` with j ≠ i.',
              'Each operation acts on the **whole** row, including the entry to the right of the bar. Two matrices are **row equivalent** if one can be turned into the other by a sequence of row operations.'
            ]
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Row operations do not change the solutions',
            text: [
              'If `[A | b]` is turned into `[A′ | b′]` by row operations, then Ax = b and A′x = b′ have exactly the same solution set.'
            ]
          },
          {
            t: 'p',
            text: 'Here is why. A solution of the old system satisfies every new equation, because each new equation is an old equation, a non-zero multiple of one, or the sum of an old equation and a multiple of another. In the other direction, each operation can be undone by another row operation: swap the rows back, scale by 1/k, or subtract the k Rⱼ you added. So any solution of the new system satisfies the old one too, and the two solution sets are equal.'
          },
          {
            t: 'p',
            text: 'This is why scaling by 0 is banned: it turns an equation into 0 = 0, throws information away and cannot be undone.'
          },
          {
            t: 'example',
            title: 'Solving a 2 × 2 system with row operations',
            question: 'Solve x + 2y = 5, 3x − y = 1 by row operations on the augmented matrix, and check the answer.',
            steps: [
              'Augmented matrix: rows (1, 2 | 5) and (3, −1 | 1).',
              'Clear the 3 below the first entry with R₂ → R₂ − 3R₁: the new row 2 is (3 − 3, −1 − 6 | 1 − 15) = (0, −7 | −14). In equation form, −7y = −14.',
              'Scale with R₂ → −(1/7)R₂: row 2 becomes (0, 1 | 2), which says y = 2.',
              'Clear the 2 above the new 1 with R₁ → R₁ − 2R₂: row 1 becomes (1 − 0, 2 − 2 | 5 − 4) = (1, 0 | 1), which says x = 1.',
              'Check in the original equations: 1 + 2 × 2 = 5 ✓ and 3 × 1 − 2 = 1 ✓.'
            ],
            answer: 'x = 1, y = 2: the point where the two lines of the row picture cross.'
          },
          {
            t: 'matrix',
            label: 'start',
            rows: [
              ['1', '2', '5'],
              ['3', '−1', '1']
            ],
            aug: 2
          },
          {
            t: 'matrix',
            label: 'R₂ → R₂ − 3R₁',
            rows: [
              ['1', '2', '5'],
              ['0', '−7', '−14']
            ],
            aug: 2
          },
          {
            t: 'matrix',
            label: 'after scaling and R₁ → R₁ − 2R₂',
            rows: [
              ['1', '0', '1'],
              ['0', '1', '2']
            ],
            aug: 2
          },
          {
            t: 'code',
            title: 'Row operations as functions',
            code: `import numpy as np

def show_rows(M, label):
    print(label)
    for row in M:
        print('  ' + '  '.join(f'{v + 0.0:6.2f}' for v in row))

def swap(M, i, j):          # R_i <-> R_j (used in the next lesson)
    M[[i, j]] = M[[j, i]]

def scale(M, i, k):         # R_i -> k R_i, with k not 0
    M[i] = k * M[i]

def replace(M, i, j, k):    # R_i -> R_i + k R_j
    M[i] = M[i] + k * M[j]

M = np.array([[1.0, 2.0, 5.0],
              [3.0, -1.0, 1.0]])    # [A | b]
show_rows(M, 'start')
replace(M, 1, 0, -3.0)
show_rows(M, 'R2 -> R2 - 3 R1')
scale(M, 1, -1 / 7)
show_rows(M, 'R2 -> -(1/7) R2')
replace(M, 0, 1, -2.0)
show_rows(M, 'R1 -> R1 - 2 R2')`,
            output: `start
    1.00    2.00    5.00
    3.00   -1.00    1.00
R2 -> R2 - 3 R1
    1.00    2.00    5.00
    0.00   -7.00  -14.00
R2 -> -(1/7) R2
    1.00    2.00    5.00
    0.00    1.00    2.00
R1 -> R1 - 2 R2
    1.00    0.00    1.00
    0.00    1.00    2.00`,
            explain: [
              'Python numbers rows from 0, so the maths row R₁ is `M[0]` and R₂ is `M[1]`. Each function changes the array in place, just as a row operation rewrites the augmented matrix.',
              '`replace(M, 1, 0, -3.0)` is R₂ → R₂ − 3R₁: NumPy adds −3 times row 0 to row 1, entry by entry, including the right-hand side in the last column.',
              'Adding 0.0 in `show_rows` turns a "negative zero" (floating point gives 0 × (−1/7) = −0.0) into a plain 0.00.',
              'The final matrix reads x = 1, y = 2, matching the worked example.'
            ]
          },
          {
            t: 'p',
            text: 'Every row operation is itself a matrix multiplication. Apply the operation to the identity matrix I and you get an **elementary matrix** E; doing the operation to any matrix M then gives the same result as the product EM. For R₂ → R₂ − 3R₁ on matrices with two rows, E = [[1, 0], [−3, 1]]. Why: row 2 of EM is −3 × (row 1 of M) + 1 × (row 2 of M). The undo operation R₂ → R₂ + 3R₁ has elementary matrix F = [[1, 0], [3, 1]], and FE = I.'
          },
          {
            t: 'matrix',
            label: 'E =',
            rows: [
              ['1', '0'],
              ['−3', '1']
            ]
          },
          {
            t: 'code',
            title: 'Row operations are matrix products',
            code: `import numpy as np

M = np.array([[1.0, 2.0, 5.0],
              [3.0, -1.0, 1.0]])
E = np.array([[1.0, 0.0],
              [-3.0, 1.0]])      # R2 -> R2 - 3 R1, applied to I
F = np.array([[1.0, 0.0],
              [3.0, 1.0]])       # R2 -> R2 + 3 R1 undoes it

print('E @ M =')
print(E @ M)
print('F @ E =')
print(F @ E)
print('F @ (E @ M) equals M:', np.array_equal(F @ (E @ M), M))`,
            output: `E @ M =
[[  1.   2.   5.]
 [  0.  -7. -14.]]
F @ E =
[[1. 0.]
 [0. 1.]]
F @ (E @ M) equals M: True`,
            explain: [
              '`E` is the identity matrix after R₂ → R₂ − 3R₁. Multiplying `E @ M` performs that same operation on M: the second row becomes (0, −7, −14).',
              '`F @ E` is the identity: doing the operation and then its undo changes nothing. This is the reversibility that the theorem above relies on.',
              'Applying F after E brings back the original augmented matrix exactly, so no solutions are gained or lost.'
            ]
          },
          {
            t: 'p',
            text: 'Elementary matrices carry much of the theory: in the lesson on solution sets they turn elimination into the factorisation A = LU, and in the lesson on inverses they explain why Gauss–Jordan elimination produces A⁻¹. As transformations, E above is a **shear** (see the lesson on matrices as transformations).'
          },
          {
            t: 'p',
            text: 'Linear systems appear wherever quantities balance: currents at the junctions of a circuit (Kirchhoff’s laws), forces at the joints of a bridge truss, flows through a network, atoms in a chemical equation, temperatures in a plate where each point settles at the average of its neighbours. Many non-linear problems are solved as a chain of linear ones too: Newton’s method in several variables solves one linear system per step.'
          },
          {
            t: 'note',
            text: 'Common slips when setting up a system: the columns must line up, so write every equation with the unknowns in the same order; a missing unknown has coefficient 0, and that 0 must appear in A; move every constant to the right-hand side before reading off b; and a row operation changes the whole row, including b. Always substitute your solution back in.'
          },
          {
            t: 'code',
            title: 'Draw the fitted quadratic',
            code: `import numpy as np
from bedrock import plot, scatter, show

t = np.array([1.0, 2.0, 3.0])
h = np.array([17.0, 22.0, 17.0])
A = np.column_stack([np.ones(3), t, t**2])

d = np.linalg.det(A)
print(f'det A = {d:.1f}')
if abs(d) > 1e-12:
    c = np.linalg.solve(A, h)
    print(f'h(t) = {c[0]:.2f} + {c[1]:.2f} t + ({c[2]:.2f}) t²')
    ts = np.linspace(0, 4, 41)
    plot(ts, c[0] + c[1] * ts + c[2] * ts**2, label='h(t)')
    scatter(t, h, label='measurements')
    show(title='A quadratic through three points',
         xlabel='t (s)', ylabel='height (m)')`,
            output: `det A = 2.0
h(t) = 2.00 + 20.00 t + (-5.00) t²`,
            explain: [
              '`np.linalg.solve(A, h)` finds c with Ac = h. Under the hood it runs the elimination method of the next lesson.',
              'The determinant test comes first: a zero determinant means no unique solution (see the lesson on determinants), and in-browser NumPy would return `nan` rather than an error. Here det A = 2.',
              'The curve passes exactly through the three measurements and comes back to the launch height, 2 m, at t = 4 s.'
            ]
          }
        ],
        practice: [
          {
            q: 'Write this system as an augmented matrix, with the unknowns in the order x, y, z: 2y = 4 − x + z, 3x + z = 7, x − y = z − 1.',
            a: 'Rearrange each equation so the unknowns are on the left in the order x, y, z and the constant is on the right. Equation 1: x + 2y − z = 4. Equation 2: 3x + 0y + z = 7 (y is missing, so its coefficient is 0). Equation 3: x − y − z = −1. The augmented matrix has rows (1, 2, −1 | 4), (3, 0, 1 | 7) and (1, −1, −1 | −1).'
          },
          {
            q: 'Solve 2x + y = 7, x − 3y = −7 using row operations on the augmented matrix. Check your answer.',
            a: 'Start with rows (2, 1 | 7) and (1, −3 | −7). Swap R₁ ↔ R₂ so the first entry is 1: (1, −3 | −7), (2, 1 | 7). R₂ → R₂ − 2R₁: (0, 7 | 21). R₂ → (1/7)R₂: (0, 1 | 3), so y = 3. R₁ → R₁ + 3R₂: (1, 0 | 2), so x = 2. Check: 2 × 2 + 3 = 7 ✓ and 2 − 9 = −7 ✓.'
          },
          {
            q: 'The quadratic y = c₀ + c₁x + c₂x² passes through (0, 1), (1, 2) and (2, 7). Set up the linear system for c₀, c₁, c₂ and solve it.',
            a: 'The points give c₀ = 1, c₀ + c₁ + c₂ = 2 and c₀ + 2c₁ + 4c₂ = 7. Substituting c₀ = 1: c₁ + c₂ = 1 and 2c₁ + 4c₂ = 6, that is c₁ + 2c₂ = 3. Subtracting the first from this gives c₂ = 2, so c₁ = −1. The quadratic is y = 1 − x + 2x². Check: at x = 2, 1 − 2 + 8 = 7 ✓.'
          },
          {
            q: 'Is b = (4, 1) a combination of (1, 2) and (2, −3)? If so, find the weights. Is (2, 4) a combination of (1, 2) and (3, 6), and are the weights unique?',
            a: 'First: solve x(1, 2) + y(2, −3) = (4, 1), that is x + 2y = 4 and 2x − 3y = 1. From the first x = 4 − 2y, so 8 − 4y − 3y = 1, y = 1 and x = 2. Check: 2(1, 2) + 1(2, −3) = (4, 1) ✓. Second: (3, 6) = 3(1, 2), so both columns lie on the line y = 2x, and (2, 4) is on that line. It is a combination, but not uniquely: 2(1, 2) + 0(3, 6) and −1(1, 2) + 1(3, 6) both give (2, 4), and so do infinitely many other pairs. That is a first sight of infinitely many solutions (see the lesson on solution sets).'
          }
        ],
        exercises: [
          {
            task: 'A sensor records y = 4, 11 and 24 at t = 1, 2 and 3. Find the quadratic y = c₀ + c₁t + c₂t² through these points: build A with columns 1, t and t², check its determinant is not zero, then solve with `np.linalg.solve`. Print exactly `c0 = 3.00, c1 = -2.00, c2 = 3.00` (your numbers, 2 decimals).',
            starter: `import numpy as np

t = np.array([1.0, 2.0, 3.0])
y = np.array([4.0, 11.0, 24.0])

# Build A with columns 1, t and t**2, then solve A c = y.
A = np.zeros((3, 3))
c = np.zeros(3)
print(f'c0 = {c[0]:.2f}, c1 = {c[1]:.2f}, c2 = {c[2]:.2f}')`,
            hint: '`np.column_stack([np.ones(3), t, t**2])` makes the three columns. Test `abs(np.linalg.det(A)) > 1e-12` before calling `np.linalg.solve(A, y)`.',
            solution: `import numpy as np

t = np.array([1.0, 2.0, 3.0])
y = np.array([4.0, 11.0, 24.0])

A = np.column_stack([np.ones(3), t, t**2])
if abs(np.linalg.det(A)) > 1e-12:
    c = np.linalg.solve(A, y)
    print(f'c0 = {c[0]:.2f}, c1 = {c[1]:.2f}, c2 = {c[2]:.2f}')`,
            output: `c0 = 3.00, c1 = -2.00, c2 = 3.00`
          },
          {
            task: 'M below is the augmented matrix of x + y + z = 6, 2x + 3y + z = 11, x − y + 2z = 5, stored as a list of rows. Write `replace(M, i, j, k)` that performs Rᵢ → Rᵢ + kRⱼ (rows numbered from 0). Apply R₁ → R₁ − 2R₀, then R₂ → R₂ − R₀, then R₂ → R₂ + 2R₁. Print the three rows, one per line, as Python lists, then print `z = 3.0`, where z is the last entry of row 2 divided by the entry before it.',
            starter: `M = [[1, 1, 1, 6],
     [2, 3, 1, 11],
     [1, -1, 2, 5]]

def replace(M, i, j, k):
    # Replace row i by row i + k times row j.
    pass

for row in M:
    print(row)`,
            hint: 'Build the new row with a list comprehension over the positions: `[a + k * b for a, b in zip(M[i], M[j])]`, and store it back in `M[i]`. After the three operations the last row should be [0, 0, -1, -3].',
            solution: `M = [[1, 1, 1, 6],
     [2, 3, 1, 11],
     [1, -1, 2, 5]]

def replace(M, i, j, k):
    M[i] = [a + k * b for a, b in zip(M[i], M[j])]

replace(M, 1, 0, -2)
replace(M, 2, 0, -1)
replace(M, 2, 1, 2)
for row in M:
    print(row)
z = M[2][3] / M[2][2]
print(f'z = {z}')`,
            output: `[1, 1, 1, 6]
[0, 1, -1, -1]
[0, 0, -1, -3]
z = 3.0`
          }
        ]
      },
      {
        id: 'la-gaussian-elimination',
        title: 'Gaussian elimination',
        summary: 'Reduce any augmented matrix to row echelon and reduced row echelon form, find the pivots, solve by back-substitution, and code elimination with partial pivoting so that it is reliable on a computer.',
        blocks: [
          {
            t: 'p',
            text: 'In the lesson on linear systems you solved a 2 × 2 system with a few well-chosen row operations. **Gaussian elimination** is the version that never needs to be clever. It clears the unknowns column by column, from left to right, until the system is triangular, and then solves from the bottom up. It is named after Gauss, though Chinese mathematicians described it in The Nine Chapters on the Mathematical Art more than 1500 years earlier.'
          },
          {
            t: 'p',
            text: 'Why a triangle? If the last equation contains only the last unknown, the one above it only the last two, and so on, you can read off the last unknown, substitute it into the equation above (which then has one unknown left) and keep climbing. This is **back-substitution**; the job of elimination is to reach a system where it works.'
          },
          {
            t: 'example',
            title: 'Elimination and back-substitution',
            question: 'Solve x + 2y − z = 3, 2x + 5y + z = 14, −x + y + 4z = 9 by Gaussian elimination and back-substitution.',
            steps: [
              'The augmented matrix has rows (1, 2, −1 | 3), (2, 5, 1 | 14) and (−1, 1, 4 | 9). The first **pivot** is the 1 in the top-left corner.',
              'Clear column 1 below the pivot. The multipliers are 2 ÷ 1 = 2 and −1 ÷ 1 = −1. R₂ → R₂ − 2R₁ gives (0, 1, 3 | 8) and R₃ → R₃ + R₁ gives (0, 3, 3 | 12).',
              'Move to column 2, row 2. The pivot is 1 and the multiplier for row 3 is 3 ÷ 1 = 3. R₃ → R₃ − 3R₂ gives (0, 0, −6 | −12).',
              'The system is now triangular: x + 2y − z = 3, y + 3z = 8, −6z = −12.',
              'Back-substitute: z = −12 ÷ (−6) = 2; then y = 8 − 3 × 2 = 2; then x = 3 − 2 × 2 + 2 = 1.',
              'Check in an original equation, say the third: −1 + 2 + 4 × 2 = 9 ✓'
            ],
            answer: '(x, y, z) = (1, 2, 2).'
          },
          {
            t: 'matrix',
            label: 'row echelon form',
            rows: [
              ['1', '2', '−1', '3'],
              ['0', '1', '3', '8'],
              ['0', '0', '−6', '−12']
            ],
            aug: 3
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Row echelon form, reduced row echelon form and pivots',
            text: [
              'A matrix is in **row echelon form** (REF) if any all-zero rows are at the bottom, and the first non-zero entry of each row (its **leading entry**) lies strictly to the right of the leading entry of the row above. The leading entries form a staircase with zeros below it.',
              'It is in **reduced row echelon form** (RREF) if, in addition, every leading entry is 1 and is the only non-zero entry in its column.',
              'The leading entries of an REF are the **pivots**. Their positions are the **pivot positions** and their columns the **pivot columns**.',
              'Every matrix can be reduced to an REF by row operations. The REF is not unique (scale a row and you get another), but the RREF is, so the pivot positions belong to the matrix itself.'
            ]
          },
          {
            t: 'matrix',
            label: 'an REF with pivots 2, 4, 5:',
            rows: [
              ['2', '1', '3', '1'],
              ['0', '0', '4', '2'],
              ['0', '0', '0', '5'],
              ['0', '0', '0', '0']
            ]
          },
          {
            t: 'p',
            text: 'This staircase skips column 2: no row has its leading entry there. That happens when a column has nothing non-zero left at or below the current row, and elimination simply moves on. In the lesson on solution sets a column without a pivot gives a **free variable**.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Gaussian elimination with back-substitution',
            text: [
              '1. Write the augmented matrix [A | b]. Start in column 1, row 1.',
              '2. Choose a **pivot**: a non-zero entry in the current column, in the current row or below (with partial pivoting, the one of largest absolute value). Swap its row up into the current row. If there is none, move to the next column and try again.',
              '3. For each row below, compute the **multiplier** m = (entry below the pivot) ÷ (pivot) and do Rᵢ → Rᵢ − mR(pivot row). This makes every entry below the pivot zero.',
              '4. Move down one row and right one column, and repeat until you run out of rows or columns. The matrix is now in REF.',
              '5. **Back-substitution**: solve the last pivot equation for its unknown, substitute upwards, and repeat to the top.'
            ]
          },
          {
            t: 'p',
            text: 'Back-substitution in formula form: with an upper triangular matrix U (zeros below the diagonal) and right-hand side c, work from i = n down to 1 and set `xᵢ = (cᵢ − Σⱼ₍ⱼ>ᵢ₎ uᵢⱼxⱼ) ÷ uᵢᵢ`. Every xⱼ in the sum is already known, because j > i.'
          },
          {
            t: 'code',
            title: 'Back-substitution from scratch',
            code: `import numpy as np

def back_sub(U, c):
    n = len(c)
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):        # last row first
        known = U[i, i + 1:] @ x[i + 1:]  # sum of u_ij x_j, j > i
        x[i] = (c[i] - known) / U[i, i]
    return x

# The triangular system reached in the worked example
U = np.array([[1.0, 2.0, -1.0],
              [0.0, 1.0, 3.0],
              [0.0, 0.0, -6.0]])
c = np.array([3.0, 8.0, -12.0])
x = back_sub(U, c)
print('x =', ', '.join(f'{v:.4f}' for v in x))
print('U @ x =', U @ x)`,
            output: `x = 1.0000, 2.0000, 2.0000
U @ x = [  3.   8. -12.]`,
            explain: [
              '`range(n - 1, -1, -1)` counts down n − 1, …, 1, 0, so the last unknown is found first, as in back-substitution by hand.',
              '`U[i, i + 1:] @ x[i + 1:]` is the sum Σ uᵢⱼxⱼ over the unknowns to the right of the diagonal, all of which are already known.',
              'Dividing by the diagonal entry `U[i, i]` gives xᵢ. The result (1, 2, 2) matches the worked example, and U @ x reproduces c.'
            ]
          },
          {
            t: 'p',
            text: 'Instead of back-substituting, you can keep going: scale each pivot to 1 and also clear the entries **above** each pivot. The result is the RREF, from which the solution can be read directly. This variant is **Gauss–Jordan elimination**. It takes about 50% more arithmetic than elimination plus back-substitution, so solvers stop at the REF, but it comes into its own in the lesson on inverses, where it computes A⁻¹.'
          },
          {
            t: 'example',
            title: 'A zero pivot, a swap and the RREF',
            question: 'Solve x + 2y + z = 5, 2x + 4y + z = 7, x + y + 2z = 6, and carry on to the RREF.',
            steps: [
              'R₂ → R₂ − 2R₁ gives (0, 0, −1 | −3) and R₃ → R₃ − R₁ gives (0, −1, 1 | 1).',
              'Column 2 has a 0 where the pivot should be (row 2). We cannot divide by 0, but row 3 has −1 in that column, so swap R₂ ↔ R₃. The rows are now (1, 2, 1 | 5), (0, −1, 1 | 1) and (0, 0, −1 | −3): already an REF.',
              'Make the pivots 1: R₂ → −R₂ gives (0, 1, −1 | −1) and R₃ → −R₃ gives (0, 0, 1 | 3).',
              'Clear above the third pivot: R₂ → R₂ + R₃ gives (0, 1, 0 | 2) and R₁ → R₁ − R₃ gives (1, 2, 0 | 2).',
              'Clear above the second pivot: R₁ → R₁ − 2R₂ gives (1, 0, 0 | −2).',
              'Check: −2 + 4 + 3 = 5 ✓, −4 + 8 + 3 = 7 ✓ and −2 + 2 + 6 = 6 ✓.'
            ],
            answer: '(x, y, z) = (−2, 2, 3). A zero pivot is fixed by a row swap whenever a non-zero entry sits below it.'
          },
          {
            t: 'matrix',
            label: 'RREF =',
            rows: [
              ['1', '0', '0', '−2'],
              ['0', '1', '0', '2'],
              ['0', '0', '1', '3']
            ],
            aug: 3
          },
          {
            t: 'code',
            title: 'Exact RREF with fractions',
            code: `from fractions import Fraction

def rref(rows):
    M = [[Fraction(v) for v in row] for row in rows]
    m, n = len(M), len(M[0])
    r, pivots = 0, []                 # next pivot row, pivot columns
    for c in range(n):
        p = next((i for i in range(r, m) if M[i][c] != 0), None)
        if p is None:
            continue                  # no pivot in this column
        M[r], M[p] = M[p], M[r]       # swap it up
        M[r] = [v / M[r][c] for v in M[r]]          # pivot -> 1
        for i in range(m):            # clear above and below
            if i != r and M[i][c] != 0:
                k = M[i][c]
                M[i] = [a - k * b for a, b in zip(M[i], M[r])]
        pivots.append(c)
        r += 1
        if r == m:
            break
    return M, pivots

M, piv = rref([[1, 2, 1, 5], [2, 4, 1, 7], [1, 1, 2, 6]])
for row in M:
    print('  '.join(f'{str(v):>3}' for v in row))
print('pivot columns:', [c + 1 for c in piv])`,
            output: `  1    0    0   -2
  0    1    0    2
  0    0    1    3
pivot columns: [1, 2, 3]`,
            explain: [
              '`Fraction` does exact arithmetic with whole-number tops and bottoms, so there is no rounding at all and any non-zero pivot will do. This is the right tool for checking hand calculations, not for large systems.',
              'For each column the code finds a non-zero entry at or below row r, swaps it up, scales it to 1 and clears its column above and below: Gauss–Jordan elimination. A column with no pivot is skipped, as in the REF with a skipped column above.',
              'The output is the RREF of Example 2, [I | (−2, 2, 3)]. In the lesson on solution sets the same function reveals free variables and inconsistent systems.'
            ]
          },
          {
            t: 'check',
            q: 'Suppose that after clearing column 1 of a 3 × 3 system, column 2 had zeros in both row 2 and row 3. What does elimination do, and what does it tell you about the system?',
            a: 'There is no pivot available in column 2, so elimination moves on to column 3, still in row 2. Column 2 ends up with no pivot, so the 3 × 3 matrix has fewer than 3 pivots. So the system has no solution or infinitely many, never exactly one (see the lesson on solution sets): the matrix is singular.'
          },
          {
            t: 'p',
            text: 'How much work is elimination? To clear column k of an n × n system, each of the n − k rows below needs one multiplier and about n − k + 1 multiply-and-subtract steps. Adding up over all columns gives about n³/3 multiplications and n³/3 subtractions: roughly **2n³/3 arithmetic operations**. Back-substitution needs only about n². For n = 1000 that is about 6.7 × 10⁸ operations, well under a second on a laptop. Doubling n multiplies the work by 8.'
          },
          {
            t: 'p',
            text: 'So far a pivot only had to be non-zero. On a computer that is not enough. Every operation rounds to about 16 significant figures, and a **tiny** pivot creates huge multipliers that magnify the rounding. The cure is **partial pivoting**: in each column, choose as pivot the entry of largest absolute value at or below the current row, and swap it up. Then every multiplier has size at most 1, and rounding errors stay small.'
          },
          {
            t: 'example',
            title: 'Why tiny pivots are dangerous',
            question: 'Pretend to be a computer that keeps only 3 significant figures, rounding after every step. Solve 0.0001x + y = 1, x + y = 2, first without and then with partial pivoting. (Exactly, x = 1.0001… and y = 0.9998….)',
            steps: [
              'Without pivoting the pivot is 0.0001, so the multiplier is 1 ÷ 0.0001 = 10 000.',
              'R₂ → R₂ − 10 000R₁: the y-coefficient is 1 − 10 000 = −9999, which rounds to −10 000; the right side is 2 − 10 000 = −9998, which also rounds to −10 000.',
              'Back-substitute: y = −10 000 ÷ (−10 000) = 1.00, then 0.0001x = 1 − 1.00 = 0, so x = 0. That is completely wrong.',
              'What went wrong: the huge multiplier swamped row 2. After rounding, its 1 and 2 had vanished, so the second equation was effectively lost.',
              'With partial pivoting, |1| > |0.0001|, so swap first: rows (1, 1 | 2) and (0.0001, 1 | 1). The multiplier is now 0.0001.',
              'R₂ → R₂ − 0.0001R₁: y-coefficient 1 − 0.0001 = 0.9999 → 1.00; right side 1 − 0.0002 = 0.9998 → 1.00. So y = 1.00 and x = 2 − 1.00 = 1.00.'
            ],
            answer: 'Without pivoting: x = 0, y = 1.00, with x badly wrong. With partial pivoting: x = 1.00, y = 1.00, both correct to 3 significant figures.'
          },
          {
            t: 'code',
            title: 'The same failure in double precision',
            code: `import numpy as np

def eliminate(M, pivoting):
    M = M.astype(float)                     # work on a copy
    n = len(M)
    for k in range(n):
        if pivoting:
            p = k + np.argmax(np.abs(M[k:, k]))
            M[[k, p]] = M[[p, k]]           # swap largest up
        for i in range(k + 1, n):
            M[i] = M[i] - (M[i, k] / M[k, k]) * M[k]
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):
        x[i] = (M[i, n] - M[i, i + 1:n] @ x[i + 1:]) / M[i, i]
    return x

M = np.array([[1e-20, 1.0, 1.0],
              [1.0, 1.0, 2.0]])            # [A | b]
for pivoting in [False, True]:
    x, y = eliminate(M, pivoting)
    print(f'pivoting {pivoting!s:5}: x = {x:.4f}, y = {y:.4f},'
          f' x + y = {x + y:.4f} (should be 2)')`,
            output: `pivoting False: x = 0.0000, y = 1.0000, x + y = 1.0000 (should be 2)
pivoting True : x = 1.0000, y = 1.0000, x + y = 2.0000 (should be 2)`,
            explain: [
              'The system is 10⁻²⁰x + y = 1, x + y = 2, whose exact solution is x ≈ 1, y ≈ 1. Double precision keeps about 16 significant figures, so a multiplier of 10²⁰ wipes out everything else in row 2, just like the 3-figure example.',
              '`np.argmax(np.abs(M[k:, k]))` finds the largest entry in the column at or below row k; adding k turns it into a row number. Swapping it up is partial pivoting.',
              'Without pivoting the answer x = 0 does not even satisfy x + y = 2. With pivoting both equations hold. The fix needs only one comparison per row.'
            ]
          },
          {
            t: 'note',
            text: 'Partial pivoting is what `np.linalg.solve` does: it calls the LAPACK routine for an LU factorisation with partial pivoting (see the lesson on solution sets). It is reliable for almost every matrix met in practice. What it cannot rescue is a problem that is badly conditioned in itself, where tiny changes in the data really do cause large changes in the answer; that is measured by the condition number in the lesson on Cramer’s rule.'
          },
          {
            t: 'p',
            text: 'Now a larger example. A metal rod has its ends held at 100 °C and 20 °C, and a heating wire along it adds heat evenly. Mark 11 equally spaced points with temperatures T₀, …, T₁₀. In the steady state each interior point balances its neighbours: `−Tᵢ₋₁ + 2Tᵢ − Tᵢ₊₁ = q`, where q is the heat added at each point (here q = 5 in suitable units). With q = 0 this says Tᵢ = (Tᵢ₋₁ + Tᵢ₊₁)/2: each point is the average of its neighbours, and the temperature falls in a straight line. The nine equations for T₁, …, T₉ form a 9 × 9 system in which each row has only three non-zero entries.'
          },
          {
            t: 'code',
            title: 'Temperatures along a heated rod',
            code: `import numpy as np
from bedrock import plot, show

def gauss_solve(A, b):
    M = np.column_stack([A, b]).astype(float)
    n = len(b)
    for k in range(n):
        p = k + np.argmax(np.abs(M[k:, k]))
        if abs(M[p, k]) < 1e-12:
            return None                      # no pivot: singular
        M[[k, p]] = M[[p, k]]
        for i in range(k + 1, n):
            M[i] = M[i] - (M[i, k] / M[k, k]) * M[k]
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):
        x[i] = (M[i, n] - M[i, i + 1:n] @ x[i + 1:]) / M[i, i]
    return x

N, q, left, right = 10, 5.0, 100.0, 20.0
n = N - 1                                    # interior points
A = 2 * np.eye(n) - np.eye(n, k=1) - np.eye(n, k=-1)
b = np.full(n, q)
b[0] += left                                 # known end values
b[-1] += right
T = np.concatenate([[left], gauss_solve(A, b), [right]])
print('T =', ', '.join(f'{v:.1f}' for v in T))
i = int(np.argmax(T))
print(f'hottest: point {i}, {T[i]:.1f} °C')
plot(range(N + 1), T, label='heater on (q = 5)')
plot(range(N + 1), np.linspace(left, right, N + 1), label='q = 0')
show(title='Steady temperatures along a rod',
     xlabel='point i', ylabel='temperature (°C)')`,
            output: `T = 100.0, 114.5, 124.0, 128.5, 128.0, 122.5, 112.0, 96.5, 76.0, 50.5, 20.0
hottest: point 3, 128.5 °C`,
            explain: [
              '`2 * np.eye(n) - np.eye(n, k=1) - np.eye(n, k=-1)` builds the matrix with 2 on the diagonal and −1 just above and below it: row i is the left side −Tᵢ₋₁ + 2Tᵢ − Tᵢ₊₁.',
              'The end temperatures are known, so they move to the right-hand side: the first equation is 2T₁ − T₂ = q + T₀, which is why 100 is added to `b[0]`.',
              '`gauss_solve` is the elimination method of this lesson with partial pivoting. The heater lifts the middle of the rod above both ends; the hottest point is 3, at 128.5 °C.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Steady temperatures along a heated rod',
              xlabel: 'point i',
              ylabel: 'temperature (°C)',
              series: [
                {
                  kind: 'line',
                  x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                  y: [100, 114.5, 124, 128.5, 128, 122.5, 112, 96.5, 76, 50.5, 20],
                  label: 'heater on (q = 5)'
                },
                { kind: 'line', x: [0, 10], y: [100, 20], label: 'heater off (q = 0)', dashed: true }
              ],
              marks: [
                { x: 3, y: 128.5, label: 'hottest: 128.5 °C' }
              ]
            }
          },
          {
            t: 'p',
            text: 'You can check the answer without a computer. With q = 0 the solution is the straight line from 100 to 20. The heater adds the bump (q/2) × i × (10 − i), a parabola that is 0 at both ends, and substituting shows it gives exactly q in each equation. At point 3: 100 − 8 × 3 + 2.5 × 3 × 7 = 128.5 ✓. Real simulations use the same equations with millions of points in three dimensions, where special solvers exploit all the zeros.'
          },
          {
            t: 'note',
            text: 'Pitfalls by hand: forgetting to apply a row operation to the right-hand side; using a row that has already been a pivot row to clear a column further left, which puts back the zeros you made; and slips with fractions (choose convenient pivots, or scale rows to clear denominators). Always check your answer in the **original** equations: a slip during elimination is built into the reduced system too, so checking there proves nothing.'
          }
        ],
        practice: [
          {
            q: 'Solve 2x + y − z = 1, 4x + 3y + z = 13, −2x + 2y + 3z = 11 by Gaussian elimination and back-substitution.',
            a: 'Rows: (2, 1, −1 | 1), (4, 3, 1 | 13), (−2, 2, 3 | 11). Pivot 2; multipliers 2 and −1. R₂ → R₂ − 2R₁ gives (0, 1, 3 | 11); R₃ → R₃ + R₁ gives (0, 3, 2 | 12). Pivot 1 in column 2; R₃ → R₃ − 3R₂ gives (0, 0, −7 | −21). Back-substitute: z = 3, y = 11 − 3 × 3 = 2, and 2x = 1 − 2 + 3 = 2, so x = 1. Check the third equation: −2 + 4 + 9 = 11 ✓.'
          },
          {
            q: 'Find the RREF of the matrix with rows (1, 2, 1, 4), (2, 4, 3, 9) and (1, 2, 2, 5). Which columns are pivot columns?',
            a: 'R₂ → R₂ − 2R₁ gives (0, 0, 1, 1); R₃ → R₃ − R₁ gives (0, 0, 1, 1). Column 2 has no non-zero entry below row 1, so move to column 3: the pivot is the 1 in row 2, and R₃ → R₃ − R₂ gives a zero row. Clear above the pivot: R₁ → R₁ − R₂ gives (1, 2, 0, 3). RREF rows: (1, 2, 0, 3), (0, 0, 1, 1), (0, 0, 0, 0). The pivot columns are 1 and 3.'
          },
          {
            q: 'Partial pivoting is used on a system whose first column is (1, −4, 3). Which row becomes the first pivot row, and what are the two multipliers?',
            a: 'The entry of largest absolute value in column 1 is −4, so row 2 is swapped to the top and −4 is the pivot. The multipliers for the other rows are 1 ÷ (−4) = −0.25 and 3 ÷ (−4) = −0.75. Both have size at most 1, which is the point of partial pivoting.'
          },
          {
            q: 'A computer solves a dense 2000 × 2000 system in 1.5 seconds. Roughly how long should 4000 × 4000 and 10 000 × 10 000 systems take?',
            a: 'Elimination takes about 2n³/3 operations, so the time grows like n³. Doubling n multiplies the time by 2³ = 8: about 12 seconds. Multiplying n by 5 multiplies it by 5³ = 125: about 190 seconds, a little over 3 minutes (if the computer’s memory and speed keep up).'
          }
        ],
        exercises: [
          {
            task: 'Write `back_sub(U, c)` that solves Ux = c for an upper triangular U by back-substitution, and use it on the 4 × 4 system below. Print the solution as `x = 1.00, -2.00, 0.50, 3.00` (your numbers, 2 decimals, separated by commas).',
            starter: `import numpy as np

U = np.array([[2.0, 1.0, -1.0, 3.0],
              [0.0, 1.0, 2.0, -1.0],
              [0.0, 0.0, 4.0, 1.0],
              [0.0, 0.0, 0.0, 2.0]])
c = np.array([8.5, -4.0, 5.0, 6.0])

def back_sub(U, c):
    x = np.zeros(len(c))
    # Fill in x from the last row up to the first.
    return x

x = back_sub(U, c)
print('x =', ', '.join(f'{v:.2f}' for v in x))`,
            hint: 'Loop `for i in range(n - 1, -1, -1)` and set `x[i] = (c[i] - U[i, i + 1:] @ x[i + 1:]) / U[i, i]`. The last row gives x₄ = 6 ÷ 2 = 3.',
            solution: `import numpy as np

U = np.array([[2.0, 1.0, -1.0, 3.0],
              [0.0, 1.0, 2.0, -1.0],
              [0.0, 0.0, 4.0, 1.0],
              [0.0, 0.0, 0.0, 2.0]])
c = np.array([8.5, -4.0, 5.0, 6.0])

def back_sub(U, c):
    n = len(c)
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):
        x[i] = (c[i] - U[i, i + 1:] @ x[i + 1:]) / U[i, i]
    return x

x = back_sub(U, c)
print('x =', ', '.join(f'{v:.2f}' for v in x))`,
            output: `x = 1.00, -2.00, 0.50, 3.00`
          },
          {
            task: 'The starter eliminates without pivoting, so it divides by the 0 in the top-left corner and prints `nan`. Add partial pivoting: before clearing column k, find the row p ≥ k with the largest |M[p, k]| and swap rows k and p. Print the solution as `x = 1.00, 2.00, -1.00, 1.00` (your numbers, 2 decimals).',
            starter: `import numpy as np

A = np.array([[0.0, 2.0, 1.0, -1.0],
              [1.0, 1.0, 0.0, 2.0],
              [2.0, 1.0, 3.0, 1.0],
              [1.0, -1.0, 2.0, 3.0]])
b = np.array([2.0, 5.0, 2.0, 0.0])

def solve(A, b):
    M = np.column_stack([A, b])
    n = len(b)
    for k in range(n):
        # Partial pivoting goes here.
        for i in range(k + 1, n):
            with np.errstate(all='ignore'):
                M[i] = M[i] - (M[i, k] / M[k, k]) * M[k]
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):
        with np.errstate(all='ignore'):
            x[i] = (M[i, n] - M[i, i + 1:n] @ x[i + 1:]) / M[i, i]
    return x

x = solve(A, b)
print('x =', ', '.join(f'{v:.2f}' for v in x))`,
            hint: '`p = k + np.argmax(np.abs(M[k:, k]))` gives the row of the largest entry at or below row k, and `M[[k, p]] = M[[p, k]]` swaps two rows of a NumPy array.',
            solution: `import numpy as np

A = np.array([[0.0, 2.0, 1.0, -1.0],
              [1.0, 1.0, 0.0, 2.0],
              [2.0, 1.0, 3.0, 1.0],
              [1.0, -1.0, 2.0, 3.0]])
b = np.array([2.0, 5.0, 2.0, 0.0])

def solve(A, b):
    M = np.column_stack([A, b])
    n = len(b)
    for k in range(n):
        p = k + np.argmax(np.abs(M[k:, k]))
        M[[k, p]] = M[[p, k]]
        for i in range(k + 1, n):
            M[i] = M[i] - (M[i, k] / M[k, k]) * M[k]
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):
        x[i] = (M[i, n] - M[i, i + 1:n] @ x[i + 1:]) / M[i, i]
    return x

x = solve(A, b)
print('x =', ', '.join(f'{v:.2f}' for v in x))`,
            output: `x = 1.00, 2.00, -1.00, 1.00`
          },
          {
            task: 'A rod has 21 points T₀, …, T₂₀ with T₀ = 60 and T₂₀ = 20, and a heater with q = 0.5, so each interior point satisfies −Tᵢ₋₁ + 2Tᵢ − Tᵢ₊₁ = 0.5. Build the 19 × 19 system, check its determinant is not zero, solve it with `np.linalg.solve`, and print the hottest point as `hottest: point 6, T = 69.00` (your numbers, 2 decimals).',
            starter: `import numpy as np

N, q, left, right = 20, 0.5, 60.0, 20.0
n = N - 1

# Build A (2 on the diagonal, -1 next to it) and b, then solve.
A = np.eye(n)
b = np.zeros(n)
T = np.zeros(N + 1)
i = int(np.argmax(T))
print(f'hottest: point {i}, T = {T[i]:.2f}')`,
            hint: 'Copy the heated-rod code: `A = 2 * np.eye(n) - np.eye(n, k=1) - np.eye(n, k=-1)`, `b = np.full(n, q)`, then add the end temperatures to `b[0]` and `b[-1]`. Put the ends back with `np.concatenate` before finding the largest value.',
            solution: `import numpy as np

N, q, left, right = 20, 0.5, 60.0, 20.0
n = N - 1

A = 2 * np.eye(n) - np.eye(n, k=1) - np.eye(n, k=-1)
b = np.full(n, q)
b[0] += left
b[-1] += right
if abs(np.linalg.det(A)) > 1e-12:
    inner = np.linalg.solve(A, b)
    T = np.concatenate([[left], inner, [right]])
    i = int(np.argmax(T))
    print(f'hottest: point {i}, T = {T[i]:.2f}')`,
            output: `hottest: point 6, T = 69.00`
          }
        ]
      },
      {
        id: 'la-solution-sets',
        title: 'Solution sets, rank and LU factorisation',
        summary: 'Decide whether a system has no solution, exactly one or infinitely many, describe infinite solution sets with free variables in parametric vector form, use rank, solve homogeneous systems, and factorise A = LU to solve many systems quickly.',
        blocks: [
          {
            t: 'p',
            text: 'Elimination always finishes, but not always with a neat triangle and one answer. This lesson answers three questions about any system Ax = b: is there a solution, is it the only one, and if not, what do all the solutions look like?'
          },
          {
            t: 'p',
            text: 'With two unknowns the row picture (see the lesson on linear systems) shows every possibility. Two lines can cross at one point (one solution), be parallel (no solution) or be the same line written twice (infinitely many solutions: every point on it). Three equations in two unknowns are three lines, which usually do not share a point.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Three equations, two unknowns: no common point',
              xlabel: 'x',
              ylabel: 'y',
              series: [
                { kind: 'line', x: [-1, 5], y: [5, -1], label: 'x + y = 4' },
                { kind: 'line', x: [-1, 5], y: [-1, 5], label: 'x − y = 0' },
                { kind: 'line', x: [-1, 5], y: [1.5, 4.5], label: 'x − 2y = −4' }
              ],
              marks: [
                { x: 2, y: 2, label: '(2, 2)' },
                { x: 4, y: 4, label: '(4, 4)' },
                { x: 1.333, y: 2.667, label: '(4/3, 8/3)' }
              ]
            }
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'One, none or infinitely many',
            text: [
              'A linear system has either no solution, exactly one solution, or infinitely many solutions. It can never have exactly two (or any other finite number greater than one).'
            ]
          },
          {
            t: 'p',
            text: 'The proof takes one line. Suppose x and y are two different solutions, so Ax = b and Ay = b. For any number t, `A(x + t(y − x)) = Ax + t(Ay − Ax) = b + t(b − b) = b`. So every point on the line through x and y is a solution. Linearity is essential: the non-linear x² = 4 has exactly two solutions.'
          },
          {
            t: 'p',
            text: 'To tell which case you are in, reduce `[A | b]` to an echelon form and look at where the pivots are.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Reading the solution set from an echelon form',
            text: [
              '**No solution** (inconsistent) exactly when an echelon form of `[A | b]` has a row (0, 0, …, 0 | c) with c ≠ 0, which says 0 = c. Equivalently, the last column is a pivot column.',
              'Otherwise the system is **consistent**. The unknowns belonging to pivot columns are **basic variables**; the others are **free variables**, which can take any value.',
              '**Exactly one solution** when the system is consistent and every column of A is a pivot column (no free variables).',
              '**Infinitely many solutions** when the system is consistent and there is at least one free variable. Each basic variable is then a formula in the free ones.'
            ]
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Rank',
            text: [
              'The **rank** of a matrix is the number of pivots in any echelon form of it (the same for every echelon form, because the RREF is unique). It is never more than the number of rows or the number of columns.',
              'For an m × n system: it is consistent exactly when `rank A = rank [A | b]`, and then it has `n − rank A` free variables. So it has a unique solution when rank A = n.'
            ]
          },
          {
            t: 'p',
            text: 'Some quick consequences. A system with fewer equations than unknowns (m < n) can never have a unique solution, because rank A ≤ m < n leaves at least one free variable. If rank A = m, there is a pivot in every row, so no row can become (0 … 0 | c) and the system is consistent for **every** b. A square n × n system with rank n therefore has exactly one solution for every b. In the lesson on column space, null space and rank, rank becomes the dimension of the column space.'
          },
          {
            t: 'code',
            title: 'Classify systems by rank',
            code: `import numpy as np

def classify(A, b):
    A = np.array(A, dtype=float)
    Ab = np.column_stack([A, b])
    rA = np.linalg.matrix_rank(A)
    rAb = np.linalg.matrix_rank(Ab)
    n = A.shape[1]
    if rA < rAb:
        return f'rank A = {rA}, rank [A|b] = {rAb}: no solution'
    if rA == n:
        return f'rank A = {rA} = n: exactly one solution'
    return f'rank A = {rA} < n = {n}: infinitely many, {n - rA} free'

print(classify([[1, 2], [3, -1]], [5, 1]))             # crossing
print(classify([[1, 2], [2, 4]], [5, 3]))              # parallel
print(classify([[1, 2], [2, 4]], [5, 10]))             # same line
print(classify([[1, 1], [1, -1], [1, -2]], [4, 0, -4]))  # chart`,
            output: `rank A = 2 = n: exactly one solution
rank A = 1, rank [A|b] = 2: no solution
rank A = 1 < n = 2: infinitely many, 1 free
rank A = 2, rank [A|b] = 3: no solution`,
            explain: [
              '`np.linalg.matrix_rank` returns the number of pivots. It uses a small tolerance, so a rounding leftover like 10⁻¹⁷ counts as zero.',
              'Comparing rank A with rank [A | b] is the consistency test: if attaching b adds a pivot, b brought in an impossible equation 0 = c.',
              'The last system is the three lines in the chart: rank A = 2 but rank [A | b] = 3, so the lines have no common point.'
            ]
          },
          {
            t: 'example',
            title: 'Traffic around a block: a free variable',
            question: 'Four one-way streets run round a block, A → B → C → D → A, carrying x₁, x₂, x₃, x₄ vehicles per hour. 400 per hour enter at A, 300 leave at B, 200 enter at C and 300 leave at D. At each junction the flow in equals the flow out. Find all possible flows.',
            steps: [
              'Junction A: 400 + x₄ = x₁, so x₁ − x₄ = 400. B: x₁ = x₂ + 300, so x₁ − x₂ = 300. C: x₂ + 200 = x₃, so x₂ − x₃ = −200. D: x₃ = x₄ + 300, so x₃ − x₄ = 300.',
              'Augmented rows: (1, 0, 0, −1 | 400), (1, −1, 0, 0 | 300), (0, 1, −1, 0 | −200), (0, 0, 1, −1 | 300).',
              'R₂ → R₂ − R₁ gives (0, −1, 0, 1 | −100). R₃ → R₃ + R₂ gives (0, 0, −1, 1 | −300). R₄ → R₄ + R₃ gives (0, 0, 0, 0 | 0).',
              'The zero row says 0 = 0: one equation was redundant, because the total flow in (400 + 200) already equals the total out (300 + 300). There is no row (0 … 0 | c) with c ≠ 0, so the system is consistent.',
              'Scale rows 2 and 3 by −1. The pivots are in columns 1, 2, 3, so rank A = 3 and x₄ is free: call it t.',
              'Read off: x₁ = 400 + t, x₂ = 100 + t, x₃ = 300 + t, x₄ = t.'
            ],
            answer: 'x = (400, 100, 300, 0) + t(1, 1, 1, 1). Since the streets are one-way, every flow must be at least 0, so t ≥ 0.'
          },
          {
            t: 'matrix',
            label: 'RREF =',
            rows: [
              ['1', '0', '0', '−1', '400'],
              ['0', '1', '0', '−1', '100'],
              ['0', '0', '1', '−1', '300'],
              ['0', '0', '0', '0', '0']
            ],
            aug: 4
          },
          {
            t: 'p',
            text: 'The answer is in **parametric vector form**: a particular solution (400, 100, 300, 0) plus any multiple of the direction (1, 1, 1, 1). Geometrically it is a line in R⁴ that misses the origin, like the lines in vector form from the lesson on span. Physically, (1, 1, 1, 1) is extra traffic circling the block, which adds equally to the flow into and out of every junction, so junction counts cannot detect it. Pinning down t needs one more measurement, such as a count on street D → A. Limits narrow the range: if street B → C carries at most 250 vehicles per hour, then 100 + t ≤ 250, so 0 ≤ t ≤ 150.'
          },
          {
            t: 'code',
            title: 'Free variables from the RREF',
            code: `from fractions import Fraction

def rref(rows):
    M = [[Fraction(v) for v in row] for row in rows]
    m, n = len(M), len(M[0])
    r, pivots = 0, []
    for c in range(n):
        p = next((i for i in range(r, m) if M[i][c] != 0), None)
        if p is None:
            continue
        M[r], M[p] = M[p], M[r]
        M[r] = [v / M[r][c] for v in M[r]]
        for i in range(m):
            if i != r and M[i][c] != 0:
                k = M[i][c]
                M[i] = [a - k * b for a, b in zip(M[i], M[r])]
        pivots.append(c)
        r += 1
        if r == m:
            break
    return M, pivots

# Junctions A, B, C, D; unknowns x1..x4 (vehicles per hour)
rows = [[1, 0, 0, -1, 400],
        [1, -1, 0, 0, 300],
        [0, 1, -1, 0, -200],
        [0, 0, 1, -1, 300]]
M, piv = rref(rows)
for row in M:
    print('  '.join(f'{str(v):>4}' for v in row))
print('pivot columns:', [c + 1 for c in piv], '-> x4 is free')
for t in [0, 50, 150]:
    x = [400 + t, 100 + t, 300 + t, t]
    ok = all(sum(a * v for a, v in zip(r[:4], x)) == r[4] for r in rows)
    print(f't = {t:3}: x = {x}, satisfies all four: {ok}')`,
            output: `   1     0     0    -1   400
   0     1     0    -1   100
   0     0     1    -1   300
   0     0     0     0     0
pivot columns: [1, 2, 3] -> x4 is free
t =   0: x = [400, 100, 300, 0], satisfies all four: True
t =  50: x = [450, 150, 350, 50], satisfies all four: True
t = 150: x = [550, 250, 450, 150], satisfies all four: True`,
            explain: [
              '`rref` is the exact Gauss–Jordan function from the lesson on Gaussian elimination. It returns the RREF and the list of pivot columns.',
              'Columns 1, 2 and 3 have pivots and column 4 does not, so x₄ is the free variable. The bottom row is all zeros, including the right-hand side, so the system is consistent.',
              'The loop substitutes three members of the family into the original equations. Each one satisfies all four, as the parametric form promises.'
            ]
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Particular plus homogeneous',
            text: [
              'If p is any one solution of Ax = b, then the solutions of Ax = b are exactly the vectors `x = p + h`, where h is a solution of the **homogeneous** system `Ah = 0`.'
            ]
          },
          {
            t: 'p',
            text: 'Why: if Ax = b then `A(x − p) = b − b = 0`, so h = x − p solves Ah = 0; and if Ah = 0 then `A(p + h) = b + 0 = b`. In the traffic example p = (400, 100, 300, 0) and the homogeneous solutions are t(1, 1, 1, 1). So the solution set of Ax = b is the solution set of Ax = 0 shifted to pass through p. The set of all h with Ah = 0 is called the **null space** of A, the subject of the lesson on column space, null space and rank.'
          },
          {
            t: 'p',
            text: 'A **homogeneous** system Ax = 0 is always consistent, because x = 0 (the **trivial solution**) works. It has other, **non-trivial** solutions exactly when there is a free variable, that is, when rank A < n. In particular, a homogeneous system with more unknowns than equations always has non-trivial solutions. Balancing a chemical equation is a natural example: we need whole numbers of molecules, not all zero, that conserve every kind of atom.'
          },
          {
            t: 'example',
            title: 'Balancing photosynthesis',
            question: 'Find whole numbers a, b, c, d, not all zero, with a CO₂ + b H₂O → c C₆H₁₂O₆ + d O₂ (carbon dioxide and water make glucose and oxygen).',
            steps: [
              'Count each kind of atom on both sides. Carbon: a = 6c. Hydrogen: 2b = 12c. Oxygen: 2a + b = 6c + 2d.',
              'As a homogeneous system in (a, b, c, d): a − 6c = 0, 2b − 12c = 0 and 2a + b − 6c − 2d = 0. Three equations in four unknowns, so there must be a non-trivial solution.',
              'Eliminate: R₃ → R₃ − 2R₁ gives (0, 1, 6, −2 | 0). R₂ → R₂ ÷ 2 gives (0, 1, −6, 0 | 0). R₃ → R₃ − R₂ gives (0, 0, 12, −2 | 0).',
              'Column 4 has no pivot, so d is free. Back-substitute: 12c = 2d gives c = d/6; then b = 6c = d and a = 6c = d.',
              'All solutions: (a, b, c, d) = d(1, 1, 1/6, 1). The smallest whole-number choice is d = 6.'
            ],
            answer: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Check oxygen: 12 + 6 = 18 on the left and 6 + 12 = 18 on the right ✓'
          },
          {
            t: 'check',
            q: 'A homogeneous system has 3 equations and 5 unknowns. Must it have non-trivial solutions? How many free variables can it have?',
            a: 'Yes. The rank is at most 3 (at most one pivot per row), so there are at least 5 − 3 = 2 free variables, and setting one of them to 1 gives a non-trivial solution. In general it has 5 − rank free variables: 2, 3, 4 or 5.'
          },
          {
            t: 'p',
            text: 'Now a practical question. Engineers often solve the **same** A with many right-hand sides: one bridge under many load cases, or the heated rod of the lesson on Gaussian elimination with many heater settings. Every elimination repeats the same row operations on A, so do them once and record the multipliers. That record is a factorisation of A.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'LU factorisation',
            text: [
              'If Gaussian elimination on a square matrix A needs no row swaps, then `A = LU`, where U is the upper triangular matrix that elimination produces and L is **unit lower triangular** (1s on the diagonal, zeros above) with the multiplier ℓᵢₖ used to clear entry (i, k) stored in position (i, k).',
              'To solve Ax = b, write it as L(Ux) = b: first **forward-substitute** Ly = b for y, then **back-substitute** Ux = y for x.',
              'If rows must be swapped, the same holds with the rows of A reordered: `PA = LU` with a permutation matrix P. This is what `np.linalg.solve` computes.'
            ]
          },
          {
            t: 'p',
            text: 'Why the multipliers land in L: elimination applies elementary matrices, E₃E₂E₁A = U, so A = E₁⁻¹E₂⁻¹E₃⁻¹U. Each E⁻¹ undoes one step: it is the identity with +ℓᵢₖ in position (i, k) (see the lesson on linear systems), and multiplied in this order the inverses simply drop each multiplier into its slot. The work: factorising takes about 2n³/3 operations, once; each new right-hand side then needs only about 2n² for the two substitutions. With n = 1000 and 100 right-hand sides that is about 9 × 10⁸ operations instead of 6.7 × 10¹⁰ for 100 separate eliminations: about 77 times less work.'
          },
          {
            t: 'example',
            title: 'An LU factorisation by hand',
            question: 'Factorise A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]] as LU, and use it to solve Ax = (3, 7, 19).',
            steps: [
              'Column 1: the pivot is 2. The multipliers are ℓ₂₁ = 4 ÷ 2 = 2 and ℓ₃₁ = 8 ÷ 2 = 4. R₂ − 2R₁ = (0, 1, 1) and R₃ − 4R₁ = (0, 3, 5).',
              'Column 2: the pivot is 1 and ℓ₃₂ = 3 ÷ 1 = 3. R₃ − 3R₂ = (0, 0, 2).',
              'So U = [[2, 1, 1], [0, 1, 1], [0, 0, 2]] and L = [[1, 0, 0], [2, 1, 0], [4, 3, 1]]. Check row 3 of LU: 4(2, 1, 1) + 3(0, 1, 1) + 1(0, 0, 2) = (8, 7, 9) ✓',
              'Forward-substitute Ly = (3, 7, 19): y₁ = 3, y₂ = 7 − 2 × 3 = 1, y₃ = 19 − 4 × 3 − 3 × 1 = 4.',
              'Back-substitute Ux = (3, 1, 4): x₃ = 4 ÷ 2 = 2, x₂ = 1 − 2 = −1, x₁ = (3 − (−1) − 2) ÷ 2 = 1.'
            ],
            answer: 'L = [[1, 0, 0], [2, 1, 0], [4, 3, 1]], U = [[2, 1, 1], [0, 1, 1], [0, 0, 2]], and x = (1, −1, 2). Check: 8 − 7 + 18 = 19 ✓'
          },
          {
            t: 'matrix',
            label: 'L =',
            rows: [
              ['1', '0', '0'],
              ['2', '1', '0'],
              ['4', '3', '1']
            ]
          },
          {
            t: 'matrix',
            label: 'U =',
            rows: [
              ['2', '1', '1'],
              ['0', '1', '1'],
              ['0', '0', '2']
            ]
          },
          {
            t: 'code',
            title: 'LU from scratch, then many right-hand sides',
            code: `import numpy as np

def lu(A):
    n = len(A)
    U = A.astype(float)
    L = np.eye(n)
    for k in range(n):
        for i in range(k + 1, n):
            L[i, k] = U[i, k] / U[k, k]     # store the multiplier
            U[i] = U[i] - L[i, k] * U[k]
    return L, U

def lu_solve(L, U, b):
    n = len(b)
    y = np.zeros(n)
    for i in range(n):                      # forward: L y = b
        y[i] = b[i] - L[i, :i] @ y[:i]
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):          # back: U x = y
        x[i] = (y[i] - U[i, i + 1:] @ x[i + 1:]) / U[i, i]
    return x

A = np.array([[2, 1, 1], [4, 3, 3], [8, 7, 9]])
L, U = lu(A)
print('L ='); print(L)
print('U ='); print(U)
print('L @ U equals A:', np.allclose(L @ U, A))
for b in [[3, 7, 19], [4, 10, 24], [1, 0, 0]]:
    x = lu_solve(L, U, np.array(b, dtype=float))
    print(f'b = {b}: x =', ', '.join(f'{v + 0.0:.2f}' for v in x))`,
            output: `L =
[[1. 0. 0.]
 [2. 1. 0.]
 [4. 3. 1.]]
U =
[[2. 1. 1.]
 [0. 1. 1.]
 [0. 0. 2.]]
L @ U equals A: True
b = [3, 7, 19]: x = 1.00, -1.00, 2.00
b = [4, 10, 24]: x = 1.00, 1.00, 1.00
b = [1, 0, 0]: x = 1.50, -3.00, 1.00`,
            explain: [
              '`lu` is Gaussian elimination that also writes each multiplier into L. It has no pivoting, so it assumes no zero pivots appear; a robust version records row swaps as well (PA = LU).',
              '`lu_solve` never touches A again: forward substitution runs down the rows of L (whose diagonal is 1, so there is no division), and back-substitution runs up the rows of U.',
              'Three right-hand sides reuse one factorisation. The last, b = (1, 0, 0), gives the first column of A⁻¹, a trick used in the lesson on inverses.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls: a zero row (0 … 0 | 0) is harmless, it only means an equation was redundant; it is (0 … 0 | c) with c ≠ 0 that signals no solution. "More equations than unknowns" does not guarantee no solution, and "fewer equations than unknowns" does not guarantee a solution: only the ranks decide. Infinitely many solutions does not mean anything goes: the solutions form a precise line, plane or higher-dimensional flat. And on a computer, rank needs a tolerance, because rounding rarely produces an exact zero.'
          }
        ],
        practice: [
          {
            q: 'For which values of k and m does x + y + z = 2, x + 2y + 3z = 5, 2x + 3y + kz = m have no solution, exactly one, or infinitely many?',
            a: 'R₂ → R₂ − R₁ gives (0, 1, 2 | 3). R₃ → R₃ − 2R₁ gives (0, 1, k − 2 | m − 4). R₃ → R₃ − R₂ gives (0, 0, k − 4 | m − 7). If k ≠ 4 there are three pivots: exactly one solution (for every m). If k = 4 and m ≠ 7 the last row reads 0 = m − 7 ≠ 0: no solution. If k = 4 and m = 7 the last row is all zeros and z is free: infinitely many solutions.'
          },
          {
            q: 'Solve x₁ + 2x₂ − x₃ = 1, 2x₁ + 4x₂ + x₃ = 8 and write the solution set in parametric vector form. What shape is it?',
            a: 'R₂ → R₂ − 2R₁ gives (0, 0, 3 | 6), so x₃ = 2. Column 2 has no pivot, so x₂ = s is free. From row 1: x₁ = 1 − 2s + 2 = 3 − 2s. So x = (3, 0, 2) + s(−2, 1, 0): a line in R³ through (3, 0, 2) in the direction (−2, 1, 0). Check with s = 1: (1, 1, 2) gives 1 + 2 − 2 = 1 ✓ and 2 + 4 + 2 = 8 ✓.'
          },
          {
            q: 'Balance the combustion of methane: a CH₄ + b O₂ → c CO₂ + d H₂O.',
            a: 'Carbon: a = c. Hydrogen: 4a = 2d. Oxygen: 2b = 2c + d. Three equations in four unknowns, so one is free; take a = 1. Then c = 1, d = 2, and 2b = 2 + 2 = 4, so b = 2. Answer: CH₄ + 2O₂ → CO₂ + 2H₂O. Check oxygen: 4 on the left, 2 + 2 = 4 on the right ✓'
          },
          {
            q: 'Find the LU factorisation of A = [[1, 2], [3, 8]] and use it to solve Ax = (5, 19).',
            a: 'The multiplier is ℓ₂₁ = 3 ÷ 1 = 3, and R₂ − 3R₁ = (0, 2). So L = [[1, 0], [3, 1]] and U = [[1, 2], [0, 2]]. Forward: y₁ = 5, y₂ = 19 − 3 × 5 = 4. Back: x₂ = 4 ÷ 2 = 2, x₁ = 5 − 2 × 2 = 1. Check: 3 × 1 + 8 × 2 = 19 ✓'
          }
        ],
        exercises: [
          {
            task: 'Write `classify(A, b)` that returns `none`, `unique` or `infinitely many` by comparing `np.linalg.matrix_rank` of A and of [A | b] with the number of unknowns. Use it on the three systems in the starter and print one line each, exactly like `system 1: unique`.',
            starter: `import numpy as np

systems = [
    ([[1, 1, 1], [1, 2, 3], [2, 3, 5]], [2, 5, 9]),
    ([[1, 1, 1], [1, 2, 3], [2, 3, 4]], [2, 5, 9]),
    ([[1, 1, 1], [1, 2, 3], [2, 3, 4]], [2, 5, 7]),
]

def classify(A, b):
    return 'not done yet'

for k, (A, b) in enumerate(systems, start=1):
    print(f'system {k}: {classify(A, b)}')`,
            hint: 'Make A a float array, build `np.column_stack([A, b])`, then compare: if rank A < rank [A | b] there is no solution; if rank A equals the number of columns of A the solution is unique; otherwise there are infinitely many.',
            solution: `import numpy as np

systems = [
    ([[1, 1, 1], [1, 2, 3], [2, 3, 5]], [2, 5, 9]),
    ([[1, 1, 1], [1, 2, 3], [2, 3, 4]], [2, 5, 9]),
    ([[1, 1, 1], [1, 2, 3], [2, 3, 4]], [2, 5, 7]),
]

def classify(A, b):
    A = np.array(A, dtype=float)
    rA = np.linalg.matrix_rank(A)
    rAb = np.linalg.matrix_rank(np.column_stack([A, b]))
    if rA < rAb:
        return 'none'
    if rA == A.shape[1]:
        return 'unique'
    return 'infinitely many'

for k, (A, b) in enumerate(systems, start=1):
    print(f'system {k}: {classify(A, b)}')`,
            output: `system 1: unique
system 2: none
system 3: infinitely many`
          },
          {
            task: 'Complete `lu(A)` (no pivoting) so that it returns L and U, then solve Ax = b for both right-hand sides in the starter with forward and back substitution. Print one line per right-hand side, exactly like `x = 1.00, -1.00, 2.00` (2 decimals).',
            starter: `import numpy as np

A = np.array([[2.0, 1.0, 1.0], [4.0, 3.0, 3.0], [8.0, 7.0, 9.0]])
rhs = [np.array([3.0, 7.0, 19.0]), np.array([2.0, 6.0, 18.0])]

def lu(A):
    n = len(A)
    L, U = np.eye(n), A.copy()
    # Eliminate below each pivot, storing multipliers in L.
    return L, U

def lu_solve(L, U, b):
    n = len(b)
    y = np.zeros(n)
    for i in range(n):
        y[i] = b[i] - L[i, :i] @ y[:i]
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):
        x[i] = (y[i] - U[i, i + 1:] @ x[i + 1:]) / U[i, i]
    return x

L, U = lu(A)
for b in rhs:
    x = lu_solve(L, U, b)
    print('x =', ', '.join(f'{v + 0.0:.2f}' for v in x))`,
            hint: 'Two nested loops: for each column k and each row i below it, set `L[i, k] = U[i, k] / U[k, k]` and then `U[i] = U[i] - L[i, k] * U[k]`. The solve function is already written.',
            solution: `import numpy as np

A = np.array([[2.0, 1.0, 1.0], [4.0, 3.0, 3.0], [8.0, 7.0, 9.0]])
rhs = [np.array([3.0, 7.0, 19.0]), np.array([2.0, 6.0, 18.0])]

def lu(A):
    n = len(A)
    L, U = np.eye(n), A.copy()
    for k in range(n):
        for i in range(k + 1, n):
            L[i, k] = U[i, k] / U[k, k]
            U[i] = U[i] - L[i, k] * U[k]
    return L, U

def lu_solve(L, U, b):
    n = len(b)
    y = np.zeros(n)
    for i in range(n):
        y[i] = b[i] - L[i, :i] @ y[:i]
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):
        x[i] = (y[i] - U[i, i + 1:] @ x[i + 1:]) / U[i, i]
    return x

L, U = lu(A)
for b in rhs:
    x = lu_solve(L, U, b)
    print('x =', ', '.join(f'{v + 0.0:.2f}' for v in x))`,
            output: `x = 1.00, -1.00, 2.00
x = 0.00, 0.00, 2.00`
          },
          {
            task: 'Balance the burning of propane, a C₃H₈ + b O₂ → c CO₂ + d H₂O. The rows of the homogeneous system (carbon, hydrogen, oxygen) are in the starter. Use `rref`, set the free variable d = 1, read off a, b, c, then multiply all four by the lowest common multiple of their denominators. Print exactly `1 C3H8 + 5 O2 -> 3 CO2 + 4 H2O` (your numbers).',
            starter: `from fractions import Fraction

def rref(rows):
    M = [[Fraction(v) for v in row] for row in rows]
    m, n = len(M), len(M[0])
    r, pivots = 0, []
    for c in range(n):
        p = next((i for i in range(r, m) if M[i][c] != 0), None)
        if p is None:
            continue
        M[r], M[p] = M[p], M[r]
        M[r] = [v / M[r][c] for v in M[r]]
        for i in range(m):
            if i != r and M[i][c] != 0:
                k = M[i][c]
                M[i] = [a - k * b for a, b in zip(M[i], M[r])]
        pivots.append(c)
        r += 1
        if r == m:
            break
    return M, pivots

import math

# Unknowns (a, b, c, d); each row: atoms on the left minus the right
rows = [[3, 0, -1, 0],     # carbon
        [8, 0, 0, -2],     # hydrogen
        [0, 2, -2, -1]]    # oxygen
M, piv = rref(rows)
for row in M:
    print([str(v) for v in row])`,
            hint: 'With d = 1, each pivot row of the RREF reads (variable) + (entry in column 4) × 1 = 0, so the variable is minus that entry. Then `math.lcm(*[v.denominator for v in coeffs])` gives the number to multiply by.',
            solution: `from fractions import Fraction

def rref(rows):
    M = [[Fraction(v) for v in row] for row in rows]
    m, n = len(M), len(M[0])
    r, pivots = 0, []
    for c in range(n):
        p = next((i for i in range(r, m) if M[i][c] != 0), None)
        if p is None:
            continue
        M[r], M[p] = M[p], M[r]
        M[r] = [v / M[r][c] for v in M[r]]
        for i in range(m):
            if i != r and M[i][c] != 0:
                k = M[i][c]
                M[i] = [a - k * b for a, b in zip(M[i], M[r])]
        pivots.append(c)
        r += 1
        if r == m:
            break
    return M, pivots

import math

rows = [[3, 0, -1, 0],
        [8, 0, 0, -2],
        [0, 2, -2, -1]]
M, piv = rref(rows)
coeffs = [-M[i][3] for i in range(3)] + [Fraction(1)]
scale = math.lcm(*[v.denominator for v in coeffs])
a, b, c, d = [int(v * scale) for v in coeffs]
print(f'{a} C3H8 + {b} O2 -> {c} CO2 + {d} H2O')`,
            output: `1 C3H8 + 5 O2 -> 3 CO2 + 4 H2O`
          }
        ]
      }
    ]
  },
  {
    id: 'la-determinants',
    title: 'Determinants and inverses',
    summary: 'Measure how a matrix scales area and volume, undo it with its inverse, and solve models in symbols with Cramer’s rule while judging when a numerical answer can be trusted.',
    lessons: [
      {
        id: 'la-determinants',
        title: 'Determinants',
        summary: 'Compute 2 × 2 and 3 × 3 determinants, expand by cofactors along any row or column, use the row-operation rules to compute determinants quickly, and read det A as the factor by which A scales area and volume.',
        blocks: [
          {
            t: 'p',
            text: 'In the lesson on matrices as transformations a 2 × 2 matrix A moved the unit square to a parallelogram whose sides are the columns of A. A natural question: what is the **area** of that parallelogram? Every shape is made of tiny squares, and a linear map scales all of them by the same amount, so this one number tells you how A scales every area in the plane. That number is the **determinant**, det A.'
          },
          {
            t: 'visual',
            v: {
              kind: 'matrix',
              m: [
                [3, 1],
                [1, 2]
              ]
            }
          },
          {
            t: 'p',
            text: 'Take A = [[3, 1], [1, 2]], drawn above: the unit square goes to the parallelogram with sides (3, 1) and (1, 2). Its area can be found with nothing more than rectangles and triangles. Put it in the box from (0, 0) to (4, 3), of area 12, and cut away what is not parallelogram: two triangles with legs 3 and 1 (total area 3), two triangles with legs 1 and 2 (total area 2) and two 1 × 1 squares in the corners (total area 2). That leaves 12 − 3 − 2 − 2 = 5.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Area of the parallelogram = 12 − 3 − 2 − 2 = 5',
              xlabel: 'x',
              ylabel: 'y',
              series: [
                { kind: 'line', x: [0, 3, 4, 1, 0], y: [0, 1, 3, 2, 0], label: 'parallelogram' },
                { kind: 'line', x: [0, 4, 4, 0, 0], y: [0, 0, 3, 3, 0], label: 'box (4 × 3)', dashed: true }
              ],
              marks: [
                { x: 3, y: 1, label: '(3, 1)' },
                { x: 1, y: 2, label: '(1, 2)' },
                { x: 4, y: 3, label: '(4, 3)' }
              ]
            }
          },
          {
            t: 'p',
            text: 'Do the same with general columns (a, c) and (b, d): the box has area (a + b)(c + d), and the pieces cut away have total area ac + bd + 2bc. What remains is `(a + b)(c + d) − ac − bd − 2bc = ad − bc`. For our matrix, 3 × 2 − 1 × 1 = 5 ✓.'
          },
          {
            t: 'p',
            text: 'The same expression turns up in algebra. Solve ax + by = e, cx + dy = f by multiplying the first equation by d, the second by b, and subtracting: `(ad − bc)x = ed − bf`. If ad − bc ≠ 0 you can divide and the solution is unique. If ad − bc = 0 the columns are parallel, the square is flattened onto a line of area 0, and (as in the lesson on solution sets) there is no solution or infinitely many. The determinant **determines** whether a unique solution exists, which is where its name comes from.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Determinant of a 2 × 2 matrix, minors and cofactors',
            text: [
              'For A = [[a, b], [c, d]], `det A = ad − bc`, also written |A|.',
              'For an n × n matrix, the **minor** Mᵢⱼ is the determinant of the (n − 1) × (n − 1) matrix left after deleting row i and column j. The **cofactor** is `Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ`; the signs follow a checkerboard starting with + in the top-left corner.',
              '**Cofactor expansion**: for any fixed row i, `det A = aᵢ₁Cᵢ₁ + aᵢ₂Cᵢ₂ + … + aᵢₙCᵢₙ`. Expanding down any column j gives the same number.',
              'The sign of det A records **orientation**: it is positive if A keeps the turn from the first axis to the second anticlockwise, as a rotation does, and negative if A flips the plane over, as a reflection does.'
            ]
          },
          {
            t: 'p',
            text: 'For a 3 × 3 matrix, the cofactor expansion along the first row is `det A = a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁)`. Each 2 × 2 determinant is what remains after crossing out the row and column of the entry in front of it, and the signs go +, −, +. Choosing a row or column with zeros saves work, because a zero entry kills its whole term.'
          },
          {
            t: 'example',
            title: 'A 3 × 3 determinant two ways',
            question: 'Find det A for A = [[2, 1, 3], [0, 4, 1], [5, 0, 2]] by expanding along row 1, then check by expanding down column 1.',
            steps: [
              'Row 1, entry 2 (sign +): delete row 1 and column 1, leaving [[4, 1], [0, 2]], with determinant 8 − 0 = 8. Term: +2 × 8 = 16.',
              'Entry 1 (sign −): delete row 1 and column 2, leaving [[0, 1], [5, 2]], with determinant 0 − 5 = −5. Term: −1 × (−5) = +5.',
              'Entry 3 (sign +): delete row 1 and column 3, leaving [[0, 4], [5, 0]], with determinant 0 − 20 = −20. Term: +3 × (−20) = −60.',
              'Total: 16 + 5 − 60 = −39.',
              'Check down column 1, whose entries are 2, 0, 5 with signs +, −, +. The 0 contributes nothing. 2 × det[[4, 1], [0, 2]] = 2 × 8 = 16. 5 × det[[1, 3], [4, 1]] = 5 × (1 − 12) = −55. Total 16 − 55 = −39 ✓'
            ],
            answer: 'det A = −39. A scales volumes by 39 and reverses orientation.'
          },
          {
            t: 'p',
            text: 'In three dimensions the columns of A span a slanted box, a **parallelepiped**, and |det A| is its volume. In fact det A equals the scalar triple product `a₁ · (a₂ × a₃)` of the columns, using the cross product from the lesson on the dot product: a₂ × a₃ has length equal to the area of the base and points along its normal, and the dot product with a₁ picks out base area × height.'
          },
          {
            t: 'code',
            title: 'Cofactor expansion from scratch',
            code: `import numpy as np

def minor(A, i, j):
    # delete row i and column j
    return [row[:j] + row[j + 1:] for k, row in enumerate(A) if k != i]

def det(A):
    if len(A) == 1:
        return A[0][0]
    # expand along row 0: signs +, -, +, ...
    return sum((-1) ** j * A[0][j] * det(minor(A, 0, j))
               for j in range(len(A)))

A = [[2, 1, 3],
     [0, 4, 1],
     [5, 0, 2]]
print('cofactor expansion:', det(A))
print(f'numpy:              {np.linalg.det(np.array(A)):.4f}')
a1, a2, a3 = (np.array(col) for col in zip(*A))   # the columns
print('triple product a1 . (a2 x a3):', a1 @ np.cross(a2, a3))`,
            output: `cofactor expansion: -39
numpy:              -39.0000
triple product a1 . (a2 x a3): -39`,
            explain: [
              '`det` calls itself on smaller and smaller minors until it reaches a 1 × 1 matrix: a direct translation of the cofactor expansion. `(-1) ** j` gives the checkerboard signs along row 0.',
              'With whole-number entries the expansion is exact: −39. NumPy works in floating point (by elimination, see below), so it prints −39.0000 after rounding to 4 decimals.',
              '`zip(*A)` reads A column by column. The triple product of the columns equals det A, confirming the volume interpretation.'
            ]
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'Properties of determinants (A, B are n × n)',
            text: [
              '`det I = 1`, and for a triangular matrix det A is the product of the diagonal entries.',
              'Swapping two rows changes the sign of det A. Multiplying one row by k multiplies det A by k. Adding a multiple of one row to another leaves det A unchanged.',
              '`det(Aᵀ) = det A`, so all the row rules hold for columns too.',
              '`det(AB) = det A × det B`, and so `det(kA) = kⁿ det A` and `det(A⁻¹) = 1/det A`.',
              '`det A = 0` exactly when the columns (or rows) are linearly dependent; in particular when two rows are equal or a row is all zeros.'
            ]
          },
          {
            t: 'p',
            text: 'These are easiest to believe through area. Adding a multiple of one column to another slides one side of the parallelogram parallel to the other: a **shear**, which keeps the base and the height, so the area is unchanged. Stretching one column by k stretches the area by k. Swapping two columns reverses the orientation, so the sign flips. And det(AB) = det A × det B because AB means "do B, then A" (see the lesson on matrices as transformations): B scales areas by det B and A then scales them by det A. Triangular matrices: expanding down the first column, only the diagonal entry survives, and repeating gives the product of the diagonal.'
          },
          {
            t: 'p',
            text: 'The row rules give a much faster way to compute determinants: reduce A to an upper triangular U by elimination, keeping track of what each step does. Replacements change nothing, each swap flips the sign, and so `det A = (−1)^(number of swaps) × (product of the pivots)`. If elimination runs out of pivots, det A = 0.'
          },
          {
            t: 'example',
            title: 'A determinant by elimination',
            question: 'Find det A for A = [[0, 2, 1], [1, 1, 1], [2, 6, 5]] by row reduction.',
            steps: [
              'The top-left entry is 0, so swap R₁ ↔ R₂: rows (1, 1, 1), (0, 2, 1), (2, 6, 5). One swap so far: the determinant has changed sign.',
              'R₃ → R₃ − 2R₁ gives (0, 4, 3). Replacements do not change the determinant.',
              'R₃ → R₃ − 2R₂ gives (0, 0, 1). The matrix is now upper triangular with diagonal 1, 2, 1.',
              'Product of the pivots: 1 × 2 × 1 = 2. One swap, so det A = (−1)¹ × 2 = −2.',
              'Check by cofactors along row 1: 0 × (5 − 6) − 2 × (5 − 2) + 1 × (6 − 2) = 0 − 6 + 4 = −2 ✓'
            ],
            answer: 'det A = −2.'
          },
          {
            t: 'check',
            q: 'A 3 × 3 matrix A has det A = 3. Find det(2A), det(Aᵀ), det(A²) and det(A⁻¹). What is det A if two rows of A are swapped?',
            a: 'det(2A) = 2³ × 3 = 24 (each of the three rows is doubled). det(Aᵀ) = 3. det(A²) = 3 × 3 = 9. det(A⁻¹) = 1/3. After a row swap the determinant is −3.'
          },
          {
            t: 'code',
            title: 'det A is the area scale factor',
            code: `import numpy as np
from bedrock import plot, show

def shoelace(P):
    # area of a polygon with corners P[0], P[1], ... in order
    x, y = P[:, 0], P[:, 1]
    return 0.5 * abs(x @ np.roll(y, -1) - y @ np.roll(x, -1))

A = np.array([[3.0, 1.0], [1.0, 2.0]])
theta = np.linspace(0, 2 * np.pi, 100, endpoint=False)
circle = np.column_stack([np.cos(theta), np.sin(theta)])
image = circle @ A.T                  # apply A to every point

before, after = shoelace(circle), shoelace(image)
print(f'area before = {before:.4f}  (close to pi)')
print(f'area after  = {after:.4f}')
print(f'ratio = {after / before:.6f}, det A = {np.linalg.det(A):.6f}')
plot(np.append(circle[:, 0], 1), np.append(circle[:, 1], 0),
     label='unit circle')
plot(np.append(image[:, 0], 3), np.append(image[:, 1], 1),
     label='image under A')
show(title='A scales every area by det A = 5', xlabel='x', ylabel='y')`,
            output: `area before = 3.1395  (close to pi)
area after  = 15.6976
ratio = 5.000000, det A = 5.000000`,
            explain: [
              '`shoelace` is the shoelace formula for the area of a polygon, area = ½|Σ(xᵢyᵢ₊₁ − yᵢxᵢ₊₁)|. `np.roll` shifts the list by one place so that each corner is paired with the next.',
              'Points are stored as rows, so applying A to all of them at once is `circle @ A.T` (each row p becomes (Ap)ᵀ = pᵀAᵀ).',
              'The 100-sided polygon has area just under π, and its image has exactly 5 times that area: the ratio is det A to every printed digit, because a linear map scales every polygon by the same factor. The circle becomes an ellipse of area 5π.'
            ]
          },
          {
            t: 'p',
            text: 'How much work is a determinant? Cofactor expansion of an n × n matrix needs n determinants of size n − 1, each needing n − 1 of size n − 2, and so on: about n! products. Elimination needs about 2n³/3 operations. For n = 3 the difference is nothing, but n! explodes: at 20 × 20, 20! ≈ 2.4 × 10¹⁸ products would keep a computer doing 10⁹ per second busy for about 77 years, while elimination needs about 5000 operations. Every serious program, NumPy included, computes determinants by elimination.'
          },
          {
            t: 'code',
            title: 'Determinant by elimination, and why it wins',
            code: `import math
import numpy as np

def det_elim(A):
    U = np.array(A, dtype=float)
    n, sign = len(U), 1.0
    for k in range(n):
        p = k + np.argmax(np.abs(U[k:, k]))   # partial pivoting
        if abs(U[p, k]) < 1e-12:
            return 0.0                        # no pivot: det = 0
        if p != k:
            U[[k, p]] = U[[p, k]]
            sign = -sign                      # a swap flips the sign
        for i in range(k + 1, n):
            U[i] = U[i] - (U[i, k] / U[k, k]) * U[k]
    return sign * np.prod(np.diag(U))

print(f'{det_elim([[0, 2, 1], [1, 1, 1], [2, 6, 5]]):.4f}')
print(f'{det_elim([[2, 1, 3], [0, 4, 1], [5, 0, 2]]):.4f}')
print(f'{det_elim([[1, 2], [2, 4]]):.4f}')
print(' n            n! (cofactors)  2n³/3 (elimination)')
for n in [3, 5, 10, 15, 20]:
    print(f'{n:2}  {math.factorial(n):24,}  {2 * n**3 / 3:19,.0f}')`,
            output: `-2.0000
-39.0000
0.0000
 n            n! (cofactors)  2n³/3 (elimination)
 3                         6                   18
 5                       120                   83
10                 3,628,800                  667
15         1,307,674,368,000                2,250
20  2,432,902,008,176,640,000                5,333`,
            explain: [
              'Replacements leave the determinant alone, so only swaps need tracking: `sign` flips each time two rows change places. At the end det A = sign × (product of the diagonal of U).',
              'The worked example gives −2 and the cofactor example gives −39, as before. The singular matrix [[1, 2], [2, 4]] runs out of pivots, so its determinant is 0.',
              'For a 3 × 3 matrix cofactors are actually cheaper, but n! overtakes 2n³/3 by n = 5. At n = 10 cofactor expansion needs over 3.6 million products against about 670 operations for elimination.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls: `det(A + B)` is **not** det A + det B, and `det(kA)` is kⁿ det A, not k det A. The diagonal trick for 3 × 3 matrices (Sarrus’ rule) does not work for 4 × 4. On a computer a singular matrix rarely gives exactly 0, so test |det A| against a small tolerance. And a small determinant alone does not mean a matrix is nearly singular: 0.1 × I (10 × 10) has det A = 10⁻¹⁰ yet is perfectly harmless. The right measure, the condition number, is in the lesson on Cramer’s rule.'
          },
          {
            t: 'p',
            text: 'Looking ahead: in the lesson on inverses det A ≠ 0 becomes one of many equivalent ways to say "A can be undone", and cofactors build the formula for A⁻¹. In the lesson on Cramer’s rule, determinants solve systems in symbols. In the lesson on eigenvalues the equation `det(A − λI) = 0` finds the directions a matrix only stretches; see Eigenvalues and eigenvectors in the Learn tab.'
          }
        ],
        practice: [
          {
            q: 'Find det A for A = [[1, 2, 0], [3, −1, 4], [2, 0, 5]], choosing a good row or column.',
            a: 'Expand along row 1, which has a 0. Entry 1 (sign +): det[[−1, 4], [0, 5]] = −5 − 0 = −5, term −5. Entry 2 (sign −): det[[3, 4], [2, 5]] = 15 − 8 = 7, term −2 × 7 = −14. Entry 0: no term. det A = −5 − 14 = −19. Check down column 3 (entries 0, 4, 5 with signs +, −, +): −4 × det[[1, 2], [2, 0]] + 5 × det[[1, 2], [3, −1]] = −4 × (−4) + 5 × (−7) = 16 − 35 = −19 ✓'
          },
          {
            q: 'A and B are 3 × 3 with det A = 2 and det B = −5. Find det(AB), det(3A), det(Bᵀ A⁻¹) and det(B⁴).',
            a: 'det(AB) = 2 × (−5) = −10. det(3A) = 3³ × 2 = 54. det(BᵀA⁻¹) = det B × (1/det A) = −5/2. det(B⁴) = (−5)⁴ = 625.'
          },
          {
            q: 'Find the area of the triangle with corners (1, 1), (4, 2) and (2, 5).',
            a: 'Two sides from (1, 1) are u = (3, 1) and v = (1, 4). The parallelogram on u and v has area |det[[3, 1], [1, 4]]| = |12 − 1| = 11, and the triangle is half of it: area 5.5.'
          },
          {
            q: 'For which values of k is A = [[k, 1, 0], [1, k, 1], [0, 1, k]] singular?',
            a: 'Expand along row 1: det A = k(k² − 1) − 1 × (k − 0) = k³ − 2k = k(k² − 2). This is 0 when k = 0 or k = ±√2. For these three values the columns are dependent and A squashes space flat.'
          }
        ],
        exercises: [
          {
            task: 'Write `det3(A)` for a 3 × 3 matrix stored as a list of rows, using cofactor expansion along the first row (write the three 2 × 2 determinants out yourself, without NumPy). Print `det A = -3` for the matrix in the starter.',
            starter: `A = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 10]]

def det2(a, b, c, d):
    return a * d - b * c

def det3(A):
    return 0          # expand along row 0 here

print(f'det A = {det3(A)}')`,
            hint: 'det A = a₁₁ × det2(a₂₂, a₂₃, a₃₂, a₃₃) − a₁₂ × det2(a₂₁, a₂₃, a₃₁, a₃₃) + a₁₃ × det2(a₂₁, a₂₂, a₃₁, a₃₂). In Python, a₂₃ is `A[1][2]`.',
            solution: `A = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 10]]

def det2(a, b, c, d):
    return a * d - b * c

def det3(A):
    return (A[0][0] * det2(A[1][1], A[1][2], A[2][1], A[2][2])
            - A[0][1] * det2(A[1][0], A[1][2], A[2][0], A[2][2])
            + A[0][2] * det2(A[1][0], A[1][1], A[2][0], A[2][1]))

print(f'det A = {det3(A)}')`,
            output: `det A = -3`
          },
          {
            task: 'A house-shaped polygon has corners (0, 0), (2, 0), (2, 2), (1, 3), (0, 2). Apply A = [[2, 1], [0, 3]] to every corner, find both areas with the shoelace formula, and print exactly `area before = 5.0, area after = 30.0, ratio = 6.0` (your numbers, 1 decimal). The ratio should equal det A.',
            starter: `import numpy as np

house = np.array([[0, 0], [2, 0], [2, 2], [1, 3], [0, 2]], dtype=float)
A = np.array([[2.0, 1.0], [0.0, 3.0]])

def shoelace(P):
    return 0.0        # half the absolute value of the shoelace sum

image = house         # apply A to every corner
before, after = shoelace(house), shoelace(image)
print(f'area before = {before:.1f}, area after = {after:.1f}')`,
            hint: 'Shoelace: `0.5 * abs(x @ np.roll(y, -1) - y @ np.roll(x, -1))` with x and y the columns of P. Apply A to rows of points with `house @ A.T`. Remember to print the ratio too.',
            solution: `import numpy as np

house = np.array([[0, 0], [2, 0], [2, 2], [1, 3], [0, 2]], dtype=float)
A = np.array([[2.0, 1.0], [0.0, 3.0]])

def shoelace(P):
    x, y = P[:, 0], P[:, 1]
    return 0.5 * abs(x @ np.roll(y, -1) - y @ np.roll(x, -1))

image = house @ A.T
before, after = shoelace(house), shoelace(image)
print(f'area before = {before:.1f}, area after = {after:.1f}, '
      f'ratio = {after / before:.1f}')`,
            output: `area before = 5.0, area after = 30.0, ratio = 6.0`
          },
          {
            task: 'Compute the determinant of the 4 × 4 matrix in the starter by elimination with partial pivoting: track the sign of each row swap, then multiply the pivots. Print `det = -12.0` (your number, 1 decimal). Do not use `np.linalg.det`.',
            starter: `import numpy as np

A = np.array([[0, 1, 2, 3],
              [1, 0, 1, 2],
              [2, 1, 0, 1],
              [3, 2, 1, 0]], dtype=float)

def det_elim(A):
    U = A.copy()
    sign = 1.0
    # eliminate column by column, swapping rows when needed
    return sign * np.prod(np.diag(U))

print(f'det = {det_elim(A):.1f}')`,
            hint: 'For each column k: `p = k + np.argmax(np.abs(U[k:, k]))`; if p ≠ k swap rows and set `sign = -sign`; then subtract multiples of row k from the rows below.',
            solution: `import numpy as np

A = np.array([[0, 1, 2, 3],
              [1, 0, 1, 2],
              [2, 1, 0, 1],
              [3, 2, 1, 0]], dtype=float)

def det_elim(A):
    U = A.copy()
    n, sign = len(U), 1.0
    for k in range(n):
        p = k + np.argmax(np.abs(U[k:, k]))
        if abs(U[p, k]) < 1e-12:
            return 0.0
        if p != k:
            U[[k, p]] = U[[p, k]]
            sign = -sign
        for i in range(k + 1, n):
            U[i] = U[i] - (U[i, k] / U[k, k]) * U[k]
    return sign * np.prod(np.diag(U))

print(f'det = {det_elim(A):.1f}')`,
            output: `det = -12.0`
          }
        ]
      },
      {
        id: 'la-inverses',
        title: 'The inverse matrix',
        summary: 'Find A⁻¹ with the 2 × 2 formula, by Gauss–Jordan elimination and by the adjugate formula, use it to undo a transformation and to read off how outputs respond to inputs, and connect invertibility, determinants, pivots and rank through the invertible matrix theorem.',
        blocks: [
          {
            t: 'p',
            text: 'To solve 3x = 6 you multiply both sides by 3⁻¹ = 1/3, the number that undoes multiplication by 3; only 0 has no such partner. Matrices cannot be divided, but many can be **undone**. This lesson finds the undoing matrix, the inverse A⁻¹, and works out exactly which matrices have one.'
          },
          {
            t: 'p',
            text: 'Think of A as a transformation (see the lesson on matrices as transformations). A rotation by 30° is undone by a rotation by −30°. The shear [[1, 2], [0, 1]], which slides each point sideways by twice its height, is undone by [[1, −2], [0, 1]], which slides it back. A stretch by 3 along the x-axis is undone by a stretch by 1/3. But the projection onto the x-axis, [[1, 0], [0, 0]], cannot be undone: it sends (3, 1) and (3, 5) to the same point (3, 0), so nothing can tell which one it started from. The square is flattened to area 0, and det A = 0 (see the lesson on determinants).'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The inverse of a square matrix',
            text: [
              'An n × n matrix A is **invertible** if there is an n × n matrix B with `AB = I` and `BA = I`. Then B is called the **inverse** of A and written A⁻¹.',
              'A matrix with no inverse is called **singular**. Only square matrices can have two-sided inverses.',
              'If A is invertible, then for every b the system Ax = b has exactly one solution, `x = A⁻¹b`.'
            ]
          },
          {
            t: 'p',
            text: 'Two quick facts. The inverse is unique: if B and C both work, then `B = BI = B(AC) = (BA)C = IC = C`. And x = A⁻¹b really is the only solution: multiply both sides of Ax = b on the left by A⁻¹ to get A⁻¹Ax = A⁻¹b, that is, x = A⁻¹b. For square matrices, checking one of AB = I or BA = I is enough; the other follows.'
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'The 2 × 2 inverse',
            text: [
              'If A = [[a, b], [c, d]] and det A = ad − bc ≠ 0, then `A⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]]`: swap the diagonal entries, change the sign of the other two, and divide by the determinant.',
              'If ad − bc = 0, A has no inverse.'
            ]
          },
          {
            t: 'p',
            text: 'Check by multiplying: [[a, b], [c, d]] × [[d, −b], [−c, a]] = [[ad − bc, −ab + ba], [cd − dc, −cb + da]] = (ad − bc) I. Dividing by ad − bc gives I. The formula also shows why det A = 0 is fatal: there is nothing to divide by.'
          },
          {
            t: 'example',
            title: 'Two blocks on springs',
            question: 'A wall, a spring of stiffness k₁ = 200 N/m, block 1, a spring of stiffness k₂ = 100 N/m, block 2, in a line. Forces f₁ and f₂ push the blocks along the line, and they move by u₁ and u₂ (in metres). Balancing forces on each block gives Ku = f with K = [[k₁ + k₂, −k₂], [−k₂, k₂]] = [[300, −100], [−100, 100]]. Find K⁻¹ and the displacements when f = (0, 10) N.',
            steps: [
              'det K = 300 × 100 − (−100) × (−100) = 30 000 − 10 000 = 20 000.',
              'Swap the diagonal, negate the rest: [[100, 100], [100, 300]]. Divide by 20 000: K⁻¹ = [[0.005, 0.005], [0.005, 0.015]] m/N.',
              'Check one entry of KK⁻¹: row 1 of K times column 2 of K⁻¹ is 300 × 0.005 + (−100) × 0.015 = 1.5 − 1.5 = 0 ✓',
              'u = K⁻¹f = (0.005 × 0 + 0.005 × 10, 0.005 × 0 + 0.015 × 10) = (0.05, 0.15) m.',
              'Sense check: the 10 N pull is carried by both springs. Spring 1 stretches by 10/200 = 0.05 m and spring 2 by 10/100 = 0.1 m, so block 2 moves 0.05 + 0.1 = 0.15 m ✓'
            ],
            answer: 'K⁻¹ = [[0.005, 0.005], [0.005, 0.015]] m/N; u₁ = 0.05 m, u₂ = 0.15 m.'
          },
          {
            t: 'p',
            text: 'The entries of an inverse have meanings of their own. Since u = K⁻¹f, the entry (K⁻¹)ᵢⱼ is how far block i moves per newton of force on block j: column j is the response to a unit push at j. Engineers call K⁻¹ the **flexibility matrix**. In general `(A⁻¹)ᵢⱼ = ∂xᵢ/∂bⱼ`, the rate at which unknown i responds to input j. This is exactly the question asked of every model, and the lesson on Cramer’s rule answers it in symbols; in the Economic models class the same entries are the multipliers of IS-LM.'
          },
          {
            t: 'code',
            title: 'Inverse by formula, and what it means',
            code: `import numpy as np

def inv2(A):
    (a, b), (c, d) = A
    D = a * d - b * c
    if abs(D) < 1e-12:
        return None                    # det A = 0: no inverse
    return np.array([[d, -b], [-c, a]]) / D

k1, k2 = 200.0, 100.0                  # spring stiffnesses (N/m)
K = np.array([[k1 + k2, -k2], [-k2, k2]])
Kinv = inv2(K)
print('K⁻¹ (m/N) =')
print(Kinv)
print('K @ K⁻¹ equals I:', np.allclose(K @ Kinv, np.eye(2)))
print('numpy agrees:', np.allclose(Kinv, np.linalg.inv(K)))
for f in [(0.0, 10.0), (10.0, 0.0), (5.0, 5.0)]:
    u = Kinv @ np.array(f)
    print(f'f = {f} N -> u = ({u[0]:.3f}, {u[1]:.3f}) m')`,
            output: `K⁻¹ (m/N) =
[[0.005 0.005]
 [0.005 0.015]]
K @ K⁻¹ equals I: True
numpy agrees: True
f = (0.0, 10.0) N -> u = (0.050, 0.150) m
f = (10.0, 0.0) N -> u = (0.050, 0.050) m
f = (5.0, 5.0) N -> u = (0.050, 0.100) m`,
            explain: [
              '`inv2` is the 2 × 2 formula: swap the diagonal, negate the off-diagonal entries, divide by the determinant. It returns `None` for a singular matrix instead of dividing by zero.',
              '`np.allclose` compares up to rounding: KK⁻¹ is the identity, and NumPy’s general `np.linalg.inv` gives the same matrix.',
              'Each force vector is turned into displacements by one matrix–vector product. Pushing block 1 with 10 N moves both blocks 0.05 m, because only spring 1 changes length and block 2 is carried along.'
            ]
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'Rules for inverses (A and B invertible, k ≠ 0)',
            text: [
              '`(AB)⁻¹ = B⁻¹A⁻¹`: the order reverses.',
              '`(A⁻¹)⁻¹ = A`, `(Aᵀ)⁻¹ = (A⁻¹)ᵀ`, `(kA)⁻¹ = (1/k)A⁻¹` and `det(A⁻¹) = 1/det A`.'
            ]
          },
          {
            t: 'p',
            text: 'The order reverses for the same reason that you take off your shoes before your socks: AB means "do B, then A", so to undo it you undo A first. Check: `(AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = AIA⁻¹ = AA⁻¹ = I`. For the transpose, take the transpose of AA⁻¹ = I: `(A⁻¹)ᵀAᵀ = I`, so (A⁻¹)ᵀ undoes Aᵀ.'
          },
          {
            t: 'p',
            text: 'For bigger matrices there is no short formula to remember, but there is a method. The columns of A⁻¹ are the solutions of Ax = e₁, Ax = e₂, …, Ax = eₙ, where eⱼ is column j of I, because AA⁻¹ = I column by column. These are n systems with the **same** A, so solve them all at once: put every right-hand side next to A and run Gauss–Jordan elimination (see the lesson on Gaussian elimination) on the wide matrix [A | I].'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Gauss–Jordan elimination for A⁻¹',
            text: [
              '1. Write the n × 2n matrix `[A | I]`.',
              '2. Row-reduce until the left half is in RREF, doing every operation to the whole row.',
              '3. If the left half has become I, the right half is A⁻¹: `[A | I] → [I | A⁻¹]`.',
              '4. If a row of zeros appears in the left half, A has fewer than n pivots and is singular: stop.'
            ]
          },
          {
            t: 'p',
            text: 'Why it works: each row operation is multiplication on the left by an elementary matrix (see the lesson on linear systems). If operations E₁, E₂, …, Eₖ turn A into I, then `E = Eₖ⋯E₂E₁` satisfies EA = I, so E = A⁻¹. The same operations applied to I produce EI = E, which is A⁻¹. So every invertible matrix is a chain of swaps, stretches and shears.'
          },
          {
            t: 'example',
            title: 'A 3 × 3 inverse by Gauss–Jordan',
            question: 'Find the inverse of A = [[1, 2, 3], [0, 1, 4], [5, 6, 0]].',
            steps: [
              'Start with rows (1, 2, 3 | 1, 0, 0), (0, 1, 4 | 0, 1, 0), (5, 6, 0 | 0, 0, 1).',
              'R₃ → R₃ − 5R₁: (0, −4, −15 | −5, 0, 1). Then R₃ → R₃ + 4R₂: (0, 0, 1 | −5, 4, 1). The left half is now triangular with pivots 1, 1, 1.',
              'Clear above the third pivot: R₂ → R₂ − 4R₃ gives (0, 1, 0 | 20, −15, −4); R₁ → R₁ − 3R₃ gives (1, 2, 0 | 16, −12, −3).',
              'Clear above the second pivot: R₁ → R₁ − 2R₂ gives (1, 0, 0 | 16 − 40, −12 + 30, −3 + 8) = (1, 0, 0 | −24, 18, 5).',
              'Check row 1 of A against each column of the answer: 1 × (−24) + 2 × 20 + 3 × (−5) = 1, 1 × 18 + 2 × (−15) + 3 × 4 = 0, and 1 × 5 + 2 × (−4) + 3 × 1 = 0 ✓'
            ],
            answer: 'A⁻¹ = [[−24, 18, 5], [20, −15, −4], [−5, 4, 1]]. Every entry is a whole number because det A = 1.'
          },
          {
            t: 'matrix',
            label: '[A | I] =',
            rows: [
              ['1', '2', '3', '1', '0', '0'],
              ['0', '1', '4', '0', '1', '0'],
              ['5', '6', '0', '0', '0', '1']
            ],
            aug: 3
          },
          {
            t: 'matrix',
            label: '[I | A⁻¹] =',
            rows: [
              ['1', '0', '0', '−24', '18', '5'],
              ['0', '1', '0', '20', '−15', '−4'],
              ['0', '0', '1', '−5', '4', '1']
            ],
            aug: 3
          },
          {
            t: 'code',
            title: 'Gauss–Jordan inverse from scratch',
            code: `import numpy as np

def inverse(A):
    n = len(A)
    M = np.hstack([np.array(A, dtype=float), np.eye(n)])  # [A | I]
    for k in range(n):
        p = k + np.argmax(np.abs(M[k:, k]))     # partial pivoting
        if abs(M[p, k]) < 1e-12:
            return None                         # singular
        M[[k, p]] = M[[p, k]]
        M[k] = M[k] / M[k, k]                   # pivot -> 1
        for i in range(n):
            if i != k:                          # clear the column
                M[i] = M[i] - M[i, k] * M[k]
    return M[:, n:]                             # right half

A = [[1, 2, 3], [0, 1, 4], [5, 6, 0]]
Ainv = inverse(A)
print(np.round(Ainv, 6) + 0.0)
print('A @ A⁻¹ equals I:', np.allclose(np.array(A) @ Ainv, np.eye(3)))
print('singular example:', inverse([[1, 2], [2, 4]]))`,
            output: `[[-24.  18.   5.]
 [ 20. -15.  -4.]
 [ -5.   4.   1.]]
A @ A⁻¹ equals I: True
singular example: None`,
            explain: [
              '`np.hstack` puts A and I side by side to make the n × 2n matrix [A | I].',
              'For each column the code swaps the largest available pivot up, scales it to 1, and clears every other entry in its column, above and below: Gauss–Jordan elimination. At the end the left half is I and `M[:, n:]` is A⁻¹.',
              'Rounding to 6 decimals hides the rounding noise of floating point, and adding 0.0 removes any negative zeros. [[1, 2], [2, 4]] runs out of pivots, so it has no inverse.'
            ]
          },
          {
            t: 'p',
            text: 'There is also a formula for A⁻¹ built from determinants. Put the cofactors Cᵢⱼ of A (see the lesson on determinants) into a matrix and transpose it; the result is the **adjugate**, adj A. The 2 × 2 rule is the smallest case: the cofactors of [[a, b], [c, d]] are C₁₁ = d, C₁₂ = −c, C₂₁ = −b and C₂₂ = a, so adj A = [[d, −b], [−c, a]].'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The adjugate formula',
            text: [
              'If det A ≠ 0, then `A⁻¹ = (1/det A) adj A`, where adj A is the transpose of the matrix of cofactors: (adj A)ᵢⱼ = Cⱼᵢ.'
            ]
          },
          {
            t: 'p',
            text: 'Why: entry (i, j) of A × adj A is `aᵢ₁Cⱼ₁ + aᵢ₂Cⱼ₂ + … + aᵢₙCⱼₙ`. When i = j this is the cofactor expansion of det A along row i. When i ≠ j it is the cofactor expansion along row j of a different matrix: A with row j replaced by a copy of row i. That matrix has two equal rows, so its determinant is 0. Hence `A adj A = (det A) I`, and dividing by det A gives the formula. For example, the first column of A⁻¹ above should be (C₁₁, C₁₂, C₁₃) ÷ det A, and indeed C₁₁ = det[[1, 4], [6, 0]] = −24, C₁₂ = −det[[0, 4], [5, 0]] = 20 and C₁₃ = det[[0, 1], [5, 6]] = −5, with det A = 1.'
          },
          {
            t: 'code',
            title: 'The adjugate formula, checked',
            code: `import numpy as np

def det(A):
    if len(A) == 1:
        return A[0][0]
    return sum((-1) ** j * A[0][j] * det(minor(A, 0, j))
               for j in range(len(A)))

def minor(A, i, j):
    return [r[:j] + r[j + 1:] for k, r in enumerate(A) if k != i]

def adjugate(A):
    n = len(A)
    C = [[(-1) ** (i + j) * det(minor(A, i, j)) for j in range(n)]
         for i in range(n)]
    return [[C[j][i] for j in range(n)] for i in range(n)]  # transpose

A = [[1, 2, 3], [0, 1, 4], [5, 6, 0]]
adj = adjugate(A)
print('det A =', det(A))
for row in adj:
    print(row)
print('A @ adj A =', (np.array(A) @ np.array(adj)).tolist())`,
            output: `det A = 1
[-24, 18, 5]
[20, -15, -4]
[-5, 4, 1]
A @ adj A = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]`,
            explain: [
              '`adjugate` builds the matrix of cofactors Cᵢⱼ = (−1)ⁱ⁺ʲMᵢⱼ with the recursive `det` from the lesson on determinants, then transposes it.',
              'Everything here is whole-number arithmetic, so the result is exact: since det A = 1, adj A is A⁻¹ itself, matching Gauss–Jordan.',
              'A × adj A = (det A) I, as the proof says. The formula is perfect for 2 × 2 and 3 × 3 matrices in symbols, but cofactors need about n! work, so for numbers elimination is the way.'
            ]
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The invertible matrix theorem',
            text: [
              'For an n × n matrix A the following statements are all true or all false:',
              '(a) A is invertible. (b) det A ≠ 0. (c) The RREF of A is I. (d) A has n pivots: rank A = n.',
              '(e) Ax = 0 has only the trivial solution x = 0. (f) Ax = b has exactly one solution for every b.',
              '(g) The columns of A are linearly independent. (h) The columns of A span Rⁿ.',
              '(i) The transformation x ↦ Ax never sends two inputs to the same output, and reaches every output. (j) Aᵀ is invertible.'
            ]
          },
          {
            t: 'p',
            text: 'You have already seen most of the links. Elimination reaches I exactly when there are n pivots (c, d); then there are no free variables, so Ax = 0 has only x = 0 (e), and with a pivot in every row every b is reachable (f, h). Gauss–Jordan turns (c) into an inverse (a). Since det A = ±(product of the pivots), with 0 if a pivot is missing, det A ≠ 0 exactly when there are n pivots (b). Independence (g) says no non-trivial combination of columns gives 0, which is (e) in other words (more in the lesson on independence and bases). In the lesson on eigenvalues one more item joins the list: 0 is not an eigenvalue of A.'
          },
          {
            t: 'check',
            q: 'Is A = [[2, 4], [1, 2]] invertible? Give two different reasons, and find a non-zero x with Ax = 0.',
            a: 'No. det A = 2 × 2 − 4 × 1 = 0. Also, column 2 is twice column 1, so the columns are dependent and rank A = 1 < 2. Since column 2 = 2 × column 1, x = (2, −1) gives Ax = 2(2, 1) − (4, 2) = (0, 0).'
          },
          {
            t: 'p',
            text: 'The springs make the theorem physical. Weaken spring 1 and K⁻¹ grows: its entries are 1/k₁ plus a term in 1/k₂, so as k₁ → 0 a small push sends the blocks a long way. At k₁ = 0 nothing holds the pair to the wall: K = [[100, −100], [−100, 100]] has det K = 0, and Ku = 0 has the non-trivial solution u = (1, 1), both blocks sliding together without stretching anything. A singular stiffness matrix means a structure that can move without resistance.'
          },
          {
            t: 'note',
            text: 'Practical advice: to **solve** Ax = b, do not compute A⁻¹ and then A⁻¹b. Finding A⁻¹ takes about 2n³ operations, three times the 2n³/3 of elimination, and is usually less accurate. Use `np.linalg.solve` (after checking the matrix is not singular). Compute the inverse only when you need its entries, as with flexibilities and sensitivities, or for small models in symbols. Other pitfalls: (A + B)⁻¹ is not A⁻¹ + B⁻¹; (AB)⁻¹ = B⁻¹A⁻¹, in that order; and a matrix that is not square has no two-sided inverse, a situation the lesson on least squares deals with.'
          }
        ],
        practice: [
          {
            q: 'Find the inverse of A = [[3, 5], [1, 2]] and use it to solve Ax = (4, 1).',
            a: 'det A = 6 − 5 = 1, so A⁻¹ = [[2, −5], [−1, 3]]. Then x = A⁻¹(4, 1) = (2 × 4 − 5 × 1, −1 × 4 + 3 × 1) = (3, −1). Check: 3 × 3 + 5 × (−1) = 4 ✓ and 3 + 2 × (−1) = 1 ✓'
          },
          {
            q: 'Use Gauss–Jordan elimination to find the inverse of A = [[2, 3, 1], [1, 2, 1], [1, 1, 1]].',
            a: 'Swap R₁ ↔ R₂ to get a leading 1: (1, 2, 1 | 0, 1, 0), (2, 3, 1 | 1, 0, 0), (1, 1, 1 | 0, 0, 1). R₂ → R₂ − 2R₁: (0, −1, −1 | 1, −2, 0). R₃ → R₃ − R₁: (0, −1, 0 | 0, −1, 1). R₂ → −R₂: (0, 1, 1 | −1, 2, 0). R₃ → R₃ + R₂: (0, 0, 1 | −1, 1, 1). R₂ → R₂ − R₃: (0, 1, 0 | 0, 1, −1). R₁ → R₁ − R₃: (1, 2, 0 | 1, 0, −1). R₁ → R₁ − 2R₂: (1, 0, 0 | 1, −2, 1). So A⁻¹ = [[1, −2, 1], [0, 1, −1], [−1, 1, 1]]. Check row 1 of A with column 1: 2 × 1 + 3 × 0 + 1 × (−1) = 1 ✓'
          },
          {
            q: 'A and B are invertible n × n matrices. Show that (AB)⁻¹ = B⁻¹A⁻¹ and that (Aᵀ)⁻¹ = (A⁻¹)ᵀ. Then simplify (A⁻¹B)⁻¹.',
            a: 'First: (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = AA⁻¹ = I, and (B⁻¹A⁻¹)(AB) = B⁻¹(A⁻¹A)B = B⁻¹B = I. Second: transpose AA⁻¹ = I using (XY)ᵀ = YᵀXᵀ, giving (A⁻¹)ᵀAᵀ = Iᵀ = I; similarly Aᵀ(A⁻¹)ᵀ = I. Third: (A⁻¹B)⁻¹ = B⁻¹(A⁻¹)⁻¹ = B⁻¹A.'
          },
          {
            q: 'For which k is A = [[1, k], [k, 4]] invertible? Find A⁻¹ in terms of k.',
            a: 'det A = 4 − k², which is 0 when k = 2 or k = −2. For every other k, A⁻¹ = (1/(4 − k²)) [[4, −k], [−k, 1]]. For example k = 1 gives (1/3)[[4, −1], [−1, 1]].'
          }
        ],
        exercises: [
          {
            task: 'Write `inv2(A)` using the 2 × 2 formula (return `None` if the determinant is 0). For A = [[4, 7], [2, 6]], print A⁻¹ row by row and then the solution of Ax = (1, 2), on three lines exactly like `row 1: 0.60, -0.70`, `row 2: -0.20, 0.40` and `x = -0.80, 0.60` (2 decimals).',
            starter: `import numpy as np

A = np.array([[4.0, 7.0], [2.0, 6.0]])
b = np.array([1.0, 2.0])

def inv2(A):
    (a, b), (c, d) = A
    return np.eye(2)       # use the formula here

Ainv = inv2(A)
for i, row in enumerate(Ainv, start=1):
    print(f'row {i}: {row[0]:.2f}, {row[1]:.2f}')`,
            hint: 'det A = 4 × 6 − 7 × 2 = 10. The formula is `np.array([[d, -b], [-c, a]]) / D`. Then x = `Ainv @ b`.',
            solution: `import numpy as np

A = np.array([[4.0, 7.0], [2.0, 6.0]])
b = np.array([1.0, 2.0])

def inv2(A):
    (a, b), (c, d) = A
    D = a * d - b * c
    if abs(D) < 1e-12:
        return None
    return np.array([[d, -b], [-c, a]]) / D

Ainv = inv2(A)
for i, row in enumerate(Ainv, start=1):
    print(f'row {i}: {row[0]:.2f}, {row[1]:.2f}')
x = Ainv @ b
print(f'x = {x[0]:.2f}, {x[1]:.2f}')`,
            output: `row 1: 0.60, -0.70
row 2: -0.20, 0.40
x = -0.80, 0.60`
          },
          {
            task: 'Write `inverse(A)` by Gauss–Jordan elimination using `Fraction`, so the answer is exact. Row-reduce [A | I] (swap in a non-zero pivot when needed) and return the right half. For A = [[2, 3, 1], [1, 2, 1], [1, 1, 1]] print each row of A⁻¹ as a list of strings, exactly like `[\'1\', \'-2\', \'1\']`.',
            starter: `from fractions import Fraction

A = [[2, 3, 1], [1, 2, 1], [1, 1, 1]]

def inverse(A):
    n = len(A)
    M = [[Fraction(v) for v in row] + [Fraction(int(i == j))
          for j in range(n)] for i, row in enumerate(A)]
    # Gauss-Jordan on M goes here
    return [row[n:] for row in M]

for row in inverse(A):
    print([str(v) for v in row])`,
            hint: 'For each column k: find a row p ≥ k with `M[p][k] != 0` and swap it with row k; divide row k by `M[k][k]`; then for every other row i subtract `M[i][k]` times row k.',
            solution: `from fractions import Fraction

A = [[2, 3, 1], [1, 2, 1], [1, 1, 1]]

def inverse(A):
    n = len(A)
    M = [[Fraction(v) for v in row] + [Fraction(int(i == j))
          for j in range(n)] for i, row in enumerate(A)]
    for k in range(n):
        p = next(i for i in range(k, n) if M[i][k] != 0)
        M[k], M[p] = M[p], M[k]
        M[k] = [v / M[k][k] for v in M[k]]
        for i in range(n):
            if i != k:
                f = M[i][k]
                M[i] = [a - f * b for a, b in zip(M[i], M[k])]
    return [row[n:] for row in M]

for row in inverse(A):
    print([str(v) for v in row])`,
            output: `['1', '-2', '1']
['0', '1', '-1']
['-1', '1', '1']`
          },
          {
            task: 'Three blocks are joined in a line by springs: wall–k₁–block 1–k₂–block 2–k₃–block 3, with k₁ = 300, k₂ = 200 and k₃ = 100 N/m. The stiffness matrix is K = [[k₁ + k₂, −k₂, 0], [−k₂, k₂ + k₃, −k₃], [0, −k₃, k₃]]. Check det K is not 0, compute K⁻¹ with `np.linalg.inv`, and print the displacements for a 6 N pull on block 3 and the flexibility entry (K⁻¹)₃₃, exactly like `u = 0.020, 0.050, 0.110 m` and `flexibility of block 3 = 0.01833 m/N`.',
            starter: `import numpy as np

k1, k2, k3 = 300.0, 200.0, 100.0
f = np.array([0.0, 0.0, 6.0])

K = np.zeros((3, 3))      # fill in the stiffness matrix
print(K)`,
            hint: 'Build K with `np.array([[k1 + k2, -k2, 0], [-k2, k2 + k3, -k3], [0, -k3, k3]])`. Then u = `Kinv @ f`, and (K⁻¹)₃₃ is `Kinv[2, 2]`. Pulling block 3 stretches all three springs, so u₃ = 6/300 + 6/200 + 6/100.',
            solution: `import numpy as np

k1, k2, k3 = 300.0, 200.0, 100.0
f = np.array([0.0, 0.0, 6.0])

K = np.array([[k1 + k2, -k2, 0.0],
              [-k2, k2 + k3, -k3],
              [0.0, -k3, k3]])
if abs(np.linalg.det(K)) > 1e-9:
    Kinv = np.linalg.inv(K)
    u = Kinv @ f
    print(f'u = {u[0]:.3f}, {u[1]:.3f}, {u[2]:.3f} m')
    print(f'flexibility of block 3 = {Kinv[2, 2]:.5f} m/N')`,
            output: `u = 0.020, 0.050, 0.110 m
flexibility of block 3 = 0.01833 m/N`
          }
        ]
      },
      {
        id: 'la-cramer',
        title: 'Cramer’s rule, models in symbols and conditioning',
        summary: 'Solve small systems with Cramer’s rule, solve a model written with parameters and read off how each unknown responds to each parameter, compare the work with elimination, and use the condition number to judge when a numerical answer can be trusted.',
        blocks: [
          {
            t: 'p',
            text: 'Real models have **parameters**: a resistance R, a stiffness k, a load W. Then we want a formula, and to know how each unknown changes when a parameter changes. Elimination with letters soon gets messy; **Cramer’s rule** writes each unknown directly as a ratio of two determinants, which makes it the standard tool for small models in symbols. In the Economic models class the same steps solve the IS-LM model and its comparative statics.'
          },
          {
            t: 'p',
            text: 'Start with the general 2 × 2 system ax + by = e, cx + dy = f. In the lesson on determinants we eliminated y to get `(ad − bc)x = ed − bf`. Eliminating x instead (multiply the first equation by c, the second by a, and subtract) gives `(ad − bc)y = af − ce`. Look at the numerators: ed − bf = det[[e, b], [f, d]] is det A with **column 1** replaced by the right-hand side, and af − ce = det[[a, e], [c, f]] is det A with **column 2** replaced. That pattern holds in every size.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Cramer’s rule',
            text: [
              'Let A be an n × n matrix with det A ≠ 0. For each i, let Aᵢ be A with its column i replaced by b. Then the unique solution of Ax = b is',
              '`xᵢ = det Aᵢ / det A` for i = 1, 2, …, n.',
              'For 2 × 2: `x = (ed − bf)/(ad − bc)` and `y = (af − ce)/(ad − bc)`.'
            ]
          },
          {
            t: 'p',
            text: 'A neat proof. Let Xᵢ be the identity matrix with column i replaced by the solution x. Multiply: column j of AXᵢ is A times column j of Xᵢ, which is Aeⱼ = column j of A for j ≠ i, and Ax = b for j = i. So `AXᵢ = Aᵢ`. Row i of Xᵢ is all zeros except xᵢ on the diagonal, so expanding along it gives det Xᵢ = xᵢ. Taking determinants (det(AXᵢ) = det A × det Xᵢ), det A × xᵢ = det Aᵢ, and dividing by det A ≠ 0 gives the rule.'
          },
          {
            t: 'example',
            title: 'Cramer’s rule on a 3 × 3 system',
            question: 'Solve 2x + y + z = 3, x − y + 2z = −3, 3x + 2y − z = 8.',
            steps: [
              'A = [[2, 1, 1], [1, −1, 2], [3, 2, −1]]. Along row 1: det A = 2(1 − 4) − 1(−1 − 6) + 1(2 + 3) = −6 + 7 + 5 = 6 ≠ 0.',
              'Column 1 replaced by b = (3, −3, 8): det A₁ = 3(1 − 4) − 1(3 − 16) + 1(−6 + 8) = 6, so x = 6/6 = 1.',
              'Column 2 replaced: det A₂ = det[[2, 3, 1], [1, −3, 2], [3, 8, −1]] = −26 + 21 + 17 = 12, so y = 2.',
              'Column 3 replaced: det A₃ = det[[2, 1, 3], [1, −1, −3], [3, 2, 8]] = −4 − 17 + 15 = −6, so z = −1.',
              'Check in the third equation: 3 × 1 + 2 × 2 − (−1) = 8 ✓'
            ],
            answer: '(x, y, z) = (1, 2, −1).'
          },
          {
            t: 'code',
            title: 'Cramer’s rule in code',
            code: `import numpy as np

def cramer(A, b):
    A, b = np.array(A, dtype=float), np.array(b, dtype=float)
    D = np.linalg.det(A)
    if abs(D) < 1e-12:
        return None                  # no unique solution
    x = np.zeros(len(b))
    for i in range(len(b)):
        Ai = A.copy()
        Ai[:, i] = b                 # replace column i by b
        x[i] = np.linalg.det(Ai) / D
    return x

A = [[2, 1, 1], [1, -1, 2], [3, 2, -1]]
b = [3, -3, 8]
x = cramer(A, b)
print('Cramer:', ', '.join(f'{v:.4f}' for v in x))
print('solve: ', ', '.join(f'{v:.4f}' for v in np.linalg.solve(A, b)))
print('det A = 0 example:', cramer([[1, 2], [2, 4]], [1, 2]))`,
            output: `Cramer: 1.0000, 2.0000, -1.0000
solve:  1.0000, 2.0000, -1.0000
det A = 0 example: None`,
            explain: [
              '`Ai[:, i] = b` overwrites column i of a copy of A with the right-hand side, exactly as in the rule.',
              'A 3 × 3 system needs four determinants in all; `np.linalg.solve` gives the same answer with one elimination.',
              'When det A = 0 the rule has nothing to divide by, matching the invertible matrix theorem: there is no unique solution, and the function says so with `None`.'
            ]
          },
          {
            t: 'p',
            text: 'Now a model in symbols. A battery of voltage V drives current through a resistor R₁; then the circuit splits into two branches, one through R₂ and one through R₃, which rejoin at the battery. Give each loop its own circulating current: I₁ in the left loop (battery, R₁, R₂) and I₂ in the right loop (R₂, R₃), so the shared resistor R₂ carries I₁ − I₂. **Kirchhoff’s voltage law**: around any loop the voltage drops (current × resistance) add up to the voltage supplied.'
          },
          {
            t: 'example',
            title: 'A two-loop circuit in symbols',
            question: 'Find I₁ and I₂ in terms of V, R₁, R₂ and R₃, and check the result with V = 12 V, R₁ = 2 Ω, R₂ = 3 Ω, R₃ = 6 Ω.',
            steps: [
              'Left loop: R₁I₁ + R₂(I₁ − I₂) = V, that is (R₁ + R₂)I₁ − R₂I₂ = V. Right loop (no battery): R₂(I₂ − I₁) + R₃I₂ = 0, that is −R₂I₁ + (R₂ + R₃)I₂ = 0.',
              'Matrix form: A = [[R₁ + R₂, −R₂], [−R₂, R₂ + R₃]], unknowns (I₁, I₂), right-hand side (V, 0).',
              'D = det A = (R₁ + R₂)(R₂ + R₃) − R₂² = R₁R₂ + R₁R₃ + R₂R₃. Resistances are positive, so D > 0: the circuit always has exactly one solution.',
              'Cramer: I₁ = det[[V, −R₂], [0, R₂ + R₃]] / D = V(R₂ + R₃)/D, and I₂ = det[[R₁ + R₂, V], [−R₂, 0]] / D = VR₂/D.',
              'Physics check: R₂ and R₃ in parallel act like R₂R₃/(R₂ + R₃), so the total resistance is R₁ + R₂R₃/(R₂ + R₃) = D/(R₂ + R₃), and V divided by it is I₁ ✓',
              'Numbers: D = 6 + 12 + 18 = 36, I₁ = 12 × 9/36 = 3 A, I₂ = 12 × 3/36 = 1 A, and R₂ carries 2 A. Both branches drop the same voltage, 2 × 3 = 1 × 6 = 6 V ✓'
            ],
            answer: 'I₁ = V(R₂ + R₃)/D and I₂ = VR₂/D with D = R₁R₂ + R₁R₃ + R₂R₃; here 3 A and 1 A.'
          },
          {
            t: 'check',
            q: 'Use the formulas to predict what happens if R₃ is removed (R₃ → ∞, the right branch is broken) and if R₃ = 0 (a wire short-circuits R₂). Do the answers make physical sense?',
            a: 'As R₃ → ∞, I₂ = VR₂/(R₁R₂ + R₃(R₁ + R₂)) → 0 and I₁ → V/(R₁ + R₂): R₁ and R₂ simply in series. With R₃ = 0, D = R₁R₂, so I₁ = I₂ = V/R₁ and R₂ carries I₁ − I₂ = 0: all the current takes the wire. Both make physical sense.'
          },
          {
            t: 'p',
            text: 'The formulas now answer "what if" questions without any new solving. Economists call the unknowns of a model **endogenous** (determined inside it) and the parameters **exogenous** (set from outside); asking how an endogenous variable responds to a small change in a parameter is called **comparative statics**. There are two routes: differentiate the Cramer formulas, or differentiate the system itself.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Comparative statics of a linear model',
            text: [
              '1. Write the model as Ax = b, unknowns in a fixed order, with A and b depending on the parameters.',
              '2. Compute D = det A and use the model’s assumptions (signs of the parameters) to show D ≠ 0.',
              '3. Solve with Cramer, xᵢ = det Aᵢ / D, and test special cases.',
              '4. For ∂x/∂p, differentiate the formulas, or differentiate Ax = b to get `A ∂x/∂p = ∂b/∂p − (∂A/∂p) x` and solve that with Cramer, using the same D.',
              '5. Read off the **signs**: which way each unknown moves, whatever the exact values.'
            ]
          },
          {
            t: 'example',
            title: 'How the currents respond',
            question: 'In the circuit, find ∂I₂/∂V and ∂I₂/∂R₃, and their values at V = 12, R₁ = 2, R₂ = 3, R₃ = 6. Then confirm ∂I₂/∂R₃ by differentiating the system.',
            steps: [
              'V appears only in b, so ∂I₂/∂V = R₂/D > 0; at our values 3/36 ≈ 0.0833 A per volt.',
              'R₃ appears only in D, and ∂D/∂R₃ = R₁ + R₂. By the quotient rule, ∂I₂/∂R₃ = −VR₂(R₁ + R₂)/D² < 0. At our values −12 × 3 × 5/36² = −180/1296 ≈ −0.139 A per ohm.',
              'Second route: ∂A/∂R₃ = [[0, 0], [0, 1]] and ∂b/∂R₃ = 0, so the right-hand side is −(∂A/∂R₃)(I₁, I₂) = (0, −I₂).',
              'Cramer with that right-hand side: ∂I₂/∂R₃ = det[[R₁ + R₂, 0], [−R₂, −I₂]] / D = −(R₁ + R₂)I₂/D. With I₂ = VR₂/D this is −VR₂(R₁ + R₂)/D², the same ✓',
              'Likewise ∂I₁/∂R₃ = −R₂I₂/D = −VR₂²/D² < 0, so the current I₁ − I₂ through R₂ changes at the rate VR₁R₂/D² > 0: raising R₃ diverts current into R₂.'
            ],
            answer: '∂I₂/∂V = R₂/D ≈ 0.0833 A/V and ∂I₂/∂R₃ = −VR₂(R₁ + R₂)/D² ≈ −0.139 A/Ω. The signs hold for every positive V and R.'
          },
          {
            t: 'code',
            title: 'Check the formulas and the derivatives',
            code: `import numpy as np

def currents(V, R1, R2, R3):
    D = R1 * R2 + R1 * R3 + R2 * R3       # det A
    return V * (R2 + R3) / D, V * R2 / D  # Cramer

def by_solve(V, R1, R2, R3):
    A = np.array([[R1 + R2, -R2], [-R2, R2 + R3]])
    return np.linalg.solve(A, [V, 0.0])   # det A > 0 always

for p in [(12, 2, 3, 6), (9, 1, 4, 4), (5, 10, 1, 0.5)]:
    I1, I2 = currents(*p)
    S1, S2 = by_solve(*p)
    print(f'{p}: I1 = {I1:.4f} A, I2 = {I2:.4f} A,',
          'solve agrees:', np.allclose([I1, I2], [S1, S2]))

V, R1, R2, R3 = 12.0, 2.0, 3.0, 6.0
D = R1 * R2 + R1 * R3 + R2 * R3
h = 1e-6                                  # small change in R3
slope = (currents(V, R1, R2, R3 + h)[1]
         - currents(V, R1, R2, R3 - h)[1]) / (2 * h)
print(f'dI2/dR3: formula {-V * R2 * (R1 + R2) / D**2:.5f},'
      f' numerical {slope:.5f}')`,
            output: `(12, 2, 3, 6): I1 = 3.0000 A, I2 = 1.0000 A, solve agrees: True
(9, 1, 4, 4): I1 = 3.0000 A, I2 = 1.5000 A, solve agrees: True
(5, 10, 1, 0.5): I1 = 0.4839 A, I2 = 0.3226 A, solve agrees: True
dI2/dR3: formula -0.13889, numerical -0.13889`,
            explain: [
              '`currents` is the pair of Cramer formulas from the worked example. Comparing with `np.linalg.solve` on three different parameter sets tests the algebra, not just one lucky case.',
              'The numerical slope is a central difference (I₂(R₃ + h) − I₂(R₃ − h)) ÷ 2h, the way derivatives were estimated in the calculus class. It agrees with −VR₂(R₁ + R₂)/D² to all printed digits.',
              'Testing symbolic work with numbers catches sign slips at once: a habit worth keeping.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Currents as R₃ changes (V = 12 V, R₁ = 2 Ω, R₂ = 3 Ω)',
              xlabel: 'R₃ (Ω)',
              ylabel: 'current (A)',
              series: [
                {
                  kind: 'line',
                  x: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20],
                  y: [4.941, 4.364, 4, 3.75, 3.568, 3.429, 3.319, 3.231, 3.158, 3.097, 3.045, 3, 2.961, 2.927, 2.897, 2.87, 2.845, 2.824, 2.804, 2.786, 2.769, 2.754, 2.74, 2.727, 2.715, 2.704, 2.694, 2.684, 2.675, 2.667, 2.659, 2.651, 2.644, 2.637, 2.631, 2.625, 2.619, 2.614, 2.609, 2.604],
                  label: 'I₁ (battery current)'
                },
                {
                  kind: 'line',
                  x: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20],
                  y: [4.235, 3.273, 2.667, 2.25, 1.946, 1.714, 1.532, 1.385, 1.263, 1.161, 1.075, 1, 0.9351, 0.878, 0.8276, 0.7826, 0.7423, 0.7059, 0.6729, 0.6429, 0.6154, 0.5902, 0.5669, 0.5455, 0.5255, 0.507, 0.4898, 0.4737, 0.4586, 0.4444, 0.4311, 0.4186, 0.4068, 0.3956, 0.385, 0.375, 0.3655, 0.3564, 0.3478, 0.3396],
                  label: 'I₂ (through R₃)'
                },
                {
                  kind: 'line',
                  x: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20],
                  y: [0.7059, 1.091, 1.333, 1.5, 1.622, 1.714, 1.787, 1.846, 1.895, 1.935, 1.97, 2, 2.026, 2.049, 2.069, 2.087, 2.103, 2.118, 2.131, 2.143, 2.154, 2.164, 2.173, 2.182, 2.19, 2.197, 2.204, 2.211, 2.217, 2.222, 2.228, 2.233, 2.237, 2.242, 2.246, 2.25, 2.254, 2.257, 2.261, 2.264],
                  label: 'I₁ − I₂ (through R₂)',
                  dashed: true
                }
              ],
              marks: [
                { x: 6, y: 3, label: 'I₁ = 3 A' },
                { x: 6, y: 1, label: 'I₂ = 1 A' }
              ]
            }
          },
          {
            t: 'p',
            text: 'The chart is the comparative statics made visible: as R₃ grows, I₁ and I₂ fall while the current through R₂ rises, exactly as the signs predicted. In the Economic models class you will draw the same kind of picture for an economy.'
          },
          {
            t: 'p',
            text: 'Is Cramer’s rule a good way to solve systems with **numbers**? For n = 2 or 3, it is fine. For larger n it is not. It needs n + 1 determinants of size n. Computed by cofactors, each takes about n! products, which is hopeless (see the lesson on determinants). Computed by elimination, each takes about 2n³/3 operations, so Cramer needs about (n + 1) times the work of simply eliminating once; for n = 100, about 100 times more. It is also less accurate in floating point. So: Cramer for formulas in symbols and tiny systems; elimination (`np.linalg.solve`) for numbers.'
          },
          {
            t: 'p',
            text: 'One last question before trusting any numerical answer: how sensitive is it to the data? Data are never exact, and computers round. Consider x + y = 2, x + 1.0001y = 2.0001, whose solution is (1, 1). Change the second right-hand side by 0.0001, to 2.0002. Subtracting the equations gives 0.0001y = 0.0002, so y = 2 and x = 0. A change of 0.005% in the data has moved the answer from (1, 1) to (0, 2). In the row picture the two lines are almost parallel, so a tiny shift of one slides their crossing a long way.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Nearly parallel lines (1.1 in place of 1.0001, to make it visible)',
              xlabel: 'x',
              ylabel: 'y',
              series: [
                { kind: 'line', x: [-1, 3], y: [3, -1], label: 'x + y = 2' },
                { kind: 'line', x: [-1, 3], y: [2.818, -0.8182], label: 'x + 1.1y = 2.1' },
                { kind: 'line', x: [-1, 3], y: [2.909, -0.7273], label: 'x + 1.1y = 2.2', dashed: true }
              ],
              marks: [
                { x: 1, y: 1, label: 'crossing (1, 1)' },
                { x: 0, y: 2, label: 'after the shift (0, 2)' }
              ]
            }
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Condition number',
            text: [
              'For a matrix norm ‖A‖ (a measure of the largest factor by which A can stretch a vector), the **condition number** of an invertible matrix is `κ(A) = ‖A‖ × ‖A⁻¹‖`. It is always at least 1, and it is infinite for a singular matrix.',
              'An easy norm to compute is the 1-norm: ‖A‖₁ is the largest column sum of absolute values. NumPy’s `np.linalg.cond(A)` uses the 2-norm by default; the two give similar sizes.',
              'If b changes by Δb, the solution changes by Δx with `‖Δx‖/‖x‖ ≤ κ(A) × ‖Δb‖/‖b‖`.',
              'Rule of thumb: working to about 16 significant figures, expect to lose about log₁₀ κ(A) of them.'
            ]
          },
          {
            t: 'p',
            text: 'The bound takes two lines. From A(x + Δx) = b + Δb we get AΔx = Δb, so Δx = A⁻¹Δb and ‖Δx‖ ≤ ‖A⁻¹‖ ‖Δb‖. Also b = Ax gives ‖b‖ ≤ ‖A‖ ‖x‖. Multiplying, `‖Δx‖ ‖b‖ ≤ ‖A‖ ‖A⁻¹‖ ‖Δb‖ ‖x‖`, which rearranges to the bound. For our example, ‖A‖₁ = 2.0001 and A⁻¹ = [[10 001, −10 000], [−10 000, 10 000]], so ‖A⁻¹‖₁ = 20 001 and κ₁ ≈ 40 004. The data changed by 0.0001/4.0001 ≈ 0.0025% in the 1-norm, and 40 004 × 0.0025% ≈ 100%: exactly the change we saw.'
          },
          {
            t: 'p',
            text: 'The determinant does not measure this. det A = 0.0001 is small, but the 10 × 10 matrix 0.1 I has det = 10⁻¹⁰ and κ = 1: it only shrinks vectors, and is perfectly well conditioned. Rescaling units changes a determinant, not κ.'
          },
          {
            t: 'code',
            title: 'Measure the sensitivity',
            code: `import numpy as np

def norm1(M):
    return np.abs(M).sum(axis=0).max()      # largest column sum

A = np.array([[1.0, 1.0], [1.0, 1.0001]])
Ainv = np.linalg.inv(A)                     # det A = 0.0001, not 0
kappa = norm1(A) * norm1(Ainv)
print(f'det A = {np.linalg.det(A):.6f}')
print(f'cond (1-norm) by hand = {kappa:.1f}')
print(f'np.linalg.cond(A, 1)  = {np.linalg.cond(A, 1):.1f}')

for b2 in [2.0001, 2.0002]:
    x = np.linalg.solve(A, [2.0, b2])
    x0, y0 = round(x[0], 4) + 0.0, round(x[1], 4) + 0.0
    print(f'b = (2, {b2}): x = {x0:.4f}, y = {y0:.4f}')

B = 0.1 * np.eye(10)
print(f'0.1 I (10 x 10): det = {np.linalg.det(B):.0e},'
      f' cond = {np.linalg.cond(B):.1f}')`,
            output: `det A = 0.000100
cond (1-norm) by hand = 40004.0
np.linalg.cond(A, 1)  = 40004.0
b = (2, 2.0001): x = 1.0000, y = 1.0000
b = (2, 2.0002): x = 0.0000, y = 2.0000
0.1 I (10 x 10): det = 1e-10, cond = 1.0`,
            explain: [
              '`norm1` adds the absolute values down each column (`axis=0`) and takes the largest: the 1-norm. Multiplying the norms of A and A⁻¹ gives κ₁ ≈ 40 004, the same as NumPy’s `np.linalg.cond(A, 1)`.',
              'Changing one entry of b in the fourth significant figure moves the solution from (1, 1) to (0, 2), as the bound allowed.',
              'The scaled identity has a tiny determinant, 10⁻¹⁰, yet condition number 1: the determinant is not a measure of trouble.'
            ]
          },
          {
            t: 'p',
            text: 'A famous troublemaker is the **Hilbert matrix**, with entries Hᵢⱼ = 1/(i + j − 1). It looks innocent, but its columns become nearly dependent as n grows. The experiment below builds H for several sizes, chooses b so that the exact solution is x = (1, 1, …, 1), solves in ordinary floating point with partial pivoting, and compares the worst error with log₁₀ κ, using exact fractions for the condition number.'
          },
          {
            t: 'code',
            title: 'The Hilbert matrix: losing digits',
            code: `import math
from fractions import Fraction

def solve(A, b):                  # elimination with partial pivoting
    n = len(b)
    M = [row[:] + [bi] for row, bi in zip(A, b)]
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(M[i][k]))
        M[k], M[p] = M[p], M[k]
        for i in range(k + 1, n):
            m = M[i][k] / M[k][k]
            M[i] = [a - m * c for a, c in zip(M[i], M[k])]
    x = [0] * n
    for i in range(n - 1, -1, -1):
        s = sum(M[i][j] * x[j] for j in range(i + 1, n))
        x[i] = (M[i][n] - s) / M[i][i]
    return x

def norm1(A):                     # largest column sum
    return max(sum(abs(row[j]) for row in A) for j in range(len(A)))

print(' n   cond (1-norm)   log10 cond   worst error')
for n in [2, 4, 6, 8, 10, 12]:
    H = [[Fraction(1, i + j + 1) for j in range(n)] for i in range(n)]
    cols = [solve(H, [Fraction(int(i == j)) for i in range(n)])
            for j in range(n)]                    # exact inverse
    cond = norm1(H) * norm1([list(r) for r in zip(*cols)])
    b = [float(sum(row)) for row in H]            # exact x = all ones
    x = solve([[float(v) for v in row] for row in H], b)
    err = max(abs(v - 1) for v in x)
    print(f'{n:2}   {float(cond):13.1e}   {math.log10(cond):10.1f}'
          f'   {err:11.0e}')`,
            output: ` n   cond (1-norm)   log10 cond   worst error
 2         2.7e+01          1.4         7e-16
 4         2.8e+04          4.5         1e-13
 6         2.9e+07          7.5         5e-11
 8         3.4e+10         10.5         3e-07
10         3.5e+13         13.5         6e-04
12         4.1e+16         16.6         6e-03`,
            explain: [
              'The same `solve` works on `Fraction`s (exact) and on floats (rounded). With fractions, solving H x = eⱼ for each j gives the columns of H⁻¹ exactly, so κ₁ has no rounding in it.',
              'The error grows roughly like κ: at n = 10, κ ≈ 3.5 × 10¹³, so about 13 of the 16 digits are lost (error about 6 × 10⁻⁴).',
              'Pivoting is not at fault: the problem itself is sensitive, and no algorithm does much better with 16-digit numbers. Avoiding ill-conditioning when setting up a model is a theme of the lesson on least squares.'
            ]
          },
          {
            t: 'note',
            text: 'Good practice: before trusting a computed solution, look at κ(A). If it is near 10ᵏ, treat the last k significant figures as noise, and remember that errors in measured data are amplified the same way. Ill-conditioning usually signals a modelling problem, such as two equations that say almost the same thing; fix the model, since a cleverer solver cannot. And test near-singularity with the condition number, not the determinant.'
          },
          {
            t: 'p',
            text: 'That completes the toolkit for square systems: elimination to solve, rank to classify, determinants to measure, inverses to undo, Cramer for symbols and the condition number to judge. Next, the lesson on least squares finds the best answer when there are more equations than unknowns and no exact solution.'
          }
        ],
        practice: [
          {
            q: 'Use Cramer’s rule to solve 3x − 2y = 4, 5x + 4y = 14.',
            a: 'D = 3 × 4 − (−2) × 5 = 12 + 10 = 22. x = det[[4, −2], [14, 4]] / 22 = (16 + 28)/22 = 2. y = det[[3, 4], [5, 14]] / 22 = (42 − 20)/22 = 1. Check: 3 × 2 − 2 × 1 = 4 ✓ and 5 × 2 + 4 × 1 = 14 ✓'
          },
          {
            q: 'A beam of length L rests on supports at its ends A and B and carries a load W at distance a from A. The support forces satisfy R_A + R_B = W (vertical balance) and L × R_B = a × W (turning effects about A). Solve for R_A and R_B with Cramer’s rule, check the case a = L/2, and find ∂R_B/∂a.',
            a: 'A = [[1, 1], [0, L]], right-hand side (W, aW), D = L. R_A = det[[W, 1], [aW, L]] / L = (WL − aW)/L = W(L − a)/L. R_B = det[[1, W], [0, aW]] / L = aW/L. At a = L/2 each support carries W/2, as symmetry demands. ∂R_B/∂a = W/L > 0: moving the load towards B puts more of it on B, at a steady rate.'
          },
          {
            q: 'A heated rod has two interior points with temperatures T₁, T₂ between ends held at T_L and T_R, and heater strength q at each point: 2T₁ − T₂ = T_L + q and −T₁ + 2T₂ = T_R + q. Solve in symbols and find how T₁ responds to T_L, T_R and q.',
            a: 'D = 2 × 2 − (−1)(−1) = 3. T₁ = det[[T_L + q, −1], [T_R + q, 2]] / 3 = (2T_L + 2q + T_R + q)/3 = (2T_L + T_R + 3q)/3. T₂ = det[[2, T_L + q], [−1, T_R + q]] / 3 = (T_L + 2T_R + 3q)/3. So ∂T₁/∂T_L = 2/3, ∂T₁/∂T_R = 1/3 and ∂T₁/∂q = 1: T₁ is closer to the left end, so it feels that end twice as strongly. Check with T_L = 100, T_R = 20, q = 5: T₁ = 235/3 ≈ 78.33 and T₂ = 155/3 ≈ 51.67, and 2 × 78.33 − 51.67 ≈ 105 = 100 + 5 ✓'
          },
          {
            q: 'For the system x + y = 2, x + (1 + ε)y = 2 + ε with a small ε > 0, find the solution, then the solution when the second right-hand side is increased by δ. Find κ₁ and compare.',
            a: 'Subtracting the equations: εy = ε, so y = 1 and x = 1. With 2 + ε + δ: εy = ε + δ, so y = 1 + δ/ε and x = 1 − δ/ε. The answer moves by δ/ε in each component, so with ε = 0.001 and δ = 0.001 it jumps to (0, 2). A⁻¹ = (1/ε)[[1 + ε, −1], [−1, 1]], so ‖A⁻¹‖₁ = (2 + ε)/ε, ‖A‖₁ = 2 + ε and κ₁ = (2 + ε)²/ε ≈ 4/ε: about 4000 for ε = 0.001. The smaller ε, the closer to parallel the lines and the worse the conditioning.'
          }
        ],
        exercises: [
          {
            task: 'Write `cramer(A, b)` that solves a square system by Cramer’s rule using `np.linalg.det` (return `None` if |det A| < 10⁻¹²). Use it on x + 2y − z = −6, 2x − y + 3z = 13, 3x + y + z = 4 and print exactly `x = 1.00, -2.00, 3.00` (your numbers, 2 decimals).',
            starter: `import numpy as np

A = np.array([[1, 2, -1], [2, -1, 3], [3, 1, 1]], dtype=float)
b = np.array([-6, 13, 4], dtype=float)

def cramer(A, b):
    x = np.zeros(len(b))
    # for each i: copy A, replace column i by b, divide determinants
    return x

x = cramer(A, b)
print('x =', ', '.join(f'{v:.2f}' for v in x))`,
            hint: 'Compute `D = np.linalg.det(A)` once. For each i: `Ai = A.copy()`, `Ai[:, i] = b`, then `x[i] = np.linalg.det(Ai) / D`. Here det A = 5.',
            solution: `import numpy as np

A = np.array([[1, 2, -1], [2, -1, 3], [3, 1, 1]], dtype=float)
b = np.array([-6, 13, 4], dtype=float)

def cramer(A, b):
    D = np.linalg.det(A)
    if abs(D) < 1e-12:
        return None
    x = np.zeros(len(b))
    for i in range(len(b)):
        Ai = A.copy()
        Ai[:, i] = b
        x[i] = np.linalg.det(Ai) / D
    return x

x = cramer(A, b)
print('x =', ', '.join(f'{v:.2f}' for v in x))`,
            output: `x = 1.00, -2.00, 3.00`
          },
          {
            task: 'For the two-loop circuit, write `currents(V, R1, R2, R3)` returning (I₁, I₂) from the Cramer formulas, and `dI2_dR3(V, R1, R2, R3)` returning −VR₂(R₁ + R₂)/D². For V = 9 V, R₁ = 1 Ω, R₂ = 4 Ω, R₃ = 4 Ω print exactly `I1 = 3.000 A, I2 = 1.500 A, dI2/dR3 = -0.3125 A/Ω` (your numbers: 3 decimals for currents, 4 for the derivative).',
            starter: `def currents(V, R1, R2, R3):
    D = 1.0                     # D = R1 R2 + R1 R3 + R2 R3
    return 0.0, 0.0

def dI2_dR3(V, R1, R2, R3):
    return 0.0

I1, I2 = currents(9, 1, 4, 4)
print(f'I1 = {I1:.3f} A, I2 = {I2:.3f} A')`,
            hint: 'D = 1 × 4 + 1 × 4 + 4 × 4 = 24, I₁ = V(R₂ + R₃)/D and I₂ = VR₂/D. Add the derivative to the print line with 4 decimals.',
            solution: `def currents(V, R1, R2, R3):
    D = R1 * R2 + R1 * R3 + R2 * R3
    return V * (R2 + R3) / D, V * R2 / D

def dI2_dR3(V, R1, R2, R3):
    D = R1 * R2 + R1 * R3 + R2 * R3
    return -V * R2 * (R1 + R2) / D**2

I1, I2 = currents(9, 1, 4, 4)
d = dI2_dR3(9, 1, 4, 4)
print(f'I1 = {I1:.3f} A, I2 = {I2:.3f} A, dI2/dR3 = {d:.4f} A/Ω')`,
            output: `I1 = 3.000 A, I2 = 1.500 A, dI2/dR3 = -0.3125 A/Ω`
          },
          {
            task: 'Write `cond1(M)` for a 2 × 2 matrix: find M⁻¹ with the 2 × 2 formula, then return ‖M‖₁ × ‖M⁻¹‖₁, where ‖·‖₁ is the largest column sum of absolute values (plain Python, no NumPy). Print the condition numbers of A = [[1, 1], [1, 1.0001]] and B = [[2, 0], [0, 2]] exactly like `cond(A) = 40004` and `cond(B) = 1` (no decimals).',
            starter: `A = [[1.0, 1.0], [1.0, 1.0001]]
B = [[2.0, 0.0], [0.0, 2.0]]

def norm1(M):
    return 0.0                  # largest column sum of |entries|

def cond1(M):
    return 0.0

print(f'cond(A) = {cond1(A):.0f}')
print(f'cond(B) = {cond1(B):.0f}')`,
            hint: 'Column j sum: `abs(M[0][j]) + abs(M[1][j])`. For M = [[a, b], [c, d]], M⁻¹ = [[d, −b], [−c, a]] divided by ad − bc.',
            solution: `A = [[1.0, 1.0], [1.0, 1.0001]]
B = [[2.0, 0.0], [0.0, 2.0]]

def norm1(M):
    return max(abs(M[0][j]) + abs(M[1][j]) for j in range(2))

def cond1(M):
    (a, b), (c, d) = M
    D = a * d - b * c
    Minv = [[d / D, -b / D], [-c / D, a / D]]
    return norm1(M) * norm1(Minv)

print(f'cond(A) = {cond1(A):.0f}')
print(f'cond(B) = {cond1(B):.0f}')`,
            output: `cond(A) = 40004
cond(B) = 1`
          }
        ]
      }
    ]
  }
];
