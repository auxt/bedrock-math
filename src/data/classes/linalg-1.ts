import type { ClassUnit } from './types';

// Matrix algebra, part 1: vectors (la-vectors) and matrices (la-matrices).
export const LA_1: ClassUnit[] = [
  {
    id: 'la-vectors',
    title: 'Vectors',
    summary: 'Build vectors from arrows and lists of numbers, measure lengths and angles with the dot product, and describe lines and planes as spans.',
    lessons: [
      {
        id: 'la-vectors-basics',
        title: 'Vectors in R², R³ and Rⁿ',
        summary: 'Write vectors as lists of numbers, add and scale them, form linear combinations and find their weights, and do all of it with NumPy arrays.',
        blocks: [
          { t: 'p', text: 'This class is about **linear algebra**: the mathematics of vectors and matrices. It sits underneath computer graphics, engineering simulations, search engines, statistics and machine learning. By the end of the course you will solve large systems of equations, fit curves to data and find the eigenvalues that decide whether a system settles down or blows up. All of it is built on one simple object, the vector, so we start there and assume only GCSE and A-level algebra. If arrows and components are new to you, the Learn topic **Vectors** is a gentle warm-up.' },
          { t: 'p', text: 'A vector has two faces. Geometrically it is an **arrow**: a length and a direction, such as a displacement of 3 m east and 1 m north. Algebraically it is an ordered **list of numbers**, here (3, 1). The two views describe the same thing: the numbers say how far the arrow goes along each axis, and the arrow is a picture of the numbers. The arrow view gives intuition in two and three dimensions. The list view lets us compute, and it keeps working when there are far too many dimensions to draw.' },
          { t: 'p', text: 'The numbers in a vector are its **components** (or entries). We name vectors with letters such as u, v and w, and in running text we write them as bracketed lists, v = (3, 1). In matrix work it is standard to stack the components in a **column**, as below; the list (3, 1) and the column mean the same vector. Order matters: (3, 1) and (1, 3) are different vectors, one mostly east and the other mostly north.' },
          { t: 'matrix', label: 'v =', rows: [['3'], ['1']] },
          { t: 'box', kind: 'definition', title: 'Vectors in Rⁿ', text: [
            'Rⁿ is the set of all ordered lists of n real numbers. An element v = (v₁, v₂, …, vₙ) is a **vector** in Rⁿ, and vᵢ is its i-th **component**.',
            'R² is the plane and R³ is ordinary space. Rⁿ for larger n is just as real algebraically, even though it cannot be drawn.',
            'Two vectors are **equal** when they have the same number of components and each pair of matching components is equal.',
            'The **zero vector** 0 = (0, 0, …, 0) has every component equal to 0.'
          ] },
          { t: 'p', text: 'Why bother with Rⁿ for n bigger than 3? Because many things are naturally lists. A colour on a screen is a vector (red, green, blue) in R³. The six joint angles of a robot arm form a vector in R⁶. The noon readings of 20 temperature sensors form a vector in R²⁰. A workshop that builds furniture can record what it uses as a vector of (legs, panels, screws). Each of these can be added and scaled in exactly the way described next.' },
          { t: 'p', text: 'To **add** two vectors of the same size, add matching components: (3, 1) + (1, 2) = (4, 3). As arrows this is **tip to tail**: walk along the first arrow, then along the second, and the sum is the single arrow from start to finish. Walking the other way round, second arrow first, completes a parallelogram with the same diagonal, which is the picture behind u + v = v + u.' },
          { t: 'visual', v: { kind: 'vectors', a: [3, 1], b: [1, 2], sum: true } },
          { t: 'p', text: 'To **multiply by a scalar** (a plain number) c, multiply every component by c: 2(3, 1) = (6, 2). A positive c stretches or shrinks the arrow without turning it; a negative c also reverses it, so −v = (−1)v points the opposite way. **Subtraction** is adding a negative: u − v = u + (−1)v. A useful reading: if P and Q are points with position vectors p and q (the arrows from the origin to them), then q − p is the arrow **from P to Q**, because p + (q − p) = q.' },
          { t: 'box', kind: 'rule', title: 'The rules of vector arithmetic', text: [
            'For all vectors u, v, w in Rⁿ and all scalars c, d:',
            'u + v = v + u, and (u + v) + w = u + (v + w).',
            'v + 0 = v, and v + (−v) = 0.',
            'c(u + v) = cu + cv, (c + d)v = cv + dv, and c(dv) = (cd)v.',
            '1v = v.',
            'Each rule is true because it is true in every component, and components are ordinary real numbers. In the third part of the course these eight rules become the definition of a **vector space**.'
          ] },
          { t: 'example', title: 'Arithmetic in R³', question: 'Let u = (2, −1, 3) and v = (1, 4, −2). Find 3u − 2v. Then find the vector from P(1, 2, 3) to Q(5, −2, 7), and the midpoint M of P and Q.', steps: [
            'Scale first: 3u = (6, −3, 9) and 2v = (2, 8, −4).',
            'Subtract component by component: 3u − 2v = (6 − 2, −3 − 8, 9 − (−4)) = (4, −11, 13).',
            'The arrow from P to Q is q − p = (5 − 1, −2 − 2, 7 − 3) = (4, −4, 4).',
            'The midpoint is halfway along that arrow: m = p + ½(q − p) = (1, 2, 3) + (2, −2, 2) = (3, 0, 5).',
            'Equivalently m = ½(p + q) = ½(6, 0, 10) = (3, 0, 5): the midpoint is the average of the two position vectors.'
          ], answer: '3u − 2v = (4, −11, 13); the vector from P to Q is (4, −4, 4) and the midpoint is M(3, 0, 5).' },
          { t: 'p', text: 'Adding and scaling together give the most important idea in the whole course. A **linear combination** of vectors v₁, …, vₖ is any sum c₁v₁ + c₂v₂ + … + cₖvₖ, where the scalars cᵢ are called **weights** (or coefficients). Two questions drive linear algebra. Given the vectors, which results can you make? And given a target, which weights make it? The first is the subject of the lesson on span. The second, as you will see now, is a set of simultaneous equations.' },
          { t: 'box', kind: 'definition', title: 'Linear combination', text: [
            'A **linear combination** of v₁, …, vₖ in Rⁿ is a vector c₁v₁ + c₂v₂ + … + cₖvₖ, where c₁, …, cₖ are real numbers called **weights**.',
            'Asking whether b is a linear combination of v₁, …, vₖ means asking whether c₁v₁ + … + cₖvₖ = b can be solved for the weights. That is n equations (one per component) in k unknowns (one per weight).'
          ] },
          { t: 'example', title: 'Finding the weights', question: 'Write b = (7, 4) as a linear combination of v₁ = (1, 2) and v₂ = (3, 1).', steps: [
            'We want weights x and y with x(1, 2) + y(3, 1) = (7, 4).',
            'Compare components. First: x + 3y = 7. Second: 2x + y = 4. This is an ordinary pair of simultaneous equations (see the Learn topic **Simultaneous equations**).',
            'From the first equation x = 7 − 3y. Substitute into the second: 2(7 − 3y) + y = 4, so 14 − 5y = 4 and y = 2.',
            'Then x = 7 − 3 × 2 = 1.',
            'Check: 1(1, 2) + 2(3, 1) = (1 + 6, 2 + 2) = (7, 4) ✓'
          ], answer: '(7, 4) = 1·(1, 2) + 2·(3, 1), so the weights are 1 and 2.' },
          { t: 'p', text: 'Notice what happened: a question about vectors turned into a linear system, with one equation for each component and one unknown for each weight. Linear systems are the subject of the next part of the course, where elimination handles any number of equations at once. The reverse is true as well: every system of linear equations is secretly a question about linear combinations. Keep both readings in mind; switching between them is half the skill of linear algebra.' },
          { t: 'p', text: 'Linear combinations also describe everyday totals. A workshop builds chairs, tables and stools. A chair needs 4 legs, 2 panels (seat and back) and 12 screws; a table needs 4 legs, 1 panel and 8 screws; a stool needs 3 legs, 1 panel and 6 screws. As vectors of (legs, panels, screws): chair = (4, 2, 12), table = (4, 1, 8) and stool = (3, 1, 6). Making 5 chairs, 2 tables and 4 stools uses 5(4, 2, 12) + 2(4, 1, 8) + 4(3, 1, 6) = (40, 16, 100) parts. The weights are how many of each item are made, and the result is the total of each part. This workshop returns when we meet matrices.' },
          { t: 'p', text: 'In Python, vectors live in **NumPy arrays**. You might expect an ordinary list to do the job, but Python lists are containers, not vectors: `+` joins two lists end to end and `2 * list` repeats the list. An array made with `np.array` does the arithmetic of this lesson component by component. Run the next block and compare the two.' },
          {
            t: 'code',
            title: 'Lists are not vectors; arrays are',
            code: `import numpy as np

u_list = [2, -1, 3]
v_list = [1, 4, -2]
print('lists:  u + v   =', u_list + v_list)
print('lists:  2 * u   =', 2 * u_list)

u = np.array([2, -1, 3])
v = np.array([1, 4, -2])
print('arrays: u + v   =', u + v)
print('arrays: 2 * u   =', 2 * u)
print('arrays: 3u - 2v =', 3 * u - 2 * v)
print('size:', u.size, ' first:', u[0], ' last:', u[-1])`,
            output: `lists:  u + v   = [2, -1, 3, 1, 4, -2]
lists:  2 * u   = [2, -1, 3, 2, -1, 3]
arrays: u + v   = [3 3 1]
arrays: 2 * u   = [ 4 -2  6]
arrays: 3u - 2v = [  4 -11  13]
size: 3  first: 2  last: 3`,
            explain: [
              'With lists, `+` glues [2, −1, 3] and [1, 4, −2] into one six-item list, and `2 *` repeats the list. Neither is vector addition or scaling.',
              'With arrays, `u + v` adds matching components and `3 * u - 2 * v` is the linear combination from the first example, (4, −11, 13). NumPy prints arrays without commas.',
              'Python counts from 0, so `u[0]` is the first component u₁ and `u[-1]` is the last. Keep this shift in mind: maths numbers components from 1 to n, NumPy from 0 to n − 1.'
            ]
          },
          {
            t: 'code',
            title: 'Linear combinations from scratch, then with NumPy',
            code: `import numpy as np

def add(u, v):
    if len(u) != len(v):
        raise ValueError('vectors must have the same size')
    return [ui + vi for ui, vi in zip(u, v)]

def scale(c, v):
    return [c * vi for vi in v]

def combo(weights, vectors):
    total = [0] * len(vectors[0])
    for c, v in zip(weights, vectors):
        total = add(total, scale(c, v))
    return total

print('weights 1, 2:', combo([1, 2], [[1, 2], [3, 1]]))

chair, table, stool = [4, 2, 12], [4, 1, 8], [3, 1, 6]
print('from scratch:', combo([5, 2, 4], [chair, table, stool]))

c, t, s = np.array(chair), np.array(table), np.array(stool)
print('with numpy:  ', 5 * c + 2 * t + 4 * s)`,
            output: `weights 1, 2: [7, 4]
from scratch: [40, 16, 100]
with numpy:   [ 40  16 100]`,
            explain: [
              '`add` and `scale` are the two definitions written as code: work component by component. `add` refuses vectors of different sizes, because that sum is not defined.',
              '`combo` starts from the zero vector and adds c × v for each weight and vector in turn, which is exactly c₁v₁ + c₂v₂ + … + cₖvₖ.',
              'Both calls reproduce the hand calculations: (7, 4) from the weights 1 and 2, and (40, 16, 100) parts for the workshop. In the lesson on matrix operations the whole combination becomes a single product, `A @ x`.'
            ]
          },
          { t: 'p', text: 'One special family of combinations is worth meeting early. If the weights add up to 1, as in (1 − t)p + tq, the result is a point on the line through P and Q. Rewriting it as p + t(q − p) shows why: start at P and move a fraction t of the way along the arrow from P to Q. Animation and game software uses exactly this to slide an object smoothly from one position to another.' },
          {
            t: 'code',
            title: 'Sliding from P to Q',
            code: `import numpy as np
from bedrock import plot, scatter, show

p = np.array([1.0, 2.0])
q = np.array([5.0, 4.0])
for t in [0, 0.25, 0.5, 0.75, 1]:
    r = (1 - t) * p + t * q
    print(f't = {t:<4}  point = ({r[0]:.2f}, {r[1]:.2f})')

ts = np.linspace(-0.5, 1.5, 41)
pts = np.array([(1 - t) * p + t * q for t in ts])
plot(pts[:, 0], pts[:, 1], label='(1 - t)p + tq')
scatter([p[0], q[0]], [p[1], q[1]], label='P and Q')
show(title='Combinations of two points', xlabel='x', ylabel='y')`,
            output: `t = 0     point = (1.00, 2.00)
t = 0.25  point = (2.00, 2.50)
t = 0.5   point = (3.00, 3.00)
t = 0.75  point = (4.00, 3.50)
t = 1     point = (5.00, 4.00)`,
            explain: [
              '(1 − t)p + tq is a linear combination of p and q whose weights add up to 1. At t = 0 it is P, at t = 1 it is Q, and t = 0.5 gives the midpoint (3, 3).',
              'Equal steps in t give equal steps along the segment: each quarter moves by ¼(q − p) = (1, 0.5).',
              'Values of t outside 0 to 1 carry on beyond P and Q, so the plot traces the whole line. Lines written as a point plus t times a direction are the subject of the lesson on span.'
            ]
          },
          { t: 'check', q: 'What is the vector from P(1, 4) to Q(−2, 6)? And what does Python print for [1, 2] + [3, 4], compared with np.array([1, 2]) + np.array([3, 4])?', a: 'q − p = (−2 − 1, 6 − 4) = (−3, 2). The lists are joined end to end, giving [1, 2, 3, 4]; the arrays are added as vectors, giving [4 6].' },
          { t: 'note', text: 'Three common slips. First, only vectors of the same size can be added: (1, 2) + (1, 2, 3) means nothing. Second, NumPy quietly allows things that are not vector algebra: `np.array([1, 2, 3]) + 5` adds 5 to every component. This is called **broadcasting**; it is handy in code, but it is not an operation on vectors in maths. Third, a point is a position, while a vector such as q − p is a step between positions. We name a point by its position vector, the arrow from the origin, which is why the two look alike.' },
          { t: 'p', text: 'To sum up: vectors are lists of numbers that we add and scale component by component, and linear combinations are the basic way to build new vectors from old ones. Finding the weights of a combination means solving simultaneous equations. The next lesson adds geometry: lengths, angles and right angles all come from one new operation, the dot product.' }
        ],
        practice: [
          { q: 'Let u = (1, −2) and v = (3, 4). Find u + v and 2u − v. Then find the number c for which u + cv has first component 0, and give that vector.', a: 'u + v = (4, 2) and 2u − v = (2 − 3, −4 − 4) = (−1, −8). The first component of u + cv is 1 + 3c, which is 0 when c = −1/3. Then u + cv = (1 − 1, −2 − 4/3) = (0, −10/3).' },
          { q: 'A(2, 1, 0) and B(4, −1, 3) are points in space. Find the vector from A to B, the midpoint of AB, and the point one third of the way from A to B.', a: 'b − a = (2, −2, 3). Midpoint: a + ½(b − a) = (3, 0, 1.5). One third of the way: a + ⅓(b − a) = (2 + 2/3, 1 − 2/3, 0 + 1) = (8/3, 1/3, 1).' },
          { q: 'Write (1, 8) as a linear combination of (1, 2) and (−1, 1).', a: 'Solve x(1, 2) + y(−1, 1) = (1, 8): x − y = 1 and 2x + y = 8. Adding the equations gives 3x = 9, so x = 3 and y = 2. Check: 3(1, 2) + 2(−1, 1) = (3 − 2, 6 + 2) = (1, 8) ✓' },
          { q: 'Find the vector x in R² with 2x + (1, −3) = (5, 1).', a: 'The rules of vector arithmetic let us solve as with numbers: 2x = (5, 1) − (1, −3) = (4, 4), so x = ½(4, 4) = (2, 2). Check: (4, 4) + (1, −3) = (5, 1) ✓' }
        ],
        exercises: [
          {
            task: 'Let u = (2, −1, 3), v = (1, 4, −2) and w = (0, 1, 1). Use NumPy arrays to compute r = 2u − v + 3w and print it on one line as `2u - v + 3w = [x, y, z]`, with the three whole-number components inside the brackets (`.tolist()` turns an array into a plain list, which prints with commas).',
            starter: `import numpy as np

u = np.array([2, -1, 3])
v = np.array([1, 4, -2])
w = np.array([0, 1, 1])
r = u  # replace with the linear combination 2u - v + 3w
print('2u - v + 3w =', r.tolist())`,
            hint: 'With arrays, `2 * u` scales every component and `-` and `+` work component by component, so the maths can be typed almost exactly as written.',
            solution: `import numpy as np

u = np.array([2, -1, 3])
v = np.array([1, 4, -2])
w = np.array([0, 1, 1])
r = 2 * u - v + 3 * w
print('2u - v + 3w =', r.tolist())`,
            output: `2u - v + 3w = [3, -3, 11]`
          },
          {
            task: 'The centroid of a triangle (its balance point) has position vector g = (a + b + c) ÷ 3, the average of its corners. For A(1, 2, 0), B(5, −1, 3) and C(0, 5, 6), compute g with NumPy and print it as `centroid = (x, y, z)` with each component to 2 decimal places.',
            starter: `import numpy as np

a = np.array([1, 2, 0])
b = np.array([5, -1, 3])
c = np.array([0, 5, 6])
g = a  # replace with the centroid
print(f'centroid = ({g[0]:.2f}, {g[1]:.2f}, {g[2]:.2f})')`,
            hint: 'Add the three arrays, then divide by 3. Dividing an array by a number divides every component.',
            solution: `import numpy as np

a = np.array([1, 2, 0])
b = np.array([5, -1, 3])
c = np.array([0, 5, 6])
g = (a + b + c) / 3
print(f'centroid = ({g[0]:.2f}, {g[1]:.2f}, {g[2]:.2f})')`,
            output: `centroid = (2.00, 2.00, 3.00)`
          },
          {
            task: 'Without NumPy, write a function `combo(weights, vectors)` that returns the linear combination as a list. Use it for the workshop (chair = (4, 2, 12), table = (4, 1, 8), stool = (3, 1, 6), as (legs, panels, screws)) to find the parts for 3 chairs, 6 tables and 10 stools, and print `legs: L, panels: P, screws: S` with the three totals.',
            starter: `def combo(weights, vectors):
    total = [0] * len(vectors[0])
    # add weight times vector for each pair
    return total

chair, table, stool = [4, 2, 12], [4, 1, 8], [3, 1, 6]
r = combo([3, 6, 10], [chair, table, stool])
print(f'legs: {r[0]}, panels: {r[1]}, screws: {r[2]}')`,
            hint: 'Loop over `zip(weights, vectors)`. Inside, loop over the components with an index i and add c * v[i] to total[i].',
            solution: `def combo(weights, vectors):
    total = [0] * len(vectors[0])
    for c, v in zip(weights, vectors):
        for i in range(len(v)):
            total[i] += c * v[i]
    return total

chair, table, stool = [4, 2, 12], [4, 1, 8], [3, 1, 6]
r = combo([3, 6, 10], [chair, table, stool])
print(f'legs: {r[0]}, panels: {r[1]}, screws: {r[2]}')`,
            output: `legs: 66, panels: 22, screws: 144`
          }
        ]
      },
      {
        id: 'la-dot-product',
        title: 'Dot product, length and angle',
        summary: 'Compute dot products, lengths and angles, test for right angles, project one vector onto another, prove Cauchy–Schwarz and use the cross product in R³.',
        blocks: [
          { t: 'p', text: 'The first lesson gave vectors an algebra: adding and scaling. It said nothing about **geometry**: how long a vector is, or the angle between two of them. One new operation supplies both, the **dot product**. You may have met it in the Learn topic **Dot and cross product**; here we build it up in Rⁿ, with proofs.' },
          { t: 'p', text: 'Start with length. The vector (3, 4) is the hypotenuse of a right-angled triangle with sides 3 and 4, so by **Pythagoras’ theorem** its length is √(3² + 4²) = 5. In R³ use Pythagoras twice: (a, b, c) runs √(a² + b²) across the floor and then c upwards, so its length is √(a² + b² + c²). In Rⁿ there is no triangle to draw, so the same formula becomes the definition. Notice its shape: a square root of a sum of products of matching components.' },
          { t: 'box', kind: 'definition', title: 'Dot product and length', text: [
            'The **dot product** of u and v in Rⁿ is the number u·v = u₁v₁ + u₂v₂ + … + uₙvₙ: multiply matching components and add.',
            'The **length** (or norm) of v is ‖v‖ = √(v·v) = √(v₁² + … + vₙ²).',
            'A **unit vector** has length 1. Any non-zero v can be scaled to the unit vector v ÷ ‖v‖, which points the same way; this is called normalising v.',
            'The **distance** between the points with position vectors u and v is ‖u − v‖.'
          ] },
          { t: 'p', text: 'The dot product of two vectors is a **number**, not a vector, which is why it is also called the **scalar product**. It obeys rules that make algebra with it easy: u·v = v·u; u·(v + w) = u·v + u·w; (cu)·v = c(u·v); and v·v ≥ 0, with v·v = 0 only when v = 0. Each follows from the definition in one line, because it holds term by term in the sum.' },
          { t: 'example', title: 'Lengths, a unit vector and a distance', question: 'Let u = (1, 2, 2) and v = (3, 0, 4). Find u·v, ‖u‖ and ‖v‖, the unit vector in the direction of v, and the distance between the points u and v.', steps: [
            'u·v = 1×3 + 2×0 + 2×4 = 3 + 0 + 8 = 11.',
            '‖u‖ = √(1 + 4 + 4) = √9 = 3 and ‖v‖ = √(9 + 0 + 16) = √25 = 5.',
            'Unit vector: v ÷ ‖v‖ = (3, 0, 4) ÷ 5 = (0.6, 0, 0.8). Check: 0.36 + 0 + 0.64 = 1 ✓',
            'Distance: u − v = (−2, 2, −2), so ‖u − v‖ = √(4 + 4 + 4) = √12 = 2√3 ≈ 3.464.'
          ], answer: 'u·v = 11, ‖u‖ = 3, ‖v‖ = 5, the unit vector is (0.6, 0, 0.8) and the distance is 2√3 ≈ 3.464.' },
          { t: 'p', text: 'Now the angle. Put u and v tail to tail, with angle θ between them. The third side of the triangle they make is u − v. The **cosine rule** says ‖u − v‖² = ‖u‖² + ‖v‖² − 2‖u‖‖v‖cos θ. Expand the left side with the dot product rules instead: ‖u − v‖² = (u − v)·(u − v) = u·u − 2u·v + v·v = ‖u‖² − 2u·v + ‖v‖². The two expressions are equal; cancel ‖u‖² and ‖v‖² from both and divide by −2.' },
          { t: 'box', kind: 'theorem', title: 'The angle formula', text: [
            'For non-zero u and v, u·v = ‖u‖ ‖v‖ cos θ, where θ, between 0° and 180°, is the angle between them. So cos θ = u·v ÷ (‖u‖ ‖v‖).',
            'If u·v > 0 the angle is acute; if u·v < 0 it is obtuse; if u·v = 0 it is a right angle.',
            'u and v are **orthogonal** (perpendicular) when u·v = 0. The zero vector counts as orthogonal to every vector.'
          ] },
          { t: 'visual', v: { kind: 'vectors', a: [4, 1], b: [1, 3], angle: true } },
          { t: 'example', title: 'An angle, and a right angle without any angles', question: 'Find the angle θ between a = (4, 1) and b = (1, 3), as drawn. Then show that the triangle with corners P(1, 1), Q(4, 2) and R(0, 4) has a right angle, and say where.', steps: [
            'a·b = 4×1 + 1×3 = 7, ‖a‖ = √17 and ‖b‖ = √10.',
            'cos θ = 7 ÷ (√17 × √10) = 7 ÷ √170 ≈ 0.5369, so θ ≈ 57.53°.',
            'For the triangle, take the two sides leaving P: q − p = (3, 1) and r − p = (−1, 3).',
            'Their dot product is 3×(−1) + 1×3 = 0, so the two sides from P are perpendicular.',
            'No square roots or angles were needed: a zero dot product settles it.'
          ], answer: 'θ ≈ 57.53°, and the triangle PQR has its right angle at P.' },
          { t: 'p', text: 'In R² and R³ the angle is something we can see. In Rⁿ we **define** the angle by cos θ = u·v ÷ (‖u‖‖v‖), which only makes sense if the right side lies between −1 and 1. It always does, and the proof is a lovely use of quadratics. If v = 0 both sides of the inequality below are 0, so take v ≠ 0. For any number t, the squared length ‖u + tv‖² cannot be negative. Expanding, ‖u + tv‖² = ‖v‖²t² + 2(u·v)t + ‖u‖², a quadratic in t that never goes below zero. Such a quadratic has at most one root, so its discriminant b² − 4ac is at most 0: 4(u·v)² − 4‖u‖²‖v‖² ≤ 0. Rearranging gives the theorem.' },
          { t: 'box', kind: 'theorem', title: 'Cauchy–Schwarz and the triangle inequality', text: [
            '**Cauchy–Schwarz**: |u·v| ≤ ‖u‖ ‖v‖ for all u and v in Rⁿ, with equality exactly when one vector is a multiple of the other.',
            '**Triangle inequality**: ‖u + v‖ ≤ ‖u‖ + ‖v‖. One side of a triangle is never longer than the other two together.',
            'The second follows from the first: ‖u + v‖² = ‖u‖² + 2u·v + ‖v‖² ≤ ‖u‖² + 2‖u‖‖v‖ + ‖v‖² = (‖u‖ + ‖v‖)².'
          ] },
          {
            t: 'code',
            title: 'Dot products from scratch, and Cauchy–Schwarz tested',
            code: `import math
import numpy as np

def dot(u, v):
    return sum(ui * vi for ui, vi in zip(u, v))

def norm(v):
    return math.sqrt(dot(v, v))

u, v = [1, 2, 2], [3, 0, 4]
cos_t = dot(u, v) / (norm(u) * norm(v))
print(f'u.v = {dot(u, v)}, |u| = {norm(u):.1f}, |v| = {norm(v):.1f}')
print(f'angle = {math.degrees(math.acos(cos_t)):.2f} degrees')
print(f'numpy: u @ v = {np.array(u) @ np.array(v)}, '
      f'|v| = {np.linalg.norm(v):.1f}')

rng = np.random.default_rng(1)
ok = True
for trial in range(1000):
    a = rng.normal(size=5)
    b = rng.normal(size=5)
    ratio = abs(a @ b) / (np.linalg.norm(a) * np.linalg.norm(b))
    ok = ok and ratio <= 1
print('1000 random pairs in R^5, every ratio at most 1:', bool(ok))`,
            output: `u.v = 11, |u| = 3.0, |v| = 5.0
angle = 42.83 degrees
numpy: u @ v = 11, |v| = 5.0
1000 random pairs in R^5, every ratio at most 1: True`,
            explain: [
              '`dot` multiplies matching components and adds, word for word the definition, and `norm` is √(v·v). NumPy’s versions are the `@` operator (or `np.dot`) and `np.linalg.norm`.',
              'The angle comes from cos θ = 11 ÷ (3 × 5), then `math.acos`, which answers in radians, and `math.degrees`.',
              'The loop tries 1000 random pairs of vectors in R⁵. Cauchy–Schwarz promises |a·b| ÷ (‖a‖‖b‖) never exceeds 1, so every pair has a genuine angle.'
            ]
          },
          { t: 'p', text: 'The dot product also splits a vector into two parts: one along a chosen direction and one perpendicular to it. Picture the shadow that u casts on the line through v when light falls at right angles onto the line. The shadow is some multiple cv. The leftover part u − cv sticks straight out from the line, so it is perpendicular to v: (u − cv)·v = 0. That says u·v − c(v·v) = 0, so c = u·v ÷ v·v.' },
          { t: 'box', kind: 'definition', title: 'Projection onto a vector', text: [
            'The **projection** of u onto a non-zero vector v is proj_v u = (u·v ÷ v·v) v.',
            'Then u = proj_v u + (u − proj_v u): the first part is parallel to v and the second is orthogonal to v.',
            'The signed length u·v ÷ ‖v‖ is the **component** of u in the direction of v. When v is a unit vector the projection is simply (u·v)v.'
          ] },
          { t: 'example', title: 'Projection and the distance to a line', question: 'Project u = (3, 4) onto v = (2, 1). Use the result to find the distance from the point (3, 4) to the line through the origin in the direction (2, 1).', steps: [
            'u·v = 6 + 4 = 10 and v·v = 4 + 1 = 5, so c = 10 ÷ 5 = 2.',
            'The projection is p = 2(2, 1) = (4, 2).',
            'The perpendicular part is u − p = (3 − 4, 4 − 2) = (−1, 2).',
            'Check that it really is perpendicular: (−1, 2)·(2, 1) = −2 + 2 = 0 ✓',
            'The closest point of the line to (3, 4) is the foot of the perpendicular, (4, 2), so the distance is ‖(−1, 2)‖ = √5 ≈ 2.236.'
          ], answer: 'The projection is (4, 2), the perpendicular part is (−1, 2), and the distance is √5 ≈ 2.236.' },
          { t: 'example', title: 'A crate on a ramp', question: 'A 2 kg crate rests on a ramp that drops 3 m for every 4 m across, so the downhill direction is d = (4, −3). Gravity pulls with force F = (0, −19.6) newtons (taking g = 9.8 m/s²). How much of the force acts along the ramp?', steps: [
            'Normalise the direction: ‖d‖ = √(16 + 9) = 5, so the unit vector is (0.8, −0.6).',
            'The component of F along the ramp is F·(0.8, −0.6) = 0 × 0.8 + (−19.6) × (−0.6) = 11.76 N.',
            'Check with trigonometry: the ramp’s angle θ has sin θ = 3/5, and mg sin θ = 2 × 9.8 × 0.6 = 11.76 N ✓',
            'The rest of the force, F − 11.76 × (0.8, −0.6) = (−9.408, −12.544), presses the crate into the ramp. Its length is 15.68 N, which is mg cos θ = 19.6 × 0.8.'
          ], answer: '11.76 N acts down the ramp, and the remaining 15.68 N presses into it.' },
          { t: 'p', text: 'The same idea runs through physics: the **work** done by a constant force F along a displacement d is F·d, so only the part of the force along the motion does any work.' },
          {
            t: 'code',
            title: 'Projection, drawn',
            code: `import numpy as np
from bedrock import plot, show

def proj(u, v):
    return (u @ v) / (v @ v) * v

u = np.array([3.0, 4.0])
v = np.array([2.0, 1.0])
p = proj(u, v)
r = u - p
print(f'projection    p = ({p[0]:.2f}, {p[1]:.2f})')
print(f'perpendicular r = ({r[0]:.2f}, {r[1]:.2f})')
print(f'r.v = {r @ v + 0.0:.2f}, distance = {np.linalg.norm(r):.4f}')

t = np.linspace(-0.5, 2.5, 31)
plot(t * v[0], t * v[1], label='line through v')
plot([0, u[0]], [0, u[1]], label='u')
plot([0, p[0]], [0, p[1]], label='projection p')
plot([p[0], u[0]], [p[1], u[1]], label='r = u - p')
show(title='Projecting u onto v', xlabel='x', ylabel='y')`,
            output: `projection    p = (4.00, 2.00)
perpendicular r = (-1.00, 2.00)
r.v = 0.00, distance = 2.2361`,
            explain: [
              '`proj` is the formula (u·v ÷ v·v)v. With arrays, `u @ v` is the dot product, so the code reads like the maths.',
              'r = u − p is perpendicular to v, so r·v prints as 0, and ‖r‖ = √5 ≈ 2.2361 is the distance from the point (3, 4) to the line.',
              'In the picture the segment from p to u meets the line at a right angle. The foot of the perpendicular is always the closest point of a line.'
            ]
          },
          { t: 'p', text: 'R³ has a second product of its own. Given u and v we often want a vector perpendicular to both: the normal to a flat surface in a graphics scene, say, or the axis of a turning force. Solving n·u = 0 and n·v = 0 for n gives, up to a multiple, the formula in the box. You can confirm it works by expanding u·(u × v): its six terms cancel in pairs.' },
          { t: 'box', kind: 'definition', title: 'The cross product (R³ only)', text: [
            'u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁).',
            'u × v is orthogonal to both u and v. Its direction follows the **right-hand rule**: curl your fingers from u towards v and your thumb points along u × v.',
            '‖u × v‖ = ‖u‖ ‖v‖ sin θ, the area of the parallelogram with sides u and v; half of it is the area of the triangle.',
            'v × u = −(u × v), so order matters, and parallel vectors (including u and itself) have cross product 0.'
          ] },
          { t: 'example', title: 'A cross product and an area', question: 'Find u × v for u = (1, 2, 3) and v = (4, 5, 6), check that it is perpendicular to both, and find the area of the triangle with sides u and v.', steps: [
            'First component: u₂v₃ − u₃v₂ = 2×6 − 3×5 = 12 − 15 = −3.',
            'Second: u₃v₁ − u₁v₃ = 3×4 − 1×6 = 12 − 6 = 6.',
            'Third: u₁v₂ − u₂v₁ = 1×5 − 2×4 = 5 − 8 = −3. So u × v = (−3, 6, −3).',
            'Checks: (−3, 6, −3)·(1, 2, 3) = −3 + 12 − 9 = 0 ✓ and (−3, 6, −3)·(4, 5, 6) = −12 + 30 − 18 = 0 ✓',
            'The parallelogram has area ‖u × v‖ = √(9 + 36 + 9) = √54 ≈ 7.348, so the triangle has area ≈ 3.674.'
          ], answer: 'u × v = (−3, 6, −3), and the triangle’s area is √54 ÷ 2 ≈ 3.674.' },
          {
            t: 'code',
            title: 'The cross product from scratch, checked',
            code: `import math
import numpy as np

def cross(u, v):
    return [u[1] * v[2] - u[2] * v[1],
            u[2] * v[0] - u[0] * v[2],
            u[0] * v[1] - u[1] * v[0]]

u, v = [1, 2, 3], [4, 5, 6]
n = cross(u, v)
print('from scratch:', n, ' numpy:', np.cross(u, v).tolist())
print('n.u =', np.dot(n, u), ' n.v =', np.dot(n, v))
print('v x u =', cross(v, u))

nu, nv = np.linalg.norm(u), np.linalg.norm(v)
theta = math.acos(np.dot(u, v) / (nu * nv))
print(f'|u x v|            = {np.linalg.norm(n):.4f}')
print(f'|u| |v| sin(theta) = {nu * nv * math.sin(theta):.4f}')`,
            output: `from scratch: [-3, 6, -3]  numpy: [-3, 6, -3]
n.u = 0  n.v = 0
v x u = [3, -6, 3]
|u x v|            = 7.3485
|u| |v| sin(theta) = 7.3485`,
            explain: [
              'Python indexes from 0, so `u[1] * v[2] - u[2] * v[1]` is u₂v₃ − u₃v₂, the first component. `np.cross` gives the same vector.',
              'Both dot products are 0, so n is perpendicular to u and to v, and swapping the order flips every sign: v × u = −(u × v).',
              'The last two lines confirm ‖u × v‖ = ‖u‖‖v‖ sin θ: both are √54 ≈ 7.3485, the area of the parallelogram.'
            ]
          },
          { t: 'check', q: 'Which of (1, 2, −1), (2, 0, 1) and (−1, 1, 0) are orthogonal to (2, 1, 4)? And is the angle between (1, 0) and (−3, 1) acute or obtuse?', a: '(1, 2, −1)·(2, 1, 4) = 2 + 2 − 4 = 0, so that one is orthogonal. (2, 0, 1) gives 4 + 0 + 4 = 8 and (−1, 1, 0) gives −2 + 1 + 0 = −1, so they are not. (1, 0)·(−3, 1) = −3 < 0, so the angle is obtuse.' },
          { t: 'note', text: 'Pitfalls. The dot product gives a number; the cross product gives a vector and exists only in R³. A zero dot product does not mean either vector is zero, only that they are perpendicular. You cannot divide by a vector: from u·v = u·w you may not cancel u, because any w that differs from v by something perpendicular to u also works. In code, rounding means you should test |u·v| < 1e−9 rather than u·v == 0, and a cosine that comes out as 1.0000000002 will crash `math.acos`, so clip it into [−1, 1] first.' },
          { t: 'p', text: 'Orthogonality keeps coming back in this course. Projection onto a line grows into projection onto a plane or a bigger subspace, the engine of **least squares** and the Gram–Schmidt process in the third part, and perpendicular eigenvectors are what make symmetric matrices so well behaved. Next, the lesson on span uses lines, planes and normal vectors to ask which vectors a set of vectors can reach.' }
        ],
        practice: [
          { q: 'For u = (2, −1, 2) and v = (1, 1, 0), find ‖u‖, ‖v‖, u·v, the angle between u and v, and the unit vector in the direction of u.', a: '‖u‖ = √(4 + 1 + 4) = 3, ‖v‖ = √2 and u·v = 2 − 1 + 0 = 1. cos θ = 1 ÷ (3√2) ≈ 0.2357, so θ ≈ 76.37°. The unit vector is u ÷ 3 = (2/3, −1/3, 2/3).' },
          { q: 'Find the value of k for which (k, 2, −1) and (3, k, 4) are orthogonal.', a: 'Their dot product is 3k + 2k − 4 = 5k − 4. Setting it to 0 gives k = 4/5 = 0.8. Check: (0.8, 2, −1)·(3, 0.8, 4) = 2.4 + 1.6 − 4 = 0 ✓' },
          { q: 'Project u = (1, 2, 3) onto v = (1, 1, 1). Split u into a part along v and a part perpendicular to v, and find the distance from the point (1, 2, 3) to the line through the origin in the direction (1, 1, 1).', a: 'u·v = 6 and v·v = 3, so the projection is 2(1, 1, 1) = (2, 2, 2). The perpendicular part is (1, 2, 3) − (2, 2, 2) = (−1, 0, 1), and indeed (−1, 0, 1)·(1, 1, 1) = 0. The distance is ‖(−1, 0, 1)‖ = √2 ≈ 1.414.' },
          { q: 'Find the area of the triangle with corners A(0, 0, 0), B(1, 2, 0) and C(3, 0, 1).', a: 'The sides from A are AB = (1, 2, 0) and AC = (3, 0, 1). AB × AC = (2×1 − 0×0, 0×3 − 1×1, 1×0 − 2×3) = (2, −1, −6). Its length is √(4 + 1 + 36) = √41 ≈ 6.403, so the triangle’s area is √41 ÷ 2 ≈ 3.202.' }
        ],
        exercises: [
          {
            task: 'Find the angle between u = (1, 2, 2) and v = (2, −1, 2) in degrees with NumPy (`@` for the dot product and `np.linalg.norm` for lengths). Print it as `angle = A degrees` with A to 2 decimal places.',
            starter: `import math
import numpy as np

u = np.array([1, 2, 2])
v = np.array([2, -1, 2])
cos_t = 0.0  # replace with u.v / (|u| |v|)
angle = math.degrees(math.acos(cos_t))
print(f'angle = {angle:.2f} degrees')`,
            hint: 'u·v = 2 − 2 + 4 = 4 and both lengths are 3, so cos θ should be 4/9.',
            solution: `import math
import numpy as np

u = np.array([1, 2, 2])
v = np.array([2, -1, 2])
cos_t = (u @ v) / (np.linalg.norm(u) * np.linalg.norm(v))
angle = math.degrees(math.acos(cos_t))
print(f'angle = {angle:.2f} degrees')`,
            output: `angle = 63.61 degrees`
          },
          {
            task: 'Write a function `proj(u, v)` that returns the projection (u·v ÷ v·v)v of one NumPy array onto another. For u = (1, 2, 3) and v = (1, 1, 1), print the projection p and the perpendicular part r = u − p on two lines as `p = (a, b, c)` and `r = (a, b, c)`, each component to 2 decimal places.',
            starter: `import numpy as np

def proj(u, v):
    return v  # replace with the projection formula

u = np.array([1.0, 2.0, 3.0])
v = np.array([1.0, 1.0, 1.0])
p = proj(u, v)
r = u - p
print(f'p = ({p[0]:.2f}, {p[1]:.2f}, {p[2]:.2f})')
print(f'r = ({r[0]:.2f}, {r[1]:.2f}, {r[2]:.2f})')`,
            hint: 'The scalar is `(u @ v) / (v @ v)`; multiply v by it. You should find p = (2, 2, 2).',
            solution: `import numpy as np

def proj(u, v):
    return (u @ v) / (v @ v) * v

u = np.array([1.0, 2.0, 3.0])
v = np.array([1.0, 1.0, 1.0])
p = proj(u, v)
r = u - p
print(f'p = ({p[0]:.2f}, {p[1]:.2f}, {p[2]:.2f})')
print(f'r = ({r[0]:.2f}, {r[1]:.2f}, {r[2]:.2f})')`,
            output: `p = (2.00, 2.00, 2.00)
r = (-1.00, 0.00, 1.00)`
          },
          {
            task: 'Find the area of the triangle with corners A(1, 0, 2), B(3, 1, 2) and C(2, 3, 5): form the sides AB and AC, take their cross product with `np.cross`, and halve its length. Print `area = X` with X to 4 decimal places.',
            starter: `import numpy as np

a = np.array([1, 0, 2])
b = np.array([3, 1, 2])
c = np.array([2, 3, 5])
area = 0.0  # replace: half the length of AB x AC
print(f'area = {area:.4f}')`,
            hint: 'AB is `b - a` and AC is `c - a`. The cross product should be (3, −6, 5).',
            solution: `import numpy as np

a = np.array([1, 0, 2])
b = np.array([3, 1, 2])
c = np.array([2, 3, 5])
n = np.cross(b - a, c - a)
area = np.linalg.norm(n) / 2
print(f'area = {area:.4f}')`,
            output: `area = 4.1833`
          }
        ]
      },
      {
        id: 'la-span',
        title: 'Span, lines and planes',
        summary: 'Describe all the linear combinations of a set of vectors, write lines and planes in vector form, test whether a vector lies in a span, and take a first look at linear independence.',
        blocks: [
          { t: 'p', text: 'The first lesson ended with a question: given some vectors, which vectors can you make from them? The set of everything you can make has a name, the **span**, and it is one of the central ideas of linear algebra. It decides whether a system of equations has a solution, how many numbers are really needed to describe a set of data, and what shape the solutions of a problem form.' },
          { t: 'box', kind: 'definition', title: 'Span', text: [
            'The **span** of v₁, …, vₖ in Rⁿ, written span{v₁, …, vₖ}, is the set of all their linear combinations c₁v₁ + … + cₖvₖ, with the weights ranging over all real numbers, negative and fractional included.',
            'A span always contains the zero vector (take every weight 0), and it is **closed**: sums and scalar multiples of vectors in the span stay in the span.',
            'We say v₁, …, vₖ **span** a set S when their span is all of S. For example, (1, 0) and (0, 1) span R², since (x, y) = x(1, 0) + y(0, 1).'
          ] },
          { t: 'p', text: 'Start small. The span of one non-zero vector v is the set of all multiples tv: a **line through the origin** in the direction of v. Add a second vector w. If w points in a new direction, the combinations sv + tw sweep out a **plane through the origin**; in R² that plane is everything. If instead w is parallel to v, it adds nothing new and the span is still the line. In R³, three vectors that do not lie in a common plane span the whole space. The span of the zero vector alone is just the single point 0.' },
          { t: 'p', text: 'Why must a span pass through the origin? Because 0 is always a combination. A line such as y = ½x + 2.5 misses the origin, so it is not a span. It is a span **shifted** by a point: every point on it is a fixed point p plus a multiple of a direction d. The chart shows the span of d = (2, 1) and the parallel line through P(1, 3).' },
          { t: 'chart', chart: {
            title: 'A span and a shifted copy',
            xlabel: 'x',
            ylabel: 'y',
            series: [
              { kind: 'line', x: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], y: [-2.5, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5], label: 'span{d}: t(2, 1)' },
              { kind: 'line', x: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], y: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5], label: 'p + td: (1, 3) + t(2, 1)', dashed: true }
            ],
            marks: [{ x: 0, y: 0, label: 'O' }, { x: 2, y: 1, label: 'd' }, { x: 1, y: 3, label: 'P' }]
          } },
          { t: 'box', kind: 'definition', title: 'Lines and planes in vector form', text: [
            'A **line** through the point p with direction d ≠ 0 is r = p + td, where t runs through all real numbers. Written out component by component these are the **parametric equations** of the line.',
            'A **plane** through p containing the non-parallel directions u and v is r = p + su + tv, with s and t free.',
            'In R³ a plane also has a **normal form**: if n is perpendicular to the plane then n·(r − p) = 0, which expands to a single equation ax + by + cz = d. A convenient normal is n = u × v.',
            'The line or plane is a span exactly when it passes through the origin.'
          ] },
          { t: 'p', text: 'In R² you already know lines as y = mx + c (see **Linear graphs**). The vector form r = p + td is better in two ways. It works in any number of dimensions, where a line has no single equation. And it describes motion: if t is time, then p + td is where an object that starts at p and moves with constant velocity d will be. To turn the vector form of a line in R² back into one equation, eliminate t between x = p₁ + td₁ and y = p₂ + td₂.' },
          { t: 'example', title: 'A line through two points', question: 'Find a vector equation of the line through A(1, 2, 3) and B(4, 0, 5). Do C(7, −2, 7) and D(10, −4, 8) lie on it?', steps: [
            'A direction is the step from A to B: d = b − a = (3, −2, 2). So r = (1, 2, 3) + t(3, −2, 2).',
            'In components: x = 1 + 3t, y = 2 − 2t, z = 3 + 2t.',
            'For C, the x equation gives 7 = 1 + 3t, so t = 2. Then y = 2 − 4 = −2 ✓ and z = 3 + 4 = 7 ✓, so C is on the line, at t = 2.',
            'For D, x = 10 gives t = 3. Then y = 2 − 6 = −4 ✓, but z = 3 + 6 = 9, not 8. One failed component is enough: D is not on the line.'
          ], answer: 'r = (1, 2, 3) + t(3, −2, 2). C lies on the line (t = 2); D does not.' },
          { t: 'example', title: 'A plane, two ways', question: 'Find the vector form and the normal form of the plane through P(1, 0, 2) containing the directions u = (1, 2, 0) and v = (0, 1, 1).', steps: [
            'Vector form: r = (1, 0, 2) + s(1, 2, 0) + t(0, 1, 1).',
            'A normal: n = u × v = (2×1 − 0×1, 0×0 − 1×1, 1×1 − 2×0) = (2, −1, 1).',
            'Normal form: (2, −1, 1)·((x, y, z) − (1, 0, 2)) = 0, so 2(x − 1) − y + (z − 2) = 0, which tidies to 2x − y + z = 4.',
            'Check three points of the plane. P: 2 − 0 + 2 = 4 ✓. P + u = (2, 2, 2): 4 − 2 + 2 = 4 ✓. P + v = (1, 1, 3): 2 − 1 + 3 = 4 ✓'
          ], answer: 'r = (1, 0, 2) + s(1, 2, 0) + t(0, 1, 1), or equivalently 2x − y + z = 4.' },
          { t: 'p', text: 'Is a given vector b in a span? By definition, b is in span{v₁, …, vₖ} exactly when c₁v₁ + … + cₖvₖ = b has a solution, so the question is once again a linear system. With two vectors in R³ there are three equations and only two unknowns, so usually there is no solution: a plane is a thin slice of space. Solve two of the equations and test the third. For a plane through the origin there is a quicker test with the normal: b is in span{u, v} exactly when b·(u × v) = 0.' },
          { t: 'example', title: 'In the span or not?', question: 'Let u = (1, 2, 0) and v = (0, 1, 1). Is b = (3, 5, 1) in span{u, v}? Is b′ = (3, 5, −1)?', steps: [
            'We need c₁(1, 2, 0) + c₂(0, 1, 1) = b, that is c₁ = b₁, 2c₁ + c₂ = b₂ and c₂ = b₃.',
            'The first two equations give c₁ = 3 and c₂ = 5 − 6 = −1, for both b and b′.',
            'For b the third equation demands c₂ = 1, contradicting c₂ = −1. So b is not in the span.',
            'For b′ the third equation demands c₂ = −1 ✓, so b′ = 3u − v is in the span.',
            'Normal test: span{u, v} is the plane through the origin with normal (2, −1, 1), that is 2x − y + z = 0. For b: 6 − 5 + 1 = 2 ≠ 0. For b′: 6 − 5 − 1 = 0 ✓'
          ], answer: 'b is not in the span; b′ is, with b′ = 3u − v.' },
          {
            t: 'code',
            title: 'Span membership with a normal vector',
            code: `import numpy as np

u = np.array([1, 2, 0])
v = np.array([0, 1, 1])
n = np.cross(u, v)
print('normal n = u x v =', n.tolist())

for b in [np.array([3, 5, 1]), np.array([3, 5, -1])]:
    inside = abs(b @ n) < 1e-9
    print(f'b = {b.tolist()}: b.n = {b @ n}, in span: {inside}')
    if inside:
        c1 = b[0]
        c2 = b[1] - 2 * c1
        print(f'   weights c1 = {c1}, c2 = {c2}')
        print('   check c1 u + c2 v =', (c1 * u + c2 * v).tolist())`,
            output: `normal n = u x v = [2, -1, 1]
b = [3, 5, 1]: b.n = 2, in span: False
b = [3, 5, -1]: b.n = 0, in span: True
   weights c1 = 3, c2 = -1
   check c1 u + c2 v = [3, 5, -1]`,
            explain: [
              '`np.cross(u, v)` gives the normal (2, −1, 1), so span{u, v} is the plane 2x − y + z = 0 through the origin.',
              'A vector lies in that plane exactly when its dot product with the normal is 0. The test is `abs(...) < 1e-9` rather than `== 0`, a good habit once decimals appear.',
              'For a vector in the span, the weights come from the first two components as in the example: c₁ = b₁ (only u has a first component) and c₂ = b₂ − 2c₁. Rebuilding c₁u + c₂v gives b′ back.'
            ]
          },
          { t: 'p', text: 'A list of vectors can contain passengers. Take w = (2, 5, 1) = 2u + v. Adding w to the list {u, v} does not enlarge the span at all, because anything built with w can be rebuilt from u and v. Vectors with no such redundancy are called **linearly independent**. The clean way to say it uses the zero vector.' },
          { t: 'box', kind: 'definition', title: 'Linear independence', text: [
            'v₁, …, vₖ are **linearly independent** if the only solution of c₁v₁ + … + cₖvₖ = 0 is c₁ = c₂ = … = cₖ = 0.',
            'Otherwise they are **linearly dependent**: some combination with weights not all zero gives 0.',
            'They are dependent exactly when one of them is a linear combination of the others. Why: if c₁v₁ + … + cₖvₖ = 0 with, say, c₁ ≠ 0, divide by c₁ and rearrange to get v₁ = −(c₂ ÷ c₁)v₂ − … − (cₖ ÷ c₁)vₖ. The converse is the same steps backwards.'
          ] },
          { t: 'p', text: 'Some quick consequences. Two vectors are dependent exactly when one is a multiple of the other, that is, when they are parallel. Any list containing the zero vector is dependent: put weight 1 on it and 0 elsewhere. Three vectors in R³ are dependent exactly when they lie in one plane through the origin. That happens exactly when the **scalar triple product** u·(v × w) is 0, because that number is (up to sign) the volume of the box with edges u, v and w, and a flat box has no volume. The same volume returns as a determinant in the next part of the course.' },
          { t: 'p', text: 'One more fact: more than n vectors in Rⁿ are always dependent, so three vectors in the plane can never be independent. The proof comes in the third part of the course, where independence and span combine into the ideas of **basis** and **dimension**.' },
          { t: 'example', title: 'Testing independence', question: 'Are u = (1, 2, 0), v = (0, 1, 1) and w = (2, 5, 1) linearly independent? What is their span?', steps: [
            'Triple product: u × v = (2, −1, 1), and (2, −1, 1)·(2, 5, 1) = 4 − 5 + 1 = 0. The box is flat, so the three vectors are dependent.',
            'To find the dependence, solve c₁u + c₂v = w. The first component gives c₁ = 2, the second 4 + c₂ = 5 so c₂ = 1, and the third, c₂ = 1, agrees ✓',
            'So w = 2u + v, or 2u + v − w = 0: a combination with weights 2, 1 and −1, not all zero.',
            'w adds nothing, so the span of all three is span{u, v}, the plane 2x − y + z = 0. Any two of the three are independent, since no two are parallel.'
          ], answer: 'Dependent, with 2u + v − w = 0; the span is the plane 2x − y + z = 0.' },
          {
            t: 'code',
            title: 'Two vectors: a plane or a line?',
            code: `import numpy as np
from bedrock import scatter, show

weights = np.arange(-2, 2.01, 0.5)
a = np.array([2.0, 1.0])
for b, name in [(np.array([1.0, 2.0]), 'b = (1, 2)'),
                (np.array([-4.0, -2.0]), 'b = (-4, -2)')]:
    pts = [s * a + t * b for s in weights for t in weights]
    xs = [float(p[0]) for p in pts]
    ys = [float(p[1]) for p in pts]
    distinct = len(set(zip(xs, ys)))
    print(f'{name}: {len(pts)} combinations, {distinct} distinct points')
    scatter(xs, ys, label='sa + tb')
    show(title='Combinations of a = (2, 1) and ' + name,
         xlabel='x', ylabel='y')`,
            output: `b = (1, 2): 81 combinations, 81 distinct points
b = (-4, -2): 81 combinations, 25 distinct points`,
            explain: [
              'The double loop builds every combination sa + tb with s and t from −2 to 2 in steps of 0.5: 81 combinations each time.',
              'With b = (1, 2), not parallel to a, all 81 points are different and spread over a slanted grid. Letting s and t take every real value fills the gaps, so span{a, b} is the whole plane.',
              'With b = (−4, −2) = −2a, every combination equals (s − 2t)a, so the 81 combinations land on only 25 distinct points, all on the line y = ½x. Parallel vectors span only a line.'
            ]
          },
          {
            t: 'code',
            title: 'Independence by triple product and by rank',
            code: `import numpy as np

def triple(u, v, w):
    return np.dot(u, np.cross(v, w))

u, v, w = [1, 2, 0], [0, 1, 1], [2, 5, 1]
print('u.(v x w)  =', triple(u, v, w), ' -> dependent')
print('u.(v x e3) =', triple(u, v, [0, 0, 1]), ' -> independent')

M = np.array([u, v, w]).T
print('rank of [u v w]:', np.linalg.matrix_rank(M))

vs = np.array([[1, 0, 2, 1], [0, 1, 1, 1], [1, 1, 3, 2], [2, 1, 0, 0]])
print('rank of four vectors in R^4:', np.linalg.matrix_rank(vs.T))`,
            output: `u.(v x w)  = 0  -> dependent
u.(v x e3) = 1  -> independent
rank of [u v w]: 2
rank of four vectors in R^4: 3`,
            explain: [
              '`triple` computes u·(v × w), the signed volume of the box with edges u, v and w. It is 0 for the dependent trio from the example, and 1 when w is replaced by e₃ = (0, 0, 1).',
              '`np.linalg.matrix_rank` counts how many independent vectors there are among the columns (`.T` turns the rows we typed into columns). A rank of 2 for three vectors means one of them is a passenger.',
              'Rank works in any Rⁿ, where there is no cross product. Among the four vectors in R⁴ the third is the sum of the first two, so the rank is 3. Rank gets its precise definition in the next part of the course.'
            ]
          },
          { t: 'check', q: 'Is span{(1, 2), (−2, −4)} the whole plane? Are (1, 0, 0), (1, 1, 0) and (1, 1, 1) linearly independent?', a: '(−2, −4) = −2(1, 2), so the two vectors are parallel and their span is only the line y = 2x. The three vectors in R³ are independent: in c₁(1, 0, 0) + c₂(1, 1, 0) + c₃(1, 1, 1) = 0 the third component forces c₃ = 0, then the second forces c₂ = 0, and then the first forces c₁ = 0.' },
          { t: 'note', text: 'Pitfalls. A span uses negative and fractional weights too, so span{(1, 0)} is the whole x-axis, not just its positive half. A line or plane that misses the origin is not a span, only a shifted one. Independence belongs to the whole list, not to single vectors: (1, 0), (0, 1) and (1, 1) are pairwise non-parallel, yet together they are dependent, because (1, 1) = (1, 0) + (0, 1). And a vector equation of a line is not unique: any point on the line, with any non-zero multiple of the direction, describes the same line.' },
          { t: 'p', text: 'Where does this show up? In computer graphics every flat face of a 3D model lies in a plane, and its normal n = u × v decides how bright it looks: a face is lit most strongly when its unit normal points straight at the light, a dot product calculation. In the next unit you will see that a matrix–vector product Ax is a linear combination of the columns of A. So the system Ax = b has a solution exactly when b lies in the span of the columns, and the whole of the next part of the course grows from that sentence.' }
        ],
        practice: [
          { q: 'The line through (2, −1) with direction (3, 4) has vector equation r = (2, −1) + t(3, 4). Find its Cartesian equation.', a: 'x = 2 + 3t and y = −1 + 4t. From the first, t = (x − 2) ÷ 3. Substituting, y = −1 + 4(x − 2) ÷ 3, so 3y = −3 + 4x − 8, which gives 4x − 3y = 11. Check: (2, −1) gives 8 + 3 = 11 ✓ and t = 1 gives (5, 3): 20 − 9 = 11 ✓' },
          { q: 'Find an equation ax + by + cz = d of the plane through A(1, 0, 0), B(0, 2, 0) and C(0, 0, 3).', a: 'Two directions in the plane: AB = (−1, 2, 0) and AC = (−1, 0, 3). A normal is AB × AC = (2×3 − 0×0, 0×(−1) − (−1)×3, (−1)×0 − 2×(−1)) = (6, 3, 2). So 6x + 3y + 2z = d, and A gives d = 6: the plane is 6x + 3y + 2z = 6. B gives 6 ✓ and C gives 6 ✓' },
          { q: 'For which values of k are (1, k) and (k, 4) linearly dependent?', a: 'Two vectors in R² are dependent when they are parallel, that is when (k, 4) = m(1, k) for some m. Then m = k and 4 = mk = k², so k = 2 or k = −2. Check: (1, 2) and (2, 4) = 2(1, 2); (1, −2) and (−2, 4) = −2(1, −2).' },
          { q: 'Is (1, 1, 1) in span{(1, 0, 1), (0, 1, 1)}? Is (1, 2, 3)?', a: 'c₁(1, 0, 1) + c₂(0, 1, 1) = (c₁, c₂, c₁ + c₂). For (1, 1, 1) we need c₁ = 1 and c₂ = 1, but then the third component is 2, not 1: not in the span. For (1, 2, 3), c₁ = 1 and c₂ = 2 give third component 3 ✓, so (1, 2, 3) = 1·(1, 0, 1) + 2·(0, 1, 1) is in the span.' }
        ],
        exercises: [
          {
            task: 'A point q lies on the line r = p + td exactly when q − p is parallel to d, which in R³ means (q − p) × d = 0. Write `on_line(p, d, q)` returning True or False (use `np.allclose(..., 0)`, which gives a plain True or False). For the line through A(1, 2, 3) with direction (3, −2, 2), print `C on line: ...` for C(7, −2, 7) and then `D on line: ...` for D(10, −4, 8).',
            starter: `import numpy as np

def on_line(p, d, q):
    return False  # replace: test whether (q - p) x d is zero

p = np.array([1, 2, 3])
d = np.array([3, -2, 2])
print('C on line:', on_line(p, d, np.array([7, -2, 7])))
print('D on line:', on_line(p, d, np.array([10, -4, 8])))`,
            hint: 'Compute `np.cross(q - p, d)` and return `np.allclose(that, 0)`.',
            solution: `import numpy as np

def on_line(p, d, q):
    return np.allclose(np.cross(q - p, d), 0)

p = np.array([1, 2, 3])
d = np.array([3, -2, 2])
print('C on line:', on_line(p, d, np.array([7, -2, 7])))
print('D on line:', on_line(p, d, np.array([10, -4, 8])))`,
            output: `C on line: True
D on line: False`
          },
          {
            task: 'Find an equation of the plane through A(2, 1, 0), B(0, 3, 1) and C(1, 0, 4): take the normal n = (b − a) × (c − a) and d = n·a, so the plane is n·r = d. Print it as `ax + by + cz = d` with the whole numbers you found in place of a, b, c and d (for example `3x + 4y + 5z = 12`).',
            starter: `import numpy as np

a = np.array([2, 1, 0])
b = np.array([0, 3, 1])
c = np.array([1, 0, 4])
n = np.array([0, 0, 0])  # replace with the normal (b - a) x (c - a)
d = 0                    # replace with n . a
print(f'{n[0]}x + {n[1]}y + {n[2]}z = {d}')`,
            hint: '`np.cross(b - a, c - a)` gives the normal, and `n @ a` gives d. Every point r of the plane then satisfies n·r = d.',
            solution: `import numpy as np

a = np.array([2, 1, 0])
b = np.array([0, 3, 1])
c = np.array([1, 0, 4])
n = np.cross(b - a, c - a)
d = n @ a
print(f'{n[0]}x + {n[1]}y + {n[2]}z = {d}')`,
            output: `9x + 7y + 4z = 25`
          },
          {
            task: 'Use the scalar triple product u·(v × w) to test two sets of three vectors in R³: set 1 is (1, 2, 3), (4, 5, 6), (7, 8, 9) and set 2 is (1, 2, 3), (4, 5, 6), (7, 8, 10). For each print `set k: triple product = T, dependent` or `..., independent`, with T as a whole number.',
            starter: `import numpy as np

sets = [([1, 2, 3], [4, 5, 6], [7, 8, 9]),
        ([1, 2, 3], [4, 5, 6], [7, 8, 10])]
for k, (u, v, w) in enumerate(sets, start=1):
    t = 0  # replace with u . (v x w)
    print(f'set {k}: triple product = {t}, ?')`,
            hint: 'Use `np.dot(u, np.cross(v, w))`. The vectors are dependent when the result is 0, which for whole numbers can be tested with `== 0`.',
            solution: `import numpy as np

sets = [([1, 2, 3], [4, 5, 6], [7, 8, 9]),
        ([1, 2, 3], [4, 5, 6], [7, 8, 10])]
for k, (u, v, w) in enumerate(sets, start=1):
    t = int(np.dot(u, np.cross(v, w)))
    word = 'dependent' if t == 0 else 'independent'
    print(f'set {k}: triple product = {t}, {word}')`,
            output: `set 1: triple product = 0, dependent
set 2: triple product = -3, independent`
          }
        ]
      },
    ]
  },
  {
    id: 'la-matrices',
    title: 'Matrices',
    summary: 'Treat a matrix as a table, as a machine that transforms vectors and as an object with its own algebra, with NumPy alongside throughout.',
    lessons: [
      {
        id: 'la-matrix-operations',
        title: 'Matrix operations',
        summary: 'Add and scale matrices, multiply a matrix by a vector as a combination of its columns, multiply matrices and see why the order matters, and use the transpose and the identity.',
        blocks: [
          { t: 'p', text: 'A **matrix** is a rectangular table of numbers. That sounds dull, but matrices are the language of the rest of this course: a matrix can store data, describe a system of equations, or act as a machine that turns one vector into another. This lesson sets up the arithmetic. The next two show what it means geometrically and which rules of algebra it obeys. The Learn topic **Matrices as transformations** gives a short preview.' },
          { t: 'p', text: 'Back to the workshop from the first lesson. Put the parts needed for each item side by side as the columns of a table: column 1 is a chair (4 legs, 2 panels, 12 screws), column 2 a table and column 3 a stool. The rows are the three kinds of part: legs, panels and screws. This table is the 3 × 3 matrix A.' },
          { t: 'matrix', label: 'A =', rows: [['4', '4', '3'], ['2', '1', '1'], ['12', '8', '6']] },
          { t: 'box', kind: 'definition', title: 'Matrices', text: [
            'An **m × n matrix** has m rows and n columns. The entry in row i and column j is written aᵢⱼ: row first, then column. An n × 1 matrix is a column vector.',
            'Two matrices are **equal** when they have the same size and the same entries.',
            'The **sum** A + B of two matrices of the same size adds matching entries, and the **scalar multiple** cA multiplies every entry by c. The **zero matrix** O has every entry 0.',
            'These obey the same rules as vector arithmetic, because an m × n matrix is just a list of mn numbers arranged in a rectangle.'
          ] },
          { t: 'p', text: 'Adding and scaling matrices holds no surprises. The interesting operation is multiplication, and it starts with multiplying a matrix by a vector. Suppose the workshop makes x = (5, 2, 4): 5 chairs, 2 tables and 4 stools. In the first lesson we found the parts as a linear combination of the item vectors: 5 × column 1 + 2 × column 2 + 4 × column 3 = (40, 16, 100). That combination is exactly the definition of Ax. **A times x is the combination of the columns of A, with the entries of x as the weights.**' },
          { t: 'box', kind: 'definition', title: 'The matrix–vector product', text: [
            'If A is m × n with columns a₁, …, aₙ and x is in Rⁿ, then Ax = x₁a₁ + x₂a₂ + … + xₙaₙ, a vector in Rᵐ.',
            '**Column view**: Ax is a linear combination of the columns of A.',
            '**Row view**: the i-th entry of Ax is the dot product of row i of A with x.',
            'The sizes must fit: the number of columns of A must equal the number of entries of x. An (m × n) matrix times an (n × 1) vector gives an (m × 1) vector.'
          ] },
          { t: 'p', text: 'The two views always agree. The i-th entry of x₁a₁ + … + xₙaₙ is x₁aᵢ₁ + … + xₙaᵢₙ, which is exactly row i of A dotted with x. The row view is how you compute by hand; the column view is how you think. Both are used constantly in what follows.' },
          { t: 'example', title: 'The workshop, both ways', question: 'With the parts matrix A above and x = (5, 2, 4), compute Ax by the column view and by the row view.', steps: [
            'Column view: 5(4, 2, 12) + 2(4, 1, 8) + 4(3, 1, 6) = (20, 10, 60) + (8, 2, 16) + (12, 4, 24).',
            'Adding: (20 + 8 + 12, 10 + 2 + 4, 60 + 16 + 24) = (40, 16, 100).',
            'Row view, legs: (4, 4, 3)·(5, 2, 4) = 20 + 8 + 12 = 40.',
            'Panels: (2, 1, 1)·(5, 2, 4) = 10 + 2 + 4 = 16. Screws: (12, 8, 6)·(5, 2, 4) = 60 + 16 + 24 = 100.',
            'Both views give the same vector, and each row has a meaning: the legs row dotted with the production vector counts the legs.'
          ], answer: 'Ax = (40, 16, 100): 40 legs, 16 panels and 100 screws.' },
          { t: 'p', text: 'Now turn the question round. The workshop has 51 legs, 20 panels and 126 screws; how many of each item use them up exactly? That is the equation Ax = b with b = (51, 20, 126). It asks whether b lies in the span of the columns of A, and with which weights. Solving such systems is the next part of the course. (The answer is 6 chairs, 3 tables and 5 stools; check it with the row view.)' },
          {
            t: 'code',
            title: 'Ax three ways',
            code: `import numpy as np

A = np.array([[4, 4, 3],
              [2, 1, 1],
              [12, 8, 6]])
x = np.array([5, 2, 4])

cols = sum(x[j] * A[:, j] for j in range(3))
rows = [int(A[i, :] @ x) for i in range(3)]
print('column view:', cols.tolist())
print('row view:   ', rows)
print('A @ x:      ', (A @ x).tolist())
print('shape:', A.shape, ' A[2, 0] =', A[2, 0])
print('check (6, 3, 5):', (A @ np.array([6, 3, 5])).tolist())`,
            output: `column view: [40, 16, 100]
row view:    [40, 16, 100]
A @ x:       [40, 16, 100]
shape: (3, 3)  A[2, 0] = 12
check (6, 3, 5): [51, 20, 126]`,
            explain: [
              '`A[:, j]` is column j and `A[i, :]` is row i, counting from 0. The column view adds x[j] times column j; the row view dots each row with x.',
              '`A @ x` is NumPy’s matrix product, and it agrees with both views. Do not use `*` here: `A * x` does something else entirely, as the pitfalls below show.',
              '`A.shape` is (rows, columns), and `A[2, 0]` is the entry in the third row and first column, a₃₁ = 12 screws per chair. The last line confirms that 6 chairs, 3 tables and 5 stools use exactly (51, 20, 126).'
            ]
          },
          { t: 'p', text: 'Next, multiply two matrices. The workshop also packs two kits. A dining kit holds 4 chairs and 1 table; a kitchen kit holds 2 chairs, 1 table and 2 stools. Record the kits as the columns of a matrix B whose rows count chairs, tables and stools. For an order of k = (k₁, k₂) kits, the items needed are Bk, and the parts needed are A(Bk). We want one matrix that turns kits straight into parts. Its first column should be the parts for one dining kit, which is A times the first column of B; and likewise for the second.' },
          { t: 'matrix', label: 'B =', rows: [['4', '2'], ['1', '1'], ['0', '2']] },
          { t: 'box', kind: 'definition', title: 'The matrix product', text: [
            'If A is m × n and B is n × p with columns b₁, …, bₚ, then AB is the m × p matrix with columns Ab₁, …, Abₚ.',
            'Entry by entry: (AB)ᵢⱼ = (row i of A)·(column j of B) = aᵢ₁b₁ⱼ + aᵢ₂b₂ⱼ + … + aᵢₙbₙⱼ.',
            'The inner sizes must match: (m × n)(n × p) = m × p. Otherwise AB is not defined.',
            'The defining property: (AB)x = A(Bx) for every x. Multiplying by AB does the same as multiplying by B first and then by A.'
          ] },
          { t: 'p', text: 'Why is (AB)x = A(Bx)? Write Bx = x₁b₁ + … + xₚbₚ. Multiplying by A respects combinations, A(u + v) = Au + Av and A(cu) = c(Au), because each entry of Au is a dot product. So A(Bx) = x₁(Ab₁) + … + xₚ(Abₚ), which is the combination of the columns of AB with weights x: that is (AB)x. The strange-looking rule for multiplying matrices is chosen precisely so that this works.' },
          { t: 'example', title: 'Kits to parts', question: 'With the parts matrix A and the kits matrix B, find AB and say what its entries mean. How many parts do 3 dining kits and 5 kitchen kits need?', steps: [
            'AB is (3 × 3)(3 × 2) = 3 × 2: one row per kind of part, one column per kit.',
            'Column 1 is A times (4, 1, 0): 4(4, 2, 12) + 1(4, 1, 8) + 0(3, 1, 6) = (20, 9, 56). A dining kit uses 20 legs, 9 panels and 56 screws.',
            'Column 2 is A times (2, 1, 2): 2(4, 2, 12) + (4, 1, 8) + 2(3, 1, 6) = (8 + 4 + 6, 4 + 1 + 2, 24 + 8 + 12) = (18, 7, 44).',
            'One entry again by the row rule, as a check: (AB)₁₁ = (4, 4, 3)·(4, 1, 0) = 16 + 4 + 0 = 20 ✓',
            'For the order: (AB)(3, 5) = 3(20, 9, 56) + 5(18, 7, 44) = (60 + 90, 27 + 35, 168 + 220) = (150, 62, 388).'
          ], answer: 'AB has columns (20, 9, 56) and (18, 7, 44); the order needs 150 legs, 62 panels and 388 screws.' },
          { t: 'matrix', label: 'AB =', rows: [['20', '18'], ['9', '7'], ['56', '44']] },
          { t: 'p', text: 'Here BA does not even exist: B is 3 × 2 and A is 3 × 3, and 2 ≠ 3. Even for square matrices, where both orders exist, the answers usually differ. **Matrix multiplication is not commutative**: in general AB ≠ BA. In AB the matrix B acts first and A second, and doing two things in the other order is usually a different process. The next lesson makes this vivid with rotations and reflections.' },
          { t: 'example', title: 'Two orders, two answers', question: 'A has rows (1, 2) and (0, 1); B has rows (0, 1) and (1, 0). Find AB and BA.', steps: [
            'AB, row 1: (1, 2)·(0, 1) = 2 and (1, 2)·(1, 0) = 1. Row 2: (0, 1)·(0, 1) = 1 and (0, 1)·(1, 0) = 0. So AB has rows (2, 1) and (1, 0).',
            'BA, row 1: (0, 1)·(1, 0) = 0 and (0, 1)·(2, 1) = 1, using the columns (1, 0) and (2, 1) of A. Row 2: (1, 0)·(1, 0) = 1 and (1, 0)·(2, 1) = 2. So BA has rows (0, 1) and (1, 2).',
            'See why with the column view. B swaps the two entries of a vector. The columns of AB are A(0, 1) and A(1, 0): the columns of A in swapped order.',
            'BA applies A first and then swaps entries, so its rows are the rows of A in swapped order. Swapping columns and swapping rows are different, so AB ≠ BA.'
          ], answer: 'AB has rows (2, 1) and (1, 0); BA has rows (0, 1) and (1, 2). They are not equal.' },
          { t: 'p', text: 'The **transpose** Aᵀ turns rows into columns: the entry in row i and column j of Aᵀ is aⱼᵢ, so an m × n matrix has an n × m transpose. Transposes give a neat way to write dot products: if u and v are columns, then uᵀv is a 1 × 1 matrix whose single entry is u·v. In the workshop, Aᵀ has one row per item and one column per kind of part.' },
          { t: 'box', kind: 'rule', title: 'Transpose and identity', text: [
            '(Aᵀ)ᵀ = A, (A + B)ᵀ = Aᵀ + Bᵀ and (cA)ᵀ = cAᵀ.',
            '(AB)ᵀ = BᵀAᵀ: the order reverses. Entry (i, j) of (AB)ᵀ is (row j of A)·(column i of B), which is (row i of Bᵀ)·(column j of Aᵀ), entry (i, j) of BᵀAᵀ.',
            'The **identity matrix** Iₙ has 1s on its main diagonal and 0s everywhere else. Ix = x for every x, and AI = A and IA = A whenever the sizes fit: I plays the part of the number 1.'
          ] },
          { t: 'p', text: 'Why does I leave everything alone? Its columns are e₁ = (1, 0, …, 0), e₂, …, eₙ, so Ix = x₁e₁ + … + xₙeₙ = x. More generally, Aeⱼ is column j of A: multiplying by a basis vector picks out a column. Keep that trick in mind, because it is the key to the next lesson.' },
          {
            t: 'code',
            title: 'Matrix products three ways',
            code: `import numpy as np

A = np.array([[4, 4, 3], [2, 1, 1], [12, 8, 6]])
B = np.array([[4, 2], [1, 1], [0, 2]])

def matmul(A, B):
    m, n, p = len(A), len(A[0]), len(B[0])
    if len(B) != n:
        raise ValueError('inner sizes do not match')
    C = [[0] * p for i in range(m)]
    for i in range(m):
        for j in range(p):
            C[i][j] = sum(A[i][k] * B[k][j] for k in range(n))
    return C

print('row times column:', matmul(A.tolist(), B.tolist()))
cols = [A @ B[:, j] for j in range(2)]
print('column by column:', np.column_stack(cols).tolist())
print('A @ B:           ', (A @ B).tolist())
print('3 dining + 5 kitchen kits:', (A @ B @ np.array([3, 5])).tolist())
print('is B @ A defined?', B.shape[1] == A.shape[0])`,
            output: `row times column: [[20, 18], [9, 7], [56, 44]]
column by column: [[20, 18], [9, 7], [56, 44]]
A @ B:            [[20, 18], [9, 7], [56, 44]]
3 dining + 5 kitchen kits: [150, 62, 388]
is B @ A defined? False`,
            explain: [
              '`matmul` is the entry rule written out: entry (i, j) is the dot product of row i of A with column j of B, built with nested loops. It refuses sizes whose inner numbers do not match.',
              'The next line builds AB one column at a time, as A times each column of B, which is the definition in the box. All three methods agree.',
              '`A @ B @ np.array([3, 5])` gives the parts for the order, (150, 62, 388). `B @ A` would raise an error, since B has 2 columns but A has 3 rows.'
            ]
          },
          { t: 'p', text: 'How much work is a product? Each entry of an (m × n)(n × p) product takes n multiplications, and there are mp entries, so mnp multiplications in all; for two n × n matrices that is n³. Doubling the size makes the work eight times larger, which is why large simulations think about which products to form and in which order. For example, (AB)x takes n³ + n² multiplications, but A(Bx) only 2n².' },
          {
            t: 'code',
            title: 'Pitfalls you can see',
            code: `import numpy as np

A = np.array([[1, 2], [0, 1]])
B = np.array([[0, 1], [1, 0]])
print('A @ B =', (A @ B).tolist(), '  B @ A =', (B @ A).tolist())
print('A * B =', (A * B).tolist(), '  (entry by entry!)')

print('(AB)^T == B^T A^T:', np.array_equal((A @ B).T, B.T @ A.T))
print('(AB)^T == A^T B^T:', np.array_equal((A @ B).T, A.T @ B.T))

I = np.eye(2, dtype=int)
print('A @ I == A:', np.array_equal(A @ I, A))

P = np.array([[1, 1], [1, 1]])
Q = np.array([[1, -1], [-1, 1]])
print('P @ Q =', (P @ Q).tolist(), ' though neither P nor Q is zero')`,
            output: `A @ B = [[2, 1], [1, 0]]   B @ A = [[0, 1], [1, 2]]
A * B = [[0, 2], [0, 0]]   (entry by entry!)
(AB)^T == B^T A^T: True
(AB)^T == A^T B^T: False
A @ I == A: True
P @ Q = [[0, 0], [0, 0]]  though neither P nor Q is zero`,
            explain: [
              '`A * B` multiplies matching entries. That has its uses in data work, but it is not the matrix product, and mixing up `*` and `@` is the most common NumPy bug in linear algebra.',
              'The transpose of a product reverses the order: (AB)ᵀ = BᵀAᵀ is true, while AᵀBᵀ is in general a different matrix.',
              '`np.eye(2)` is the 2 × 2 identity. The last line shows something impossible for numbers: PQ = O although neither P nor Q is the zero matrix, so AB = O does not let you conclude that A = O or B = O.'
            ]
          },
          { t: 'check', q: 'A is 2 × 3 and B is 3 × 4. Which of AB, BA, AᵀB and BᵀAᵀ are defined, and what sizes are they?', a: 'AB is (2 × 3)(3 × 4) = 2 × 4. BA is (3 × 4)(2 × 3), and 4 ≠ 2, so it is not defined. AᵀB is (3 × 2)(3 × 4), and 2 ≠ 3, so it is not defined. BᵀAᵀ is (4 × 3)(3 × 2) = 4 × 2; it is (AB)ᵀ, as it should be.' },
          { t: 'note', text: 'Pitfalls. Check sizes before multiplying: the inner numbers must match, and the outer numbers give the size of the answer. Never assume AB = BA. Never cancel: AB = AC does not imply B = C, and AB = O does not imply A = O or B = O. In NumPy use `@` for matrix products, never `*`, and remember that rows and columns are counted from 0, so a₁₂ is `A[0, 1]`.' },
          { t: 'p', text: 'To sum up: matrices are added and scaled entry by entry, the product Ax is a combination of the columns of A, and AB is defined column by column so that (AB)x = A(Bx). In other words, multiplying matrices means doing one thing after another. The next lesson turns that sentence into pictures.' }
        ],
        practice: [
          { q: 'A has rows (1, 2) and (3, 4); B has rows (0, 1) and (−1, 2). Find AB and BA.', a: 'AB: row 1 is (1×0 + 2×(−1), 1×1 + 2×2) = (−2, 5); row 2 is (3×0 + 4×(−1), 3×1 + 4×2) = (−4, 11). BA: row 1 is (0×1 + 1×3, 0×2 + 1×4) = (3, 4); row 2 is (−1×1 + 2×3, −1×2 + 2×4) = (5, 6). So AB ≠ BA.' },
          { q: 'A has rows (2, −1), (1, 3) and (0, 4). Write Ax for x = (3, 2) as a combination of the columns of A and evaluate it.', a: 'The columns are (2, 1, 0) and (−1, 3, 4), so Ax = 3(2, 1, 0) + 2(−1, 3, 4) = (6 − 2, 3 + 6, 0 + 8) = (4, 9, 8). The row view agrees: (2, −1)·(3, 2) = 4, (1, 3)·(3, 2) = 9, (0, 4)·(3, 2) = 8.' },
          { q: 'A is 3 × 2, B is 2 × 4 and C is 4 × 3. Which of ABC, CAB, BCA and ACB are defined, and what are their sizes?', a: 'ABC: (3 × 2)(2 × 4) = 3 × 4, then (3 × 4)(4 × 3) = 3 × 3. CAB: (4 × 3)(3 × 2) = 4 × 2, then (4 × 2)(2 × 4) = 4 × 4. BCA: (2 × 4)(4 × 3) = 2 × 3, then (2 × 3)(3 × 2) = 2 × 2. ACB starts (3 × 2)(4 × 3), and 2 ≠ 4, so it is not defined.' },
          { q: 'For A and B in the first problem, check that (AB)ᵀ = BᵀAᵀ.', a: 'AB has rows (−2, 5) and (−4, 11), so (AB)ᵀ has rows (−2, −4) and (5, 11). Bᵀ has rows (0, −1) and (1, 2), and Aᵀ has rows (1, 3) and (2, 4). BᵀAᵀ: row 1 is (0×1 + (−1)×2, 0×3 + (−1)×4) = (−2, −4); row 2 is (1×1 + 2×2, 1×3 + 2×4) = (5, 11). They match ✓' }
        ],
        exercises: [
          {
            task: 'Without NumPy, write `matvec(A, x)` that computes Ax by the column view: start from a list of zeros and add x[j] times column j for each j. Use it for A with rows (1, 2, 0) and (3, −1, 4) and x = (2, 1, −1), and print `Ax = [a, b]`.',
            starter: `def matvec(A, x):
    m, n = len(A), len(A[0])
    result = [0] * m
    # for each column j, add x[j] times column j
    return result

A = [[1, 2, 0],
     [3, -1, 4]]
x = [2, 1, -1]
print('Ax =', matvec(A, x))`,
            hint: 'Column j of A is made of the entries A[i][j] for i = 0, …, m − 1. Loop over j outside and i inside, adding x[j] * A[i][j] to result[i].',
            solution: `def matvec(A, x):
    m, n = len(A), len(A[0])
    result = [0] * m
    for j in range(n):
        for i in range(m):
            result[i] += x[j] * A[i][j]
    return result

A = [[1, 2, 0],
     [3, -1, 4]]
x = [2, 1, -1]
print('Ax =', matvec(A, x))`,
            output: `Ax = [4, 1]`
          },
          {
            task: 'Without NumPy, write `matmul(A, B)` using the row-times-column rule. Compute AB for A with rows (1, 0, 2) and (−1, 3, 1) and B with rows (3, 1), (2, 1) and (1, 0), and print the rows of AB one per line, each as a Python list `[p, q]`.',
            starter: `def matmul(A, B):
    m, n, p = len(A), len(A[0]), len(B[0])
    C = [[0] * p for i in range(m)]
    # fill C[i][j] with row i of A dotted with column j of B
    return C

A = [[1, 0, 2], [-1, 3, 1]]
B = [[3, 1], [2, 1], [1, 0]]
for row in matmul(A, B):
    print(row)`,
            hint: 'Three loops: i over the rows of A, j over the columns of B, and k from 0 to n − 1 inside, adding A[i][k] * B[k][j].',
            solution: `def matmul(A, B):
    m, n, p = len(A), len(A[0]), len(B[0])
    C = [[0] * p for i in range(m)]
    for i in range(m):
        for j in range(p):
            C[i][j] = sum(A[i][k] * B[k][j] for k in range(n))
    return C

A = [[1, 0, 2], [-1, 3, 1]]
B = [[3, 1], [2, 1], [1, 0]]
for row in matmul(A, B):
    print(row)`,
            output: `[5, 1]
[4, 2]`
          },
          {
            task: 'The workshop adds a study kit (1 table and 1 stool) as a third column of the kits matrix, so B has rows (4, 2, 0), (1, 1, 1) and (0, 2, 1). With NumPy, find the parts for 2 dining, 1 kitchen and 4 study kits using the parts matrix A, and print `legs: L, panels: P, screws: S`.',
            starter: `import numpy as np

A = np.array([[4, 4, 3], [2, 1, 1], [12, 8, 6]])
B = np.array([[4, 2, 0], [1, 1, 1], [0, 2, 1]])
kits = np.array([2, 1, 4])
parts = kits  # replace: kits -> items -> parts
print(f'legs: {parts[0]}, panels: {parts[1]}, screws: {parts[2]}')`,
            hint: '`B @ kits` gives the items (chairs, tables, stools); multiply that by A. Or form `A @ B` once and multiply it by `kits`.',
            solution: `import numpy as np

A = np.array([[4, 4, 3], [2, 1, 1], [12, 8, 6]])
B = np.array([[4, 2, 0], [1, 1, 1], [0, 2, 1]])
kits = np.array([2, 1, 4])
parts = A @ (B @ kits)
print(f'legs: {parts[0]}, panels: {parts[1]}, screws: {parts[2]}')`,
            output: `legs: 86, panels: 33, screws: 212`
          }
        ]
      },
      {
        id: 'la-transformations',
        title: 'Matrices as transformations',
        summary: 'See a 2 × 2 matrix as a transformation of the plane, build rotations, reflections, shears, scalings and projections from where they send the basis vectors, and compose them by multiplying.',
        blocks: [
          { t: 'p', text: 'The previous lesson treated a matrix as a table. Now treat it as a **machine**: feed in a vector x and out comes the vector Ax. Every point of the plane moves, so a 2 × 2 matrix moves whole shapes. This is how computer graphics turn, stretch and flip images, how engineers describe the deformation of a material, and how a robot works out where its hand is. It is the Learn topic **Matrices as transformations**, done here in more depth.' },
          { t: 'p', text: 'Matrix machines are special because they respect linear combinations: A(u + v) = Au + Av and A(cu) = c(Au). As a result, straight lines go to straight lines (or collapse to a point), parallel lines stay parallel, the origin stays fixed, and evenly spaced points stay evenly spaced. A transformation with these two properties is called **linear**. The surprise is that the converse also holds: every linear transformation is multiplication by a matrix, and the matrix is easy to find.' },
          { t: 'box', kind: 'theorem', title: 'Linear transformations are matrices', text: [
            'A transformation T from Rⁿ to Rᵐ is **linear** if T(u + v) = T(u) + T(v) and T(cu) = cT(u) for all vectors u, v and all scalars c.',
            'Every linear T is multiplication by the m × n matrix A whose columns are T(e₁), …, T(eₙ), the images of the basis vectors e₁ = (1, 0, …, 0), …, eₙ = (0, …, 0, 1).',
            'Proof: any x equals x₁e₁ + … + xₙeₙ, so by linearity T(x) = x₁T(e₁) + … + xₙT(eₙ), which is exactly Ax by the column view of the product.',
            'In short: **the columns of the matrix are where the basis vectors land.**'
          ] },
          { t: 'p', text: 'So to find the matrix of a transformation of the plane you only need to ask two questions: where does e₁ = (1, 0) go, and where does e₂ = (0, 1) go? Those two images, written as columns, are the matrix. The picture shows this for the **shear** with columns (1, 0) and (1, 1): e₁ stays put, e₂ leans over to (1, 1), and the unit square becomes a parallelogram with the same base and the same height.' },
          { t: 'visual', v: { kind: 'matrix', m: [[1, 1], [0, 1]] } },
          { t: 'box', kind: 'rule', title: 'A gallery of 2 × 2 matrices (written by rows)', text: [
            '**Scaling** by a along x and d along y: rows (a, 0) and (0, d). Equal factors, a = d, give an enlargement from the origin.',
            '**Reflection** in the x-axis: rows (1, 0) and (0, −1). In the line y = x: rows (0, 1) and (1, 0), which swaps the coordinates.',
            '**Rotation** anticlockwise by θ about the origin: e₁ goes to (cos θ, sin θ) and e₂ to (−sin θ, cos θ), so the rows are (cos θ, −sin θ) and (sin θ, cos θ).',
            '**Shear** along x with factor k: rows (1, k) and (0, 1). Each point slides sideways by k times its height.',
            '**Projection** onto the line through the origin in the direction of the unit vector u: P = uuᵀ. **Reflection** in that line: 2uuᵀ − I.'
          ] },
          { t: 'matrix', label: 'R(θ) =', rows: [['cos θ', '−sin θ'], ['sin θ', 'cos θ']] },
          { t: 'p', text: 'Where do these come from? The rotation columns are trigonometry (see **Right-angled trigonometry**): turning (1, 0) through θ lands on the unit circle at (cos θ, sin θ), and (0, 1), which starts a quarter turn further round, lands at (cos(θ + 90°), sin(θ + 90°)) = (−sin θ, cos θ). The projection comes from the dot product lesson: projecting x onto a unit vector u gives (u·x)u = u(uᵀx) = (uuᵀ)x. The reflection then follows from a picture: the projection Px is the midpoint between x and its mirror image, so the image is x + 2(Px − x) = (2P − I)x.' },
          { t: 'example', title: 'Rotating a point', question: 'Rotate the point (2, 1) anticlockwise about the origin through 90° and through 30°.', steps: [
            'For 90°, cos 90° = 0 and sin 90° = 1, so R has rows (0, −1) and (1, 0).',
            'R(2, 1) = (0×2 − 1×1, 1×2 + 0×1) = (−1, 2). Check: (2, 1)·(−1, 2) = 0, so the image is at right angles to the original ✓',
            'For 30°, cos 30° = √3/2 ≈ 0.8660 and sin 30° = 0.5, so the image is (2 × 0.8660 − 0.5, 2 × 0.5 + 0.8660) ≈ (1.232, 1.866).',
            'Rotations keep lengths: ‖(2, 1)‖² = 5, and 1.232² + 1.866² ≈ 1.518 + 3.482 = 5.000 ✓'
          ], answer: '(−1, 2) for 90°, and about (1.232, 1.866) for 30°.' },
          { t: 'example', title: 'Reflection in the line y = 2x', question: 'Find the matrix of the reflection in the line y = 2x, and check it on two well-chosen vectors.', steps: [
            'The line has direction (1, 2), whose length is √5, so the unit vector is u = (1, 2) ÷ √5.',
            'uuᵀ is ⅕ times the matrix with rows (1, 2) and (2, 4): rows (0.2, 0.4) and (0.4, 0.8). This is the projection onto the line.',
            '2uuᵀ − I has rows (0.4 − 1, 0.8) and (0.8, 1.6 − 1), that is (−0.6, 0.8) and (0.8, 0.6).',
            'A vector on the mirror line should not move: (1, 2) goes to (−0.6 + 1.6, 0.8 + 1.2) = (1, 2) ✓',
            'A vector perpendicular to the line should reverse: (2, −1) goes to (−1.2 − 0.8, 1.6 − 0.6) = (−2, 1) ✓'
          ], answer: 'The reflection in y = 2x has rows (−0.6, 0.8) and (0.8, 0.6).' },
          { t: 'chart', chart: {
            title: 'A house, rotated by 90° and sheared',
            xlabel: 'x',
            ylabel: 'y',
            series: [
              { kind: 'line', x: [0, 2, 2, 1, 0, 0], y: [0, 0, 1.5, 2.5, 1.5, 0], label: 'house' },
              { kind: 'line', x: [0, 0, -1.5, -2.5, -1.5, 0], y: [0, 2, 2, 1, 0, 0], label: 'rotated by 90°' },
              { kind: 'line', x: [0, 2, 2.75, 2.25, 0.75, 0], y: [0, 0, 1.5, 2.5, 1.5, 0], label: 'sheared, k = 0.5', dashed: true }
            ],
            marks: [{ x: 0, y: 0, label: 'O' }]
          } },
          { t: 'p', text: 'The chart shows a house and two of its images. The rotation turns it a quarter turn about the origin, keeping every length and angle. The shear with k = 0.5 slides each point sideways by half its height: the floor stays put and the roof moves furthest. In both, straight walls stay straight and the origin stays fixed, as linearity promises.' },
          { t: 'p', text: 'Now do two transformations in a row: first A, then B. A point x goes to Ax and then to B(Ax) = (BA)x. So **composition is multiplication**, with the matrix of the first step on the right. This is the real reason matrix multiplication is defined as it is, and it explains at once why order matters: turning then flipping is not the same as flipping then turning.' },
          { t: 'box', kind: 'theorem', title: 'Composition is multiplication', text: [
            'If x is transformed first by A and then by B, the combined transformation has matrix BA. Read products from right to left: the rightmost matrix acts first.',
            'Associativity comes free: C(BA) = (CB)A, because both mean “A, then B, then C”.',
            'Rotations add their angles: R(α)R(β) = R(α + β).'
          ] },
          { t: 'p', text: 'The last fact holds a surprise. Multiply out R(α)R(β): its first column is (cos α cos β − sin α sin β, sin α cos β + cos α sin β). Turning by β and then by α is turning by α + β, so this must equal the first column of R(α + β), which is (cos(α + β), sin(α + β)). Comparing the entries gives both **addition formulae** of trigonometry, cos(α + β) = cos α cos β − sin α sin β and sin(α + β) = sin α cos β + cos α sin β, without drawing a single triangle.' },
          { t: 'example', title: 'Order matters', question: 'Let R be the rotation through 90° (rows (0, −1) and (1, 0)) and F the reflection in the x-axis (rows (1, 0) and (0, −1)). Find the matrices of “rotate, then reflect” and “reflect, then rotate”, and identify each.', steps: [
            'Rotate, then reflect: the first step goes on the right, so the matrix is FR.',
            'Follow the basis vectors. e₁ goes to (0, 1) under R, then to (0, −1) under F. e₂ goes to (−1, 0) under R, and F leaves that alone. So FR has columns (0, −1) and (−1, 0).',
            'Reflect, then rotate: RF. e₁ is unchanged by F, then R sends it to (0, 1). e₂ goes to (0, −1) under F, then R sends it to (1, 0). So RF has columns (0, 1) and (1, 0).',
            'RF swaps the two coordinates, so it is the reflection in y = x. FR sends (x, y) to (−y, −x), which is the reflection in y = −x.'
          ], answer: 'FR is the reflection in y = −x and RF is the reflection in y = x: different transformations, so FR ≠ RF.' },
          {
            t: 'code',
            title: 'Transforming a shape',
            code: `import math
import numpy as np
from bedrock import plot, show

def rotation(deg):
    t = math.radians(deg)
    return np.array([[math.cos(t), -math.sin(t)],
                     [math.sin(t), math.cos(t)]])

# the corners of a house, one column per corner
house = np.array([[0, 2, 2, 1, 0, 0],
                  [0, 0, 1.5, 2.5, 1.5, 0]])
shear = np.array([[1, 0.5], [0, 1]])

for name, M in [('house', np.eye(2)), ('rotated 30', rotation(30)),
                ('sheared', shear)]:
    img = M @ house
    plot(img[0], img[1], label=name)
    top = img[:, 3]
    print(f'{name:<10}: roof top at ({top[0]:.3f}, {top[1]:.3f})')
show(title='One matrix moves every corner', xlabel='x', ylabel='y')

v = rotation(30) @ np.array([2, 1])
print(f'(2, 1) rotated by 30 degrees: ({v[0]:.3f}, {v[1]:.3f})')`,
            output: `house     : roof top at (1.000, 2.500)
rotated 30: roof top at (-0.384, 2.665)
sheared   : roof top at (2.250, 2.500)
(2, 1) rotated by 30 degrees: (1.232, 1.866)`,
            explain: [
              'Storing the corners as the columns of one 2 × 6 array lets a single product `M @ house` move every corner at once: column by column, that is the definition of the matrix product.',
              'Only the corners are transformed, and the program joins them with straight lines. That is safe because a linear transformation sends straight lines to straight lines.',
              '`math.radians` converts degrees, since Python’s trigonometric functions work in radians. The last line repeats the first example: (2, 1) goes to about (1.232, 1.866).'
            ]
          },
          {
            t: 'code',
            title: 'Composition, order and the addition formulae',
            code: `import math
import numpy as np

def rotation(deg):
    t = math.radians(deg)
    return np.array([[math.cos(t), -math.sin(t)],
                     [math.sin(t), math.cos(t)]])

R = np.array([[0, -1], [1, 0]])    # rotate by 90 degrees
F = np.array([[1, 0], [0, -1]])    # reflect in the x-axis
print('rotate then reflect, F @ R =', (F @ R).tolist())
print('reflect then rotate, R @ F =', (R @ F).tolist())

a, b = 25, 50
same = np.allclose(rotation(a) @ rotation(b), rotation(a + b))
print('R(25) R(50) equals R(75):', same)
ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
cb, sb = math.cos(math.radians(b)), math.sin(math.radians(b))
print(f'cos 75 = {math.cos(math.radians(a + b)):.6f}')
print(f'cos 25 cos 50 - sin 25 sin 50 = {ca * cb - sa * sb:.6f}')`,
            output: `rotate then reflect, F @ R = [[0, -1], [-1, 0]]
reflect then rotate, R @ F = [[0, 1], [1, 0]]
R(25) R(50) equals R(75): True
cos 75 = 0.258819
cos 25 cos 50 - sin 25 sin 50 = 0.258819`,
            explain: [
              'In `F @ R` the rotation is on the right, so it acts first. The two products are the reflections in y = −x and y = x, as in the example.',
              '`np.allclose` compares two arrays while allowing for tiny rounding errors. R(25°)R(50°) and R(75°) agree, as the composition rule promises.',
              'The last two lines check the cosine addition formula that falls out of R(α)R(β) = R(α + β): both sides are cos 75° ≈ 0.258819.'
            ]
          },
          { t: 'p', text: 'Some transformations can be undone and some cannot. A rotation through θ is undone by the rotation through −θ, and a reflection undoes itself. A projection cannot be undone: it flattens the whole plane onto a line, many points land on the same image, and there is no way back. Areas predict this. The unit square goes to the parallelogram whose sides are the columns (a, c) and (b, d), and its area is |ad − bc|. Rotations, reflections and shears keep the area at 1, a scaling multiplies it by the product of its factors, and a projection squashes it to 0. The number ad − bc is the **determinant**; a zero determinant is exactly what makes a matrix impossible to undo. Both ideas are built up properly in the next part of the course.' },
          {
            t: 'code',
            title: 'Projections squash, reflections undo themselves',
            code: `import numpy as np

def fmt(A):
    out = []
    for r in A:
        nums = [f'{round(float(x), 2) + 0.0:.2f}' for x in r]
        out.append('(' + ', '.join(nums) + ')')
    return ' and '.join(out)

u = np.array([1.0, 2.0]) / np.sqrt(5)
P = np.outer(u, u)            # projection onto y = 2x
M = 2 * P - np.eye(2)         # reflection in y = 2x
print('P has rows    ', fmt(P))
print('M has rows    ', fmt(M))
print('P @ P has rows', fmt(P @ P))
print('M @ M has rows', fmt(M @ M))
for A, name in [(P, 'P'), (M, 'M')]:
    area = A[0, 0] * A[1, 1] - A[0, 1] * A[1, 0]
    print(f'area factor |ad - bc| for {name}: {abs(area):.2f}')`,
            output: `P has rows     (0.20, 0.40) and (0.40, 0.80)
M has rows     (-0.60, 0.80) and (0.80, 0.60)
P @ P has rows (0.20, 0.40) and (0.40, 0.80)
M @ M has rows (1.00, 0.00) and (0.00, 1.00)
area factor |ad - bc| for P: 0.00
area factor |ad - bc| for M: 1.00`,
            explain: [
              '`np.outer(u, u)` is the 2 × 2 matrix uuᵀ, the projection onto the line y = 2x, and M = 2P − I is the reflection from the second example. `fmt` rounds for printing and turns −0.00 into 0.00.',
              'P @ P equals P: projecting a second time changes nothing, because the point is already on the line. M @ M equals I: reflecting twice brings every point home, so M is its own undo.',
              'The area factor |ad − bc| is 0 for the projection, which squashes the square flat and cannot be undone, and 1 for the reflection.'
            ]
          },
          { t: 'check', q: 'Describe the transformation with rows (2, 0) and (0, 2), and the one with rows (−1, 0) and (0, −1). Which is a rotation?', a: 'Rows (2, 0) and (0, 2) give an enlargement with scale factor 2 from the origin. Rows (−1, 0) and (0, −1) send (x, y) to (−x, −y): that is the rotation through 180° (cos 180° = −1 and sin 180° = 0), which is also the point reflection in the origin.' },
          { t: 'p', text: 'Everything here works in three dimensions too, with 3 × 3 matrices whose columns are the images of e₁, e₂ and e₃. The rotation through θ about the z-axis, for example, has columns (cos θ, sin θ, 0), (−sin θ, cos θ, 0) and (0, 0, 1). A graphics program may turn, scale and tilt a model with a chain of such matrices. Because composition is multiplication, it multiplies the chain once into a single matrix and then applies that one matrix to every one of the model’s thousands of corners.' },
          { t: 'note', text: 'Pitfalls. A translation, x ↦ x + b with b ≠ 0, is not linear because it moves the origin, so no 2 × 2 matrix can do it; graphics software works round this with an extra coordinate. Products act from right to left: in BA, A happens first. Rotation formulas in code need radians. And a matrix need not map a space to itself: a 3 × 2 matrix sends vectors in R² to vectors in R³.' },
          { t: 'p', text: 'Next, the last lesson of this part collects the algebra of matrices: which rules of ordinary algebra survive, how to take powers (repeating a transformation), the special shapes of matrix that make life easier, and a first application to networks.' }
        ],
        practice: [
          { q: 'Find the matrix of “rotate anticlockwise through 90°, then stretch by a factor 2 along the x-axis”, and the image of (1, 1).', a: 'The rotation R has rows (0, −1) and (1, 0); the stretch S has rows (2, 0) and (0, 1). The rotation acts first, so the matrix is SR, with rows (2×0 + 0×1, 2×(−1) + 0×0) = (0, −2) and (0×0 + 1×1, 0×(−1) + 1×0) = (1, 0). The image of (1, 1) is (0 − 2, 1 + 0) = (−2, 1).' },
          { q: 'Find the matrix of the projection onto the line y = x, and the images of (3, 1) and (1, −1).', a: 'The unit vector along the line is u = (1, 1) ÷ √2, so P = uuᵀ has rows (0.5, 0.5) and (0.5, 0.5). P(3, 1) = (2, 2), the foot of the perpendicular from (3, 1). P(1, −1) = (0, 0): (1, −1) is perpendicular to the line, so it is squashed to the origin.' },
          { q: 'Show that doing the shear with rows (1, m), (0, 1) and then the shear with rows (1, k), (0, 1) gives a single shear, and find its factor.', a: 'The product (first step on the right) is the matrix with rows (1, k) and (0, 1) times the matrix with rows (1, m) and (0, 1). Row 1: (1×1 + k×0, 1×m + k×1) = (1, m + k). Row 2: (0, 1). So it is the shear with factor k + m: shears along x add their factors, just as rotations add their angles.' },
          { q: 'A linear transformation sends (1, 0) to (3, 1) and (0, 1) to (−1, 2). Find its matrix, the image of (2, 5), and the area of the image of the unit square.', a: 'The columns are the images of e₁ and e₂, so the rows are (3, −1) and (1, 2). The image of (2, 5) is 2(3, 1) + 5(−1, 2) = (1, 12). The area factor is |ad − bc| = |3×2 − (−1)×1| = 7, so the unit square becomes a parallelogram of area 7.' }
        ],
        exercises: [
          {
            task: 'Write `rotation(deg)` returning the 2 × 2 NumPy rotation matrix for an anticlockwise turn of `deg` degrees. Use it to rotate (3, −1) through 60° and print `image = (x, y)` with each coordinate to 3 decimal places.',
            starter: `import math
import numpy as np

def rotation(deg):
    t = math.radians(deg)
    return np.eye(2)  # replace with the rotation matrix

v = rotation(60) @ np.array([3, -1])
print(f'image = ({v[0]:.3f}, {v[1]:.3f})')`,
            hint: 'The rows are (cos t, −sin t) and (sin t, cos t), with t in radians.',
            solution: `import math
import numpy as np

def rotation(deg):
    t = math.radians(deg)
    return np.array([[math.cos(t), -math.sin(t)],
                     [math.sin(t), math.cos(t)]])

v = rotation(60) @ np.array([3, -1])
print(f'image = ({v[0]:.3f}, {v[1]:.3f})')`,
            output: `image = (2.366, 2.098)`
          },
          {
            task: 'Build the reflection in the line through the origin with direction (3, 4) as M = 2uuᵀ − I, where u is the unit vector along (3, 4) (use `np.outer`). Print the two rows of M, each as a list rounded to 2 decimal places, then the image of (5, 0) as `image of (5, 0) = (x, y)` with 2 decimal places.',
            starter: `import numpy as np

d = np.array([3.0, 4.0])
u = d  # replace with the unit vector along d
M = np.eye(2)  # replace with 2 u u^T - I
for row in M:
    print([round(float(x), 2) for x in row])
w = M @ np.array([5.0, 0.0])
print(f'image of (5, 0) = ({w[0]:.2f}, {w[1]:.2f})')`,
            hint: 'u = d ÷ ‖d‖ = (0.6, 0.8). Then `np.outer(u, u)` is uuᵀ, and `np.eye(2)` is I.',
            solution: `import numpy as np

d = np.array([3.0, 4.0])
u = d / np.linalg.norm(d)
M = 2 * np.outer(u, u) - np.eye(2)
for row in M:
    print([round(float(x), 2) for x in row])
w = M @ np.array([5.0, 0.0])
print(f'image of (5, 0) = ({w[0]:.2f}, {w[1]:.2f})')`,
            output: `[-0.28, 0.96]
[0.96, 0.28]
image of (5, 0) = (-1.40, 4.80)`
          },
          {
            task: 'Find the single matrix for “shear with rows (1, 1) and (0, 1), then rotate through 90°” (rotation rows (0, −1) and (1, 0)), using whole-number arrays. Print it as `matrix: [[a, b], [c, d]]`, then the image of each corner of the unit square on its own line as `(x, y) -> (X, Y)`, in the order (0, 0), (1, 0), (1, 1), (0, 1).',
            starter: `import numpy as np

S = np.array([[1, 1], [0, 1]])
R = np.array([[0, -1], [1, 0]])
M = S @ R  # check the order: which acts first?
print('matrix:', M.tolist())
for x, y in [(0, 0), (1, 0), (1, 1), (0, 1)]:
    X, Y = M @ np.array([x, y])
    print(f'({x}, {y}) -> ({X}, {Y})')`,
            hint: 'The first step goes on the right. The shear acts first, so the matrix is R @ S, not S @ R.',
            solution: `import numpy as np

S = np.array([[1, 1], [0, 1]])
R = np.array([[0, -1], [1, 0]])
M = R @ S
print('matrix:', M.tolist())
for x, y in [(0, 0), (1, 0), (1, 1), (0, 1)]:
    X, Y = M @ np.array([x, y])
    print(f'({x}, {y}) -> ({X}, {Y})')`,
            output: `matrix: [[0, -1], [1, 1]]
(0, 0) -> (0, 0)
(1, 0) -> (0, 1)
(1, 1) -> (-1, 2)
(0, 1) -> (-1, 1)`
          }
        ]
      },
      {
        id: 'la-matrix-algebra',
        title: 'The algebra of matrices',
        summary: 'Use the rules of matrix algebra safely, compute powers, work with diagonal, triangular, symmetric and block matrices, and count walks in a network with an adjacency matrix.',
        blocks: [
          { t: 'p', text: 'You can now add, scale and multiply matrices, and you know what the operations mean. This lesson asks a practical question: when you do algebra with matrices, which of the familiar rules for numbers can you still use? Most of them survive. A few fail, and those few cause most of the mistakes people make with matrices, so it is worth knowing them exactly.' },
          { t: 'box', kind: 'rule', title: 'The rules of matrix algebra', text: [
            'Whenever the sizes fit, for matrices A, B, C and scalars c:',
            'A + B = B + A, (A + B) + C = A + (B + C) and A + O = A.',
            '(AB)C = A(BC) (associative); A(B + C) = AB + AC and (A + B)C = AC + BC (distributive); c(AB) = (cA)B = A(cB).',
            'AI = IA = A and AO = O.',
            'What fails: AB ≠ BA in general; AB = O does not force A = O or B = O; and AB = AC does not force B = C.'
          ] },
          { t: 'p', text: 'The rules that hold can be proved from the entry formula. Take associativity. Entry (i, j) of (AB)C is Σₗ (Σₖ aᵢₖbₖₗ) cₗⱼ, and entry (i, j) of A(BC) is Σₖ aᵢₖ (Σₗ bₖₗcₗⱼ). Both are the sum of aᵢₖbₖₗcₗⱼ over every k and every l, so they are equal. The previous lesson gave a slicker reason: both sides mean “C, then B, then A”. The distributive laws hold because each entry of a product is a dot product, and dot products distribute.' },
          { t: 'p', text: 'The failure of commutativity changes some familiar identities. With the distributive law, (A + B)² = (A + B)(A + B) = A² + AB + BA + B². For numbers the middle terms combine into 2AB, but for matrices they combine only when AB = BA. In the same way (A − B)(A + B) = A² + AB − BA − B², which equals A² − B² only when A and B commute.' },
          { t: 'example', title: '(A + B)² is not A² + 2AB + B²', question: 'Let A have rows (1, 1) and (0, 1), and B have rows (1, 0) and (1, 1). Compare (A + B)² with A² + 2AB + B².', steps: [
            'A + B has rows (2, 1) and (1, 2). Squaring: row 1 is (2×2 + 1×1, 2×1 + 1×2) = (5, 4) and row 2 is (1×2 + 2×1, 1×1 + 2×2) = (4, 5).',
            'A² has rows (1, 2) and (0, 1); B² has rows (1, 0) and (2, 1); AB has rows (2, 1) and (1, 1).',
            'So A² + 2AB + B² has rows (1 + 4 + 1, 2 + 2 + 0) = (6, 4) and (0 + 2 + 2, 1 + 2 + 1) = (4, 4). That is not (A + B)².',
            'The gap (A + B)² − (A² + 2AB + B²) should be BA − AB. BA has rows (1, 1) and (1, 2), so BA − AB has rows (−1, 0) and (0, 1). Directly: (5 − 6, 4 − 4) = (−1, 0) and (4 − 4, 5 − 4) = (0, 1) ✓'
          ], answer: '(A + B)² has rows (5, 4) and (4, 5), but A² + 2AB + B² has rows (6, 4) and (4, 4); the difference is BA − AB.' },
          { t: 'p', text: 'For a square matrix, powers mean repeated multiplication: A² = AA, A³ = AAA, and A⁰ = I. Because multiplication is associative the brackets do not matter, and the index laws hold: AʲAᵏ = Aʲ⁺ᵏ and (Aʲ)ᵏ = Aʲᵏ. Geometrically, Aᵏ is the transformation A done k times. The rotation through 30° done 12 times is a full turn, so R(30°)¹² = I, and a shear with factor k done n times is the shear with factor nk.' },
          { t: 'p', text: 'Matrix powers drive much of the rest of the course: Markov chains and difference equations step forward in time by multiplying by the same matrix again and again, so the state after k steps is Aᵏ times the starting state. In the final unit, eigenvalues tell you whether Aᵏ grows, dies away or settles down as k grows.' },
          {
            t: 'code',
            title: 'Powers, and a trap',
            code: `import math
import numpy as np
from numpy.linalg import matrix_power

A = np.array([[1, 1], [0, 1]])
print('A @ A  =', (A @ A).tolist())
print('A ** 2 =', (A ** 2).tolist(), '  (entry by entry!)')
print('A^5    =', matrix_power(A, 5).tolist())

t = math.radians(30)
R = np.array([[math.cos(t), -math.sin(t)],
              [math.sin(t), math.cos(t)]])
print('R(30)^12 equals I:', np.allclose(matrix_power(R, 12), np.eye(2)))

def power(M, k):
    result = np.eye(len(M), dtype=M.dtype)
    while k > 0:
        if k % 2 == 1:
            result = result @ M
        M = M @ M
        k //= 2
    return result

print('fast power A^20 =', power(A, 20).tolist())`,
            output: `A @ A  = [[1, 2], [0, 1]]
A ** 2 = [[1, 1], [0, 1]]   (entry by entry!)
A^5    = [[1, 5], [0, 1]]
R(30)^12 equals I: True
fast power A^20 = [[1, 20], [0, 1]]`,
            explain: [
              '`A ** 2` squares each entry, which is not A². Use `A @ A` or `matrix_power(A, k)` for matrix powers. This shear has Aᵏ with rows (1, k) and (0, 1).',
              'R(30°)¹² is a full turn, so it equals I up to rounding, which `np.allclose` allows for.',
              '`power` uses **repeated squaring**: it builds A², A⁴, A⁸, A¹⁶ by squaring and multiplies together the ones that make up 20 = 16 + 4. That takes 7 products instead of 19, and the saving grows with k.'
            ]
          },
          { t: 'p', text: 'Some shapes of matrix are so common and so convenient that they have names. A **diagonal** matrix, written diag(d₁, …, dₙ), has zeros off the main diagonal. It scales each coordinate separately, so its powers are easy: Dᵏ = diag(d₁ᵏ, …, dₙᵏ). Multiplying by it scales rows or columns: DA multiplies row i of A by dᵢ, and AD multiplies column j of A by dⱼ.' },
          { t: 'p', text: 'A **triangular** matrix has zeros on one side of the diagonal. Elimination, in the next part of the course, turns any system of equations into an upper triangular one, because triangular systems can be solved from the bottom up. A **symmetric** matrix equals its own transpose, so aᵢⱼ = aⱼᵢ: a table of distances between towns is symmetric, and so are the network matrices later in this lesson.' },
          { t: 'box', kind: 'definition', title: 'Special matrices', text: [
            '**Diagonal**: aᵢⱼ = 0 whenever i ≠ j. Sums, products and powers of diagonal matrices are diagonal, computed entry by entry along the diagonal.',
            '**Upper triangular**: aᵢⱼ = 0 whenever i > j. **Lower triangular**: aᵢⱼ = 0 whenever i < j. A product of upper triangular matrices is upper triangular, and its diagonal entries are the products of theirs.',
            '**Symmetric**: Aᵀ = A. For any matrix A, square or not, AᵀA and AAᵀ are symmetric, because (AᵀA)ᵀ = Aᵀ(Aᵀ)ᵀ = AᵀA.'
          ] },
          { t: 'example', title: 'Scaling rows and columns', question: 'Let D = diag(2, 3) and let A have rows (1, 2) and (3, 4). Find DA, AD and D⁵.', steps: [
            'DA: row 1 of A is multiplied by 2 and row 2 by 3, giving rows (2, 4) and (9, 12).',
            'AD: column 1 of A is multiplied by 2 and column 2 by 3, giving rows (2, 6) and (6, 12).',
            'So DA ≠ AD: scaling the rows is not the same as scaling the columns.',
            'D⁵ = diag(2⁵, 3⁵) = diag(32, 243), with no matrix multiplication needed.'
          ], answer: 'DA has rows (2, 4) and (9, 12); AD has rows (2, 6) and (6, 12); D⁵ = diag(32, 243).' },
          { t: 'p', text: 'Easy diagonal powers foreshadow the most useful trick in the course. If A can be written as PDP⁻¹ with D diagonal (P⁻¹ is the **inverse** of P, the matrix that undoes it, coming in the next part), then Aᵏ = PDᵏP⁻¹, because the inner P⁻¹P pairs cancel, and a hard power becomes an easy one. Finding such a P and D is called **diagonalisation**, and it uses the eigenvalues and eigenvectors of the final unit; the Learn topic **Eigenvalues and eigenvectors** gives a preview.' },
          { t: 'p', text: 'Large matrices are often easier to handle in **blocks**: draw lines between some rows and some columns and treat each piece as a single entry. Two block matrices multiply by the usual row-times-column rule applied to the blocks, provided the pieces fit together. The one thing to watch is order inside each product, since the blocks are matrices and need not commute. A **block diagonal** matrix, with square blocks down the diagonal and zeros elsewhere, describes two separate systems side by side: one block acts on the first group of coordinates, the other on the rest, and they never mix.' },
          { t: 'matrix', label: 'M =', rows: [['1', '0', '1', '2'], ['0', '1', '3', '4'], ['0', '0', '1', '0'], ['0', '0', '0', '1']] },
          { t: 'example', title: 'Powers in blocks', question: 'The 4 × 4 matrix M shown is, in 2 × 2 blocks, [[I, B], [O, I]], where B has rows (1, 2) and (3, 4). Find M² and M³ using blocks.', steps: [
            'Multiply the blocks like entries, keeping the order: M² = [[I·I + B·O, I·B + B·I], [O·I + I·O, O·B + I·I]].',
            'That simplifies to [[I, 2B], [O, I]]: the top-right block doubles and the others stay the same.',
            'Then M³ = M²M = [[I, 2B + B], [O, I]] = [[I, 3B], [O, I]]. In general Mⁿ = [[I, nB], [O, I]], just like powers of a shear.',
            'So the top-right block of M³ is 3B, with rows (3, 6) and (9, 12), and M³ has rows (1, 0, 3, 6), (0, 1, 9, 12), (0, 0, 1, 0) and (0, 0, 0, 1).'
          ], answer: 'M² = [[I, 2B], [O, I]] and M³ = [[I, 3B], [O, I]], whose top-right block has rows (3, 6) and (9, 12).' },
          {
            t: 'code',
            title: 'Blocks, triangles and symmetry',
            code: `import numpy as np
from numpy.linalg import matrix_power

I = np.eye(2, dtype=int)
O = np.zeros((2, 2), dtype=int)
B = np.array([[1, 2], [3, 4]])
M = np.block([[I, B], [O, I]])
print('M^3 =')
print(matrix_power(M, 3))
same = np.array_equal(matrix_power(M, 3), np.block([[I, 3 * B], [O, I]]))
print('equals [[I, 3B], [O, I]]:', same)

U1 = np.array([[2, 1, 4], [0, 3, -1], [0, 0, 5]])
U2 = np.array([[1, 0, 2], [0, 2, 1], [0, 0, -1]])
U = U1 @ U2
print('U1 U2 =', U.tolist())
print('upper triangular:', np.array_equal(U, np.triu(U)))

A = np.array([[1, 2, 0], [3, -1, 4]])
S = A.T @ A
print('A^T A is symmetric:', np.array_equal(S, S.T))`,
            output: `M^3 =
[[ 1  0  3  6]
 [ 0  1  9 12]
 [ 0  0  1  0]
 [ 0  0  0  1]]
equals [[I, 3B], [O, I]]: True
U1 U2 = [[2, 2, 1], [0, 6, 4], [0, 0, -5]]
upper triangular: True
A^T A is symmetric: True`,
            explain: [
              '`np.block` assembles a big matrix from blocks, exactly as written on paper. M³ comes out as [[I, 3B], [O, I]], confirming the block calculation.',
              'The product of the two upper triangular matrices is upper triangular, and its diagonal (2, 6, −5) is the entry-by-entry product of their diagonals (2, 3, 5) and (1, 2, −1). `np.triu` keeps the upper triangle and zeros the rest.',
              'AᵀA is symmetric although A is not even square. Matrices of this form are the heart of least squares in the third part of the course.'
            ]
          },
          { t: 'p', text: 'Now an application where powers count something. A **network** (or graph) is a set of nodes joined by links: towns and roads, computers and cables, stations and rail lines. Number the nodes 1 to n and build the **adjacency matrix** A, with aᵢⱼ = 1 if there is a link from i to j and 0 if not. A **walk** of length k is a route of k steps along links, which may revisit nodes and links. The chart shows four towns joined by five two-way roads: 1–2, 2–3, 3–4, 4–1 and the diagonal 1–3.' },
          { t: 'chart', chart: {
            title: 'Four towns and five roads',
            series: [
              { kind: 'line', x: [0, 2, 2, 0, 0, 2], y: [0, 0, 2, 2, 0, 2], label: 'roads' },
              { kind: 'scatter', x: [0, 2, 2, 0], y: [0, 0, 2, 2], label: 'towns' }
            ],
            marks: [{ x: 0, y: 0, label: 'town 1' }, { x: 2, y: 0, label: 'town 2' }, { x: 2, y: 2, label: 'town 3' }, { x: 0, y: 2, label: 'town 4' }]
          } },
          { t: 'matrix', label: 'A =', rows: [['0', '1', '1', '1'], ['1', '0', '1', '0'], ['1', '1', '0', '1'], ['1', '0', '1', '0']] },
          { t: 'p', text: 'Why should powers count walks? Look at A². Its (i, j) entry is Σₖ aᵢₖaₖⱼ. The term aᵢₖaₖⱼ is 1 exactly when there is a link from i to k and a link from k to j, that is, when i → k → j is a walk of length 2, and 0 otherwise. So the sum counts the two-step walks from i to j, one for each possible middle stop k. The same argument with Aᵏ⁺¹ = AᵏA extends this to every length: a walk of length k + 1 to j is a walk of length k to some node l, followed by one step from l to j.' },
          { t: 'box', kind: 'theorem', title: 'Counting walks', text: [
            'If A is the adjacency matrix of a network, the (i, j) entry of Aᵏ is the number of walks of length k from node i to node j.',
            'When every link is two-way, A is symmetric and the diagonal entry (A²)ᵢᵢ is the number of links at node i, its **degree**.',
            'The trace of A³ (the sum of its diagonal) is 6 times the number of triangles: each triangle gives 3 starting points times 2 directions of closed walk.'
          ] },
          { t: 'example', title: 'Walks between towns', question: 'In the network of four towns, how many walks of length 2 go from town 1 to town 3? How many of length 3? List them, and count the triangles.', steps: [
            '(A²)₁₃ = (row 1)·(column 3) = (0, 1, 1, 1)·(1, 1, 0, 1) = 0 + 1 + 0 + 1 = 2: the walks 1 → 2 → 3 and 1 → 4 → 3.',
            'Doing this for every entry, A² has rows (3, 1, 2, 1), (1, 2, 1, 2), (2, 1, 3, 1) and (1, 2, 1, 2). Its diagonal (3, 2, 3, 2) is the number of roads at each town ✓',
            '(A³)₁₃ = (row 1 of A²)·(column 3 of A) = (3, 1, 2, 1)·(1, 1, 0, 1) = 3 + 1 + 0 + 1 = 5.',
            'The five walks: 1 → 2 → 1 → 3, 1 → 4 → 1 → 3, 1 → 3 → 1 → 3, 1 → 3 → 2 → 3 and 1 → 3 → 4 → 3 ✓',
            'A³ has diagonal (4, 2, 4, 2), so its trace is 12 and there are 12 ÷ 6 = 2 triangles: 1–2–3 and 1–3–4.'
          ], answer: '2 walks of length 2 and 5 of length 3 go from town 1 to town 3, and the network has 2 triangles.' },
          {
            t: 'code',
            title: 'Counting walks with matrix powers',
            code: `import itertools
import numpy as np
from numpy.linalg import matrix_power

A = np.array([[0, 1, 1, 1],
              [1, 0, 1, 0],
              [1, 1, 0, 1],
              [1, 0, 1, 0]])
for k in [1, 2, 3, 4]:
    count = matrix_power(A, k)[0, 2]
    print(f'walks of length {k} from town 1 to town 3: {count}')

# brute force: try every choice of the two middle stops
walks = []
for mid in itertools.product(range(4), repeat=2):
    route = (0,) + mid + (2,)
    if all(A[route[s], route[s + 1]] for s in range(3)):
        walks.append('-'.join(str(n + 1) for n in route))
print('the length-3 walks:', ', '.join(walks))
print('triangles:', np.trace(matrix_power(A, 3)) // 6)`,
            output: `walks of length 1 from town 1 to town 3: 1
walks of length 2 from town 1 to town 3: 2
walks of length 3 from town 1 to town 3: 5
walks of length 4 from town 1 to town 3: 14
the length-3 walks: 1-2-1-3, 1-3-1-3, 1-3-2-3, 1-3-4-3, 1-4-1-3
triangles: 2`,
            explain: [
              '`matrix_power(A, k)[0, 2]` is the (1, 3) entry of Aᵏ, since NumPy counts from 0. The counts 1, 2, 5, 14 grow quickly; in the final unit you will see that they grow roughly like powers of the largest eigenvalue of A.',
              'The brute-force loop tries all 16 choices of the two middle stops and keeps the routes in which every step is a road. It finds the same 5 walks, but its work grows exponentially with the length of the walk, while a matrix power does not.',
              'The trace of A³ is 12, and each triangle is counted 6 times, so there are 2 triangles.'
            ]
          },
          { t: 'p', text: 'Links can also be one-way: one-way streets, links between web pages, or which species feeds on which in a food web. Then aᵢⱼ = 1 means a link from i to j, A need not be symmetric, and the theorem counts walks that follow the arrows. Replace the 0s and 1s by the probabilities of moving from one state to the next and you have the transition matrix of a **Markov chain**, whose powers give the probabilities after k steps. Markov chains and the steady states they settle into are a highlight of the eigenvalue unit at the end of the course.' },
          { t: 'check', q: 'For a network with two-way links and adjacency matrix A, what do the diagonal entries of A² count? And for a one-way network, what does (A²)ᵢⱼ = 0 tell you?', a: '(A²)ᵢᵢ counts the walks i → k → i, one for each neighbour k of i, so it is the number of links at node i. In a one-way network, (A²)ᵢⱼ = 0 means there is no route from i to j in exactly two steps along the arrows.' },
          { t: 'note', text: 'Pitfalls. (A + B)² = A² + 2AB + B² only when AB = BA, so expand brackets carefully and keep every product in its order. In NumPy, `A ** 2` squares each entry; use `A @ A` or `matrix_power`. The transpose of a product reverses the order, (AB)ᵀ = BᵀAᵀ, and so will the inverse. Only square matrices have powers. And an adjacency matrix counts walks, which may repeat nodes, not paths that visit each node at most once.' },
          { t: 'p', text: 'This completes the first part of the course. You can handle vectors in any dimension, measure them with the dot product, describe lines, planes and spans, and treat matrices as tables, as transformations and as algebraic objects. The next part puts these tools to work on the central problem of linear algebra: solving Ax = b by Gaussian elimination, and understanding through determinants and inverses when a matrix can be undone.' }
        ],
        practice: [
          { q: 'With A (rows (1, 1), (0, 1)) and B (rows (1, 0), (1, 1)) from the first example, compute (A − B)(A + B) and A² − B², and show that they differ by AB − BA.', a: 'A − B has rows (0, 1) and (−1, 0), and A + B has rows (2, 1) and (1, 2), so (A − B)(A + B) has rows (1, 2) and (−2, −1). A² − B² has rows (1 − 1, 2 − 0) = (0, 2) and (0 − 2, 1 − 1) = (−2, 0). The difference has rows (1, 0) and (0, −1), which is AB − BA: AB has rows (2, 1), (1, 1) and BA has rows (1, 1), (1, 2) ✓' },
          { q: 'Let A have rows (1, 2) and (0, 1). Find A², A³ and guess Aⁿ. Then prove your guess by induction.', a: 'A² has rows (1, 4) and (0, 1); A³ has rows (1, 6) and (0, 1). Guess: Aⁿ has rows (1, 2n) and (0, 1). It holds for n = 1. If it holds for n, then Aⁿ⁺¹ = AⁿA has row 1 equal to (1×1 + 2n×0, 1×2 + 2n×1) = (1, 2n + 2) and row 2 equal to (0, 1), which is the formula for n + 1. So it holds for every n ≥ 1.' },
          { q: 'A one-way network has links 1 → 2, 2 → 3, 3 → 1 and 1 → 3. Write down its adjacency matrix A, compute A² and A³, and say how many walks of length 2 and of length 3 lead from node 1 back to node 1.', a: 'A has rows (0, 1, 1), (0, 0, 1) and (1, 0, 0). A² has rows (1, 0, 1), (1, 0, 0) and (0, 1, 1). A³ = A²A has rows (1, 1, 1), (0, 1, 1) and (1, 0, 1). So (A²)₁₁ = 1, the walk 1 → 3 → 1, and (A³)₁₁ = 1, the walk 1 → 2 → 3 → 1.' },
          { q: 'Show that the product of two 2 × 2 upper triangular matrices is upper triangular, and find its diagonal entries.', a: 'Take rows (a, b), (0, c) and rows (d, e), (0, f). The product has row 1 equal to (ad + b×0, ae + bf) = (ad, ae + bf) and row 2 equal to (0×d + c×0, 0×e + cf) = (0, cf). The bottom-left entry is 0, so the product is upper triangular, and its diagonal entries ad and cf are the products of the diagonal entries.' }
        ],
        exercises: [
          {
            task: 'For the four towns (adjacency matrix A with rows (0, 1, 1, 1), (1, 0, 1, 0), (1, 1, 0, 1) and (1, 0, 1, 0)), use `matrix_power` to count the walks of length 4 from town 2 to town 4. Print `walks of length 4 from 2 to 4: N`.',
            starter: `import numpy as np
from numpy.linalg import matrix_power

A = np.array([[0, 1, 1, 1],
              [1, 0, 1, 0],
              [1, 1, 0, 1],
              [1, 0, 1, 0]])
n = 0  # replace with the right entry of A^4
print(f'walks of length 4 from 2 to 4: {n}')`,
            hint: 'Town 2 is row index 1 and town 4 is column index 3, because NumPy counts from 0.',
            solution: `import numpy as np
from numpy.linalg import matrix_power

A = np.array([[0, 1, 1, 1],
              [1, 0, 1, 0],
              [1, 1, 0, 1],
              [1, 0, 1, 0]])
n = matrix_power(A, 4)[1, 3]
print(f'walks of length 4 from 2 to 4: {n}')`,
            output: `walks of length 4 from 2 to 4: 10`
          },
          {
            task: 'A network of 5 nodes has two-way links 1–2, 1–3, 2–3, 2–4, 3–4, 3–5 and 4–5. Build its adjacency matrix from the list of links, then print the degrees (the diagonal of A²) as `degrees: [d1, d2, d3, d4, d5]` and the number of triangles (the trace of A³ divided by 6) as `triangles: T`.',
            starter: `import numpy as np
from numpy.linalg import matrix_power

links = [(1, 2), (1, 3), (2, 3), (2, 4), (3, 4), (3, 5), (4, 5)]
A = np.zeros((5, 5), dtype=int)
# set A[i - 1, j - 1] and A[j - 1, i - 1] to 1 for each link
degrees = [0] * 5
triangles = 0
print('degrees:', degrees)
print('triangles:', triangles)`,
            hint: 'Loop over the links to fill A. Then `np.diag(A @ A).tolist()` gives the degrees as plain numbers, and `int(np.trace(matrix_power(A, 3))) // 6` the triangles.',
            solution: `import numpy as np
from numpy.linalg import matrix_power

links = [(1, 2), (1, 3), (2, 3), (2, 4), (3, 4), (3, 5), (4, 5)]
A = np.zeros((5, 5), dtype=int)
for i, j in links:
    A[i - 1, j - 1] = 1
    A[j - 1, i - 1] = 1
degrees = np.diag(A @ A).tolist()
triangles = int(np.trace(matrix_power(A, 3))) // 6
print('degrees:', degrees)
print('triangles:', triangles)`,
            output: `degrees: [2, 3, 4, 3, 2]
triangles: 3`
          },
          {
            task: 'For each angle in [45, 120, 72], find the smallest k ≥ 1 for which the rotation matrix R satisfies Rᵏ = I (test with `np.allclose`, multiplying by R one step at a time). Print one line per angle in the form `<angle> degrees: k = <k>`, for example `90 degrees: k = 4`.',
            starter: `import math
import numpy as np

def rotation(deg):
    t = math.radians(deg)
    return np.array([[math.cos(t), -math.sin(t)],
                     [math.sin(t), math.cos(t)]])

for deg in [45, 120, 72]:
    R = rotation(deg)
    k = 1
    # keep multiplying until the power equals the identity
    print(f'{deg} degrees: k = {k}')`,
            hint: 'Keep a running power P, starting at R. While `np.allclose(P, np.eye(2))` is False, set P = P @ R and add 1 to k.',
            solution: `import math
import numpy as np

def rotation(deg):
    t = math.radians(deg)
    return np.array([[math.cos(t), -math.sin(t)],
                     [math.sin(t), math.cos(t)]])

for deg in [45, 120, 72]:
    R = rotation(deg)
    P = R
    k = 1
    while not np.allclose(P, np.eye(2)):
        P = P @ R
        k += 1
    print(f'{deg} degrees: k = {k}')`,
            output: `45 degrees: k = 8
120 degrees: k = 3
72 degrees: k = 5`
          }
        ]
      },
    ]
  }
];
