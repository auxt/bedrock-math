import type { ClassUnit } from './types';

// Matrix algebra: vector spaces and least squares, eigenvalues.
export const LA_3: ClassUnit[] = [
  {
    id: 'la-spaces',
    title: 'Vector spaces and least squares',
    summary: 'Describe the spaces a matrix creates with bases, dimension and rank, then fit lines and curves to data by projecting onto a column space.',
    lessons: [
      {
        id: 'la-independence-basis',
        title: 'Independence, basis and dimension',
        summary: 'Test vectors for linear independence, choose a basis, count the dimension of a space, and find and change coordinates.',
        blocks: [
          {
            t: 'p',
            text: 'In the lesson on span you met the **span** of some vectors: every linear combination c₁v₁ + c₂v₂ + … + cₖvₖ you can make from them. Two vectors in R³ pointing different ways span a plane; add a third that already lies in that plane and the span does not grow. This lesson makes that idea precise. Which vectors in a list are **redundant**? How few vectors do you need to describe a line, a plane or the whole of Rⁿ? And once you have chosen them, how do you give every point an address?'
          },
          {
            t: 'p',
            text: 'Start with a concrete case. Take u = (1, 2, 0), v = (0, 1, 1) and w = (2, 5, 1). Since 2u + v = (2, 4, 0) + (0, 1, 1) = (2, 5, 1), the third vector is already a combination of the first two. Anything you can build from u, v and w you can build from u and v alone: just replace w by 2u + v. So span{u, v, w} = span{u, v}, a plane through the origin.'
          },
          {
            t: 'p',
            text: 'The same fact can be written with everything on one side: 2u + v − w = 0. This is a combination of the three vectors that gives the zero vector even though the coefficients 2, 1 and −1 are not all zero. That form is the one used in the definition, because it treats all the vectors equally instead of singling out w.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Linear independence',
            text: [
              'Vectors v₁, v₂, …, vₖ are **linearly independent** if the only solution of c₁v₁ + c₂v₂ + … + cₖvₖ = 0 is c₁ = c₂ = … = cₖ = 0.',
              'Otherwise they are **linearly dependent**: some combination with at least one non-zero coefficient gives 0, and then at least one of the vectors is a combination of the others.'
            ]
          },
          {
            t: 'p',
            text: 'Why do the two descriptions agree? If c₁v₁ + … + cₖvₖ = 0 with, say, cⱼ ≠ 0, move the j-th term to the other side and divide by −cⱼ: that writes vⱼ as a combination of the rest. Conversely, if vⱼ is a combination of the others, subtract vⱼ from both sides to get a zero combination whose j-th coefficient is −1. So "some vector is redundant" and "a non-trivial combination vanishes" are the same statement.'
          },
          {
            t: 'p',
            text: 'Testing independence is a job for Gaussian elimination. Put the vectors in the columns of a matrix A. Then c₁v₁ + … + cₖvₖ = Ac (the matrix–vector product is a combination of the columns), so the question becomes: does the homogeneous system Ac = 0 have only the solution c = 0? The lesson on solution sets gave the answer: yes exactly when every column has a pivot, that is, when **rank A = k**. A column without a pivot gives a free variable, and a free variable gives a non-zero solution. When there are n vectors in Rⁿ the matrix is square and the determinant decides it too: the columns are independent exactly when det A ≠ 0, one more line of the invertible matrix theorem.'
          },
          { t: 'matrix', label: 'A = [u v w] =', rows: [['1', '0', '2'], ['2', '1', '5'], ['0', '1', '1']] },
          {
            t: 'example',
            title: 'Finding the redundant vector',
            question: 'Are u = (1, 2, 0), v = (0, 1, 1) and w = (2, 5, 1) linearly independent? If not, find a dependency.',
            steps: [
              'Put the vectors in the columns of A and solve Ac = 0. Row 2 − 2 × row 1 turns (2, 1, 5) into (0, 1, 1).',
              'Row 3 − row 2 turns (0, 1, 1) into (0, 0, 0). The reduced form has rows (1, 0, 2), (0, 1, 1) and (0, 0, 0): pivots in columns 1 and 2 only, so rank A = 2 < 3.',
              'Column 3 has no pivot, so c₃ is free. Set c₃ = t. Row 2 says c₂ + c₃ = 0, so c₂ = −t; row 1 says c₁ + 2c₃ = 0, so c₁ = −2t.',
              'Take t = 1: −2u − v + w = 0, that is, w = 2u + v. Check: 2(1, 2, 0) + (0, 1, 1) = (2, 5, 1) ✓',
              'Cross-check with the determinant, expanding along row 1: det A = 1 × (1 × 1 − 5 × 1) − 0 + 2 × (2 × 1 − 1 × 0) = −4 + 4 = 0, as it must be for dependent columns.'
            ],
            answer: 'Dependent: rank A = 2 and w = 2u + v. The three vectors span only a plane.'
          },
          { t: 'matrix', label: 'RREF of A =', rows: [['1', '0', '2'], ['0', '1', '1'], ['0', '0', '0']] },
          {
            t: 'p',
            text: 'Notice that the reduced matrix displays the dependency: the free column (2, 1, 0) says "column 3 = 2 × column 1 + 1 × column 2". Row operations do not change which combinations of the columns give zero, so the same relation holds among u, v and w themselves.'
          },
          {
            t: 'p',
            text: 'Three quick facts follow from the pivot test. A list containing the zero vector is always dependent, since 1 × 0 = 0. Two vectors are dependent exactly when one is a multiple of the other, so that both lie on one line. And **more than n vectors in Rⁿ are always dependent**: the matrix has more columns than rows, there are at most n pivots, so some column is free. Four vectors in R³ can never be independent, however you choose them.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Basis and dimension',
            text: [
              'A **basis** of a subspace V (a line or plane through the origin, the whole of Rⁿ, or more generally the span of some vectors) is a list of vectors in V that is linearly independent and spans V.',
              'Every basis of V has the same number of vectors. That number is the **dimension** of V, written dim V.',
              'The **standard basis** of Rⁿ is e₁ = (1, 0, …, 0), …, eₙ = (0, …, 0, 1), so dim Rⁿ = n. A line through the origin has dimension 1 and a plane through the origin has dimension 2.'
            ]
          },
          {
            t: 'p',
            text: 'A basis is a list with no waste in either direction: remove a vector and it no longer spans, add one and it is no longer independent. The claim that all bases have the same size needs a reason, because it is what makes "dimension" meaningful. Suppose V is spanned by k vectors and you pick m > k vectors in V. Each of the m vectors is a combination of the k spanning vectors, so asking whether some combination of the m vectors vanishes leads to a homogeneous system of k equations in m unknowns. More unknowns than equations means a free variable, so the m vectors are dependent.'
          },
          {
            t: 'p',
            text: 'Hence no independent list in V is longer than a spanning list. A basis is both, so two bases of V must have the same length. To find a basis of a span in practice, row reduce and keep the original vectors whose columns get pivots: above, u and v form a basis of span{u, v, w}, whose dimension is 2. The next lesson does this systematically for the spaces attached to any matrix.'
          },
          {
            t: 'p',
            text: 'A basis earns its keep because it gives every vector a unique address. If b₁, …, bₙ is a basis B of V, each x in V can be written as x = c₁b₁ + … + cₙbₙ in exactly one way. There is at least one way because the basis spans V. There is only one because if x = Σcᵢbᵢ = Σdᵢbᵢ, subtracting gives Σ(cᵢ − dᵢ)bᵢ = 0, and independence forces every cᵢ = dᵢ. The numbers (c₁, …, cₙ) are the **coordinates** of x in the basis B, written `[x]_B`. Ordinary coordinates are just coordinates in the standard basis.'
          },
          {
            t: 'p',
            text: 'Finding coordinates means solving a linear system. Put the basis vectors in the columns of a matrix P. Then c₁b₁ + … + cₙbₙ = Pc, so the coordinates solve Pc = x. The columns of P are independent, so P is invertible and `[x]_B = P⁻¹x`.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Coordinates of x = (7, 11) in the basis b₁ = (2, 1), b₂ = (1, 3)',
              xlabel: 'x₁',
              ylabel: 'x₂',
              series: [
                {
                  kind: 'line',
                  x: [0, 2],
                  y: [0, 1],
                  label: 'b₁'
                },
                {
                  kind: 'line',
                  x: [0, 1],
                  y: [0, 3],
                  label: 'b₂'
                },
                {
                  kind: 'line',
                  x: [0, 4, 7],
                  y: [0, 2, 11],
                  label: '2b₁ then 3b₂'
                },
                {
                  kind: 'line',
                  x: [0, 3, 7],
                  y: [0, 9, 11],
                  label: '3b₂ then 2b₁',
                  dashed: true
                }
              ],
              marks: [
                { x: 7, y: 11, label: 'x = (7, 11)' },
                { x: 4, y: 2, label: '2b₁' },
                { x: 3, y: 9, label: '3b₂' }
              ]
            }
          },
          {
            t: 'example',
            title: 'Coordinates in a skewed basis',
            question: 'The vectors b₁ = (2, 1) and b₂ = (1, 3) form a basis B of R². Find the coordinates of x = (7, 11) in this basis.',
            steps: [
              'Check that it is a basis: det [b₁ b₂] = 2 × 3 − 1 × 1 = 5 ≠ 0, so the vectors are independent, and two independent vectors in R² span it.',
              'Solve c₁(2, 1) + c₂(1, 3) = (7, 11), that is, 2c₁ + c₂ = 7 and c₁ + 3c₂ = 11.',
              'From the first equation c₂ = 7 − 2c₁. Substitute: c₁ + 21 − 6c₁ = 11, so −5c₁ = −10, c₁ = 2 and c₂ = 3.',
              'The same with the inverse: P⁻¹ = (1/5)[[3, −1], [−1, 2]], so P⁻¹x = (1/5)(21 − 11, −7 + 22) = (1/5)(10, 15) = (2, 3).',
              'Check: 2(2, 1) + 3(1, 3) = (4 + 3, 2 + 9) = (7, 11) ✓'
            ],
            answer: '`[x]_B = (2, 3)`: two steps along b₁ and three along b₂, in either order, as the chart shows.'
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'Change of basis',
            text: [
              'If the columns of P are the vectors of a basis B, then x = P`[x]_B` and `[x]_B` = P⁻¹x.',
              'Between two bases with matrices P (for B) and Q (for C): `[x]_C` = Q⁻¹P`[x]_B`. Go from B to standard coordinates with P, then from standard coordinates to C with Q⁻¹.',
              'If a linear map has matrix A in standard coordinates, its matrix in the basis B is **P⁻¹AP**: read right to left, change to standard coordinates, apply A, change back.'
            ]
          },
          {
            t: 'p',
            text: 'The last line is the idea behind the whole next unit. The same transformation can look complicated in one basis and simple in another. A well-chosen basis can turn a full matrix into a diagonal one, and a diagonal matrix just stretches along each basis direction.'
          },
          {
            t: 'example',
            title: 'A better basis for a transformation',
            question: 'The matrix A = [[3, 1], [1, 3]] mixes the two coordinates. Find its matrix in the basis b₁ = (1, 1), b₂ = (1, −1).',
            steps: [
              'P = [[1, 1], [1, −1]] has det P = −1 − 1 = −2, so P⁻¹ = (1/−2)[[−1, −1], [−1, 1]] = (1/2)[[1, 1], [1, −1]].',
              'Apply A to each basis vector: A(1, 1) = (4, 4) and A(1, −1) = (2, −2), so AP = [[4, 2], [4, −2]].',
              'Then P⁻¹(AP) = (1/2)[[4 + 4, 2 − 2], [4 − 4, 2 + 2]] = (1/2)[[8, 0], [0, 4]] = [[4, 0], [0, 2]].',
              'Read it: A(1, 1) = 4(1, 1) and A(1, −1) = 2(1, −1). Along b₁ the map stretches by 4, along b₂ by 2, and it does nothing else.'
            ],
            answer: 'In the basis (1, 1), (1, −1) the matrix is diagonal: diag(4, 2). These special directions are **eigenvectors**, the subject of the next unit.'
          },
          {
            t: 'check',
            q: 'Are (1, 2, 3), (4, 5, 6) and (7, 8, 9) linearly independent? What is the dimension of their span?',
            a: 'No: (7, 8, 9) = 2(4, 5, 6) − (1, 2, 3), so they are dependent (equivalently, the determinant is 0). The first two are not parallel, so they are independent, and the span is a plane of dimension 2.'
          },
          {
            t: 'code',
            title: 'Independence by rank and determinant',
            code: `import numpy as np

u = np.array([1, 2, 0])
v = np.array([0, 1, 1])
w = np.array([2, 5, 1])

A = np.column_stack([u, v, w])      # the vectors become columns
r = int(np.linalg.matrix_rank(A))
d = round(float(np.linalg.det(A)), 3) + 0.0
print(f'rank = {r} with {A.shape[1]} columns, det = {d:.3f}')
print('independent' if r == A.shape[1] else 'dependent')
print('2u + v =', tuple(int(t) for t in 2 * u + v))

e1 = np.array([1, 0, 0])
B = np.column_stack([u, v, e1])     # swap w for (1, 0, 0)
rb = int(np.linalg.matrix_rank(B))
db = round(float(np.linalg.det(B)), 3) + 0.0
print(f'u, v, e1: rank = {rb}, det = {db:.3f}')
print('independent' if rb == B.shape[1] else 'dependent')`,
            output: `rank = 2 with 3 columns, det = 0.000
dependent
2u + v = (2, 5, 1)
u, v, e1: rank = 3, det = 2.000
independent`,
            explain: [
              '`np.column_stack` puts the vectors in the columns, so the matrix A is exactly the one in the worked example.',
              '`np.linalg.matrix_rank` counts pivots (numerically, with a small tolerance). Rank 2 with 3 columns means one free column, so the vectors are dependent; `2u + v` reproduces w.',
              'Swapping w for e₁ = (1, 0, 0) gives a determinant of 2, not 0, so u, v and e₁ are independent and form a basis of R³. The `+ 0.0` turns a rounded −0.0 into 0.0.'
            ]
          },
          {
            t: 'code',
            title: 'Row reduction in exact fractions',
            code: `from fractions import Fraction

def rref(rows):
    """Reduced row echelon form in exact fractions, and pivot columns."""
    R = [[Fraction(x) for x in row] for row in rows]
    m, n = len(R), len(R[0])
    pivots, r = [], 0
    for c in range(n):
        p = next((i for i in range(r, m) if R[i][c] != 0), None)
        if p is None:
            continue                  # no pivot here: a free column
        R[r], R[p] = R[p], R[r]
        R[r] = [x / R[r][c] for x in R[r]]
        for i in range(m):
            if i != r and R[i][c] != 0:
                f = R[i][c]
                R[i] = [a - f * b for a, b in zip(R[i], R[r])]
        pivots.append(c)
        r += 1
        if r == m:
            break
    return R, pivots

A = [[1, 0, 2],          # columns u, v, w
     [2, 1, 5],
     [0, 1, 1]]
R, piv = rref(A)
for row in R:
    print(' '.join(f'{str(x):>3}' for x in row))
print('pivot columns:', [c + 1 for c in piv])
free = [c for c in range(3) if c not in piv][0]
k = [R[i][free] for i in range(len(piv))]
print(f'column {free + 1} = {k[0]} × column 1 + {k[1]} × column 2')`,
            output: `  1   0   2
  0   1   1
  0   0   0
pivot columns: [1, 2]
column 3 = 2 × column 1 + 1 × column 2`,
            explain: [
              '`rref` is Gauss–Jordan elimination: find a pivot in each column, scale its row to make the pivot 1, then clear the rest of the column. `Fraction` keeps every entry exact, so no rounding can hide a dependency.',
              'A column with no available pivot is skipped: it becomes a free column, and the list of pivot columns gives the rank.',
              'The entries of the free column in the reduced matrix are the coefficients of the dependency: column 3 = 2 × column 1 + 1 × column 2, that is, w = 2u + v.'
            ]
          },
          {
            t: 'code',
            title: 'Coordinates and a change of basis',
            code: `import numpy as np
from bedrock import plot, scatter, show

P = np.array([[2.0, 1.0],
              [1.0, 3.0]])     # basis vectors b1, b2 as columns
x = np.array([7.0, 11.0])
c = np.linalg.solve(P, x)      # coordinates solve P c = x
print(f'[x]_B = ({c[0]:.2f}, {c[1]:.2f})')
back = P @ c
print(f'P c = ({back[0]:.2f}, {back[1]:.2f})')

A = np.array([[3.0, 1.0], [1.0, 3.0]])
Q = np.array([[1.0, 1.0], [1.0, -1.0]])   # new basis (1, 1), (1, -1)
M = np.linalg.inv(Q) @ A @ Q
print('A in the new basis:')
for row in M:
    print('  '.join(f'{round(t, 6) + 0.0:5.2f}' for t in row))

for k in range(-1, 5):         # grid lines of the skewed basis
    a = [k * P[:, 0] + t * P[:, 1] for t in (-1, 4)]
    b = [t * P[:, 0] + k * P[:, 1] for t in (-1, 4)]
    plot([p[0] for p in a], [p[1] for p in a])
    plot([p[0] for p in b], [p[1] for p in b])
scatter([x[0]], [x[1]], label='x = 2b1 + 3b2')
show(title='The grid of the basis b1, b2', xlabel='x1', ylabel='x2')`,
            output: `[x]_B = (2.00, 3.00)
P c = (7.00, 11.00)
A in the new basis:
 4.00   0.00
 0.00   2.00`,
            explain: [
              '`np.linalg.solve(P, x)` solves Pc = x, giving the coordinates (2, 3) from the worked example without forming P⁻¹.',
              '`np.linalg.inv(Q) @ A @ Q` is P⁻¹AP from the change of basis rule, with Q holding (1, 1) and (1, −1). The result is diag(4, 2).',
              'The loop draws the grid lines k b₁ + t b₂ and t b₁ + k b₂: the same plane, ruled by the skewed basis. The point x sits where grid lines 2 and 3 cross.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls. Independence belongs to the whole list, not to single vectors: (1, 0), (0, 1) and (1, 1) are pairwise non-parallel yet dependent. Dimension counts basis vectors, not coordinates: a plane in R³ has dimension 2 even though its points have three coordinates. Coordinates depend on the order of the basis vectors. And on a computer "dependent" means "dependent up to rounding": `matrix_rank` uses a tolerance, and nearly dependent columns give the large condition numbers you met with Cramer’s rule.'
          }
        ],
        practice: [
          {
            q: 'Show that (1, 1, 0), (0, 1, 1) and (1, 0, 1) form a basis of R³, and find the coordinates of (2, 3, 5) in this basis.',
            a: 'The matrix with these columns is [[1, 0, 1], [1, 1, 0], [0, 1, 1]]. Expanding along row 1: det = 1 × (1 × 1 − 0 × 1) − 0 + 1 × (1 × 1 − 1 × 0) = 1 + 1 = 2 ≠ 0, so the three vectors are independent, and three independent vectors in R³ form a basis. For the coordinates solve c₁ + c₃ = 2, c₁ + c₂ = 3, c₂ + c₃ = 5. Adding all three: 2(c₁ + c₂ + c₃) = 10, so c₁ + c₂ + c₃ = 5. Then c₂ = 5 − 2 = 3, c₃ = 5 − 3 = 2 and c₁ = 5 − 5 = 0. Check: 0(1, 1, 0) + 3(0, 1, 1) + 2(1, 0, 1) = (2, 3, 5) ✓'
          },
          {
            q: 'Find a basis and the dimension of the span of (1, 2, −1), (2, 4, −2), (0, 1, 1) and (1, 3, 0). Describe the span geometrically.',
            a: '(2, 4, −2) = 2(1, 2, −1), so it is redundant. (1, 3, 0) = (1, 2, −1) + (0, 1, 1), so it is redundant too. (1, 2, −1) and (0, 1, 1) are not parallel, so they are independent: they form a basis and the dimension is 2. The span is a plane through the origin. Its normal is the cross product (1, 2, −1) × (0, 1, 1) = (2 × 1 − (−1) × 1, (−1) × 0 − 1 × 1, 1 × 1 − 2 × 0) = (3, −1, 1), so the plane is 3x − y + z = 0. Check: 3 − 2 − 1 = 0 and 0 − 1 + 1 = 0 ✓'
          },
          {
            q: 'B = {(1, 1), (1, 2)} and C = {(1, 0), (1, 1)} are bases of R². A vector has `[x]_B` = (3, −1). Find x in standard coordinates and `[x]_C`.',
            a: 'x = 3(1, 1) − 1(1, 2) = (3 − 1, 3 − 2) = (2, 1). For `[x]_C` solve c₁(1, 0) + c₂(1, 1) = (2, 1): the second coordinate gives c₂ = 1, then c₁ + 1 = 2 gives c₁ = 1. So `[x]_C` = (1, 1). Check: (1, 0) + (1, 1) = (2, 1) ✓. In matrix form this is Q⁻¹P`[x]_B` with P = [[1, 1], [1, 2]] and Q = [[1, 1], [0, 1]].'
          }
        ],
        exercises: [
          {
            task: 'The vectors v1 = (1, 0, 2, 1), v2 = (0, 1, 1, 3), v3 = (2, 1, 5, 5) and v4 = (1, 1, 0, 0) live in R⁴. Put them in the columns of a matrix, then print its rank and whether the vectors are independent as `rank = 3, independent = False` (using the values you compute), and on a second line its determinant to 3 decimal places as `det = 0.000`.',
            starter: `import numpy as np

v1 = [1, 0, 2, 1]
v2 = [0, 1, 1, 3]
v3 = [2, 1, 5, 5]
v4 = [1, 1, 0, 0]

A = np.zeros((4, 4))    # replace: the vectors as columns
r = 0                   # replace: the rank of A
d = 0.0                 # replace: the determinant of A
print(f'rank = {r}, independent = {r == 4}')
print(f'det = {d:.3f}')`,
            hint: 'Use `np.column_stack([v1, v2, v3, v4])`, then `int(np.linalg.matrix_rank(A))`. For the determinant use `round(float(np.linalg.det(A)), 3) + 0.0` so that a tiny negative rounding error does not print as −0.000.',
            solution: `import numpy as np

v1 = [1, 0, 2, 1]
v2 = [0, 1, 1, 3]
v3 = [2, 1, 5, 5]
v4 = [1, 1, 0, 0]

A = np.column_stack([v1, v2, v3, v4])
r = int(np.linalg.matrix_rank(A))
d = round(float(np.linalg.det(A)), 3) + 0.0
print(f'rank = {r}, independent = {r == 4}')
print(f'det = {d:.3f}')`,
            output: `rank = 3, independent = False
det = 0.000`
          },
          {
            task: 'The vectors b1 = (1, 2, 1), b2 = (0, 1, 3) and b3 = (2, 0, 1) form a basis of R³. Find the coordinates of x = (5, 4, 9) in this basis by solving Pc = x, and print them to 2 decimal places as `c = (1.00, 2.00, 3.00)` (with your values). Then print the check Pc in the same style as `Pc = (5.00, 4.00, 9.00)`.',
            starter: `import numpy as np

P = np.array([[1, 0, 2],
              [2, 1, 0],
              [1, 3, 1]], dtype=float)   # b1, b2, b3 as columns
x = np.array([5.0, 4.0, 9.0])

c = np.zeros(3)      # replace with the solution of P c = x
print(f'c = ({c[0]:.2f}, {c[1]:.2f}, {c[2]:.2f})')`,
            hint: 'The columns of P are already b1, b2 and b3. Use `np.linalg.solve(P, x)`, then compute `P @ c` and print it with the same f-string pattern.',
            solution: `import numpy as np

P = np.array([[1, 0, 2],
              [2, 1, 0],
              [1, 3, 1]], dtype=float)   # b1, b2, b3 as columns
x = np.array([5.0, 4.0, 9.0])

c = np.linalg.solve(P, x)
print(f'c = ({c[0]:.2f}, {c[1]:.2f}, {c[2]:.2f})')
y = P @ c
print(f'Pc = ({y[0]:.2f}, {y[1]:.2f}, {y[2]:.2f})')`,
            output: `c = (1.00, 2.00, 2.00)
Pc = (5.00, 4.00, 9.00)`
          },
          {
            task: 'The map A = [[2, 1], [0, 3]] is described in the basis b1 = (1, 0), b2 = (1, 1). Compute its matrix P⁻¹AP in that basis and print the two rows to 2 decimal places, each like `row: 1.25 -0.50` (one space between the numbers).',
            starter: `import numpy as np

A = np.array([[2.0, 1.0],
              [0.0, 3.0]])
P = np.array([[1.0, 1.0],
              [0.0, 1.0]])    # b1 and b2 as columns

M = A                          # replace with P^-1 A P
for row in M:
    print('row: ' + ' '.join(f'{t:.2f}' for t in row))`,
            hint: 'Use `np.linalg.inv(P) @ A @ P`. Add `+ 0.0` to each rounded entry if you see −0.00.',
            solution: `import numpy as np

A = np.array([[2.0, 1.0],
              [0.0, 3.0]])
P = np.array([[1.0, 1.0],
              [0.0, 1.0]])    # b1 and b2 as columns

M = np.linalg.inv(P) @ A @ P
for row in M:
    print('row: ' + ' '.join(f'{round(t, 6) + 0.0:.2f}' for t in row))`,
            output: `row: 2.00 0.00
row: 0.00 3.00`
          }
        ]
      },
      {
        id: 'la-subspaces-rank',
        title: 'Column space, null space and rank',
        summary: 'Find bases for the column space, null space and row space of a matrix, use rank–nullity, and say exactly when Ax = b has solutions and how many.',
        blocks: [
          {
            t: 'p',
            text: 'An m × n matrix A is a machine: it takes an input x in Rⁿ and returns an output Ax in Rᵐ. Two questions about any such machine are worth asking. Which outputs can it produce? And which inputs does it destroy, turning them into the zero vector? Both answers are collections of vectors that are closed under the operations of linear algebra. They are called **subspaces**, and the tools of the previous lesson, basis and dimension, measure them.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Subspace',
            text: [
              'A **subspace** of Rⁿ is a set V of vectors that contains the zero vector and is closed under addition and scalar multiplication: if u and v are in V then u + v is in V, and cv is in V for every number c.',
              'Examples: {0}, any line or plane through the origin, the whole of Rⁿ, and the span of any list of vectors. Every subspace of Rⁿ is the span of a basis.'
            ]
          },
          {
            t: 'p',
            text: 'Non-examples help. The line y = 2x + 1 is not a subspace, since it misses the origin. The first quadrant {x ≥ 0, y ≥ 0} contains 0 and is closed under addition, but multiplying (1, 1) by −1 takes you out of it. Subspaces are exactly the flat sets through the origin, which is why they are the natural setting for linear equations.'
          },
          {
            t: 'check',
            q: 'Which of these are subspaces of R³? (a) all (x, y, z) with x + y + z = 0; (b) all (x, y, z) with x + y + z = 1; (c) all (x, y, z) with z = x².',
            a: '(a) Yes: it is a plane through the origin, and sums and multiples of solutions of x + y + z = 0 are solutions. (b) No: (0, 0, 0) is not in it. (c) No: (1, 0, 1) is in it, but 2(1, 0, 1) = (2, 0, 2) is not, because 2 ≠ 2² = 4.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The fundamental subspaces of an m × n matrix A',
            text: [
              'The **column space** Col A is the span of the columns of A. It is a subspace of Rᵐ: the set of all outputs Ax.',
              'The **null space** Nul A is the set of all x in Rⁿ with Ax = 0.',
              'The **row space** Row A is the span of the rows of A, a subspace of Rⁿ. It is the same as Col Aᵀ.',
              'The **rank** of A is dim Col A, and the **nullity** of A is dim Nul A.'
            ]
          },
          {
            t: 'p',
            text: 'Each of these really is a subspace. Col A and Row A are spans. For Nul A: if Ax = 0 and Ay = 0 then A(x + y) = Ax + Ay = 0 and A(cx) = cAx = 0, so null vectors add and scale to null vectors. Notice where each one lives. The column space is made of outputs, in Rᵐ; the null space and the row space are made of inputs, in Rⁿ.'
          },
          {
            t: 'p',
            text: 'The column space answers the **existence** question. Because Ax = x₁a₁ + x₂a₂ + … + xₙaₙ is a combination of the columns aⱼ, the system **Ax = b has a solution exactly when b is in Col A**. The null space answers the **uniqueness** question. If xₚ is one solution of Ax = b, then every solution is xₚ + v with v in Nul A: A(xₚ + v) = b + 0 = b, and the difference x − xₚ of any two solutions satisfies A(x − xₚ) = 0. This is the "particular solution plus homogeneous solutions" structure from the lesson on solution sets, now with a name.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Bases from the reduced row echelon form',
            text: [
              'Row reduce A to its RREF R and note the pivot columns.',
              '**Col A**: take the pivot columns of A itself, not of R.',
              '**Row A**: take the non-zero rows of R.',
              '**Nul A**: solve Rx = 0, writing each pivot variable in terms of the free variables. Set one free variable to 1 and the others to 0, in turn: the vectors you get form a basis.'
            ]
          },
          { t: 'matrix', label: 'A =', rows: [['1', '2', '0', '1'], ['2', '4', '1', '4'], ['3', '6', '1', '5']] },
          {
            t: 'example',
            title: 'All three subspaces of one matrix',
            question: 'Find bases for Col A, Row A and Nul A for the matrix A shown above, and check the dimensions.',
            steps: [
              'Row 2 − 2 × row 1 gives (0, 0, 1, 2); row 3 − 3 × row 1 gives (0, 0, 1, 2); then row 3 − row 2 gives (0, 0, 0, 0). So R = [[1, 2, 0, 1], [0, 0, 1, 2], [0, 0, 0, 0]], which is already reduced.',
              'The pivots are in columns 1 and 3, so rank A = 2. Col A has basis (1, 2, 3) and (0, 1, 1): the first and third columns of A.',
              'Row A has basis (1, 2, 0, 1) and (0, 0, 1, 2): the non-zero rows of R.',
              'The free variables are x₂ = s and x₄ = t. Row 2 of R says x₃ + 2x₄ = 0, so x₃ = −2t. Row 1 says x₁ + 2x₂ + x₄ = 0, so x₁ = −2s − t.',
              'So x = s(−2, 1, 0, 0) + t(−1, 0, −2, 1), and Nul A has basis (−2, 1, 0, 0) and (−1, 0, −2, 1). Check the second against row 2 of A: −2 + 0 − 2 + 4 = 0 ✓',
              'Dimensions: rank 2 plus nullity 2 equals 4, the number of columns.'
            ],
            answer: 'Col A: (1, 2, 3), (0, 1, 1). Row A: (1, 2, 0, 1), (0, 0, 1, 2). Nul A: (−2, 1, 0, 0), (−1, 0, −2, 1). Rank 2 and nullity 2.'
          },
          {
            t: 'p',
            text: 'Why the pivot columns of A and not of R? Row operations change the columns: column 1 of A is (1, 2, 3) but column 1 of R is (1, 0, 0), which is not even in Col A (it fails the test b₃ = b₁ + b₂ found below). What row operations preserve is the null space, since each operation is reversible and turns the equations Ax = 0 into equivalent ones.'
          },
          {
            t: 'p',
            text: 'A relation among the columns, such as "column 2 = 2 × column 1", is exactly a null vector, here (2, −1, 0, 0). So the columns of A obey the same relations as the columns of R. In R the pivot columns are plainly independent and every other column is a combination of them, so the same holds for the columns of A. Row operations also preserve the row space, because each new row is a combination of the old rows and every step can be undone.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Rank–nullity',
            text: [
              'For any m × n matrix A: dim Col A = dim Row A = rank A, and **rank A + dim Nul A = n**, the number of columns.',
              'Reason: each of the n columns is either a pivot column or a free column. The pivot columns give a basis of Col A and the pivot rows a basis of Row A, so both dimensions equal the number of pivots. Each free column gives one basis vector of Nul A.'
            ]
          },
          {
            t: 'p',
            text: 'Rank–nullity is a conservation law: of the n input dimensions, rank A survive into the output and the rest are squashed to zero. A 3 × 5 matrix has rank at most 3, so its null space has dimension at least 2. A system of 3 equations in 5 unknowns, if it is solvable at all, always has infinitely many solutions.'
          },
          {
            t: 'p',
            text: 'Here is the full picture for m equations in n unknowns. Ax = b is solvable for every b exactly when rank A = m, so that Col A is the whole of Rᵐ. A solution, when there is one, is unique exactly when rank A = n, so that Nul A = {0}. A square matrix has both properties or neither, which is the invertible matrix theorem again: for an n × n matrix, rank n, nullity 0, independent columns, columns spanning Rⁿ and det A ≠ 0 all say the same thing.'
          },
          { t: 'matrix', label: '[A | b] reduces to', rows: [['1', '2', '0', '1', 'b₁'], ['0', '0', '1', '2', 'b₂ − 2b₁'], ['0', '0', '0', '0', 'b₃ − b₁ − b₂']], aug: 4 },
          {
            t: 'example',
            title: 'When does Ax = b have a solution?',
            question: 'For the same matrix A, find the condition on b = (b₁, b₂, b₃) for Ax = b to be solvable. Then solve Ax = (1, 3, 4) completely, and show that Ax = (1, 3, 5) has no solution.',
            steps: [
              'Reduce the augmented matrix [A | b] with the same row operations: row 2 becomes (0, 0, 1, 2 | b₂ − 2b₁) and row 3 becomes (0, 0, 1, 2 | b₃ − 3b₁).',
              'Row 3 − row 2 gives (0, 0, 0, 0 | b₃ − 3b₁ − b₂ + 2b₁) = (0, 0, 0, 0 | b₃ − b₁ − b₂).',
              'So the system is solvable exactly when b₃ = b₁ + b₂: Col A is the plane b₃ = b₁ + b₂ in R³. Both basis columns pass the test: 3 = 1 + 2 and 1 = 0 + 1 ✓',
              'For b = (1, 3, 4): 4 = 1 + 3 ✓. Take the free variables x₂ = x₄ = 0. Row 2 gives x₃ = 3 − 2 × 1 = 1 and row 1 gives x₁ = 1, so xₚ = (1, 0, 1, 0). Check: Axₚ = (1, 2 + 1, 3 + 1) = (1, 3, 4) ✓',
              'For b = (1, 3, 5): 5 ≠ 1 + 3, and the last row reads 0 = 1. There is no solution.'
            ],
            answer: 'Solvable exactly when b₃ = b₁ + b₂. For b = (1, 3, 4) the solutions are x = (1, 0, 1, 0) + s(−2, 1, 0, 0) + t(−1, 0, −2, 1); for b = (1, 3, 5) there are none.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Input space of A = [[1, 2], [3, 6]]',
              xlabel: 'x₁',
              ylabel: 'x₂',
              series: [
                {
                  kind: 'line',
                  x: [-2, 2.5],
                  y: [-4, 5],
                  label: 'Row A: multiples of (1, 2)'
                },
                {
                  kind: 'line',
                  x: [4, -4],
                  y: [-2, 2],
                  label: 'Nul A: multiples of (−2, 1)'
                },
                {
                  kind: 'line',
                  x: [5, -4],
                  y: [0, 4.5],
                  label: 'all solutions of Ax = (5, 15)',
                  dashed: true
                }
              ],
              marks: [
                { x: 1, y: 2, label: 'p = (1, 2), shortest solution' },
                { x: 3, y: 1, label: 'another solution (3, 1)' },
                { x: 0, y: 0, label: '0' }
              ]
            }
          },
          {
            t: 'p',
            text: 'The chart shows the input space of A = [[1, 2], [3, 6]], whose rank is 1. The row space is the line through (1, 2) and the null space is the line through (−2, 1). They are **perpendicular**, and that is no accident: x is in Nul A exactly when every row of A has zero dot product with x, so the null space consists of the vectors perpendicular to the row space.'
          },
          {
            t: 'p',
            text: 'The solutions of Ax = (5, 15) form a line parallel to Nul A: the shifted copy xₚ + Nul A. Of all the solutions, the one lying in the row space, p = (1, 2), is the shortest, because any other solution adds a perpendicular null-space piece and Pythagoras’ theorem makes it longer. Perpendicular pieces like these are the key to the next lesson, where Col A meets the null space of Aᵀ.'
          },
          {
            t: 'code',
            title: 'Rank, nullity and solvability with numpy',
            code: `import numpy as np

A = np.array([[1, 2, 0, 1],
              [2, 4, 1, 4],
              [3, 6, 1, 5]], dtype=float)
m, n = A.shape
r = int(np.linalg.matrix_rank(A))
rT = int(np.linalg.matrix_rank(A.T))
print(f'A is {m} x {n}: rank A = {r}, rank of A transpose = {rT}')
print(f'nullity = n - rank = {n - r}')

N = np.array([[-2, 1, 0, 0],
              [-1, 0, -2, 1]], dtype=float).T   # null basis as columns
AN = A @ N
print('largest entry of A N:', round(float(np.abs(AN).max()), 9))
print('rank of N:', int(np.linalg.matrix_rank(N)))

for b in ([1, 3, 4], [1, 3, 5]):
    rb = int(np.linalg.matrix_rank(np.column_stack([A, b])))
    verdict = 'solvable' if rb == r else 'no solution'
    print(f'b = {tuple(b)}: rank [A | b] = {rb}, {verdict}')`,
            output: `A is 3 x 4: rank A = 2, rank of A transpose = 2
nullity = n - rank = 2
largest entry of A N: 0.0
rank of N: 2
b = (1, 3, 4): rank [A | b] = 2, solvable
b = (1, 3, 5): rank [A | b] = 3, no solution`,
            explain: [
              'The rank of A and of Aᵀ agree (2 and 2): dim Col A = dim Row A. With n = 4 columns, rank–nullity predicts a nullity of 2.',
              '`A @ N` multiplies A by both null-space vectors at once; every entry is 0, and N has rank 2, so the two vectors are an independent pair in a space of dimension 2: a basis.',
              'Appending b as an extra column raises the rank exactly when b is not a combination of the columns. So "rank [A | b] = rank A" is a test for b being in Col A.'
            ]
          },
          {
            t: 'code',
            title: 'All three bases from the RREF',
            code: `from fractions import Fraction

def rref(rows):
    R = [[Fraction(x) for x in row] for row in rows]
    m, n = len(R), len(R[0])
    pivots, r = [], 0
    for c in range(n):
        p = next((i for i in range(r, m) if R[i][c] != 0), None)
        if p is None:
            continue
        R[r], R[p] = R[p], R[r]
        R[r] = [x / R[r][c] for x in R[r]]
        for i in range(m):
            if i != r and R[i][c] != 0:
                f = R[i][c]
                R[i] = [a - f * b for a, b in zip(R[i], R[r])]
        pivots.append(c)
        r += 1
        if r == m:
            break
    return R, pivots

def show_vec(v):
    return '(' + ', '.join(str(x) for x in v) + ')'

A = [[1, 2, 0, 1], [2, 4, 1, 4], [3, 6, 1, 5]]
R, piv = rref(A)
n = len(A[0])
free = [c for c in range(n) if c not in piv]
print('Col A basis:', ', '.join(show_vec(row[p] for row in A) for p in piv))
print('Row A basis:', ', '.join(show_vec(R[i]) for i in range(len(piv))))
null = []
for f in free:                       # one basis vector per free variable
    v = [Fraction(0)] * n
    v[f] = Fraction(1)
    for i, p in enumerate(piv):
        v[p] = -R[i][f]              # pivot variable = -(free column entry)
    null.append(v)
print('Nul A basis:', ', '.join(show_vec(v) for v in null))
print(f'rank {len(piv)} + nullity {len(null)} = {n} columns')`,
            output: `Col A basis: (1, 2, 3), (0, 1, 1)
Row A basis: (1, 2, 0, 1), (0, 0, 1, 2)
Nul A basis: (-2, 1, 0, 0), (-1, 0, -2, 1)
rank 2 + nullity 2 = 4 columns`,
            explain: [
              '`rref` is the exact Gauss–Jordan routine from the previous lesson. The pivot columns of the original `A` give the column-space basis.',
              'The non-zero rows of R give the row-space basis, (1, 2, 0, 1) and (0, 0, 1, 2).',
              'For each free variable the loop sets that variable to 1, the other free variables to 0, and each pivot variable to minus the matching entry of the free column, which solves Rx = 0. This is the method box, line by line.'
            ]
          },
          {
            t: 'code',
            title: 'Every solution is p plus a null vector',
            code: `import numpy as np
from bedrock import plot, scatter, show

A = np.array([[1.0, 2.0], [3.0, 6.0]])
b = np.array([5.0, 15.0])
row = A[0]                      # Row A is spanned by (1, 2)
null = np.array([-2.0, 1.0])    # Nul A is spanned by (-2, 1)
print('rank A =', int(np.linalg.matrix_rank(A)))
print('row . null =', float(row @ null))

p = (b[0] / (row @ row)) * row  # the solution lying in Row A
for t in (0.0, -1.0, 1.5):
    x = p + t * null
    y = A @ x
    size = float(np.linalg.norm(x))
    print(f'x = ({x[0]:4.1f}, {x[1]:3.1f}): Ax = ({y[0]:.0f}, {y[1]:.0f}),',
          f'length {size:.3f}')

s = np.array([-2.0, 2.5])
plot(s * row[0], s * row[1], label='Row A')
plot(-s * null[0], -s * null[1], label='Nul A')
plot(p[0] + s * null[0], p[1] + s * null[1], label='solutions')
scatter([p[0]], [p[1]], label='p = (1, 2)')
show(title='Solutions = p + Nul A', xlabel='x1', ylabel='x2')`,
            output: `rank A = 1
row . null = 0.0
x = ( 1.0, 2.0): Ax = (5, 15), length 2.236
x = ( 3.0, 1.0): Ax = (5, 15), length 3.162
x = (-2.0, 3.5): Ax = (5, 15), length 4.031`,
            explain: [
              '`row @ null` is 0: the row space and the null space are perpendicular.',
              '`p` is the projection of the right-hand side onto the row direction. Adding multiples of the null vector moves along the solution line, keeps Ax = (5, 15), and only ever makes x longer.',
              'The chart is the same picture as above: two perpendicular lines through the origin, and the solution line parallel to Nul A.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls. Take the column-space basis from the original A, never from R. Keep track of where things live: Nul A and Row A are sets of inputs in Rⁿ, Col A a set of outputs in Rᵐ. Rank counts pivots, not non-zero entries or non-zero rows of A itself. And a computed rank is only as good as its tolerance: a matrix with nearly dependent rows has full rank on paper but behaves almost as if its rank were lower.'
          }
        ],
        practice: [
          {
            q: 'Find bases for Col A, Row A and Nul A when A = [[1, −1, 2], [2, −2, 4]], and check rank–nullity.',
            a: 'Row 2 − 2 × row 1 gives R = [[1, −1, 2], [0, 0, 0]], with one pivot (column 1), so rank A = 1. Col A: (1, 2). Row A: (1, −1, 2). Nul A: x₁ − x₂ + 2x₃ = 0 with x₂ = s and x₃ = t free gives x₁ = s − 2t, so x = s(1, 1, 0) + t(−2, 0, 1) and the basis is (1, 1, 0), (−2, 0, 1). Rank 1 + nullity 2 = 3 columns ✓. Both null vectors are perpendicular to the row (1, −1, 2): 1 − 1 + 0 = 0 and −2 + 0 + 2 = 0 ✓'
          },
          {
            q: 'A 4 × 6 matrix A has rank 4. What is its nullity? Is Ax = b solvable for every b in R⁴? Can a solution ever be unique? Can the columns be independent?',
            a: 'Nullity = 6 − 4 = 2. Since rank A = 4 = the number of rows, Col A is the whole of R⁴, so Ax = b is solvable for every b. The null space has dimension 2, so every solution set is a plane xₚ + Nul A: never unique. The columns are 6 vectors in R⁴, and more than 4 vectors in R⁴ are always dependent.'
          },
          {
            q: 'Find the condition on b for Ax = b to be solvable when A = [[1, 2], [2, 5], [1, 3]]. Solve it for b = (1, 3, 2).',
            a: 'Row 2 − 2 × row 1 gives (0, 1 | b₂ − 2b₁); row 3 − row 1 gives (0, 1 | b₃ − b₁); then row 3 − row 2 gives (0, 0 | b₃ − b₁ − b₂ + 2b₁) = (0, 0 | b₁ + b₃ − b₂). So the condition is b₂ = b₁ + b₃: Col A is a plane in R³. The rank is 2 = n, so any solution is unique. For b = (1, 3, 2): 3 = 1 + 2 ✓. Then x₂ = 3 − 2 × 1 = 1 and x₁ = 1 − 2x₂ = −1. Check: A(−1, 1) = (−1 + 2, −2 + 5, −1 + 3) = (1, 3, 2) ✓'
          }
        ],
        exercises: [
          {
            task: 'For the 4 × 5 matrix A in the starter, compute the rank with numpy and the nullity from rank–nullity, and print them as `rank = 2, nullity = 3` (with your values).',
            starter: `import numpy as np

A = np.array([[1, 2, 0, 1, 3],
              [0, 1, 1, 2, 1],
              [1, 3, 1, 3, 4],
              [2, 0, 1, 0, 1]], dtype=float)

r = 0          # replace: the rank of A
k = 0          # replace: the nullity of A
print(f'rank = {r}, nullity = {k}')`,
            hint: 'Use `int(np.linalg.matrix_rank(A))`. The number of columns is `A.shape[1]`, and the nullity is the number of columns minus the rank. Row 3 is row 1 + row 2.',
            solution: `import numpy as np

A = np.array([[1, 2, 0, 1, 3],
              [0, 1, 1, 2, 1],
              [1, 3, 1, 3, 4],
              [2, 0, 1, 0, 1]], dtype=float)

r = int(np.linalg.matrix_rank(A))
k = A.shape[1] - r
print(f'rank = {r}, nullity = {k}')`,
            output: `rank = 3, nullity = 2`
          },
          {
            task: 'A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]] is singular. For each of b1 = (1, 2, 3) and b2 = (1, 0, 0), decide whether Ax = b is solvable by comparing the rank of A with the rank of the augmented matrix [A | b]. Print one line for each, exactly `b1: solvable` or `b1: no solution` (and the same for b2).',
            starter: `import numpy as np

A = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]], dtype=float)
bs = {'b1': [1, 2, 3], 'b2': [1, 0, 0]}

r = int(np.linalg.matrix_rank(A))
for name, b in bs.items():
    rb = r     # replace: the rank of [A | b]
    print(f'{name}: ...')`,
            hint: 'Build [A | b] with `np.column_stack([A, b])` and take its rank. If it equals the rank of A, then b is in Col A. Do not use `np.linalg.solve` here: A is singular.',
            solution: `import numpy as np

A = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]], dtype=float)
bs = {'b1': [1, 2, 3], 'b2': [1, 0, 0]}

r = int(np.linalg.matrix_rank(A))
for name, b in bs.items():
    rb = int(np.linalg.matrix_rank(np.column_stack([A, b])))
    verdict = 'solvable' if rb == r else 'no solution'
    print(f'{name}: {verdict}')`,
            output: `b1: solvable
b2: no solution`
          }
        ]
      },
      {
        id: 'la-least-squares',
        title: 'Least squares, projections and QR',
        summary: 'Project a vector onto a subspace, solve the normal equations to fit lines and curves to data, and build an orthonormal basis with Gram–Schmidt to factorise A = QR.',
        blocks: [
          {
            t: 'p',
            text: 'Measurements are never exact. Suppose a seedling’s height is measured once a week: 1 cm at week 0, 3 cm at week 1, 4 cm at week 2 and 4 cm at week 3. You would like a straight line y = c + mt through the data. That asks for c + 0m = 1, c + 1m = 3, c + 2m = 4 and c + 3m = 4: four equations in two unknowns. The first two force c = 1 and m = 2, and then the third fails, since 1 + 2 × 2 = 5, not 4. There is no exact solution.'
          },
          { t: 'matrix', label: '[A | b] =', rows: [['1', '0', '1'], ['1', '1', '3'], ['1', '2', '4'], ['1', '3', '4']], aug: 2 },
          {
            t: 'p',
            text: 'In matrix form the system is Ax = b with x = (c, m), the columns of A being a column of ones and the column of times. It has no solution because b is not in Col A, a 2-dimensional plane inside R⁴. The sensible response is to give up on exactness and make the error as small as possible: choose x̂ so that Ax̂ is the point of Col A **closest** to b. The distance ‖b − Ax‖ is the square root of the sum of the squared errors, so this is called **least squares**.'
          },
          {
            t: 'p',
            text: 'Start with the simplest case, met in the lesson on the dot product: projecting b onto the line through a vector a. The closest point is p = (a·b ÷ a·a)a, and what makes it closest is that the error b − p is perpendicular to a. The same principle works for any subspace, not just a line.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The closest point is the foot of the perpendicular',
            text: [
              'Let V be a subspace and b a vector. A point p of V is the closest point of V to b exactly when the error e = b − p is perpendicular to every vector in V. This p is the **orthogonal projection** of b onto V.',
              'Reason: for any other point q of V, b − q = e + (p − q), and p − q lies in V, so it is perpendicular to e. By Pythagoras’ theorem ‖b − q‖² = ‖e‖² + ‖p − q‖², which is bigger than ‖e‖² unless q = p.'
            ]
          },
          {
            t: 'p',
            text: 'Now take V = Col A. A point of Col A is Ax for some x, and being perpendicular to every vector of Col A just means being perpendicular to each column aⱼ of A. Stack the conditions aⱼ·(b − Ax̂) = 0 into one matrix equation: Aᵀ(b − Ax̂) = 0. Rearranging gives the equations that define least squares.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The normal equations',
            text: [
              'The least-squares solutions of Ax = b are the solutions of **AᵀAx̂ = Aᵀb**.',
              'If the columns of A are independent, AᵀA is invertible and x̂ = (AᵀA)⁻¹Aᵀb. The projection of b onto Col A is p = Ax̂ = Pb, with **projection matrix** P = A(AᵀA)⁻¹Aᵀ.',
              'The error e = b − Ax̂ is perpendicular to Col A: Aᵀe = 0. In the language of the previous lesson, e lies in the null space of Aᵀ.'
            ]
          },
          {
            t: 'p',
            text: 'Why is AᵀA invertible when the columns of A are independent? It is a square n × n matrix, so it is enough to show its null space is {0}. If AᵀAx = 0, multiply on the left by xᵀ: xᵀAᵀAx = (Ax)·(Ax) = ‖Ax‖² = 0. So Ax = 0, and independent columns force x = 0. The projection matrix behaves as a projection should: P² = P, because projecting a second time changes nothing, and Pᵀ = P.'
          },
          {
            t: 'example',
            title: 'Fitting a line by the normal equations',
            question: 'Fit y = c + mt by least squares to the seedling data (0, 1), (1, 3), (2, 4), (3, 4).',
            steps: [
              'AᵀA collects n = 4, Σt = 0 + 1 + 2 + 3 = 6 and Σt² = 0 + 1 + 4 + 9 = 14, so AᵀA = [[4, 6], [6, 14]].',
              'Aᵀb collects Σy = 1 + 3 + 4 + 4 = 12 and Σty = 0 + 3 + 8 + 12 = 23, so Aᵀb = (12, 23).',
              'Solve 4c + 6m = 12 and 6c + 14m = 23. The determinant is 4 × 14 − 6 × 6 = 20, so by Cramer’s rule c = (12 × 14 − 6 × 23) ÷ 20 = (168 − 138) ÷ 20 = 1.5 and m = (4 × 23 − 6 × 12) ÷ 20 = (92 − 72) ÷ 20 = 1.',
              'The fitted values are 1.5, 2.5, 3.5 and 4.5, so the residuals y − ŷ are −0.5, 0.5, 0.5 and −0.5, and the sum of squared residuals is 4 × 0.25 = 1.',
              'Check perpendicularity: the residuals add to 0, so e is perpendicular to the column of ones, and 0 × (−0.5) + 1 × 0.5 + 2 × 0.5 + 3 × (−0.5) = 0, so e is perpendicular to the t column ✓'
            ],
            answer: 'y = 1.5 + t: about 1 cm of growth per week from a fitted starting height of 1.5 cm. No other straight line has a sum of squared errors below 1.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Least-squares line through the seedling heights',
              xlabel: 'time t (weeks)',
              ylabel: 'height y (cm)',
              series: [
                {
                  kind: 'scatter',
                  x: [0, 1, 2, 3],
                  y: [1, 3, 4, 4],
                  label: 'measured heights'
                },
                {
                  kind: 'line',
                  x: [-0.25, 3.25],
                  y: [1.25, 4.75],
                  label: 'y = 1.5 + t'
                },
                {
                  kind: 'line',
                  x: [0, 0],
                  y: [1, 1.5],
                  label: 'residuals',
                  dashed: true
                },
                {
                  kind: 'line',
                  x: [1, 1],
                  y: [3, 2.5],
                  dashed: true
                },
                {
                  kind: 'line',
                  x: [2, 2],
                  y: [4, 3.5],
                  dashed: true
                },
                {
                  kind: 'line',
                  x: [3, 3],
                  y: [4, 4.5],
                  dashed: true
                }
              ],
              marks: [
                { x: 1.5, y: 3, label: 'mean point (1.5, 3)' }
              ]
            }
          },
          {
            t: 'p',
            text: 'In the chart the residuals are **vertical**. Least squares measures errors in the y direction only, because the model treats the times as exact and the heights as the noisy measurements. The line passes through the mean point (1.5, 3), because the residuals add to zero. This is the line from the Learn topic Linear regression, now derived with matrices. In the Economic models class the same normal equations, with more columns, estimate relationships such as a Phillips curve from data.'
          },
          {
            t: 'example',
            title: 'Projecting onto a plane',
            question: 'Find the orthogonal projection of b = (2, 3, 1) onto the plane spanned by a₁ = (1, 0, 1) and a₂ = (0, 1, 1), and the distance from b to the plane.',
            steps: [
              'With A = [a₁ a₂]: AᵀA = [[a₁·a₁, a₁·a₂], [a₂·a₁, a₂·a₂]] = [[2, 1], [1, 2]] and Aᵀb = (a₁·b, a₂·b) = (3, 4).',
              'det AᵀA = 4 − 1 = 3, so x̂ = (1/3)[[2, −1], [−1, 2]](3, 4) = (1/3)(2, 5) = (2/3, 5/3).',
              'p = (2/3)a₁ + (5/3)a₂ = (2/3, 5/3, 7/3).',
              'e = b − p = (4/3, 4/3, −4/3). Check: e·a₁ = 4/3 − 4/3 = 0 and e·a₂ = 4/3 − 4/3 = 0 ✓',
              'Distance = ‖e‖ = (4/3)√3 = 4 ÷ √3 ≈ 2.309. Cross-check with the normal n = a₁ × a₂ = (−1, −1, 1): |b·n| ÷ ‖n‖ = |−2 − 3 + 1| ÷ √3 = 4 ÷ √3 ✓'
            ],
            answer: 'p = (2/3, 5/3, 7/3), at a distance of 4 ÷ √3 ≈ 2.309 from b.'
          },
          {
            t: 'p',
            text: 'Least squares is not limited to straight lines. The model only has to be **linear in the unknown coefficients**; the columns of A can be any functions of t. To fit a parabola y = c₀ + c₁t + c₂t², use the columns 1, t and t². To fit a repeating signal y = c₀ + c₁ cos t + c₂ sin t, use the columns 1, cos t and sin t. An exponential y = ae^(kt) is not linear in k, but taking logarithms gives ln y = ln a + kt, a straight line in t. The second code block below fits a parabola to the heights of a thrown ball and recovers the strength of gravity from the t² coefficient.'
          },
          {
            t: 'p',
            text: 'The normal equations are the quickest route by hand, but they have a weakness on a computer. Forming AᵀA squares the condition number from the lesson on Cramer’s rule, so nearly dependent columns lose twice as many digits. The cure is a better basis for Col A, one whose vectors are **orthonormal**: of unit length and mutually perpendicular. With an orthonormal basis q₁, …, qₙ, a projection needs no system at all: p = (q₁·b)q₁ + … + (qₙ·b)qₙ.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Gram–Schmidt and A = QR',
            text: [
              'Start with independent columns a₁, …, aₙ. Set q₁ = a₁ ÷ ‖a₁‖.',
              'For k = 2, …, n: subtract from aₖ its components along the earlier q’s, vₖ = aₖ − (q₁·aₖ)q₁ − … − (qₖ₋₁·aₖ)qₖ₋₁, then normalise: qₖ = vₖ ÷ ‖vₖ‖.',
              'Put the q’s in the columns of Q, and the numbers rⱼₖ = qⱼ·aₖ (for j < k) and rₖₖ = ‖vₖ‖ in an upper triangular matrix R. Then **A = QR** and QᵀQ = I.',
              'Least squares becomes **Rx̂ = Qᵀb**, solved by back-substitution.'
            ]
          },
          {
            t: 'p',
            text: 'Why A = QR? The step for aₖ rearranges to aₖ = r₁ₖq₁ + … + rₖₖqₖ: column k of A is Q times column k of R, with zeros below the diagonal because aₖ only needs the first k of the q’s. And why Rx̂ = Qᵀb? Substitute A = QR into the normal equations: RᵀQᵀQRx̂ = RᵀQᵀb. Since QᵀQ = I this is RᵀRx̂ = RᵀQᵀb, and Rᵀ is invertible (its diagonal entries are lengths, never 0), so it cancels. This is how numerical libraries solve least squares.'
          },
          {
            t: 'example',
            title: 'Gram–Schmidt by hand',
            question: 'Orthonormalise a₁ = (1, 1, 0) and a₂ = (1, 0, 1), and write A = [a₁ a₂] as QR.',
            steps: [
              'q₁ = a₁ ÷ ‖a₁‖ = (1, 1, 0) ÷ √2 ≈ (0.7071, 0.7071, 0), and r₁₁ = √2.',
              'r₁₂ = q₁·a₂ = (1 + 0 + 0) ÷ √2 = 1 ÷ √2 ≈ 0.7071.',
              'v₂ = a₂ − r₁₂q₁ = (1, 0, 1) − ½(1, 1, 0) = (½, −½, 1). Check: v₂·q₁ = (½ − ½ + 0) ÷ √2 = 0 ✓',
              '‖v₂‖ = √(¼ + ¼ + 1) = √(3/2) ≈ 1.2247, so q₂ = (½, −½, 1) ÷ √(3/2) = (1, −1, 2) ÷ √6 ≈ (0.4082, −0.4082, 0.8165).',
              'So Q has columns q₁ and q₂, and R = [[√2, 1/√2], [0, √(3/2)]] ≈ [[1.4142, 0.7071], [0, 1.2247]]. Check column 2: 0.7071q₁ + 1.2247q₂ = (0.5 + 0.5, 0.5 − 0.5, 0 + 1) = (1, 0, 1) = a₂ ✓'
            ],
            answer: 'q₁ = (1, 1, 0)/√2 and q₂ = (1, −1, 2)/√6, with A = QR for R = [[√2, 1/√2], [0, √(3/2)]].'
          },
          {
            t: 'check',
            q: 'Why do the residuals of a least-squares line with an intercept always add up to zero?',
            a: 'The matrix A has a column of ones, and the residual vector e is perpendicular to every column of A. So (1, 1, …, 1)·e = e₁ + e₂ + … + eₙ = 0. A line forced through the origin has no column of ones, and then there is no such guarantee.'
          },
          {
            t: 'code',
            title: 'The normal equations, checked against numpy',
            code: `import numpy as np

t = np.array([0.0, 1.0, 2.0, 3.0])    # weeks
y = np.array([1.0, 3.0, 4.0, 4.0])    # heights in cm
A = np.column_stack([np.ones_like(t), t])   # columns 1 and t

AtA = A.T @ A
Aty = A.T @ y
print('AtA =', AtA.astype(int).tolist(), ' Aty =', Aty.astype(int).tolist())
c, m = np.linalg.solve(AtA, Aty)
print(f'normal equations: y = {c:.3f} + {m:.3f} t')

coef = np.linalg.lstsq(A, y, rcond=None)[0]
print(f'np.linalg.lstsq:  y = {coef[0]:.3f} + {coef[1]:.3f} t')

e = y - A @ np.array([c, m])          # residuals
print('residuals:', [round(float(v), 3) + 0.0 for v in e])
print(f'sum of squares = {e @ e:.3f}')
print('A transpose times e:', [round(float(v), 9) + 0.0 for v in A.T @ e])

P = A @ np.linalg.inv(AtA) @ A.T      # projection onto Col A
print('P @ P equals P:', bool(np.allclose(P @ P, P)))
print('P y =', [round(float(v), 3) for v in P @ y])`,
            output: `AtA = [[4, 6], [6, 14]]  Aty = [12, 23]
normal equations: y = 1.500 + 1.000 t
np.linalg.lstsq:  y = 1.500 + 1.000 t
residuals: [-0.5, 0.5, 0.5, -0.5]
sum of squares = 1.000
A transpose times e: [0.0, 0.0]
P @ P equals P: True
P y = [1.5, 2.5, 3.5, 4.5]`,
            explain: [
              '`A.T @ A` and `A.T @ y` are the matrices [[4, 6], [6, 14]] and (12, 23) from the worked example, and solving them gives c = 1.5, m = 1.',
              '`np.linalg.lstsq` solves the same least-squares problem by a more stable method (it does not form AᵀA) and agrees.',
              '`A.T @ e` is zero: the residual vector is perpendicular to both columns, which is exactly the normal equations. P = A(AᵀA)⁻¹Aᵀ satisfies P² = P, and Py is the vector of fitted values 1.5, 2.5, 3.5, 4.5.'
            ]
          },
          {
            t: 'code',
            title: 'Fitting a parabola to a thrown ball',
            code: `import numpy as np
from bedrock import plot, scatter, show

# heights (m) of a thrown ball, measured every 0.25 s
t = np.linspace(0, 3, 13)
h = np.array([2.0, 5.53, 8.19, 10.22, 11.96, 12.79, 13.48,
              13.63, 12.23, 10.73, 8.99, 6.26, 2.89])

A = np.column_stack([np.ones_like(t), t, t**2])   # columns 1, t, t²
c0, c1, c2 = np.linalg.solve(A.T @ A, A.T @ h)
print(f'h = {c0:.2f} + {c1:.2f} t - {-c2:.3f} t²')
print(f'launch height {c0:.2f} m, launch speed {c1:.2f} m/s')
print(f'g = -2 × c2 = {-2 * c2:.2f} m/s²')

e = h - A @ np.array([c0, c1, c2])
print(f'largest residual {np.abs(e).max():.2f} m')

ts = np.linspace(0, 3, 61)
scatter(t, h, label='measured')
plot(ts, c0 + c1 * ts + c2 * ts**2, label='least-squares parabola')
show(title='Fitting h = c0 + c1 t + c2 t²', xlabel='t (s)',
     ylabel='height (m)')`,
            output: `h = 1.98 + 14.89 t - 4.853 t²
launch height 1.98 m, launch speed 14.89 m/s
g = -2 × c2 = 9.71 m/s²
largest residual 0.46 m`,
            explain: [
              'The model h = c₀ + c₁t + c₂t² is linear in c₀, c₁ and c₂, so its design matrix simply has the columns 1, t and t².',
              'Physics says h = h₀ + v₀t − ½gt², so the t² coefficient is −g/2 and g = −2c₂. The measurements give about 9.7 m/s², close to the true 9.81 m/s² given the measurement noise.',
              'The largest residual is a few tenths of a metre, the size of the scatter in the measurements: the parabola captures the pattern, not the noise.'
            ]
          },
          {
            t: 'code',
            title: 'Gram–Schmidt from scratch',
            code: `import numpy as np

def gram_schmidt(A):
    """Orthonormal Q and upper triangular R with A = QR."""
    m, n = A.shape
    Q, R = np.zeros((m, n)), np.zeros((n, n))
    for k in range(n):
        v = A[:, k].copy()
        for j in range(k):
            R[j, k] = Q[:, j] @ v        # component along q_j
            v = v - R[j, k] * Q[:, j]    # remove it
        R[k, k] = np.linalg.norm(v)
        Q[:, k] = v / R[k, k]
    return Q, R

def rows(M):
    for r in M:
        print('   ' + '  '.join(f'{round(x, 4) + 0.0:7.4f}' for x in r))

A = np.array([[1.0, 1.0], [1.0, 0.0], [0.0, 1.0]])
Q, R = gram_schmidt(A)
print('Q ='); rows(Q)
print('R ='); rows(R)
print('Q^T Q = I:', bool(np.allclose(Q.T @ Q, np.eye(2))))
print('QR = A:', bool(np.allclose(Q @ R, A)))

t = np.array([0.0, 1.0, 2.0, 3.0])        # the seedling data again
y = np.array([1.0, 3.0, 4.0, 4.0])
D = np.column_stack([np.ones(4), t])
Q, R = gram_schmidt(D)
z = Q.T @ y
m = z[1] / R[1, 1]                        # back-substitution
c = (z[0] - R[0, 1] * m) / R[0, 0]
print(f'QR least squares: y = {c:.3f} + {m:.3f} t')`,
            output: `Q =
    0.7071   0.4082
    0.7071  -0.4082
    0.0000   0.8165
R =
    1.4142   0.7071
    0.0000   1.2247
Q^T Q = I: True
QR = A: True
QR least squares: y = 1.500 + 1.000 t`,
            explain: [
              '`gram_schmidt` follows the method box. It takes each component from the partly reduced vector `v` rather than the original column (the "modified" version), which gives the same answer in exact arithmetic and loses fewer digits in floating point.',
              'For A = [(1, 1, 0) (1, 0, 1)] it reproduces the worked example: Q has columns (0.7071, 0.7071, 0) and (0.4082, −0.4082, 0.8165), and R has 1.4142, 0.7071 and 1.2247.',
              'For the seedling data the last lines solve Rx̂ = Qᵀy by back-substitution, bottom row first, and get y = 1.5 + t again without ever forming AᵀA.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls. Least squares minimises squared vertical distances, so one wild measurement (an outlier) can drag the line a long way: always look at the residuals. If two columns of A are dependent, AᵀA is singular and there is no unique fit; remove a column. Extra columns always reduce the squared error, but a degree-9 polynomial through 10 noisy points fits the noise, not the pattern. And a fitted line describes the range of data you have; extrapolating far outside it is a guess.'
          }
        ],
        practice: [
          {
            q: 'Fit y = c + mt by least squares to the points (0, 6), (1, 0), (2, 0). Find the residuals and check that they are perpendicular to both columns of A.',
            a: 'A has rows (1, 0), (1, 1), (1, 2) and b = (6, 0, 0). AᵀA = [[3, 3], [3, 5]] and Aᵀb = (6, 0). The determinant is 15 − 9 = 6, so c = (5 × 6 − 3 × 0) ÷ 6 = 5 and m = (3 × 0 − 3 × 6) ÷ 6 = −3: y = 5 − 3t. Fitted values 5, 2, −1; residuals 6 − 5 = 1, 0 − 2 = −2, 0 − (−1) = 1. Checks: 1 − 2 + 1 = 0 and 0 × 1 + 1 × (−2) + 2 × 1 = 0 ✓. The sum of squared residuals is 1 + 4 + 1 = 6.'
          },
          {
            q: 'Project b = (1, 2, 2) onto the line through a = (1, 1, 1). Find the error and its length, and the projection matrix P.',
            a: 'a·b = 5 and a·a = 3, so p = (5/3)(1, 1, 1) = (5/3, 5/3, 5/3). The error is e = b − p = (−2/3, 1/3, 1/3); check e·a = −2/3 + 1/3 + 1/3 = 0 ✓. Its length is √(4/9 + 1/9 + 1/9) = √6 ÷ 3 ≈ 0.816. With A = a (one column), P = aaᵀ ÷ (aᵀa) = (1/3) × (the 3 × 3 matrix of ones). Then P² = (1/9) × (3 × the matrix of ones) = P ✓'
          },
          {
            q: 'Apply Gram–Schmidt to a₁ = (3, 4) and a₂ = (1, 0), and write A = [a₁ a₂] as QR.',
            a: '‖a₁‖ = 5, so q₁ = (0.6, 0.8) and r₁₁ = 5. r₁₂ = q₁·a₂ = 0.6. v₂ = (1, 0) − 0.6(0.6, 0.8) = (0.64, −0.48), with ‖v₂‖ = √(0.4096 + 0.2304) = √0.64 = 0.8, so q₂ = (0.8, −0.6) and r₂₂ = 0.8. So Q = [[0.6, 0.8], [0.8, −0.6]] and R = [[5, 0.6], [0, 0.8]]. Check column 2: 0.6q₁ + 0.8q₂ = (0.36 + 0.64, 0.48 − 0.48) = (1, 0) ✓'
          }
        ],
        exercises: [
          {
            task: 'A spring is loaded with 0, 1, 2, 3, 4 and 5 newtons, and its length is measured as 10.1, 12.0, 13.9, 16.2, 17.9 and 20.1 cm. Fit length = c + m × load by solving the normal equations, and print `c = 10.000 cm, m = 1.000 cm per N` with your values to 3 decimal places.',
            starter: `import numpy as np

load = np.array([0.0, 1.0, 2.0, 3.0, 4.0, 5.0])
length = np.array([10.1, 12.0, 13.9, 16.2, 17.9, 20.1])

A = np.zeros((6, 2))     # replace: columns of ones and loads
c, m = 0.0, 0.0          # replace: solve the normal equations
print(f'c = {c:.3f} cm, m = {m:.3f} cm per N')`,
            hint: 'Build `A = np.column_stack([np.ones_like(load), load])`, then `np.linalg.solve(A.T @ A, A.T @ length)` returns c and m.',
            solution: `import numpy as np

load = np.array([0.0, 1.0, 2.0, 3.0, 4.0, 5.0])
length = np.array([10.1, 12.0, 13.9, 16.2, 17.9, 20.1])

A = np.column_stack([np.ones_like(load), load])
c, m = np.linalg.solve(A.T @ A, A.T @ length)
print(f'c = {c:.3f} cm, m = {m:.3f} cm per N')`,
            output: `c = 10.033 cm, m = 2.000 cm per N`
          },
          {
            task: 'Fit the parabola y = c0 + c1 t + c2 t² by least squares to the points (−2, 9.1), (−1, 3.9), (0, 1.2), (1, 0.8), (2, 3.1), (3, 8.8). Print the coefficients to 3 decimal places on one line as `c0 = 1.000, c1 = 1.000, c2 = 1.000` (with your values), then the sum of squared residuals as `SSE = 0.123`.',
            starter: `import numpy as np

t = np.array([-2.0, -1.0, 0.0, 1.0, 2.0, 3.0])
y = np.array([9.1, 3.9, 1.2, 0.8, 3.1, 8.8])

# build the design matrix with columns 1, t and t**2, then solve
c0, c1, c2 = 0.0, 0.0, 0.0
print(f'c0 = {c0:.3f}, c1 = {c1:.3f}, c2 = {c2:.3f}')`,
            hint: 'Use `A = np.column_stack([np.ones_like(t), t, t**2])` and `np.linalg.solve(A.T @ A, A.T @ y)`. The residuals are `y - A @ coef`, and the SSE is the residual vector dotted with itself.',
            solution: `import numpy as np

t = np.array([-2.0, -1.0, 0.0, 1.0, 2.0, 3.0])
y = np.array([9.1, 3.9, 1.2, 0.8, 3.1, 8.8])

A = np.column_stack([np.ones_like(t), t, t**2])
coef = np.linalg.solve(A.T @ A, A.T @ y)
c0, c1, c2 = coef
print(f'c0 = {c0:.3f}, c1 = {c1:.3f}, c2 = {c2:.3f}')
e = y - A @ coef
print(f'SSE = {e @ e:.3f}')`,
            output: `c0 = 0.997, c1 = -1.453, c2 = 1.330
SSE = 0.210`
          },
          {
            task: 'Apply Gram–Schmidt to a1 = (1, 1, 1, 1) and a2 = (1, 2, 3, 4). Print q1 and q2 to 4 decimal places as `q1 = (0.5000, 0.5000, 0.5000, 0.5000)` and `q2 = (…)` in the same style, then their dot product to 4 decimal places as `q1 . q2 = 0.0000`.',
            starter: `import numpy as np

a1 = np.array([1.0, 1.0, 1.0, 1.0])
a2 = np.array([1.0, 2.0, 3.0, 4.0])

q1 = a1                  # replace: normalise a1
q2 = a2                  # replace: remove the q1 part, then normalise

def show(name, v):
    print(name + ' = (' + ', '.join(f'{x:.4f}' for x in v) + ')')

show('q1', q1)
show('q2', q2)`,
            hint: 'q1 is `a1 / np.linalg.norm(a1)`. For q2, first form `v = a2 - (q1 @ a2) * q1`, then divide by its length. Print the dot product with `abs(...)` or `+ 0.0` after rounding so it cannot show as −0.0000.',
            solution: `import numpy as np

a1 = np.array([1.0, 1.0, 1.0, 1.0])
a2 = np.array([1.0, 2.0, 3.0, 4.0])

q1 = a1 / np.linalg.norm(a1)
v = a2 - (q1 @ a2) * q1
q2 = v / np.linalg.norm(v)

def show(name, v):
    print(name + ' = (' + ', '.join(f'{x:.4f}' for x in v) + ')')

show('q1', q1)
show('q2', q2)
print(f'q1 . q2 = {round(float(q1 @ q2), 4) + 0.0:.4f}')`,
            output: `q1 = (0.5000, 0.5000, 0.5000, 0.5000)
q2 = (-0.6708, -0.2236, 0.2236, 0.6708)
q1 . q2 = 0.0000`
          }
        ]
      }
    ]
  },
  {
    id: 'la-eigen',
    title: 'Eigenvalues and eigenvectors',
    summary: 'Find the directions a matrix only stretches, and use them for matrix powers, steady states, quadratic forms and the stability of dynamic systems.',
    lessons: [
      {
        id: 'la-eigenvalues',
        title: 'Eigenvalues and eigenvectors',
        summary: 'Find eigenvalues from the characteristic polynomial and eigenvectors from the null space of A − λI, read them geometrically, and compute the dominant pair by power iteration.',
        blocks: [
          {
            t: 'p',
            text: 'Multiply a vector by a matrix and it usually changes direction as well as length. Take A = [[2, 1], [1, 2]]. It sends (1, 0) to (2, 1), which points a different way. But it sends (1, 1) to (3, 3) = 3(1, 1), and (1, −1) to (1, −1) = 1 × (1, −1). These two vectors keep their direction and are only stretched, by 3 and by 1. Directions like these are the skeleton of a matrix. In the lesson on bases you saw that describing a map in such a basis makes its matrix diagonal; this unit finds those directions and puts them to work. The Learn topic Eigenvalues and eigenvectors gives a gentler first look.'
          },
          {
            t: 'visual',
            v: {
              kind: 'matrix',
              m: [
                [2, 1],
                [1, 2]
              ],
              eigen: true
            }
          },
          {
            t: 'p',
            text: 'The picture shows the unit square and its image under A. The dashed lines are the two special directions. Points on them stay on them: moved outwards by a factor of 3 along (1, 1), and not moved at all along (1, −1). Every other direction is turned towards the (1, 1) line.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Eigenvalue and eigenvector',
            text: [
              'Let A be an n × n matrix. A **non-zero** vector v with **Av = λv** for some number λ is an **eigenvector** of A, and λ is its **eigenvalue**.',
              'λ may be positive, negative, zero or complex. For a given λ, the eigenvectors together with 0 form the **eigenspace** Nul(A − λI), a subspace.',
              'The word comes from the German "eigen", meaning "own": each eigenvector is one of the matrix’s own directions.'
            ]
          },
          {
            t: 'p',
            text: 'How do you find them? Rewrite Av = λv as Av − λIv = 0, that is, (A − λI)v = 0. A non-zero solution v exists exactly when A − λI has a non-trivial null space, which means A − λI is singular. By the invertible matrix theorem this happens exactly when det(A − λI) = 0. So the eigenvalues are the roots of a polynomial in λ, and for each root the eigenvectors come from elimination, as a null space.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Finding eigenvalues and eigenvectors',
            text: [
              'The **characteristic polynomial** of A is p(λ) = det(A − λI), a polynomial of degree n. Its roots are the eigenvalues, so A has n eigenvalues counted with multiplicity, some possibly complex.',
              'For each eigenvalue λ, solve (A − λI)v = 0 by row reduction. Any non-zero solution is an eigenvector.',
              'For a 2 × 2 matrix, p(λ) = λ² − (tr A)λ + det A, where the **trace** tr A is the sum of the diagonal entries. In general the eigenvalues add up to tr A and multiply to det A.'
            ]
          },
          {
            t: 'p',
            text: 'Why the 2 × 2 formula holds: det [[a − λ, b], [c, d − λ]] = (a − λ)(d − λ) − bc = λ² − (a + d)λ + (ad − bc). If the roots are λ₁ and λ₂ then p(λ) = (λ − λ₁)(λ − λ₂) = λ² − (λ₁ + λ₂)λ + λ₁λ₂, and comparing coefficients gives λ₁ + λ₂ = a + d and λ₁λ₂ = ad − bc. These two facts are a free check on every calculation.'
          },
          {
            t: 'example',
            title: 'A 2 × 2 matrix',
            question: 'Find the eigenvalues and eigenvectors of A = [[4, 1], [2, 3]].',
            steps: [
              'tr A = 4 + 3 = 7 and det A = 12 − 2 = 10, so p(λ) = λ² − 7λ + 10 = (λ − 5)(λ − 2). The eigenvalues 5 and 2 add to 7 and multiply to 10 ✓',
              'λ = 5: A − 5I = [[−1, 1], [2, −2]]. Both rows say v₁ = v₂, so v = (1, 1).',
              'λ = 2: A − 2I = [[2, 1], [2, 1]]. Both rows say 2v₁ + v₂ = 0, so v = (1, −2).',
              'Check: A(1, 1) = (5, 5) = 5(1, 1) and A(1, −2) = (4 − 2, 2 − 6) = (2, −4) = 2(1, −2) ✓'
            ],
            answer: 'λ = 5 with v = (1, 1), and λ = 2 with v = (1, −2), or any non-zero multiples of these.'
          },
          {
            t: 'p',
            text: 'Each A − λI above had rank 1: its rows were multiples of each other. That is guaranteed, because λ was chosen to make the determinant zero. If elimination ever leaves you with only the zero vector, the eigenvalue is wrong.'
          },
          { t: 'matrix', label: 'L =', rows: [['1', '−1', '0'], ['−1', '2', '−1'], ['0', '−1', '1']] },
          {
            t: 'example',
            title: 'A 3 × 3 matrix: three masses on springs',
            question: 'Three equal masses sit in a row, joined by two identical springs. With suitable units, the matrix L above turns the masses’ displacements into the spring forces on them (with a minus sign). Find the eigenvalues and eigenvectors of L.',
            steps: [
              'Expand det(L − λI) along the first row: (1 − λ)[(2 − λ)(1 − λ) − 1] − (−1)[(−1)(1 − λ) − 0] = (1 − λ)[(2 − λ)(1 − λ) − 1] − (1 − λ).',
              'Take out the common factor (1 − λ): p(λ) = (1 − λ)[(2 − λ)(1 − λ) − 2] = (1 − λ)(λ² − 3λ) = (1 − λ)λ(λ − 3). The eigenvalues are 0, 1 and 3. Check: 0 + 1 + 3 = 4 = tr L ✓, and the product 0 matches det L = 0.',
              'λ = 0: Lv = 0 gives v₁ = v₂ = v₃, so v = (1, 1, 1).',
              'λ = 1: L − I = [[0, −1, 0], [−1, 1, −1], [0, −1, 0]]. Row 1 gives v₂ = 0, then row 2 gives v₁ = −v₃, so v = (1, 0, −1).',
              'λ = 3: L − 3I = [[−2, −1, 0], [−1, −1, −1], [0, −1, −2]]. Row 1 gives v₂ = −2v₁ and row 3 gives v₂ = −2v₃, so v = (1, −2, 1). Check row 2: −1 + 2 − 1 = 0 ✓'
            ],
            answer: 'λ = 0, 1 and 3, with eigenvectors (1, 1, 1), (1, 0, −1) and (1, −2, 1).'
          },
          {
            t: 'p',
            text: 'The eigenvectors are the **modes** of the system. In (1, 1, 1) all three masses shift together and no spring stretches, so there is no restoring force: eigenvalue 0. In (1, 0, −1) the end masses move in opposite directions while the middle one stays still. In (1, −2, 1) the middle mass moves against both ends, stretching both springs the most: the largest eigenvalue, 3. When the masses vibrate, each mode oscillates on its own at an angular frequency √λ, as the last lesson of this unit shows.'
          },
          {
            t: 'p',
            text: 'Reading eigenvalues geometrically: λ > 1 stretches along v, 0 < λ < 1 shrinks, λ < 0 flips the direction and scales by |λ|, and λ = 0 squashes v to the origin, which happens exactly when A is singular. For a **triangular** matrix the eigenvalues are simply the diagonal entries, since det(A − λI) is then the product of the diagonal entries aᵢᵢ − λ.'
          },
          {
            t: 'p',
            text: 'Some matrices have no real eigenvalues at all. The rotation by 90°, [[0, −1], [1, 0]], turns every vector, and indeed p(λ) = λ² + 1 has the roots ±i. Complex eigenvalues signal rotation (see the Learn topic Complex numbers), and in dynamic models they will produce cycles and spirals.'
          },
          {
            t: 'check',
            q: 'Find the eigenvalues of the shear S = [[1, 1], [0, 1]]. How many independent eigenvectors does it have?',
            a: 'S is triangular, so λ = 1, twice. S − I = [[0, 1], [0, 0]] forces v₂ = 0, so every eigenvector is a multiple of (1, 0): there is only one independent eigenvector. The shear slides every other vector sideways. Such "defective" matrices cannot be diagonalised, as the next lesson explains.'
          },
          {
            t: 'p',
            text: 'For large matrices nobody computes the characteristic polynomial: the roots of a degree-1000 polynomial are hopelessly sensitive to rounding. Instead there are iterative methods, and the simplest shows why eigenvectors matter so much in dynamics. Start from almost any vector x₀ and keep multiplying by A. Write x₀ = c₁v₁ + c₂v₂ + … + cₙvₙ in a basis of eigenvectors, with |λ₁| bigger than all the other |λⱼ|.'
          },
          {
            t: 'p',
            text: 'Then Aᵏx₀ = c₁λ₁ᵏv₁ + c₂λ₂ᵏv₂ + … = λ₁ᵏ(c₁v₁ + c₂(λ₂/λ₁)ᵏv₂ + …). Every ratio (λⱼ/λ₁)ᵏ shrinks towards 0, so repeated multiplication swings any starting vector round to the **dominant eigenvector** v₁.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Power iteration',
            text: [
              'Choose a starting vector x₀ of length 1. It must have some component along v₁ (c₁ ≠ 0), which a random vector almost surely does.',
              'Repeat: y = Axₖ, then xₖ₊₁ = y ÷ ‖y‖, so that the numbers stay a sensible size.',
              'Estimate the eigenvalue by the **Rayleigh quotient** xₖᵀAxₖ.',
              'The error shrinks by a factor of about |λ₂/λ₁| per step, so the method is fast when the dominant eigenvalue is well separated from the rest.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Power iteration on A = [[4, 1], [2, 3]] from x₀ = (0, 1)',
              xlabel: 'step k',
              ylabel: 'estimate of λ₁',
              series: [
                {
                  kind: 'line',
                  x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                  y: [3, 4, 4.647, 4.882, 4.958, 4.984, 4.994, 4.998, 4.999, 5, 5, 5, 5],
                  label: 'Rayleigh quotient xₖᵀAxₖ'
                },
                {
                  kind: 'line',
                  x: [0, 12],
                  y: [5, 5],
                  label: 'true λ₁ = 5',
                  dashed: true
                }
              ],
              marks: [
                { x: 0, y: 3, label: 'start: 3' },
                { x: 3, y: 4.882, label: 'step 3: 4.882' }
              ]
            }
          },
          {
            t: 'p',
            text: 'For A = [[4, 1], [2, 3]] the ratio is 2/5 = 0.4, so each step cuts the error to about 40% of its previous size, as the chart and the third code block show. Starting from x₀ = (−1, 2) would fail: that is an eigenvector for λ = 2, so c₁ = 0 and the iteration never leaves it. The same idea, applied to enormous matrices of links between web pages, lets search engines rank pages, and it is exactly what happens when a Markov chain settles to a steady state in the next lesson.'
          },
          {
            t: 'p',
            text: 'This also explains why eigenvalues decide **stability**. If a quantity evolves by xₖ₊₁ = Axₖ, then xₖ = Aᵏx₀, and the component along each eigenvector is multiplied by its λ at every step. Components with |λ| < 1 die away; any component with |λ| > 1 grows without limit. In the Economic models class this is how you will decide whether models such as Samuelson’s multiplier–accelerator or a DSGE model settle down after a shock. The next three lessons build the tools.'
          },
          {
            t: 'code',
            title: 'Characteristic polynomial and numpy',
            code: `import numpy as np

A = np.array([[4.0, 1.0],
              [2.0, 3.0]])
tr = float(np.trace(A))
det = float(np.linalg.det(A))
print(f'trace = {tr:.1f}, det = {det:.1f}')
print('characteristic polynomial coefficients:',
      [round(float(c), 6) for c in np.poly(A)])

disc = tr**2 - 4 * det                  # discriminant of λ² - tr λ + det
roots = sorted([(tr - disc**0.5) / 2, (tr + disc**0.5) / 2])
print('roots by the quadratic formula:', [round(r, 6) for r in roots])

vals = sorted(float(v.real) for v in np.linalg.eigvals(A))
print('np.linalg.eigvals, sorted:', [round(v, 6) for v in vals])

for lam, v in [(5, (1, 1)), (2, (1, -2))]:
    Av = A @ np.array(v, dtype=float)
    print(f'A{v} = ({Av[0]:.0f}, {Av[1]:.0f}) = {lam} × {v}')`,
            output: `trace = 7.0, det = 10.0
characteristic polynomial coefficients: [1.0, -7.0, 10.0]
roots by the quadratic formula: [2.0, 5.0]
np.linalg.eigvals, sorted: [2.0, 5.0]
A(1, 1) = (5, 5) = 5 × (1, 1)
A(1, -2) = (2, -4) = 2 × (1, -2)`,
            explain: [
              '`np.poly(A)` returns the coefficients of det(λI − A) = λ² − 7λ + 10, highest power first: 1, −7, 10.',
              'The quadratic formula with the trace and determinant gives the roots 2 and 5, and `np.linalg.eigvals` agrees. It may return them in any order and as complex numbers with zero imaginary part, so the code takes `.real` and sorts.',
              'The last lines check Av = λv directly for both eigenvectors from the worked example.'
            ]
          },
          {
            t: 'code',
            title: 'Eigenvectors of the spring matrix',
            code: `import numpy as np

L = np.array([[1, -1, 0],
              [-1, 2, -1],
              [0, -1, 1]], dtype=float)
vals, vecs = np.linalg.eig(L)

def tidy(x):
    return round(float(x), 6) + 0.0      # removes -0.0 and float dust

for i in np.argsort(vals.real):          # smallest eigenvalue first
    lam = tidy(vals[i].real)
    v = vecs[:, i].real
    first = np.argmax(np.abs(v) > 1e-9)  # index of first non-zero entry
    v = v / v[first]                     # scale so that entry is 1
    shown = ', '.join(f'{tidy(x):.3f}' for x in v)
    ok = bool(np.allclose(L @ v, lam * v))
    print(f'λ = {lam:.3f}: v = ({shown}), Lv = λv: {ok}')

print(f'sum of eigenvalues = {tidy(vals.real.sum()):.3f},',
      f'trace = {np.trace(L):.3f}')`,
            output: `λ = 0.000: v = (1.000, 1.000, 1.000), Lv = λv: True
λ = 1.000: v = (1.000, 0.000, -1.000), Lv = λv: True
λ = 3.000: v = (1.000, -2.000, 1.000), Lv = λv: True
sum of eigenvalues = 4.000, trace = 4.000`,
            explain: [
              '`np.linalg.eig` returns the eigenvalues and a matrix whose columns are unit eigenvectors, in no fixed order and with arbitrary signs. Sorting by eigenvalue and scaling each vector so that its first non-zero entry is 1 makes the output the same on every computer.',
              'After scaling, the eigenvectors are exactly (1, 1, 1), (1, 0, −1) and (1, −2, 1), the modes from the worked example, and each passes the test Lv = λv.',
              'The eigenvalues add up to 4, the trace of L.'
            ]
          },
          {
            t: 'code',
            title: 'Power iteration from scratch',
            code: `import numpy as np
from bedrock import plot, show

A = np.array([[4.0, 1.0],
              [2.0, 3.0]])
x = np.array([0.0, 1.0])           # starting vector, length 1
estimates = [x @ A @ x]
for k in range(1, 13):
    y = A @ x
    x = y / np.linalg.norm(y)      # rescale to length 1
    estimates.append(x @ A @ x)    # Rayleigh quotient
    if k <= 3 or k % 3 == 0:
        print(f'step {k:2d}: λ ≈ {estimates[-1]:.6f},',
              f'x = ({x[0]:.4f}, {x[1]:.4f})')

r = 1 / np.sqrt(2)
print(f'exact: λ = 5, unit eigenvector ({r:.4f}, {r:.4f})')
errors = [5 - e for e in estimates]
ratios = [errors[k + 1] / errors[k] for k in range(8, 11)]
print('late error ratios:', [round(float(q), 2) for q in ratios])

plot(list(range(13)), estimates, label='estimate')
plot([0, 12], [5, 5], label='true value 5')
show(title='Power iteration', xlabel='step', ylabel='estimate of λ1')`,
            output: `step  1: λ ≈ 4.000000, x = (0.3162, 0.9487)
step  2: λ ≈ 4.647059, x = (0.5369, 0.8437)
step  3: λ ≈ 4.882038, x = (0.6386, 0.7696)
step  6: λ ≈ 4.993756, x = (0.7028, 0.7114)
step  9: λ ≈ 4.999606, x = (0.7068, 0.7074)
step 12: λ ≈ 4.999975, x = (0.7071, 0.7071)
exact: λ = 5, unit eigenvector (0.7071, 0.7071)
late error ratios: [0.4, 0.4, 0.4]`,
            explain: [
              'Each pass multiplies by A and rescales to length 1, which is the method box line by line. `x @ A @ x` is the Rayleigh quotient xᵀAx.',
              'The direction approaches (0.7071, 0.7071), the unit vector along the eigenvector (1, 1), and the estimate approaches 5.',
              'The late error ratios are 0.4 = λ₂/λ₁, as the expansion Aᵏx₀ = λ₁ᵏ(c₁v₁ + c₂(λ₂/λ₁)ᵏv₂) predicts.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls. An eigenvector must be non-zero, but an eigenvalue may be 0. Eigenvectors have no fixed length or sign: (1, 1), (−3, −3) and (1, 1)/√2 all describe the same eigen-direction, so software may report any of them. Row reducing A changes its eigenvalues, so never read eigenvalues off an echelon form (unless A was triangular to begin with). The eigenvalues of A + B and of AB are not in general the sums or products of those of A and B. And `np.linalg.eig` returns eigenvalues in no particular order, so sort them before comparing.'
          }
        ],
        practice: [
          {
            q: 'Find the eigenvalues and eigenvectors of A = [[3, 2], [2, 0]].',
            a: 'tr A = 3 and det A = 0 − 4 = −4, so p(λ) = λ² − 3λ − 4 = (λ − 4)(λ + 1), giving λ = 4 and λ = −1. For λ = 4: A − 4I = [[−1, 2], [2, −4]], so −v₁ + 2v₂ = 0 and v = (2, 1). For λ = −1: A + I = [[4, 2], [2, 1]], so 2v₁ + v₂ = 0 and v = (1, −2). Checks: A(2, 1) = (8, 4) = 4(2, 1) and A(1, −2) = (3 − 4, 2) = (−1, 2) = −1 × (1, −2) ✓'
          },
          {
            q: 'Find the eigenvalues and eigenvectors of the reflection R = [[0, 1], [1, 0]] in the line y = x, and explain them geometrically.',
            a: 'p(λ) = λ² − 0λ + (0 − 1) = λ² − 1, so λ = 1 and λ = −1. For λ = 1: R − I = [[−1, 1], [1, −1]] gives v = (1, 1). For λ = −1: R + I = [[1, 1], [1, 1]] gives v = (1, −1). Geometrically, vectors along the mirror line y = x are left alone (λ = 1), and vectors perpendicular to it are flipped (λ = −1).'
          },
          {
            q: 'Show that if Av = λv then A²v = λ²v, and that if A is invertible then A⁻¹v = (1/λ)v. Use this to write down the eigenvalues of A² and A⁻¹ for A = [[4, 1], [2, 3]].',
            a: 'A²v = A(Av) = A(λv) = λAv = λ²v, so v is an eigenvector of A² with eigenvalue λ². If A is invertible then λ ≠ 0 (otherwise Av = 0 with v ≠ 0); apply A⁻¹ to Av = λv to get v = λA⁻¹v, so A⁻¹v = (1/λ)v. For A = [[4, 1], [2, 3]], with eigenvalues 5 and 2: A² has eigenvalues 25 and 4, and A⁻¹ has 1/5 = 0.2 and 1/2 = 0.5, with the same eigenvectors (1, 1) and (1, −2).'
          },
          {
            q: 'Find the eigenvalues of the triangular matrix T = [[2, 1, 0], [0, 3, 1], [0, 0, 5]] and an eigenvector for each.',
            a: 'T is triangular, so the eigenvalues are 2, 3 and 5. λ = 2: T − 2I = [[0, 1, 0], [0, 1, 1], [0, 0, 3]] forces v₂ = v₃ = 0, so v = (1, 0, 0). λ = 3: T − 3I = [[−1, 1, 0], [0, 0, 1], [0, 0, 2]] forces v₃ = 0 and v₂ = v₁, so v = (1, 1, 0). λ = 5: T − 5I = [[−3, 1, 0], [0, −2, 1], [0, 0, 0]] gives v₂ = 3v₁ and v₃ = 2v₂, so v = (1, 3, 6). Check: T(1, 3, 6) = (2 + 3, 9 + 6, 30) = (5, 15, 30) = 5(1, 3, 6) ✓'
          }
        ],
        exercises: [
          {
            task: 'For B = [[1, 2], [4, 3]], use `np.linalg.eigvals` to find the eigenvalues, sort them, and print them to 3 decimal places as `eigenvalues: -2.000, 7.000` (with your values). Then print `sum = 4.000, trace = 4.000` and `product = -5.000, det = -5.000` in that style, using your computed sum, product, trace and determinant.',
            starter: `import numpy as np

B = np.array([[1.0, 2.0],
              [4.0, 3.0]])

vals = [0.0, 0.0]      # replace: sorted real eigenvalues of B
print(f'eigenvalues: {vals[0]:.3f}, {vals[1]:.3f}')`,
            hint: 'Use `sorted(float(v.real) for v in np.linalg.eigvals(B))`. The trace is `np.trace(B)` and the determinant `np.linalg.det(B)`; wrap them in `float()` before formatting.',
            solution: `import numpy as np

B = np.array([[1.0, 2.0],
              [4.0, 3.0]])

vals = sorted(float(v.real) for v in np.linalg.eigvals(B))
print(f'eigenvalues: {vals[0]:.3f}, {vals[1]:.3f}')
tr = float(np.trace(B))
det = float(np.linalg.det(B))
print(f'sum = {vals[0] + vals[1]:.3f}, trace = {tr:.3f}')
print(f'product = {vals[0] * vals[1]:.3f}, det = {det:.3f}')`,
            output: `eigenvalues: -1.000, 5.000
sum = 4.000, trace = 4.000
product = -5.000, det = -5.000`
          },
          {
            task: 'Run 30 steps of power iteration on the spring matrix L = [[1, −1, 0], [−1, 2, −1], [0, −1, 1]], starting from x = (1, 0, 0). Print the Rayleigh quotient to 4 decimal places as `lambda = 3.0000`, then the final vector scaled so that its first entry is 1, to 4 decimal places, as `v = (1.0000, 0.5000, 0.2500)` (with your values).',
            starter: `import numpy as np

L = np.array([[1, -1, 0],
              [-1, 2, -1],
              [0, -1, 1]], dtype=float)
x = np.array([1.0, 0.0, 0.0])

for k in range(30):
    pass               # replace: multiply by L, then rescale to length 1

lam = x @ L @ x
print(f'lambda = {lam:.4f}')`,
            hint: 'Inside the loop: `y = L @ x` then `x = y / np.linalg.norm(y)`. After the loop, `v = x / x[0]` makes the first entry 1.',
            solution: `import numpy as np

L = np.array([[1, -1, 0],
              [-1, 2, -1],
              [0, -1, 1]], dtype=float)
x = np.array([1.0, 0.0, 0.0])

for k in range(30):
    y = L @ x
    x = y / np.linalg.norm(y)

lam = x @ L @ x
print(f'lambda = {lam:.4f}')
v = x / x[0]
print('v = (' + ', '.join(f'{t:.4f}' for t in v) + ')')`,
            output: `lambda = 3.0000
v = (1.0000, -2.0000, 1.0000)`
          }
        ]
      },
      {
        id: 'la-diagonalisation',
        title: 'Diagonalisation, powers and Markov chains',
        summary: 'Factorise A = PDP⁻¹, use it for matrix powers and linear difference equations, find the steady states of Markov chains, and judge stability from the sizes of the eigenvalues.',
        blocks: [
          {
            t: 'p',
            text: 'Diagonal matrices are the easiest matrices there are. Multiplying by D = diag(d₁, …, dₙ) just scales each coordinate, and powers take no effort at all: Dᵏ = diag(d₁ᵏ, …, dₙᵏ). The lesson on bases showed that A = [[3, 1], [1, 3]] becomes diag(4, 2) in the basis (1, 1), (1, −1). That basis was made of eigenvectors. This lesson turns the observation into a general method, then uses it on processes that repeat the same step again and again.'
          },
          {
            t: 'p',
            text: 'Suppose an n × n matrix A has n independent eigenvectors v₁, …, vₙ, with eigenvalues λ₁, …, λₙ. Put the eigenvectors in the columns of P and the eigenvalues on the diagonal of D, in the same order. Column j of AP is Avⱼ = λⱼvⱼ, which is also column j of PD. So AP = PD, and since P has independent columns it is invertible: A = PDP⁻¹.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Diagonalisation',
            text: [
              'An n × n matrix A is **diagonalisable**, A = PDP⁻¹ with D diagonal, exactly when it has n linearly independent eigenvectors. The columns of P are the eigenvectors and the diagonal of D holds the matching eigenvalues, in the same order.',
              'If A has n **distinct** eigenvalues it is diagonalisable, because eigenvectors for different eigenvalues are always independent.',
              'Then **Aᵏ = PDᵏP⁻¹** for every k = 1, 2, 3, …'
            ]
          },
          {
            t: 'p',
            text: 'Why do distinct eigenvalues give independent eigenvectors? Take two: if c₁v₁ + c₂v₂ = 0, apply A to get c₁λ₁v₁ + c₂λ₂v₂ = 0. Subtract λ₂ times the first equation: c₁(λ₁ − λ₂)v₁ = 0. Since λ₁ ≠ λ₂ and v₁ ≠ 0, c₁ = 0, and then c₂ = 0. The same argument, repeated, handles any number of eigenvectors. Powers work because the inner factors cancel: A² = PDP⁻¹PDP⁻¹ = PD²P⁻¹, and so on for every power.'
          },
          {
            t: 'p',
            text: 'Not every matrix can be diagonalised. The shear [[1, 1], [0, 1]] has the eigenvalue 1 twice but only one independent eigenvector, so there are not enough columns to fill P. Repeated eigenvalues are where the trouble lies, though a repeated eigenvalue may still come with enough eigenvectors (the identity matrix has plenty). Symmetric matrices never fail, as the next lesson shows.'
          },
          { t: 'matrix', label: 'P =', rows: [['1', '1'], ['1', '−2']] },
          { t: 'matrix', label: 'D =', rows: [['5', '0'], ['0', '2']] },
          { t: 'matrix', label: 'P⁻¹ =', rows: [['2/3', '1/3'], ['1/3', '−1/3']] },
          {
            t: 'example',
            title: 'Diagonalise, then take powers',
            question: 'Diagonalise A = [[4, 1], [2, 3]] and find a formula for Aᵏ. Check it for k = 3.',
            steps: [
              'From the previous lesson: λ = 5 with v = (1, 1), and λ = 2 with v = (1, −2). So P = [[1, 1], [1, −2]] and D = diag(5, 2).',
              'det P = −2 − 1 = −3, so P⁻¹ = (1/−3)[[−2, −1], [−1, 1]] = (1/3)[[2, 1], [1, −1]].',
              'PDᵏ = [[5ᵏ, 2ᵏ], [5ᵏ, −2 × 2ᵏ]]. Multiplying by P⁻¹: Aᵏ = (1/3)[[2 × 5ᵏ + 2ᵏ, 5ᵏ − 2ᵏ], [2 × 5ᵏ − 2 × 2ᵏ, 5ᵏ + 2 × 2ᵏ]].',
              'k = 1 gives (1/3)[[12, 3], [6, 9]] = [[4, 1], [2, 3]] = A ✓',
              'k = 3: 5³ = 125 and 2³ = 8, so A³ = (1/3)[[258, 117], [234, 141]] = [[86, 39], [78, 47]]. Directly: A² = [[18, 7], [14, 11]] and A²A = [[72 + 14, 18 + 21], [56 + 22, 14 + 33]] = [[86, 39], [78, 47]] ✓'
            ],
            answer: 'Aᵏ = (1/3)[[2 × 5ᵏ + 2ᵏ, 5ᵏ − 2ᵏ], [2 × 5ᵏ − 2 × 2ᵏ, 5ᵏ + 2 × 2ᵏ]]. For large k the 5ᵏ terms dominate, and Aᵏ ≈ (5ᵏ/3)[[2, 1], [2, 1]].'
          },
          {
            t: 'p',
            text: 'The real payoff comes with processes that repeat. A **linear difference equation**, or discrete dynamical system, xₖ₊₁ = Axₖ describes a state updated by the same rule at every step: a population from year to year, probabilities from day to day, quantities in an economic model from one period to the next. Its solution is xₖ = Aᵏx₀. Write the start in the eigenvector basis, x₀ = c₁v₁ + … + cₙvₙ, that is, c = P⁻¹x₀. Each eigenvector is simply multiplied by its eigenvalue at every step.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Solution and stability of xₖ₊₁ = Axₖ',
            text: [
              'If A = PDP⁻¹, then xₖ = c₁λ₁ᵏv₁ + c₂λ₂ᵏv₂ + … + cₙλₙᵏvₙ, where c = P⁻¹x₀.',
              'The system is **stable**, with xₖ → 0 from every start, exactly when **every eigenvalue has |λ| < 1**. If some |λ| > 1, almost every start blows up along that eigenvector. An eigenvalue λ = 1 gives a steady state, and |λ| = 1 with λ ≠ 1 gives an oscillation that never dies.',
              'A negative eigenvalue makes its component flip sign at every step, and a complex pair makes it rotate: both produce oscillations, damped when |λ| < 1. The stability test holds even when A cannot be diagonalised.'
            ]
          },
          {
            t: 'example',
            title: 'A beetle population with two age classes',
            question: 'Each year every adult beetle produces 2 young, a quarter of the young survive to become adults, and half of the adults survive to the next year. With juveniles jₖ and adults aₖ, xₖ₊₁ = Lxₖ where L = [[0, 2], [0.25, 0.5]]. Starting from 30 adults and no juveniles, describe the population in the long run.',
            steps: [
              'tr L = 0.5 and det L = 0 − 0.5 = −0.5, so p(λ) = λ² − 0.5λ − 0.5 = (λ − 1)(λ + 0.5): the eigenvalues are 1 and −0.5.',
              'λ = 1: L − I = [[−1, 2], [0.25, −0.5]] gives v₁ = 2v₂, so v = (2, 1). λ = −0.5: L + 0.5I = [[0.5, 2], [0.25, 1]] gives v₁ = −4v₂, so v = (4, −1).',
              'Write x₀ = (0, 30) = c₁(2, 1) + c₂(4, −1): 2c₁ + 4c₂ = 0 and c₁ − c₂ = 30, so c₁ = 20 and c₂ = −10.',
              'So xₖ = 20(2, 1) − 10(−0.5)ᵏ(4, −1). Check k = 1: (40 + 20, 20 − 5) = (60, 15), and directly L(0, 30) = (60, 15) ✓',
              'As k grows, (−0.5)ᵏ → 0 while flipping sign, so xₖ → (40, 20), overshooting and undershooting on the way.'
            ],
            answer: 'The population settles at 40 juveniles and 20 adults. The eigenvalue 1 gives the steady state, with a 2 : 1 age structure; the eigenvalue −0.5 gives a dying oscillation around it.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Beetles: xₖ₊₁ = Lxₖ with L = [[0, 2], [0.25, 0.5]], starting from 30 adults',
              xlabel: 'year k',
              ylabel: 'number of beetles',
              series: [
                {
                  kind: 'line',
                  x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                  y: [0, 60, 30, 45, 37.5, 41.25, 39.38, 40.31, 39.84, 40.08, 39.96, 40.02, 39.99],
                  label: 'juveniles jₖ'
                },
                {
                  kind: 'line',
                  x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                  y: [30, 15, 22.5, 18.75, 20.62, 19.69, 20.16, 19.92, 20.04, 19.98, 20.01, 20, 20],
                  label: 'adults aₖ'
                },
                {
                  kind: 'line',
                  x: [0, 12],
                  y: [40, 40],
                  label: 'steady juveniles 40',
                  dashed: true
                },
                {
                  kind: 'line',
                  x: [0, 12],
                  y: [20, 20],
                  label: 'steady adults 20',
                  dashed: true
                }
              ],
              marks: [
                { x: 1, y: 60, label: 'year 1: (60, 15)' }
              ]
            }
          },
          {
            t: 'p',
            text: 'A **Markov chain** is a difference equation for probabilities. A system is in one of n states, and at each step it moves between them with fixed probabilities. Collect these in a **transition matrix** M, where the entry mᵢⱼ is the probability of moving from state j to state i. Every entry is at least 0, and **every column adds up to 1**, since from state j the system must go somewhere. If xₖ lists the probabilities of being in each state at step k, then xₖ₊₁ = Mxₖ, by the rule for combining probabilities from the Learn topic Probability basics.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Steady state of a Markov chain',
            text: [
              'λ = 1 is always an eigenvalue of a transition matrix M, and no eigenvalue has |λ| > 1.',
              'A **steady state** is an eigenvector q for λ = 1, scaled so that its entries add up to 1: Mq = q.',
              'If some power of M has all its entries positive, the steady state is unique, every other eigenvalue has |λ| < 1, and xₖ → q from every starting distribution.'
            ]
          },
          {
            t: 'p',
            text: 'Why is 1 always an eigenvalue? Because the columns add to 1, the row vector (1, 1, …, 1) satisfies (1, …, 1)M = (1, …, 1). So (1, …, 1) is an eigenvector of Mᵀ with eigenvalue 1, and M and Mᵀ have the same characteristic polynomial, since det(Mᵀ − λI) = det((M − λI)ᵀ) = det(M − λI). The last statement in the box is the Perron–Frobenius theorem, used here without proof. It is power iteration again: Mᵏx₀ swings round to the eigenvector of the dominant eigenvalue, which is 1.'
          },
          {
            t: 'example',
            title: 'Sunny and rainy days',
            question: 'If today is sunny, tomorrow is sunny with probability 0.8; if today is rainy, tomorrow is sunny with probability 0.4. Find the long-run fraction of sunny days, and the chance of sun three days after a sunny day.',
            steps: [
              'States (sunny, rainy). Column 1 is "from sunny" and column 2 is "from rainy", so M = [[0.8, 0.4], [0.2, 0.6]]. Both columns add up to 1 ✓',
              'tr M = 1.4 and det M = 0.48 − 0.08 = 0.4, so p(λ) = λ² − 1.4λ + 0.4 = (λ − 1)(λ − 0.4): the eigenvalues are 1 and 0.4.',
              'λ = 1: M − I = [[−0.2, 0.4], [0.2, −0.4]] gives q₁ = 2q₂; scaled to add up to 1, q = (2/3, 1/3). λ = 0.4: M − 0.4I = [[0.4, 0.4], [0.2, 0.2]] gives v = (1, −1).',
              'Starting sunny: x₀ = (1, 0) = (2/3, 1/3) + (1/3)(1, −1). So xₖ = (2/3, 1/3) + (1/3)(0.4)ᵏ(1, −1).',
              'After 3 days: P(sunny) = 2/3 + (1/3) × 0.4³ = 2/3 + 0.064/3 ≈ 0.6667 + 0.0213 = 0.688.'
            ],
            answer: 'In the long run 2/3 of days are sunny. Three days after a sunny day the chance of sun is about 0.688: the memory of today fades by a factor of 0.4 per day.'
          },
          {
            t: 'check',
            q: 'For the transition matrix M = [[0.9, 0.5], [0.1, 0.5]], find the steady state and the second eigenvalue.',
            a: '(M − I)q = 0 gives −0.1q₁ + 0.5q₂ = 0, so q₁ = 5q₂, and scaling to add up to 1 gives q = (5/6, 1/6). The eigenvalues add up to tr M = 1.4 and one of them is 1, so the other is 0.4.'
          },
          {
            t: 'p',
            text: 'The same machinery handles any linear recurrence. A second-order equation such as yₖ₊₂ = 1.2yₖ₊₁ − 0.5yₖ becomes first order in the state xₖ = (yₖ₊₁, yₖ): xₖ₊₁ = Cxₖ with the **companion matrix** C = [[1.2, −0.5], [1, 0]]. Its characteristic polynomial λ² − 1.2λ + 0.5 is exactly the characteristic equation of the recurrence. The roots are 0.6 ± 0.374i, a complex pair with |λ|² = λλ̄ = det C = 0.5, so |λ| ≈ 0.707 < 1. Complex roots make the state rotate as it shrinks: yₖ swings up and down in **damped cycles** about 11 steps long.'
          },
          {
            t: 'p',
            text: 'This is precisely the structure of Samuelson’s **multiplier–accelerator** model in the Economic models class: output depends on output in the previous two periods, and whether it settles, cycles or explodes is decided by whether the eigenvalues of its companion matrix lie inside the unit circle |λ| < 1. Larger DSGE models are written in the same state-space form xₖ₊₁ = Axₖ, and the **Blanchard–Kahn condition** asks for the number of eigenvalues with |λ| > 1 to equal the number of forward-looking variables, the ones free to jump. Then exactly one path stays bounded, and that path is the model’s solution.'
          },
          {
            t: 'code',
            title: 'Diagonalisation and powers in numpy',
            code: `import numpy as np

A = np.array([[4.0, 1.0],
              [2.0, 3.0]])
P = np.array([[1.0, 1.0],
              [1.0, -2.0]])       # eigenvectors (1, 1), (1, -2)
D = np.diag([5.0, 2.0])           # matching eigenvalues
Pinv = np.linalg.inv(P)
print('P⁻¹ =', [[round(float(t), 4) for t in row] for row in Pinv])
print('P D P⁻¹ equals A:', bool(np.allclose(P @ D @ Pinv, A)))

k = 10
by_eigen = P @ np.diag([5.0**k, 2.0**k]) @ Pinv
direct = np.linalg.matrix_power(A.astype(np.int64), k)
print(f'A^{k} by diagonalisation:')
for row in by_eigen:
    print('   ', [int(round(float(t))) for t in row])
print('agrees with repeated multiplication:',
      bool(np.array_equal(np.round(by_eigen).astype(np.int64), direct)))
top_left = (2 * 5**k + 2**k) // 3          # from the formula for A^k
print('formula, top-left entry:', top_left)`,
            output: `P⁻¹ = [[0.6667, 0.3333], [0.3333, -0.3333]]
P D P⁻¹ equals A: True
A^10 by diagonalisation:
    [6510758, 3254867]
    [6509734, 3255891]
agrees with repeated multiplication: True
formula, top-left entry: 6510758`,
            explain: [
              'P holds the eigenvectors as columns and D the eigenvalues in the same order; `P @ D @ Pinv` rebuilds A, so A = PDP⁻¹.',
              'A¹⁰ by diagonalisation needs only the two numbers 5¹⁰ and 2¹⁰. `np.linalg.matrix_power` on whole numbers gives the exact answer by repeated multiplication, and the two agree.',
              'The top-left entry (2 × 5¹⁰ + 2¹⁰) ÷ 3 = 6 510 758 comes straight from the formula in the worked example.'
            ]
          },
          {
            t: 'code',
            title: 'The beetle population, step by step and by formula',
            code: `import numpy as np
from bedrock import plot, show

L = np.array([[0.0, 2.0],
              [0.25, 0.5]])       # juveniles, adults
x = np.array([0.0, 30.0])
juv, adu = [x[0]], [x[1]]
for year in range(1, 13):
    x = L @ x
    juv.append(x[0])
    adu.append(x[1])

def formula(k):
    return 20 * np.array([2, 1]) - 10 * (-0.5)**k * np.array([4, -1])

for k in (1, 2, 3, 6, 12):
    f = formula(k)
    print(f'year {k:2d}: iterate ({juv[k]:7.3f}, {adu[k]:7.3f}),',
          f'formula ({f[0]:7.3f}, {f[1]:7.3f})')
vals = sorted(round(float(v.real), 6) for v in np.linalg.eigvals(L))
print('eigenvalues of L:', vals)

years = list(range(13))
plot(years, juv, label='juveniles')
plot(years, adu, label='adults')
show(title='Damped oscillation towards (40, 20)', xlabel='year',
     ylabel='beetles')`,
            output: `year  1: iterate ( 60.000,  15.000), formula ( 60.000,  15.000)
year  2: iterate ( 30.000,  22.500), formula ( 30.000,  22.500)
year  3: iterate ( 45.000,  18.750), formula ( 45.000,  18.750)
year  6: iterate ( 39.375,  20.156), formula ( 39.375,  20.156)
year 12: iterate ( 39.990,  20.002), formula ( 39.990,  20.002)
eigenvalues of L: [-0.5, 1.0]`,
            explain: [
              'The loop applies xₖ₊₁ = Lxₖ twelve times, which is the definition of the model.',
              '`formula(k)` is the eigenvector solution 20(2, 1) − 10(−0.5)ᵏ(4, −1). The two columns of numbers agree year by year.',
              'The eigenvalues −0.5 and 1 explain the chart: the λ = 1 part stays fixed at (40, 20), and the λ = −0.5 part halves and changes sign every year.'
            ]
          },
          {
            t: 'code',
            title: 'Steady state of a three-station Markov chain',
            code: `import numpy as np

# bikes moving between stations A, B, C overnight; column j = from j
M = np.array([[0.7, 0.2, 0.1],
              [0.2, 0.6, 0.3],
              [0.1, 0.2, 0.6]])
print('column sums:', [round(float(s), 6) for s in M.sum(axis=0)])

vals, vecs = np.linalg.eig(M)
i = int(np.argmin(np.abs(vals - 1)))    # the eigenvalue 1
q = vecs[:, i].real
q = q / q.sum()                         # entries must add up to 1
print('steady state: ', ', '.join(f'{s} {p:.4f}' for s, p in zip('ABC', q)))

x = np.array([1.0, 0.0, 0.0])           # a bike that starts at A
for day in range(30):
    x = M @ x
print('after 30 days:', ', '.join(f'{s} {p:.4f}' for s, p in zip('ABC', x)))

others = sorted(float(abs(v)) for j, v in enumerate(vals) if j != i)
print('other |λ|:', [round(v, 4) for v in others])
print(f'gap after 30 days ≈ {others[-1]**30:.1e} (largest other |λ|^30)')`,
            output: `column sums: [1.0, 1.0, 1.0]
steady state:  A 0.3448, B 0.3793, C 0.2759
after 30 days: A 0.3448, B 0.3793, C 0.2759
other |λ|: [0.3382, 0.5618]
gap after 30 days ≈ 3.1e-08 (largest other |λ|^30)`,
            explain: [
              'Each column of M adds up to 1: overnight, a bike at station j ends up somewhere. `np.argmin(np.abs(vals - 1))` picks out the eigenvalue 1 whatever order numpy returns them in.',
              'Dividing the eigenvector by its sum turns it into probabilities, which also fixes its sign: about 34% of bikes end up at A, 38% at B and 28% at C.',
              'Thirty days of iteration from "all at A" reach the same distribution. The other eigenvalues have |λ| ≈ 0.56 and 0.34, so the gap shrinks like 0.56ᵏ, about 3 × 10⁻⁸ after 30 days.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls. Keep the columns of P and the diagonal of D in the same order. It is A = PDP⁻¹, not P⁻¹DP: the matrix of eigenvectors comes first. Some books write probability vectors as rows and make the rows of M add up to 1; then the steady state is a left eigenvector, qM = q, so transpose before using these formulas. A repeated eigenvalue needs checking: count the independent eigenvectors before diagonalising. And stability of xₖ₊₁ = Axₖ is about |λ| < 1, not about λ < 0: an eigenvalue −1.2 means an oscillation that grows.'
          }
        ],
        practice: [
          {
            q: 'Diagonalise A = [[1, 2], [2, 1]] and use it to find A⁵.',
            a: 'tr A = 2 and det A = 1 − 4 = −3, so p(λ) = λ² − 2λ − 3 = (λ − 3)(λ + 1). λ = 3: v = (1, 1); λ = −1: v = (1, −1). P = [[1, 1], [1, −1]], D = diag(3, −1), P⁻¹ = (1/2)[[1, 1], [1, −1]]. Then A⁵ = PD⁵P⁻¹ = (1/2)[[3⁵ + (−1)⁵, 3⁵ − (−1)⁵], [3⁵ − (−1)⁵, 3⁵ + (−1)⁵]]. With 3⁵ = 243: A⁵ = (1/2)[[242, 244], [244, 242]] = [[121, 122], [122, 121]].'
          },
          {
            q: 'A bird feeds each day in either a garden or a park. From the garden it returns to the garden next day with probability 0.7; from the park it goes to the garden with probability 0.4. Find the transition matrix, the steady state and the rate at which the starting place is forgotten.',
            a: 'States (garden, park): M = [[0.7, 0.4], [0.3, 0.6]], with columns adding up to 1. (M − I)q = 0 gives −0.3q₁ + 0.4q₂ = 0, so q₁ = (4/3)q₂ and q = (4/7, 3/7) ≈ (0.571, 0.429). The eigenvalues add up to tr M = 1.3, so the second is 0.3: any difference from the steady state shrinks by a factor of 0.3 per day.'
          },
          {
            q: 'Solve yₖ₊₂ = 0.5yₖ₊₁ + 0.5yₖ with y₀ = 0 and y₁ = 3 using the companion matrix, and find the limit of yₖ.',
            a: 'The companion matrix [[0.5, 0.5], [1, 0]] has characteristic polynomial λ² − 0.5λ − 0.5 = (λ − 1)(λ + 0.5), so yₖ = c₁ × 1ᵏ + c₂(−0.5)ᵏ. From y₀ = 0: c₁ + c₂ = 0. From y₁ = 3: c₁ − 0.5c₂ = 3. Subtracting, −1.5c₂ = 3, so c₂ = −2 and c₁ = 2: yₖ = 2 − 2(−0.5)ᵏ. Check y₂ = 0.5 × 3 + 0.5 × 0 = 1.5 and the formula gives 2 − 2 × 0.25 = 1.5 ✓. Since |−0.5| < 1, yₖ → 2, oscillating around it.'
          },
          {
            q: 'For which values of a is the system xₖ₊₁ = [[a, 1], [0, 0.5]]xₖ stable?',
            a: 'The matrix is triangular, so its eigenvalues are a and 0.5. Stability needs every |λ| < 1; 0.5 is fine, so the condition is |a| < 1, that is, −1 < a < 1. For a = −0.9 the system is stable but its first component flips sign every step as it decays.'
          }
        ],
        exercises: [
          {
            task: 'The Fibonacci numbers satisfy F(k+1) = F(k) + F(k−1), with F(0) = 0 and F(1) = 1. Their companion matrix [[1, 1], [1, 0]] has eigenvalues φ = (1 + √5)/2 and ψ = (1 − √5)/2, and diagonalising gives F(k) = (φᵏ − ψᵏ)/√5. Use this formula to compute F(30), rounded to a whole number, and print it as `F30 = 123456` (with your value). Then print the ratio F(31)/F(30) to 6 decimal places as `ratio = 1.234567`. Finally print the eigenvalues of the companion matrix from `np.linalg.eigvals`, sorted, to 6 decimal places as `eigenvalues: -0.123456, 1.234567`.',
            starter: `import math
import numpy as np

phi = 0.0      # replace: (1 + sqrt 5) / 2
psi = 0.0      # replace: (1 - sqrt 5) / 2

def fib(k):
    return 0   # replace: the formula (phi^k - psi^k) / sqrt 5

print(f'F30 = {fib(30)}')`,
            hint: 'Use `math.sqrt(5)`. Return `round((phi**k - psi**k) / math.sqrt(5))` so that F(k) is a whole number. For the eigenvalues use `sorted(float(v.real) for v in np.linalg.eigvals(F))` with F the companion matrix.',
            solution: `import math
import numpy as np

phi = (1 + math.sqrt(5)) / 2
psi = (1 - math.sqrt(5)) / 2

def fib(k):
    return round((phi**k - psi**k) / math.sqrt(5))

print(f'F30 = {fib(30)}')
print(f'ratio = {fib(31) / fib(30):.6f}')
F = np.array([[1.0, 1.0], [1.0, 0.0]])
vals = sorted(float(v.real) for v in np.linalg.eigvals(F))
print(f'eigenvalues: {vals[0]:.6f}, {vals[1]:.6f}')`,
            output: `F30 = 832040
ratio = 1.618034
eigenvalues: -0.618034, 1.618034`
          },
          {
            task: 'Three reading rooms in a library are labelled A, B and C. Each hour a visitor moves according to the transition matrix M in the starter (column j holds the probabilities of moving from room j). Find the steady state as the eigenvector for the eigenvalue 1, scaled to add up to 1, and print it to 4 decimal places as `steady state: (0.1234, 0.5678, 0.3088)` (with your values).',
            starter: `import numpy as np

M = np.array([[0.6, 0.3, 0.2],
              [0.3, 0.5, 0.2],
              [0.1, 0.2, 0.6]])

vals, vecs = np.linalg.eig(M)
q = np.zeros(3)     # replace: the eigenvector for eigenvalue 1, scaled
print('steady state: (' + ', '.join(f'{p:.4f}' for p in q) + ')')`,
            hint: 'Find the index with `i = int(np.argmin(np.abs(vals - 1)))`, take `vecs[:, i].real`, then divide by its sum. Dividing by the sum also makes every entry positive.',
            solution: `import numpy as np

M = np.array([[0.6, 0.3, 0.2],
              [0.3, 0.5, 0.2],
              [0.1, 0.2, 0.6]])

vals, vecs = np.linalg.eig(M)
i = int(np.argmin(np.abs(vals - 1)))
q = vecs[:, i].real
q = q / q.sum()
print('steady state: (' + ', '.join(f'{p:.4f}' for p in q) + ')')`,
            output: `steady state: (0.3902, 0.3415, 0.2683)`
          },
          {
            task: 'For each matrix in the starter, compute the spectral radius (the largest |λ|) and decide whether xₖ₊₁ = Axₖ is stable. Print one line per matrix as `A1: radius 0.500, stable` or `A1: radius 1.500, unstable`, with the radius to 3 decimal places.',
            starter: `import numpy as np

mats = {
    'A1': [[0.5, 0.4], [0.1, 0.6]],
    'A2': [[1.2, -0.5], [1.0, 0.0]],
    'A3': [[1.0, 1.0], [1.0, 0.0]],
    'A4': [[0.0, -1.1], [1.0, 0.0]],
}
for name, A in mats.items():
    radius = 0.0     # replace: the largest absolute eigenvalue
    print(f'{name}: radius {radius:.3f}')`,
            hint: '`np.abs(np.linalg.eigvals(np.array(A))).max()` gives the spectral radius, even for complex eigenvalues. Stable means radius < 1.',
            solution: `import numpy as np

mats = {
    'A1': [[0.5, 0.4], [0.1, 0.6]],
    'A2': [[1.2, -0.5], [1.0, 0.0]],
    'A3': [[1.0, 1.0], [1.0, 0.0]],
    'A4': [[0.0, -1.1], [1.0, 0.0]],
}
for name, A in mats.items():
    radius = float(np.abs(np.linalg.eigvals(np.array(A))).max())
    verdict = 'stable' if radius < 1 else 'unstable'
    print(f'{name}: radius {radius:.3f}, {verdict}')`,
            output: `A1: radius 0.756, stable
A2: radius 0.707, stable
A3: radius 1.618, unstable
A4: radius 1.049, unstable`
          }
        ]
      },
      {
        id: 'la-symmetric-quadratic',
        title: 'Symmetric matrices and quadratic forms',
        summary: 'Orthogonally diagonalise a symmetric matrix, read the shape of a quadratic form from its eigenvalues, test definiteness by eigenvalues or leading principal minors, and use it to classify stationary points with the Hessian.',
        blocks: [
          {
            t: 'p',
            text: 'A matrix is **symmetric** when Aᵀ = A: the entry in row i, column j equals the one in row j, column i. Symmetric matrices turn up everywhere. AᵀA from least squares is symmetric. The Hessian matrix of second partial derivatives is symmetric, because ∂²f/∂x∂y = ∂²f/∂y∂x (Clairaut’s theorem). So are the spring matrix of the eigenvalues lesson, tables of distances or correlations, and the inertia matrix of a spinning body. And they have the best eigenvalue behaviour of all matrices.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The spectral theorem',
            text: [
              'If A is a real symmetric n × n matrix, then all its eigenvalues are real.',
              'Eigenvectors for different eigenvalues are **orthogonal**.',
              'A can be **orthogonally diagonalised**: A = QDQᵀ, where D is diagonal and Q is an **orthogonal matrix**, whose columns are orthonormal eigenvectors, so that QᵀQ = I and Q⁻¹ = Qᵀ.'
            ]
          },
          {
            t: 'p',
            text: 'The second point has a two-line proof. Suppose Av₁ = λ₁v₁ and Av₂ = λ₂v₂ with λ₁ ≠ λ₂. Then λ₁(v₁·v₂) = (Av₁)·v₂ = v₁·(Aᵀv₂) = v₁·(Av₂) = λ₂(v₁·v₂). So (λ₁ − λ₂)(v₁·v₂) = 0, and since λ₁ ≠ λ₂, v₁·v₂ = 0. The step that moves A across the dot product, (Au)·w = uᵀAᵀw = u·(Aᵀw), is where symmetry is used.'
          },
          {
            t: 'p',
            text: 'For a 2 × 2 symmetric matrix [[a, b], [b, c]] the first point is easy to see: the discriminant of λ² − (a + c)λ + (ac − b²) is (a + c)² − 4(ac − b²) = (a − c)² + 4b², a sum of squares, so it is never negative and the roots are real. (The general proof uses complex numbers.) Even a repeated eigenvalue causes no trouble: a symmetric matrix always has a full set of orthonormal eigenvectors, so the defective case of the shear cannot happen.'
          },
          {
            t: 'example',
            title: 'Orthogonal diagonalisation',
            question: 'Orthogonally diagonalise A = [[5, 2], [2, 2]].',
            steps: [
              'tr A = 7 and det A = 10 − 4 = 6, so p(λ) = λ² − 7λ + 6 = (λ − 6)(λ − 1): the eigenvalues are 6 and 1.',
              'λ = 6: A − 6I = [[−1, 2], [2, −4]] gives v = (2, 1). λ = 1: A − I = [[4, 2], [2, 1]] gives v = (1, −2).',
              'They are orthogonal, as promised: (2, 1)·(1, −2) = 2 − 2 = 0 ✓',
              'Normalise: both have length √5, so Q = (1/√5)[[2, 1], [1, −2]] and D = diag(6, 1).',
              'Then A = QDQᵀ. Check the top-left entry: (1/5)(2 × 6 × 2 + 1 × 1 × 1) = (24 + 1) ÷ 5 = 5 ✓ and the top-right entry: (1/5)(2 × 6 × 1 + 1 × 1 × (−2)) = 10 ÷ 5 = 2 ✓'
            ],
            answer: 'A = QDQᵀ with Q = (1/√5)[[2, 1], [1, −2]] and D = diag(6, 1). Since Q is orthogonal, no inverse needs computing: Q⁻¹ = Qᵀ.'
          },
          {
            t: 'p',
            text: 'Written out, QDQᵀ = λ₁q₁q₁ᵀ + λ₂q₂q₂ᵀ + … + λₙqₙqₙᵀ. Each qᵢqᵢᵀ is the projection matrix onto the line through qᵢ, as in the least-squares lesson. So a symmetric matrix is a weighted sum of projections onto perpendicular directions. This **spectral decomposition** is the starting point of principal component analysis in statistics and of vibration analysis in engineering.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Quadratic form',
            text: [
              'A **quadratic form** in x = (x₁, …, xₙ) is q(x) = xᵀAx = Σᵢ Σⱼ aᵢⱼxᵢxⱼ, with A symmetric.',
              'In two variables, ax² + 2bxy + cy² = xᵀ[[a, b], [b, c]]x. The coefficient of the cross term xy is **split equally** between the two off-diagonal entries.'
            ]
          },
          {
            t: 'p',
            text: 'Quadratic forms are the second-order part of every smooth function of several variables, so they decide whether a stationary point is a maximum, a minimum or a saddle. Their shape is hidden by the cross terms, and the spectral theorem removes them. Substitute x = Qy, that is, measure positions in the orthonormal eigenvector basis. Then q(x) = (Qy)ᵀA(Qy) = yᵀ(QᵀAQ)y = yᵀDy = λ₁y₁² + λ₂y₂² + … + λₙyₙ². The eigenvectors are the **principal axes** of the form, and along each axis the form is a simple parabola with curvature set by λᵢ.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Definiteness',
            text: [
              'A symmetric matrix A, and its form q(x) = xᵀAx, is **positive definite** if q(x) > 0 for every x ≠ 0, and **negative definite** if q(x) < 0 for every x ≠ 0.',
              'It is **indefinite** if q takes both signs, and **positive (or negative) semidefinite** if q(x) ≥ 0 (or ≤ 0) for every x, with q = 0 for some x ≠ 0.',
              'By eigenvalues: positive definite ⇔ all λ > 0; negative definite ⇔ all λ < 0; indefinite ⇔ some λ > 0 and some λ < 0; semidefinite ⇔ all λ ≥ 0 (or all λ ≤ 0) with some λ = 0.'
            ]
          },
          {
            t: 'p',
            text: 'The eigenvalue test follows at once from q = λ₁y₁² + … + λₙyₙ²: a sum of squares with positive weights is positive unless every yᵢ = 0, and x = 0 exactly when y = 0. But eigenvalues are hard to find by hand for n ≥ 3, so there is a determinant test too.'
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'Leading principal minors (Sylvester’s criterion)',
            text: [
              'The k-th **leading principal minor** Dₖ is the determinant of the top-left k × k block of A.',
              'A is positive definite ⇔ D₁ > 0, D₂ > 0, …, Dₙ > 0.',
              'A is negative definite ⇔ the signs alternate starting with minus: D₁ < 0, D₂ > 0, D₃ < 0, and so on.',
              'For [[a, b], [b, c]]: positive definite ⇔ a > 0 and ac − b² > 0; negative definite ⇔ a < 0 and ac − b² > 0; indefinite ⇔ ac − b² < 0.'
            ]
          },
          {
            t: 'p',
            text: 'Why does the 2 × 2 test work? Complete the square: if a ≠ 0, ax² + 2bxy + cy² = a(x + (b/a)y)² + ((ac − b²)/a)y². If a > 0 and ac − b² > 0, both terms are positive unless x = y = 0. Alternatively, det A = λ₁λ₂: if det A < 0 the eigenvalues have opposite signs, so the form is indefinite; if det A > 0 they share a sign, which is the sign of a. For negative definite matrices, apply the positive test to −A: each k × k minor of −A is (−1)ᵏDₖ, and these are all positive exactly when D₁ < 0, D₂ > 0, D₃ < 0, …'
          },
          {
            t: 'example',
            title: 'Classifying a quadratic form',
            question: 'Classify q(x, y) = 2x² + 4xy + 5y² and describe the curve q = 6.',
            steps: [
              'The matrix is A = [[2, 2], [2, 5]]: the cross term 4xy is split as 2 + 2.',
              'Minors: D₁ = 2 > 0 and D₂ = 2 × 5 − 2 × 2 = 6 > 0, so A is positive definite.',
              'Eigenvalues: tr A = 7 and det A = 6, so λ = 6 and λ = 1, both positive ✓. Eigenvectors: A − 6I = [[−4, 2], [2, −1]] gives (1, 2), and A − I = [[1, 2], [2, 4]] gives (2, −1).',
              'In principal coordinates q = 6y₁² + y₂², so the curve q = 6 is the ellipse y₁² + y₂²/6 = 1: semi-axis 1 along (1, 2) and semi-axis √6 ≈ 2.449 along (2, −1).'
            ],
            answer: 'Positive definite. The curve q = 6 is a tilted ellipse, with its short axis along (1, 2) and its long axis along (2, −1), as in the chart.'
          },
          {
            t: 'chart',
            chart: {
              title: 'The level curve 2x² + 4xy + 5y² = 6 and its principal axes',
              xlabel: 'x',
              ylabel: 'y',
              series: [
                {
                  kind: 'line',
                  x: [0.4472, 0.6365, 0.8209, 0.999, 1.17, 1.331, 1.483, 1.623, 1.751, 1.865, 1.966, 2.051, 2.121, 2.175, 2.212, 2.232, 2.235, 2.222, 2.191, 2.144, 2.08, 2, 1.906, 1.797, 1.674, 1.538, 1.391, 1.233, 1.066, 0.8903, 0.7081, 0.5206, 0.3291, 0.1351, -0.05998, -0.2546, -0.4472, -0.6365, -0.8209, -0.999, -1.17, -1.331, -1.483, -1.623, -1.751, -1.865, -1.966, -2.051, -2.121, -2.175, -2.212, -2.232, -2.235, -2.222, -2.191, -2.144, -2.08, -2, -1.906, -1.797, -1.674, -1.538, -1.391, -1.233, -1.066, -0.8903, -0.7081, -0.5206, -0.3291, -0.1351, 0.05998, 0.2546, 0.4472],
                  y: [0.8944, 0.7955, 0.6906, 0.5804, 0.4658, 0.3477, 0.2269, 0.1044, -0.01897, -0.1421, -0.2642, -0.3843, -0.5015, -0.6148, -0.7235, -0.8266, -0.9235, -1.013, -1.095, -1.169, -1.234, -1.29, -1.335, -1.371, -1.396, -1.41, -1.414, -1.407, -1.389, -1.361, -1.322, -1.274, -1.215, -1.147, -1.071, -0.9865, -0.8944, -0.7955, -0.6906, -0.5804, -0.4658, -0.3477, -0.2269, -0.1044, 0.01897, 0.1421, 0.2642, 0.3843, 0.5015, 0.6148, 0.7235, 0.8266, 0.9235, 1.013, 1.095, 1.169, 1.234, 1.29, 1.335, 1.371, 1.396, 1.41, 1.414, 1.407, 1.389, 1.361, 1.322, 1.274, 1.215, 1.147, 1.071, 0.9865, 0.8944],
                  label: 'q(x, y) = 6'
                },
                {
                  kind: 'line',
                  x: [-0.4472, 0.4472],
                  y: [-0.8944, 0.8944],
                  label: 'axis along (1, 2): λ = 6',
                  dashed: true
                },
                {
                  kind: 'line',
                  x: [-2.191, 2.191],
                  y: [1.095, -1.095],
                  label: 'axis along (2, −1): λ = 1',
                  dashed: true
                }
              ],
              marks: [
                { x: 0.4472, y: 0.8944, label: 'semi-axis 1' },
                { x: 2.191, y: -1.095, label: 'semi-axis √6 ≈ 2.449' }
              ]
            }
          },
          {
            t: 'p',
            text: 'In general the level curves q = c of a positive definite form in two variables are ellipses with axes along the eigenvectors, the semi-axis along the i-th eigenvector being √(c/λᵢ): a large eigenvalue means steep curvature and a short axis. An indefinite form has hyperbolas as level curves, and a semidefinite one has pairs of parallel lines. In three variables the surfaces q = c are ellipsoids or hyperboloids.'
          },
          {
            t: 'check',
            q: 'Use leading principal minors to decide whether T = [[2, −1, 0], [−1, 2, −1], [0, −1, 2]] is positive definite.',
            a: 'D₁ = 2, D₂ = 2 × 2 − (−1)(−1) = 3, and D₃ = det T = 2(4 − 1) − (−1)(−2 − 0) + 0 = 6 − 2 = 4. All three are positive, so T is positive definite. Its eigenvalues, 2 − √2 ≈ 0.586, 2 and 2 + √2 ≈ 3.414, are all positive, as they must be.'
          },
          {
            t: 'p',
            text: 'Now the link to calculus. Near a stationary point x₀ of a smooth function f, where ∇f = 0, Taylor’s theorem in several variables gives f(x₀ + h) ≈ f(x₀) + ½hᵀHh, where H is the **Hessian** matrix of second partial derivatives at x₀. The linear term has vanished, so the quadratic form decides everything. If H is positive definite, f rises in every direction and x₀ is a **local minimum**; if negative definite, a **local maximum**; if indefinite, a **saddle point**. If H is only semidefinite the test is inconclusive. This is the second-order test from Calculus of several variables, now in any number of variables, with eigenvalues or minors doing the work.'
          },
          {
            t: 'example',
            title: 'Classifying stationary points with the Hessian',
            question: 'Find and classify the stationary points of f(x, y) = x³ − 3xy + y³.',
            steps: [
              '∂f/∂x = 3x² − 3y and ∂f/∂y = −3x + 3y². Setting both to zero gives y = x² and x = y², so x = x⁴, that is, x(x³ − 1) = 0: x = 0 or x = 1. The stationary points are (0, 0) and (1, 1).',
              'The second partial derivatives are ∂²f/∂x² = 6x, ∂²f/∂x∂y = −3 and ∂²f/∂y² = 6y, so H = [[6x, −3], [−3, 6y]].',
              'At (0, 0): H = [[0, −3], [−3, 0]] and det H = −9 < 0, so H is indefinite (its eigenvalues are ±3): a saddle point.',
              'At (1, 1): H = [[6, −3], [−3, 6]], with D₁ = 6 > 0 and D₂ = 36 − 9 = 27 > 0, so H is positive definite (eigenvalues 3 and 9): a local minimum, where f(1, 1) = 1 − 3 + 1 = −1.'
            ],
            answer: 'A saddle point at (0, 0) and a local minimum f = −1 at (1, 1). At the origin f curves down along the eigenvector (1, 1) (λ = −3) and up along (1, −1) (λ = 3).'
          },
          {
            t: 'p',
            text: 'Positive definiteness appears wherever energy or error is measured. AᵀA is always positive semidefinite, since xᵀAᵀAx = ‖Ax‖² ≥ 0, and it is positive definite when A has independent columns, which is why least squares has a unique best fit. The eigenvalues of a Hessian also govern gradient descent: when the largest and smallest are far apart, the contours are long thin ellipses and the steps zigzag. In the Economic models class, the second-order conditions for optimisation by firms and households are definiteness conditions on Hessians and bordered Hessians.'
          },
          {
            t: 'check',
            q: 'Is A = [[1, 3], [3, 4]] positive definite? Find vectors that prove your answer.',
            a: 'No. D₂ = 4 − 9 = −5 < 0, so A is indefinite. x = (1, 0) gives q = 1 > 0, while x = (1, −1) gives q = 1 − 2 × 3 + 4 = −1 < 0.'
          },
          {
            t: 'code',
            title: 'Orthogonal diagonalisation with eigh',
            code: `import numpy as np

A = np.array([[5.0, 2.0],
              [2.0, 2.0]])
vals, Q = np.linalg.eigh(A)      # symmetric: real λ in ascending order
for j in range(Q.shape[1]):      # fix signs: first non-zero entry > 0
    first = np.argmax(np.abs(Q[:, j]) > 1e-9)
    if Q[first, j] < 0:
        Q[:, j] = -Q[:, j]

print('eigenvalues:', [round(float(v), 6) for v in vals])
print('Q (orthonormal eigenvectors as columns):')
for row in Q:
    print('   ', [round(float(t), 4) for t in row])
print('Q^T Q = I:', bool(np.allclose(Q.T @ Q, np.eye(2))))
print('Q D Q^T = A:', bool(np.allclose(Q @ np.diag(vals) @ Q.T, A)))

S = sum(vals[j] * np.outer(Q[:, j], Q[:, j]) for j in range(2))
print('λ1 q1 q1^T + λ2 q2 q2^T =',
      [[round(float(t), 6) for t in row] for row in S])`,
            output: `eigenvalues: [1.0, 6.0]
Q (orthonormal eigenvectors as columns):
    [0.4472, 0.8944]
    [-0.8944, 0.4472]
Q^T Q = I: True
Q D Q^T = A: True
λ1 q1 q1^T + λ2 q2 q2^T = [[5.0, 2.0], [2.0, 2.0]]`,
            explain: [
              '`np.linalg.eigh` is numpy’s routine for symmetric matrices: it returns real eigenvalues in ascending order (1 then 6) and orthonormal eigenvectors. The sign of each eigenvector is arbitrary, so the loop flips it to make the first non-zero entry positive.',
              'The columns of Q are (1, −2)/√5 and (2, 1)/√5, matching the worked example, and QᵀQ = I confirms they are orthonormal.',
              'Adding λq qᵀ over both eigenvectors, `np.outer(q, q)` being q qᵀ, rebuilds A exactly: the spectral decomposition.'
            ]
          },
          {
            t: 'code',
            title: 'Definiteness by minors and by eigenvalues',
            code: `import numpy as np

def by_eigenvalues(A, tol=1e-10):
    lam = np.linalg.eigvalsh(A)
    if np.all(lam > tol):
        return 'positive definite'
    if np.all(lam < -tol):
        return 'negative definite'
    if np.any(lam > tol) and np.any(lam < -tol):
        return 'indefinite'
    return 'semidefinite'

def leading_minors(A):
    return [float(np.linalg.det(A[:k, :k])) for k in range(1, len(A) + 1)]

mats = {
    'A': [[2, 2], [2, 5]],
    'B': [[1, 3], [3, 4]],
    'C': [[-3, 1], [1, -2]],
    'T': [[2, -1, 0], [-1, 2, -1], [0, -1, 2]],
}
for name, M in mats.items():
    M = np.array(M, dtype=float)
    minors = ', '.join(f'{d:.0f}' for d in leading_minors(M))
    lam = ', '.join(f'{v:.3f}' for v in np.linalg.eigvalsh(M))
    print(f'{name}: minors {minors} | λ = {lam} | {by_eigenvalues(M)}')`,
            output: `A: minors 2, 6 | λ = 1.000, 6.000 | positive definite
B: minors 1, -5 | λ = -0.854, 5.854 | indefinite
C: minors -3, 5 | λ = -3.618, -1.382 | negative definite
T: minors 2, 3, 4 | λ = 0.586, 2.000, 3.414 | positive definite`,
            explain: [
              '`leading_minors` takes the determinants of the top-left 1 × 1, 2 × 2, … blocks. `eigvalsh` returns the eigenvalues of a symmetric matrix in ascending order.',
              'A has positive minors and positive eigenvalues; B has D₂ = −5 and eigenvalues of both signs; C has minors −3, 5 (alternating, starting negative) and two negative eigenvalues; T is the tridiagonal matrix from the check.',
              'The two tests always agree for symmetric matrices. The tolerance `tol` stops a rounding error of 10⁻¹⁶ from turning a zero eigenvalue into a positive or negative one.'
            ]
          },
          {
            t: 'code',
            title: 'Drawing the ellipse from the eigenvectors',
            code: `import numpy as np
from bedrock import plot, show

A = np.array([[2.0, 2.0],
              [2.0, 5.0]])            # q(x, y) = 2x² + 4xy + 5y²
vals, Q = np.linalg.eigh(A)           # λ = 1 and 6
Q = Q * np.sign(Q[0])                 # first entries positive
c = 6.0
t = np.linspace(0, 2 * np.pi, 121)
Y = np.vstack([np.sqrt(c / vals[0]) * np.cos(t),    # y1² λ1 + y2² λ2 = c
               np.sqrt(c / vals[1]) * np.sin(t)])
X = Q @ Y                             # back to ordinary coordinates
q = np.sum(X * (A @ X), axis=0)       # xᵀAx at every point
print(f'q on the curve: min {q.min():.6f}, max {q.max():.6f}')
for lam, v in zip(vals, Q.T):
    print(f'λ = {lam:.0f}: axis ({v[0]:.4f}, {v[1]:.4f}),',
          f'semi-axis √(c/λ) = {np.sqrt(c / lam):.4f}')

plot(X[0], X[1], label='q = 6')
for lam, v in zip(vals, Q.T):
    r = np.sqrt(c / lam)
    plot([-r * v[0], r * v[0]], [-r * v[1], r * v[1]],
         label=f'axis for λ = {lam:.0f}')
show(title='An ellipse from a positive definite form', xlabel='x',
     ylabel='y')`,
            output: `q on the curve: min 6.000000, max 6.000000
λ = 1: axis (0.8944, -0.4472), semi-axis √(c/λ) = 2.4495
λ = 6: axis (0.4472, 0.8944), semi-axis √(c/λ) = 1.0000`,
            explain: [
              'In principal coordinates the curve is λ₁y₁² + λ₂y₂² = c, which is traced by y₁ = √(c/λ₁) cos t and y₂ = √(c/λ₂) sin t. Multiplying by Q turns these back into ordinary coordinates.',
              '`np.sum(X * (A @ X), axis=0)` evaluates xᵀAx at all 121 points at once, and every value is 6: the parametrisation is right.',
              'The long axis (semi-axis √6 ≈ 2.449) belongs to the small eigenvalue 1 and the short axis (semi-axis 1) to the large eigenvalue 6.'
            ]
          },
          {
            t: 'code',
            title: 'The Hessian test, numerically',
            code: `import numpy as np

def f(x, y):
    return x**3 - 3 * x * y + y**3

def hessian(x, y, h=1e-4):
    """Second partial derivatives by central differences."""
    fxx = (f(x + h, y) - 2 * f(x, y) + f(x - h, y)) / h**2
    fyy = (f(x, y + h) - 2 * f(x, y) + f(x, y - h)) / h**2
    fxy = (f(x + h, y + h) - f(x + h, y - h)
           - f(x - h, y + h) + f(x - h, y - h)) / (4 * h**2)
    return np.array([[fxx, fxy], [fxy, fyy]])

for p in [(0.0, 0.0), (1.0, 1.0)]:
    H = hessian(*p)
    lam = np.linalg.eigvalsh(H)
    if lam.min() > 0:
        kind = 'local minimum'
    elif lam.max() < 0:
        kind = 'local maximum'
    else:
        kind = 'saddle point'
    entries = [[round(float(t), 3) + 0.0 for t in row] for row in H]
    shown = ', '.join(f'{v:.3f}' for v in lam)
    print(f'{p}: H ≈ {entries}, λ = {shown} -> {kind}')`,
            output: `(0.0, 0.0): H ≈ [[0.0, -3.0], [-3.0, 0.0]], λ = -3.000, 3.000 -> saddle point
(1.0, 1.0): H ≈ [[6.0, -3.0], [-3.0, 6.0]], λ = 3.000, 9.000 -> local minimum`,
            explain: [
              '`hessian` estimates the second partial derivatives with central differences, the two-variable version of (f(x + h) − 2f(x) + f(x − h)) ÷ h².',
              'At (0, 0) the eigenvalues are −3 and 3, so H is indefinite and the point is a saddle. At (1, 1) they are 3 and 9, so H is positive definite and the point is a minimum, as in the worked example.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls. Halve the cross term: 4xy puts 2 in each off-diagonal entry, not 4. The leading-minor test for negative definite needs alternating signs, not all negative. For semidefinite matrices the leading minors are not enough (all principal minors must be checked), so use eigenvalues. The eigenvalue test needs a symmetric matrix: for xᵀBx with B not symmetric, use the symmetric part (B + Bᵀ)/2, which gives the same form. And an orthogonal matrix has orthonormal columns, not merely orthogonal ones.'
          }
        ],
        practice: [
          {
            q: 'Write q(x, y) = 3x² − 4xy + 6y² as xᵀAx, find its principal axes and classify it.',
            a: 'A = [[3, −2], [−2, 6]]. tr A = 9 and det A = 18 − 4 = 14, so p(λ) = λ² − 9λ + 14 = (λ − 7)(λ − 2). λ = 7: A − 7I = [[−4, −2], [−2, −1]] gives (1, −2). λ = 2: A − 2I = [[1, −2], [−2, 4]] gives (2, 1). These are perpendicular ✓. In principal coordinates q = 7y₁² + 2y₂², with both eigenvalues positive: positive definite. Minors agree: D₁ = 3 > 0 and D₂ = 14 > 0.'
          },
          {
            q: 'Find and classify all stationary points of f(x, y) = x³ + y³ − 3x − 12y.',
            a: '∂f/∂x = 3x² − 3 = 0 gives x = ±1; ∂f/∂y = 3y² − 12 = 0 gives y = ±2. The four points are (1, 2), (1, −2), (−1, 2), (−1, −2). H = [[6x, 0], [0, 6y]] is diagonal, so its eigenvalues are 6x and 6y. (1, 2): 6 and 12, positive definite, a local minimum with f = 1 + 8 − 3 − 24 = −18. (−1, −2): −6 and −12, negative definite, a local maximum with f = −1 − 8 + 3 + 24 = 18. (1, −2) and (−1, 2): one positive and one negative eigenvalue, so both are saddle points.'
          },
          {
            q: 'For which values of k is A = [[1, k], [k, 4]] positive definite? What happens when k = 2?',
            a: 'D₁ = 1 > 0 always, and D₂ = 4 − k² > 0 exactly when |k| < 2, that is, −2 < k < 2. When k = 2, A = [[1, 2], [2, 4]] has det A = 0 and tr A = 5, so its eigenvalues are 0 and 5: positive semidefinite. Indeed q = x² + 4xy + 4y² = (x + 2y)², which is 0 along the whole line x = −2y.'
          }
        ],
        exercises: [
          {
            task: 'Use `np.linalg.eigvalsh` to find the eigenvalues of the symmetric matrix S = [[4, 1, 2], [1, 3, 0], [2, 0, 2]]. Print them in ascending order to 3 decimal places as `eigenvalues: 0.100, 2.200, 5.300` (with your values), then on a second line print exactly one of `positive definite`, `negative definite`, `indefinite` or `semidefinite`.',
            starter: `import numpy as np

S = np.array([[4.0, 1.0, 2.0],
              [1.0, 3.0, 0.0],
              [2.0, 0.0, 2.0]])

lam = [0.0, 0.0, 0.0]    # replace: eigenvalues of S
print('eigenvalues: ' + ', '.join(f'{v:.3f}' for v in lam))`,
            hint: '`np.linalg.eigvalsh(S)` returns the eigenvalues already in ascending order. All positive means positive definite; check `min(lam) > 0` and `max(lam) < 0` for the definite cases.',
            solution: `import numpy as np

S = np.array([[4.0, 1.0, 2.0],
              [1.0, 3.0, 0.0],
              [2.0, 0.0, 2.0]])

lam = np.linalg.eigvalsh(S)
print('eigenvalues: ' + ', '.join(f'{v:.3f}' for v in lam))
tol = 1e-10
if lam.min() > tol:
    print('positive definite')
elif lam.max() < -tol:
    print('negative definite')
elif lam.min() < -tol and lam.max() > tol:
    print('indefinite')
else:
    print('semidefinite')`,
            output: `eigenvalues: 0.639, 2.833, 5.529
positive definite`
          },
          {
            task: 'Compute the leading principal minors of T = [[−2, 1, 0], [1, −3, 1], [0, 1, −2]] and print them to 3 decimal places on one line as `D1 = 1.000, D2 = 2.000, D3 = 3.000` (with your values). Then use Sylvester’s criterion to print `positive definite`, `negative definite` or `neither`.',
            starter: `import numpy as np

T = np.array([[-2.0, 1.0, 0.0],
              [1.0, -3.0, 1.0],
              [0.0, 1.0, -2.0]])

D = [0.0, 0.0, 0.0]     # replace: det of the top-left 1x1, 2x2, 3x3 blocks
print(f'D1 = {D[0]:.3f}, D2 = {D[1]:.3f}, D3 = {D[2]:.3f}')`,
            hint: 'The top-left k × k block is `T[:k, :k]`; take `float(np.linalg.det(...))` for k = 1, 2, 3. Negative definite needs D1 < 0, D2 > 0, D3 < 0.',
            solution: `import numpy as np

T = np.array([[-2.0, 1.0, 0.0],
              [1.0, -3.0, 1.0],
              [0.0, 1.0, -2.0]])

D = [float(np.linalg.det(T[:k, :k])) for k in (1, 2, 3)]
print(f'D1 = {D[0]:.3f}, D2 = {D[1]:.3f}, D3 = {D[2]:.3f}')
if all(d > 0 for d in D):
    print('positive definite')
elif D[0] < 0 and D[1] > 0 and D[2] < 0:
    print('negative definite')
else:
    print('neither')`,
            output: `D1 = -2.000, D2 = 5.000, D3 = -8.000
negative definite`
          },
          {
            task: 'The function f(x, y) = x⁴ + y⁴ − 4xy has stationary points (0, 0), (1, 1) and (−1, −1), and its Hessian is [[12x², −4], [−4, 12y²]]. For each point, find the eigenvalues of the Hessian and print one line in the form `(0, 0): saddle point` (or `local minimum` or `local maximum`).',
            starter: `import numpy as np

def hessian(x, y):
    return np.array([[12 * x**2, -4.0],
                     [-4.0, 12 * y**2]])

for (x, y) in [(0, 0), (1, 1), (-1, -1)]:
    lam = np.linalg.eigvalsh(hessian(x, y))
    kind = '?'          # replace: decide from the signs of lam
    print(f'({x}, {y}): {kind}')`,
            hint: 'All eigenvalues positive gives a local minimum, all negative a local maximum, and mixed signs a saddle point. Use `lam.min()` and `lam.max()`.',
            solution: `import numpy as np

def hessian(x, y):
    return np.array([[12 * x**2, -4.0],
                     [-4.0, 12 * y**2]])

for (x, y) in [(0, 0), (1, 1), (-1, -1)]:
    lam = np.linalg.eigvalsh(hessian(x, y))
    if lam.min() > 0:
        kind = 'local minimum'
    elif lam.max() < 0:
        kind = 'local maximum'
    else:
        kind = 'saddle point'
    print(f'({x}, {y}): {kind}')`,
            output: `(0, 0): saddle point
(1, 1): local minimum
(-1, -1): local minimum`
          }
        ]
      },
      {
        id: 'la-linear-odes',
        title: 'Systems of linear differential equations',
        summary: 'Solve x′ = Ax with eigenvalues and eigenvectors, decide stability from the signs of the real parts, draw phase portraits, and recognise spirals, centres and saddles.',
        blocks: [
          {
            t: 'p',
            text: 'The previous lessons stepped through time in jumps: xₖ₊₁ = Axₖ. Many systems change continuously instead. A single quantity that changes at a rate proportional to itself obeys x′ = ax, with solution x(t) = x(0)e^(at): it decays to 0 if a < 0 and grows without limit if a > 0 (see the Learn topic Differential equations). Now let several quantities influence each other’s rates. If each rate is a linear combination of all the quantities, the result is a system **x′ = Ax**: amounts of a medicine in different parts of the body, temperatures in neighbouring rooms, the position and velocity of a spring, or the deviations of an economic model from its equilibrium.'
          },
          {
            t: 'p',
            text: 'Here is a concrete one. A dose of 3 mg of a medicine enters the blood. Each hour the blood passes it to body tissue at rate 2 and the body clears it from the blood at rate 1; the tissue passes it back to the blood at rate 1 and clears it at rate 1. With x₁ the amount in the blood and x₂ the amount in tissue (in mg, with time in hours), x₁′ = −3x₁ + x₂ and x₂′ = 2x₁ − 2x₂. That is x′ = Ax with A = [[−3, 1], [2, −2]]. The equations are **coupled**: neither can be solved on its own.'
          },
          {
            t: 'p',
            text: 'The eigenvector idea uncouples them. Guess a solution that keeps a fixed direction and only changes size: x(t) = e^(λt)v. Then x′ = λe^(λt)v, while Ax = e^(λt)Av. These agree for all t exactly when Av = λv. So **every eigenpair gives a solution**, and because the system is linear, any combination of solutions is again a solution.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Solving x′ = Ax',
            text: [
              'If A has n independent eigenvectors v₁, …, vₙ with eigenvalues λ₁, …, λₙ, every solution is x(t) = c₁e^(λ₁t)v₁ + c₂e^(λ₂t)v₂ + … + cₙe^(λₙt)vₙ.',
              'The constants come from the start: x(0) = c₁v₁ + … + cₙvₙ, that is, Pc = x(0), with the eigenvectors as the columns of P.',
              'In matrix form x(t) = Pe^(Dt)P⁻¹x(0), where e^(Dt) = diag(e^(λ₁t), …, e^(λₙt)). The matrix Pe^(Dt)P⁻¹ is the **matrix exponential** e^(At).'
            ]
          },
          {
            t: 'example',
            title: 'Medicine in blood and tissue',
            question: 'Solve x′ = Ax with A = [[−3, 1], [2, −2]] and x(0) = (3, 0). When does the amount in tissue peak?',
            steps: [
              'tr A = −5 and det A = 6 − 2 = 4, so p(λ) = λ² + 5λ + 4 = (λ + 1)(λ + 4): the eigenvalues are −1 and −4.',
              'λ = −1: A + I = [[−2, 1], [2, −1]] gives v = (1, 2). λ = −4: A + 4I = [[1, 1], [2, 2]] gives v = (1, −1).',
              'x(0) = c₁(1, 2) + c₂(1, −1) = (3, 0): c₁ + c₂ = 3 and 2c₁ − c₂ = 0, so c₁ = 1 and c₂ = 2.',
              'x(t) = e^(−t)(1, 2) + 2e^(−4t)(1, −1): blood x₁ = e^(−t) + 2e^(−4t) and tissue x₂ = 2e^(−t) − 2e^(−4t). Check: x′(0) = −(1, 2) − 8(1, −1) = (−9, 6), and Ax(0) = (−9, 6) ✓',
              'The tissue amount peaks when x₂′ = −2e^(−t) + 8e^(−4t) = 0, so e^(3t) = 4 and t = (ln 4)/3 ≈ 0.462 hours. Then x₂ = 2 × 4^(−1/3) − 2 × 4^(−4/3) ≈ 1.260 − 0.315 = 0.945 mg.'
            ],
            answer: 'x(t) = e^(−t)(1, 2) + 2e^(−4t)(1, −1). The tissue holds at most about 0.945 mg, after about 0.46 hours (28 minutes), and then everything decays.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Medicine in blood and tissue: x(t) = e^(−t)(1, 2) + 2e^(−4t)(1, −1)',
              xlabel: 'time t (hours)',
              ylabel: 'amount (mg)',
              series: [
                {
                  kind: 'line',
                  x: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5, 3.55, 3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4],
                  y: [3, 2.589, 2.245, 1.958, 1.717, 1.515, 1.343, 1.198, 1.074, 0.9682, 0.8772, 0.7986, 0.7302, 0.6706, 0.6182, 0.5719, 0.5309, 0.4942, 0.4612, 0.4315, 0.4045, 0.3799, 0.3574, 0.3367, 0.3177, 0.3, 0.2836, 0.2683, 0.254, 0.2406, 0.2281, 0.2163, 0.2052, 0.1948, 0.1849, 0.1756, 0.1668, 0.1585, 0.1506, 0.1431, 0.136, 0.1293, 0.1229, 0.1169, 0.1111, 0.1056, 0.1005, 0.09553, 0.09085, 0.0864, 0.08218, 0.07816, 0.07433, 0.0707, 0.06725, 0.06396, 0.06084, 0.05787, 0.05504, 0.05235, 0.0498, 0.04737, 0.04506, 0.04286, 0.04077, 0.03878, 0.03689, 0.03509, 0.03338, 0.03175, 0.0302, 0.02873, 0.02732, 0.02599, 0.02472, 0.02352, 0.02237, 0.02128, 0.02024, 0.01925, 0.01832],
                  label: 'blood x₁'
                },
                {
                  kind: 'line',
                  x: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5, 3.55, 3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4],
                  y: [0, 0.265, 0.469, 0.6238, 0.7388, 0.8218, 0.8792, 0.9162, 0.9368, 0.9447, 0.9424, 0.9323, 0.9162, 0.8955, 0.8716, 0.8452, 0.8171, 0.7881, 0.7585, 0.7287, 0.6991, 0.6699, 0.6412, 0.6132, 0.5859, 0.5595, 0.534, 0.5094, 0.4858, 0.4631, 0.4413, 0.4204, 0.4005, 0.3814, 0.3631, 0.3457, 0.3291, 0.3133, 0.2981, 0.2837, 0.27, 0.2569, 0.2445, 0.2326, 0.2213, 0.2106, 0.2003, 0.1906, 0.1813, 0.1725, 0.1641, 0.1561, 0.1485, 0.1413, 0.1344, 0.1278, 0.1216, 0.1157, 0.11, 0.1047, 0.09956, 0.09471, 0.09009, 0.0857, 0.08152, 0.07754, 0.07376, 0.07017, 0.06674, 0.06349, 0.06039, 0.05745, 0.05465, 0.05198, 0.04945, 0.04703, 0.04474, 0.04256, 0.04048, 0.03851, 0.03663],
                  label: 'tissue x₂'
                }
              ],
              marks: [
                { x: 0.4621, y: 0.9449, label: 'tissue peak ≈ 0.945 mg at t ≈ 0.462' },
                { x: 0, y: 3, label: 'dose: 3 mg in blood' }
              ]
            }
          },
          {
            t: 'p',
            text: 'Read the solution mode by mode. The fast mode (λ = −4, direction (1, −1)) is the first rush from blood into tissue, and it is over within an hour, since e^(−4) ≈ 0.02. The slow mode (λ = −1, direction (1, 2)) is the clearing of the whole body, with blood and tissue in the fixed ratio 1 : 2. After the first hour the system is essentially in the slow mode, so the eigenvalue closest to zero decides how long the medicine lasts.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Stability of x′ = Ax',
            text: [
              'The equilibrium x = 0 is **asymptotically stable**, with every solution tending to 0, exactly when **every eigenvalue has negative real part**: Re λ < 0.',
              'If some eigenvalue has Re λ > 0, almost every solution grows without limit and the equilibrium is unstable.',
              'Compare the discrete case xₖ₊₁ = Axₖ, where the condition is |λ| < 1. The two agree: a time step of length h multiplies the state by e^(hA), whose eigenvalues e^(hλ) have size |e^(hλ)| = e^(h Re λ), which is less than 1 exactly when Re λ < 0.'
            ]
          },
          {
            t: 'p',
            text: 'What if the eigenvalues are complex? A real matrix has them in conjugate pairs α ± iβ, and Euler’s formula from the Learn topic Complex numbers explains what they mean: e^((α + iβ)t) = e^(αt)(cos βt + i sin βt). The factor e^(αt) grows or decays, while cos βt and sin βt make the solution rotate with angular frequency β. Taking real and imaginary parts gives real solutions, so every solution is e^(αt) times a combination of cos βt and sin βt. In the plane this is a **spiral**: inwards if α < 0, outwards if α > 0, and a closed loop, a **centre**, if α = 0.'
          },
          {
            t: 'example',
            title: 'A damped spring as a system',
            question: 'A mass on a spring with friction obeys x″ + 2x′ + 5x = 0, with x(0) = 1 and x′(0) = 0. Write it as a first-order system, find the eigenvalues and solve.',
            steps: [
              'Let v = x′, the velocity. Then x′ = v and v′ = x″ = −5x − 2v, so (x, v)′ = A(x, v) with A = [[0, 1], [−5, −2]].',
              'tr A = −2 and det A = 5, so p(λ) = λ² + 2λ + 5: exactly the characteristic equation of the second-order ODE. λ = (−2 ± √(4 − 20)) ÷ 2 = −1 ± 2i.',
              'α = −1 < 0 and β = 2, so the motion is a damped oscillation: x(t) = e^(−t)(c₁ cos 2t + c₂ sin 2t).',
              'x(0) = c₁ = 1. Differentiating, x′(t) = e^(−t)[(−c₁ + 2c₂) cos 2t − (c₂ + 2c₁) sin 2t], so x′(0) = −1 + 2c₂ = 0 and c₂ = ½.',
              'So x(t) = e^(−t)(cos 2t + ½ sin 2t) and v(t) = −2.5e^(−t) sin 2t. In the (x, v) plane the state spirals into the origin, turning once every 2π/β = π time units and shrinking by a factor e^(−π) ≈ 0.043 per turn.'
            ],
            answer: 'λ = −1 ± 2i: a stable spiral, with x(t) = e^(−t)(cos 2t + ½ sin 2t).'
          },
          {
            t: 'chart',
            chart: {
              title: 'Phase portrait of x″ + 2x′ + 5x = 0: a stable spiral (λ = −1 ± 2i)',
              xlabel: 'position x',
              ylabel: 'velocity v = x′',
              series: [
                {
                  kind: 'line',
                  x: [1, 0.9961, 0.9849, 0.9669, 0.9429, 0.9135, 0.8794, 0.8411, 0.7993, 0.7545, 0.7074, 0.6585, 0.6083, 0.5573, 0.5059, 0.4546, 0.4038, 0.3537, 0.3048, 0.2573, 0.2114, 0.1675, 0.1257, 0.08609, 0.04889, 0.01416, -0.018, -0.04755, -0.07446, -0.09873, -0.1204, -0.1394, -0.156, -0.17, -0.1817, -0.191, -0.1982, -0.2033, -0.2065, -0.2078, -0.2074, -0.2055, -0.2021, -0.1975, -0.1917, -0.1848, -0.1771, -0.1686, -0.1594, -0.1497, -0.1397, -0.1293, -0.1187, -0.1081, -0.09738, -0.08677, -0.07632, -0.06608, -0.05612, -0.04649, -0.03725, -0.02843, -0.02007, -0.0122, -0.004841, 0.00199, 0.00828, 0.01402, 0.01922, 0.02386, 0.02797, 0.03154, 0.0346, 0.03716, 0.03923, 0.04085, 0.04202, 0.04279, 0.04316, 0.04318, 0.04286, 0.04224, 0.04134, 0.04019, 0.03882, 0.03726, 0.03553, 0.03366, 0.03168, 0.02961, 0.02747, 0.02528, 0.02306, 0.02084, 0.01863, 0.01645, 0.01431, 0.01222, 0.0102, 0.008253, 0.006395],
                  y: [0, -0.192, -0.3677, -0.5271, -0.6701, -0.7971, -0.9081, -1.004, -1.084, -1.15, -1.202, -1.241, -1.267, -1.282, -1.285, -1.279, -1.263, -1.239, -1.206, -1.168, -1.123, -1.073, -1.018, -0.9604, -0.8995, -0.8363, -0.7715, -0.7058, -0.6398, -0.5739, -0.5086, -0.4445, -0.3819, -0.3211, -0.2626, -0.2065, -0.1532, -0.1028, -0.05545, -0.01134, 0.02946, 0.06691, 0.101, 0.1316, 0.1589, 0.1829, 0.2036, 0.2212, 0.2357, 0.2473, 0.2561, 0.2622, 0.2659, 0.2672, 0.2664, 0.2636, 0.259, 0.2527, 0.245, 0.236, 0.2259, 0.2148, 0.203, 0.1905, 0.1774, 0.164, 0.1504, 0.1367, 0.123, 0.1094, 0.09597, 0.08286, 0.07012, 0.05782, 0.04602, 0.03478, 0.02413, 0.01412, 0.004766, -0.003904, -0.01188, -0.01915, -0.02571, -0.03157, -0.03674, -0.04123, -0.04505, -0.04824, -0.05081, -0.05279, -0.05421, -0.05511, -0.05552, -0.05547, -0.05499, -0.05413, -0.05292, -0.0514, -0.0496, -0.04755, -0.0453],
                  label: 'from (1, 0)'
                },
                {
                  kind: 'line',
                  x: [0, 0.05759, 0.1103, 0.1581, 0.201, 0.2391, 0.2724, 0.3011, 0.3252, 0.345, 0.3606, 0.3723, 0.3802, 0.3845, 0.3856, 0.3836, 0.3789, 0.3716, 0.3619, 0.3503, 0.3369, 0.3219, 0.3055, 0.2881, 0.2698, 0.2509, 0.2315, 0.2118, 0.1919, 0.1722, 0.1526, 0.1333, 0.1146, 0.09633, 0.07877, 0.06196, 0.04596, 0.03083, 0.01664, 0.003403, -0.008839, -0.02007, -0.03029, -0.03948, -0.04767, -0.05486, -0.06108, -0.06635, -0.0707, -0.07418, -0.07682, -0.07866, -0.07976, -0.08016, -0.07992, -0.07908, -0.0777, -0.07582, -0.07351, -0.07081, -0.06778, -0.06445, -0.06089, -0.05714, -0.05323, -0.04921, -0.04513, -0.04101, -0.03689, -0.03281, -0.02879, -0.02486, -0.02104, -0.01735, -0.01381, -0.01043, -0.007239, -0.004235, -0.00143, 0.001171, 0.003563, 0.005744, 0.007713, 0.009471, 0.01102, 0.01237, 0.01352, 0.01447, 0.01524, 0.01584, 0.01626, 0.01653, 0.01666, 0.01664, 0.0165, 0.01624, 0.01588, 0.01542, 0.01488, 0.01427, 0.01359],
                  y: [1.5, 1.379, 1.257, 1.134, 1.012, 0.892, 0.7742, 0.6594, 0.5484, 0.4417, 0.3399, 0.2432, 0.1522, 0.0669, -0.01231, -0.08534, -0.1521, -0.2125, -0.2667, -0.3147, -0.3565, -0.3924, -0.4226, -0.4471, -0.4663, -0.4805, -0.4899, -0.4948, -0.4955, -0.4924, -0.4857, -0.4758, -0.463, -0.4477, -0.4301, -0.4105, -0.3893, -0.3667, -0.343, -0.3185, -0.2935, -0.2681, -0.2426, -0.2172, -0.1921, -0.1675, -0.1434, -0.1201, -0.09772, -0.07627, -0.05588, -0.03662, -0.01857, -0.00176, 0.01377, 0.028, 0.04092, 0.05253, 0.06285, 0.07189, 0.07968, 0.08627, 0.09168, 0.09597, 0.0992, 0.1014, 0.1027, 0.1031, 0.1026, 0.1014, 0.09953, 0.09703, 0.09397, 0.09043, 0.08646, 0.08214, 0.07752, 0.07265, 0.0676, 0.06242, 0.05716, 0.05187, 0.04658, 0.04134, 0.03619, 0.03115, 0.02627, 0.02155, 0.01704, 0.01274, 0.008669, 0.004848, 0.001283, -0.002018, -0.005049, -0.007809, -0.0103, -0.01251, -0.01446, -0.01615, -0.01759],
                  label: 'from (0, 1.5)'
                }
              ],
              marks: [
                { x: 1, y: 0, label: 'start (1, 0)' },
                { x: 0, y: 1.5, label: 'start (0, 1.5)' },
                { x: 0, y: 0, label: 'equilibrium' }
              ]
            }
          },
          {
            t: 'p',
            text: 'This is the bridge to the constant-coefficient second-order equations of the calculus class (and the Learn topic Second-order ODEs: oscillations): any equation x″ + bx′ + cx = 0 becomes the system with A = [[0, 1], [−c, −b]], whose characteristic polynomial λ² + bλ + c is the familiar characteristic equation. Real roots give over-damped motion and complex roots give oscillation. In the same way the three masses on springs from the eigenvalues lesson obey x″ = −Lx, and each mode with eigenvalue λ of L vibrates at angular frequency √λ: 1 and √3 for the two vibrating modes, while the λ = 0 mode is the whole chain drifting without vibrating.'
          },
          {
            t: 'p',
            text: 'A **phase portrait** draws solutions as curves in the plane of the state (x₁, x₂), with time hidden, like the spiral above. For a 2 × 2 system the eigenvalues fix the picture. Real and both negative: a **stable node**, where every path heads into the origin, finally along the slower eigenvector. Real and both positive: an unstable node. Real with opposite signs: a **saddle**. Complex: a spiral or a centre. Since λ₁ + λ₂ = tr A and λ₁λ₂ = det A, the trace and the determinant alone decide which.'
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'The trace–determinant test for 2 × 2 systems',
            text: [
              'x′ = Ax is **stable** exactly when **tr A < 0 and det A > 0**.',
              'det A < 0: a **saddle** (real eigenvalues of opposite signs), always unstable.',
              'det A > 0 and (tr A)² ≥ 4 det A: a **node**, with real eigenvalues of the same sign as tr A.',
              'det A > 0 and (tr A)² < 4 det A: a **spiral**, with complex eigenvalues of real part tr A ÷ 2, or a **centre** if tr A = 0.'
            ]
          },
          {
            t: 'p',
            text: 'The reasons: if det A < 0, the product of the eigenvalues is negative, so they are real with opposite signs. If det A > 0 and they are real, they share a sign, the sign of their sum tr A. If they are complex, both have real part tr A ÷ 2. In every case "both real parts negative" comes down to tr A < 0 together with det A > 0.'
          },
          {
            t: 'example',
            title: 'A saddle and its stable line',
            question: 'Classify x′ = Ax for A = [[1, 2], [3, 2]] and find which starting points lead to the origin.',
            steps: [
              'tr A = 3 and det A = 2 − 6 = −4 < 0: a saddle. p(λ) = λ² − 3λ − 4 = (λ − 4)(λ + 1).',
              'λ = 4: A − 4I = [[−3, 2], [3, −2]] gives v = (2, 3). λ = −1: A + I = [[2, 2], [3, 3]] gives v = (1, −1).',
              'x(t) = c₁e^(4t)(2, 3) + c₂e^(−t)(1, −1). The first term explodes unless c₁ = 0.',
              'So only starting points on the line through (1, −1), the **stable line**, slide into the origin. Every other path comes in towards the origin for a while and is then swept out along the unstable direction (2, 3) or its opposite.'
            ],
            answer: 'A saddle, so unstable, except for starting points exactly on the line x₂ = −x₁.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Phase portrait of x′ = [[1, 2], [3, 2]]x: a saddle',
              xlabel: 'x₁',
              ylabel: 'x₂',
              series: [
                {
                  kind: 'line',
                  x: [-3, 3],
                  y: [-4.5, 4.5],
                  label: 'unstable line: (2, 3), λ = 4',
                  dashed: true
                },
                {
                  kind: 'line',
                  x: [-4.5, 4.5],
                  y: [4.5, -4.5],
                  label: 'stable line: (1, −1), λ = −1',
                  dashed: true
                },
                {
                  kind: 'line',
                  x: [-2.992, -2.944, -2.896, -2.849, -2.803, -2.758, -2.713, -2.669, -2.625, -2.582, -2.54, -2.499, -2.457, -2.417, -2.377, -2.338, -2.299, -2.26, -2.222, -2.185, -2.148, -2.111, -2.075, -2.039, -2.004, -1.969, -1.935, -1.9, -1.866, -1.833, -1.799, -1.766, -1.733, -1.701, -1.668, -1.636, -1.603, -1.571, -1.539, -1.507, -1.475, -1.443, -1.411, -1.379, -1.347, -1.314, -1.281, -1.248, -1.215, -1.181, -1.147, -1.113, -1.078, -1.042, -1.006, -0.9689, -0.9311, -0.8924, -0.8527, -0.812, -0.7701, -0.727, -0.6825, -0.6365, -0.5889, -0.5397, -0.4885, -0.4354, -0.38, -0.3224, -0.2622, -0.1994, -0.1337, -0.06487, 0.007271, 0.08298, 0.1625, 0.2461, 0.3341, 0.4268, 0.5245, 0.6276, 0.7364, 0.8514, 0.9729, 1.101, 1.238, 1.382, 1.534, 1.696],
                  y: [3.012, 2.965, 2.919, 2.874, 2.829, 2.785, 2.742, 2.7, 2.659, 2.618, 2.578, 2.539, 2.501, 2.463, 2.426, 2.39, 2.354, 2.32, 2.286, 2.253, 2.22, 2.188, 2.157, 2.127, 2.097, 2.069, 2.041, 2.013, 1.987, 1.961, 1.936, 1.912, 1.889, 1.867, 1.845, 1.825, 1.805, 1.786, 1.768, 1.751, 1.736, 1.721, 1.707, 1.695, 1.683, 1.673, 1.664, 1.656, 1.65, 1.645, 1.642, 1.64, 1.64, 1.642, 1.645, 1.651, 1.658, 1.667, 1.679, 1.693, 1.71, 1.729, 1.751, 1.775, 1.803, 1.835, 1.869, 1.908, 1.95, 1.996, 2.047, 2.102, 2.163, 2.228, 2.299, 2.377, 2.46, 2.55, 2.648, 2.752, 2.865, 2.987, 3.118, 3.258, 3.409, 3.571, 3.744, 3.93, 4.13, 4.343],
                  label: 'paths starting near the stable line'
                },
                {
                  kind: 'line',
                  x: [-3.008, -2.961, -2.914, -2.869, -2.824, -2.78, -2.736, -2.694, -2.652, -2.611, -2.571, -2.531, -2.492, -2.454, -2.416, -2.379, -2.343, -2.308, -2.273, -2.239, -2.206, -2.173, -2.141, -2.109, -2.079, -2.049, -2.019, -1.991, -1.963, -1.936, -1.909, -1.883, -1.858, -1.833, -1.81, -1.787, -1.765, -1.743, -1.722, -1.703, -1.683, -1.665, -1.648, -1.631, -1.616, -1.601, -1.587, -1.575, -1.563, -1.553, -1.543, -1.535, -1.528, -1.522, -1.517, -1.514, -1.513, -1.512, -1.514, -1.517, -1.522, -1.528, -1.537, -1.548, -1.56, -1.576, -1.593, -1.613, -1.636, -1.661, -1.69, -1.722, -1.757, -1.796, -1.838, -1.885, -1.936, -1.991, -2.051, -2.117, -2.187, -2.264, -2.347, -2.436, -2.532, -2.636, -2.748, -2.868, -2.997, -3.135, -3.284, -3.443, -3.614, -3.797, -3.994],
                  y: [2.988, 2.939, 2.892, 2.845, 2.798, 2.752, 2.707, 2.663, 2.619, 2.575, 2.533, 2.49, 2.449, 2.408, 2.367, 2.327, 2.287, 2.248, 2.21, 2.171, 2.133, 2.096, 2.059, 2.022, 1.985, 1.949, 1.913, 1.878, 1.842, 1.807, 1.772, 1.737, 1.702, 1.667, 1.633, 1.598, 1.563, 1.528, 1.493, 1.458, 1.423, 1.388, 1.352, 1.316, 1.279, 1.242, 1.205, 1.167, 1.128, 1.089, 1.049, 1.007, 0.9654, 0.9223, 0.8781, 0.8326, 0.7857, 0.7374, 0.6875, 0.6358, 0.5822, 0.5266, 0.4689, 0.4087, 0.3461, 0.2807, 0.2124, 0.1409, 0.0661, -0.01235, -0.09468, -0.1812, -0.2721, -0.3678, -0.4686, -0.5749, -0.687, -0.8054, -0.9305, -1.063, -1.203, -1.351, -1.507, -1.673, -1.849, -2.036, -2.234, -2.444, -2.667, -2.904, -3.155, -3.423, -3.707, -4.009, -4.33]
                },
                {
                  kind: 'line',
                  x: [3.008, 2.961, 2.914, 2.869, 2.824, 2.78, 2.736, 2.694, 2.652, 2.611, 2.571, 2.531, 2.492, 2.454, 2.416, 2.379, 2.343, 2.308, 2.273, 2.239, 2.206, 2.173, 2.141, 2.109, 2.079, 2.049, 2.019, 1.991, 1.963, 1.936, 1.909, 1.883, 1.858, 1.833, 1.81, 1.787, 1.765, 1.743, 1.722, 1.703, 1.683, 1.665, 1.648, 1.631, 1.616, 1.601, 1.587, 1.575, 1.563, 1.553, 1.543, 1.535, 1.528, 1.522, 1.517, 1.514, 1.513, 1.512, 1.514, 1.517, 1.522, 1.528, 1.537, 1.548, 1.56, 1.576, 1.593, 1.613, 1.636, 1.661, 1.69, 1.722, 1.757, 1.796, 1.838, 1.885, 1.936, 1.991, 2.051, 2.117, 2.187, 2.264, 2.347, 2.436, 2.532, 2.636, 2.748, 2.868, 2.997, 3.135, 3.284, 3.443, 3.614, 3.797, 3.994],
                  y: [-2.988, -2.939, -2.892, -2.845, -2.798, -2.752, -2.707, -2.663, -2.619, -2.575, -2.533, -2.49, -2.449, -2.408, -2.367, -2.327, -2.287, -2.248, -2.21, -2.171, -2.133, -2.096, -2.059, -2.022, -1.985, -1.949, -1.913, -1.878, -1.842, -1.807, -1.772, -1.737, -1.702, -1.667, -1.633, -1.598, -1.563, -1.528, -1.493, -1.458, -1.423, -1.388, -1.352, -1.316, -1.279, -1.242, -1.205, -1.167, -1.128, -1.089, -1.049, -1.007, -0.9654, -0.9223, -0.8781, -0.8326, -0.7857, -0.7374, -0.6875, -0.6358, -0.5822, -0.5266, -0.4689, -0.4087, -0.3461, -0.2807, -0.2124, -0.1409, -0.0661, 0.01235, 0.09468, 0.1812, 0.2721, 0.3678, 0.4686, 0.5749, 0.687, 0.8054, 0.9305, 1.063, 1.203, 1.351, 1.507, 1.673, 1.849, 2.036, 2.234, 2.444, 2.667, 2.904, 3.155, 3.423, 3.707, 4.009, 4.33]
                },
                {
                  kind: 'line',
                  x: [2.992, 2.944, 2.896, 2.849, 2.803, 2.758, 2.713, 2.669, 2.625, 2.582, 2.54, 2.499, 2.457, 2.417, 2.377, 2.338, 2.299, 2.26, 2.222, 2.185, 2.148, 2.111, 2.075, 2.039, 2.004, 1.969, 1.935, 1.9, 1.866, 1.833, 1.799, 1.766, 1.733, 1.701, 1.668, 1.636, 1.603, 1.571, 1.539, 1.507, 1.475, 1.443, 1.411, 1.379, 1.347, 1.314, 1.281, 1.248, 1.215, 1.181, 1.147, 1.113, 1.078, 1.042, 1.006, 0.9689, 0.9311, 0.8924, 0.8527, 0.812, 0.7701, 0.727, 0.6825, 0.6365, 0.5889, 0.5397, 0.4885, 0.4354, 0.38, 0.3224, 0.2622, 0.1994, 0.1337, 0.06487, -0.007271, -0.08298, -0.1625, -0.2461, -0.3341, -0.4268, -0.5245, -0.6276, -0.7364, -0.8514, -0.9729, -1.101, -1.238, -1.382, -1.534, -1.696],
                  y: [-3.012, -2.965, -2.919, -2.874, -2.829, -2.785, -2.742, -2.7, -2.659, -2.618, -2.578, -2.539, -2.501, -2.463, -2.426, -2.39, -2.354, -2.32, -2.286, -2.253, -2.22, -2.188, -2.157, -2.127, -2.097, -2.069, -2.041, -2.013, -1.987, -1.961, -1.936, -1.912, -1.889, -1.867, -1.845, -1.825, -1.805, -1.786, -1.768, -1.751, -1.736, -1.721, -1.707, -1.695, -1.683, -1.673, -1.664, -1.656, -1.65, -1.645, -1.642, -1.64, -1.64, -1.642, -1.645, -1.651, -1.658, -1.667, -1.679, -1.693, -1.71, -1.729, -1.751, -1.775, -1.803, -1.835, -1.869, -1.908, -1.95, -1.996, -2.047, -2.102, -2.163, -2.228, -2.299, -2.377, -2.46, -2.55, -2.648, -2.752, -2.865, -2.987, -3.118, -3.258, -3.409, -3.571, -3.744, -3.93, -4.13, -4.343]
                }
              ],
              marks: [
                { x: 0, y: 0, label: 'saddle' }
              ]
            }
          },
          {
            t: 'p',
            text: 'These pictures are central in economics. In IS-LM dynamics in the Economic models class, output Y and the rate r each adjust towards their own curve, and the linearised deviations from equilibrium obey x′ = Jx, where J is the **Jacobian** matrix of partial derivatives of the adjustment rules. The usual signs give a matrix such as J = [[−0.5, −1], [0.2, −1]]. Then tr J = −1.5 < 0 and det J = 0.5 + 0.2 = 0.7 > 0, so the equilibrium is stable; and since (tr J)² = 2.25 < 4 det J = 2.8, it is approached in a damped spiral, with λ ≈ −0.75 ± 0.37i.'
          },
          {
            t: 'p',
            text: 'Models with forward-looking variables, such as the Ramsey growth model and Dornbusch’s overshooting model, are saddles on purpose. A variable that is free to jump, such as consumption, jumps at the start to place the economy exactly on the stable line, the **saddle path**, and from then on the economy converges along it. The continuous-time Blanchard–Kahn condition is the same count as in the discrete case: there must be exactly as many eigenvalues with positive real part as there are jump variables.'
          },
          {
            t: 'check',
            q: 'Classify x′ = [[−1, 4], [−1, −1]]x. Which way do the solutions turn?',
            a: 'tr = −2 and det = 1 + 4 = 5 > 0, with (tr)² = 4 < 4 × 5 = 20: a stable spiral, with λ = −1 ± 2i. At the point (1, 0) the velocity is A(1, 0) = (−1, −1), pointing down and inwards, so the paths turn clockwise.'
          },
          {
            t: 'code',
            title: 'Eigen solution against RK4',
            code: `import math
import numpy as np

A = np.array([[-3.0, 1.0],
              [2.0, -2.0]])
x0 = np.array([3.0, 0.0])
vals, P = np.linalg.eig(A)          # eigenvalues and eigenvectors
c = np.linalg.solve(P, x0)          # x(0) = P c

def by_eigen(t):
    return (P @ (c * np.exp(vals * t))).real    # P e^(Dt) c

def rk4(t_end, h=0.01):
    x = x0.copy()
    for _ in range(round(t_end / h)):
        k1 = A @ x
        k2 = A @ (x + h / 2 * k1)
        k3 = A @ (x + h / 2 * k2)
        k4 = A @ (x + h * k3)
        x = x + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
    return x

print('eigenvalues:', sorted(round(float(v.real), 6) for v in vals))
for t in (0.5, 1.0, 2.0):
    e, r = by_eigen(t), rk4(t)
    print(f't = {t}: eigen ({e[0]:.5f}, {e[1]:.5f}),',
          f'RK4 ({r[0]:.5f}, {r[1]:.5f})')

tp = math.log(4) / 3                 # where the tissue amount peaks
print(f'tissue peak at t = {tp:.4f} h: {by_eigen(tp)[1]:.4f} mg')`,
            output: `eigenvalues: [-4.0, -1.0]
t = 0.5: eigen (0.87720, 0.94239), RK4 (0.87720, 0.94239)
t = 1.0: eigen (0.40451, 0.69913), RK4 (0.40451, 0.69913)
t = 2.0: eigen (0.13601, 0.27000), RK4 (0.13601, 0.27000)
tissue peak at t = 0.4621 h: 0.9449 mg`,
            explain: [
              '`np.linalg.eig` gives the eigenvalues −1 and −4 and the eigenvectors as columns of P (in some order, scaled to length 1). Solving Pc = x(0) and forming Pe^(Dt)c gives the same x(t) whatever order or scaling numpy chose.',
              '`rk4` steps the system numerically with the fourth-order Runge–Kutta method from the calculus class, using the matrix product `A @ x` as the rate. The two methods agree to 5 decimal places.',
              'At t = (ln 4)/3 ≈ 0.4621 hours the tissue amount is 0.9449 mg, the peak found in the worked example.'
            ]
          },
          {
            t: 'code',
            title: 'Classifying systems by trace and determinant',
            code: `import numpy as np

def show(z):
    re, im = round(z.real, 3) + 0.0, round(z.imag, 3) + 0.0
    if im == 0:
        return f'{re:.3f}'
    sign = '+' if im > 0 else '-'
    return f'{re:.3f} {sign} {abs(im):.3f}i'

def classify(A):
    tr, det = np.trace(A), np.linalg.det(A)
    if det < 0:
        return 'saddle'
    if abs(tr) < 1e-12:
        return 'centre'
    kind = 'node' if tr**2 >= 4 * det else 'spiral'
    return ('stable ' if tr < 0 else 'unstable ') + kind

systems = {
    'medicine': [[-3, 1], [2, -2]],
    'spring': [[0, 1], [-5, -2]],
    'saddle': [[1, 2], [3, 2]],
    'frictionless': [[0, 1], [-4, 0]],
    'outward': [[1, -2], [2, 1]],
}
for name, A in systems.items():
    A = np.array(A, dtype=float)
    lam = sorted(np.linalg.eigvals(A),
                 key=lambda z: (round(z.real, 9), round(z.imag, 9)))
    shown = ', '.join(show(z) for z in lam)
    print(f'{name:12} tr {np.trace(A):5.1f}, det {np.linalg.det(A):5.1f}:',
          f'{classify(A):15} λ = {shown}')`,
            output: `medicine     tr  -5.0, det   4.0: stable node     λ = -4.000, -1.000
spring       tr  -2.0, det   5.0: stable spiral   λ = -1.000 - 2.000i, -1.000 + 2.000i
saddle       tr   3.0, det  -4.0: saddle          λ = -1.000, 4.000
frictionless tr   0.0, det   4.0: centre          λ = 0.000 - 2.000i, 0.000 + 2.000i
outward      tr   2.0, det   5.0: unstable spiral λ = 1.000 - 2.000i, 1.000 + 2.000i`,
            explain: [
              '`classify` is the trace–determinant box as code: a negative determinant means a saddle; otherwise the sign of the trace decides stability, and the discriminant (tr A)² − 4 det A decides node or spiral.',
              'The eigenvalues confirm each verdict: real and negative for the medicine, −1 ± 2i for the spring, 4 and −1 for the saddle, ±2i for the frictionless spring (a centre) and 1 ± 2i for the outward spiral.',
              'Complex eigenvalues are sorted by real then imaginary part and printed as a ± bi, so the output is the same on every computer.'
            ]
          },
          {
            t: 'code',
            title: 'Drawing the spiral with RK4',
            code: `import math
import numpy as np
from bedrock import plot, show

A = np.array([[0.0, 1.0],
              [-5.0, -2.0]])        # x'' + 2x' + 5x = 0 as a system

def path(x0, t_end, h=0.01):
    """RK4 path of (x, v), keeping every point."""
    xs = [np.array(x0, dtype=float)]
    for _ in range(round(t_end / h)):
        x = xs[-1]
        k1 = A @ x
        k2 = A @ (x + h / 2 * k1)
        k3 = A @ (x + h / 2 * k2)
        k4 = A @ (x + h * k3)
        xs.append(x + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4))
    return np.array(xs)

p = path([1.0, 0.0], math.pi)       # one full turn takes 2π/β = π
print(f'after one turn: x = {p[-1][0]:.4f},',
      f'e^(-π) = {math.exp(-math.pi):.4f}')

for start in ([1.0, 0.0], [0.0, 1.5], [-1.0, -1.0]):
    p = path(start, 4)
    plot(p[:, 0], p[:, 1], label=f'from {tuple(start)}')
    print(f'from {tuple(start)}: distance from the origin',
          f'after 4 time units = {np.linalg.norm(p[-1]):.4f}')
show(title='Stable spiral: λ = -1 ± 2i', xlabel='position x',
     ylabel='velocity v')`,
            output: `after one turn: x = 0.0432, e^(-π) = 0.0432
from (1.0, 0.0): distance from the origin after 4 time units = 0.0458
from (0.0, 1.5): distance from the origin after 4 time units = 0.0222
from (-1.0, -1.0): distance from the origin after 4 time units = 0.0591`,
            explain: [
              '`path` keeps every RK4 step, so the whole trajectory can be drawn in the (x, v) plane.',
              'One full turn takes 2π/β = π time units, and after it x has shrunk from 1 to e^(−π) ≈ 0.0432, matching the formula x(t) = e^(−t)(cos 2t + ½ sin 2t).',
              'Every starting point spirals into the origin, as the negative real part −1 predicts. Changing the −2 in A to +0.2 makes the spiral unwind outwards instead: try it.'
            ]
          },
          {
            t: 'note',
            text: 'Pitfalls. In continuous time, stability is about the sign of Re λ, not about |λ| < 1: x′ = −2x is stable although |−2| > 1. A negative trace alone is not enough, since a saddle can have tr A < 0 (for example tr A = −1, det A = −6); both conditions are needed. For 3 × 3 and larger systems the trace–determinant test does not apply: compute the eigenvalues. A repeated eigenvalue with too few eigenvectors gives solutions containing te^(λt), which still decay when λ < 0. And Euler’s method can make a stable system look unstable if the step h is too big: it multiplies each mode by 1 + hλ, so it needs |1 + hλ| < 1 for every eigenvalue.'
          }
        ],
        practice: [
          {
            q: 'Solve x′ = [[1, 1], [4, 1]]x with x(0) = (2, 0), and classify the equilibrium.',
            a: 'tr = 2 and det = 1 − 4 = −3, so p(λ) = λ² − 2λ − 3 = (λ − 3)(λ + 1). λ = 3: [[−2, 1], [4, −2]] gives v = (1, 2). λ = −1: [[2, 1], [4, 2]] gives v = (1, −2). From x(0) = c₁(1, 2) + c₂(1, −2) = (2, 0): c₁ + c₂ = 2 and 2c₁ − 2c₂ = 0, so c₁ = c₂ = 1. Then x(t) = e^(3t)(1, 2) + e^(−t)(1, −2). Check x′(0) = 3(1, 2) − (1, −2) = (2, 8), and A(2, 0) = (2, 8) ✓. det < 0, so the origin is a saddle (unstable).'
          },
          {
            q: 'Classify each system x′ = Ax: (a) A = [[−2, 1], [1, −2]]; (b) A = [[0, 1], [−4, 0]]; (c) A = [[1, −2], [2, 1]]; (d) A = [[3, 2], [2, 0]].',
            a: '(a) tr = −4, det = 3, (tr)² = 16 > 12: stable node, with λ = −1 and −3. (b) tr = 0, det = 4: a centre, λ = ±2i, closed orbits like a frictionless spring. (c) tr = 2, det = 1 + 4 = 5, (tr)² = 4 < 20: unstable spiral, λ = 1 ± 2i. (d) det = 0 − 4 = −4 < 0: a saddle, with λ = 4 and −1.'
          },
          {
            q: 'For which values of k is x′ = [[k, 1], [−2, −1]]x stable? What happens at the boundary value?',
            a: 'tr = k − 1 and det = −k − (1 × (−2)) = 2 − k. Stability needs k − 1 < 0 and 2 − k > 0, that is, k < 1 and k < 2, so the system is stable exactly when k < 1. At k = 1: tr = 0 and det = 1, so λ = ±i and the origin is a centre: solutions circle for ever without decaying or growing. For 1 < k < 2 it is an unstable spiral or node, and for k > 2 a saddle.'
          }
        ],
        exercises: [
          {
            task: 'Solve x′ = Ax with A = [[−2, 1], [1, −2]] and x(0) = (4, 0) using `np.linalg.eig`: find c from Pc = x(0), then x(1) = P(c × e^(λ × 1)). Print the sorted eigenvalues to 3 decimal places as `eigenvalues: -5.000, -1.000` (with your values) and then x(1) to 4 decimal places as `x(1) = (0.1234, 0.5678)`.',
            starter: `import numpy as np

A = np.array([[-2.0, 1.0],
              [1.0, -2.0]])
x0 = np.array([4.0, 0.0])

vals, P = np.linalg.eig(A)
# 1. print the sorted eigenvalues
# 2. solve P c = x0, then x(1) = P @ (c * np.exp(vals * 1))
x1 = x0              # replace
print(f'x(1) = ({x1[0]:.4f}, {x1[1]:.4f})')`,
            hint: '`c = np.linalg.solve(P, x0)`, then `x1 = (P @ (c * np.exp(vals * 1.0))).real`. For the eigenvalues, `sorted(float(v.real) for v in vals)`. By hand: x(t) = 2e^(−t)(1, 1) + 2e^(−3t)(1, −1).',
            solution: `import numpy as np

A = np.array([[-2.0, 1.0],
              [1.0, -2.0]])
x0 = np.array([4.0, 0.0])

vals, P = np.linalg.eig(A)
lam = sorted(float(v.real) for v in vals)
print(f'eigenvalues: {lam[0]:.3f}, {lam[1]:.3f}')
c = np.linalg.solve(P, x0)
x1 = (P @ (c * np.exp(vals * 1.0))).real
print(f'x(1) = ({x1[0]:.4f}, {x1[1]:.4f})')`,
            output: `eigenvalues: -3.000, -1.000
x(1) = (0.8353, 0.6362)`
          },
          {
            task: 'For the family J = [[−a, −1], [0.2, −1]], decide stability for a = −0.5, 0 and 0.5 from the largest real part of the eigenvalues. Print one line per value as `a = -0.5: max Re λ = 0.123, unstable` (or `stable`), with the real part to 3 decimal places.',
            starter: `import numpy as np

for a in (-0.5, 0.0, 0.5):
    J = np.array([[-a, -1.0],
                  [0.2, -1.0]])
    top = 0.0        # replace: the largest real part of the eigenvalues
    print(f'a = {a}: max Re λ = {top:.3f}')`,
            hint: 'Use `np.linalg.eigvals(J).real.max()`. Stable means every real part is negative, so the largest one must be below 0.',
            solution: `import numpy as np

for a in (-0.5, 0.0, 0.5):
    J = np.array([[-a, -1.0],
                  [0.2, -1.0]])
    top = float(np.linalg.eigvals(J).real.max())
    verdict = 'stable' if top < 0 else 'unstable'
    print(f'a = {a}: max Re λ = {top:.3f}, {verdict}')`,
            output: `a = -0.5: max Re λ = 0.352, unstable
a = 0.0: max Re λ = -0.276, stable
a = 0.5: max Re λ = -0.750, stable`
          }
        ]
      }
    ]
  }
];
