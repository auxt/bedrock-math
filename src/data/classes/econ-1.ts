import type { ClassUnit } from './types';

// Economic models: markets and equilibrium, optimisation in economics.
export const ECON_1: ClassUnit[] = [
  {
    id: 'econ-markets',
    title: 'Markets and equilibrium',
    summary: 'Build demand and supply from scratch, find where they balance, measure how strongly buyers respond with elasticity, and use integrals and matrices to analyse surplus, taxes and linked markets.',
    lessons: [
      {
        id: 'econ-supply-demand',
        title: 'Supply, demand and equilibrium',
        summary: 'Write demand and supply as functions of price, solve for the equilibrium by hand, with matrices and numerically, and work out how it moves when something outside the market changes.',
        blocks: [
          { t: 'p', text: "Much of economics starts from one simple object: a **market**, where buyers and sellers trade one good. This class builds economic models the way physicists model motion: write behaviour down as equations, solve them, then ask how the answer moves when something changes. You will use the tools of the Calculus and Matrix algebra classes, but no economics is assumed: every economic idea is built from scratch." },
          { t: 'p', text: "Take a concrete market: fresh loaves of bread in a small town over one week. Two numbers describe it: the **price** P (£ per loaf) and the **quantity** Q (loaves per week). The numbers here are illustrative, chosen to keep the arithmetic clean, but the shapes are the ones economists find again and again in real data." },
          { t: 'p', text: "Start with the buyers. At a high price some people skip bread, buy one loaf instead of two, or bake their own. The **demand function** records how many loaves buyers want at each price, Qd = D(P). Suppose Qd = 1000 − 200P. At £2 buyers want 600 loaves, at £3 they want 400, and at £5 nobody buys. Each extra £1 on the price loses 200 loaves of sales: the slope is dQd/dP = −200." },
          { t: 'p', text: "A demand function holds everything else fixed: incomes, the prices of other goods, tastes and the number of people in town. Economists call this **ceteris paribus**, Latin for “other things being equal”. Those other things are hidden inside the constant 1000, and we bring them back below. The **law of demand** says that, other things equal, a higher price means a smaller quantity demanded: D′(P) < 0." },
          { t: 'p', text: "Now the sellers. A higher price makes it worth baking more: ovens run longer and bakeries that could not cover their costs at a low price join in. The **supply function** Qs = S(P) records how many loaves sellers offer at each price. Take Qs = −200 + 400P: 600 loaves at £2 and 1000 at £3. Nothing is supplied below 50p, so the formula only applies where Qs ≥ 0. Supply slopes upwards, S′(P) > 0, because producing more costs more at the margin; the lesson on costs and profit maximisation derives a supply curve from a firm’s costs." },
          { t: 'box', kind: 'definition', title: 'Demand, supply and equilibrium', text: [
            "A **demand function** Qd = D(P) gives the quantity buyers want at each price P, holding incomes, other prices and tastes fixed. Normally D′(P) < 0.",
            "A **supply function** Qs = S(P) gives the quantity sellers want to sell at each price, holding input prices, technology and the number of firms fixed. Normally S′(P) > 0.",
            "An **equilibrium** is a price P* at which quantity demanded equals quantity supplied: D(P*) = S(P*). The common value Q* = D(P*) = S(P*) is the equilibrium quantity.",
            "Linear case: Qd = a − bP and Qs = c + dP with b, d > 0 give `P* = (a − c) ÷ (b + d)` and `Q* = (ad + bc) ÷ (b + d)`."
          ] },
          { t: 'p', text: "Why that formula? Setting a − bP = c + dP gives a − c = (b + d)P, so P* = (a − c) ÷ (b + d). Substituting into demand, Q* = (a(b + d) − b(a − c)) ÷ (b + d) = (ad + bc) ÷ (b + d). A sensible equilibrium also needs P* > 0 and Q* > 0, that is a > c and ad + bc > 0." },
          { t: 'example', title: 'The market for loaves', question: 'Demand is Qd = 1000 − 200P and supply is Qs = −200 + 400P. Find the equilibrium price and quantity, and check that both sides agree.', steps: [
            'Set Qd = Qs: 1000 − 200P = −200 + 400P.',
            'Collect terms: 1000 + 200 = 400P + 200P, so 1200 = 600P and P* = 2.',
            'Quantity from demand: Q* = 1000 − 200 × 2 = 600.',
            'Check with supply: −200 + 400 × 2 = 600 ✓. The formula agrees: P* = (1000 − (−200)) ÷ (200 + 400) = 1200 ÷ 600 = 2.',
            'Interpretation: at £2 a loaf, buyers want exactly the 600 loaves a week that bakers want to bake. At any other price one side is disappointed.'
          ], answer: 'P* = £2.00 a loaf and Q* = 600 loaves a week.' },
          { t: 'p', text: "Why should the market end up at P*? At £3 bakers offer 1000 loaves but buyers want 400: an **excess supply** of 600, so unsold bread piles up and sellers cut prices. At £1 buyers want 800 but only 200 are baked: an **excess demand**, so shelves empty early and sellers find they can charge more. The excess demand function Z(P) = D(P) − S(P) = 1200 − 600P is positive below £2, negative above it and zero at equilibrium, so a price that rises when Z > 0 and falls when Z < 0 is pushed towards P* from either side." },
          { t: 'p', text: "A simple model of this is `dP/dt = k × Z(P)` with a speed k > 0, a first-order linear differential equation (see Differential equations in the Learn tab). Since Z(P) = −(b + d)(P − P*), its solution is P(t) = P* + (P(0) − P*)e^(−k(b + d)t): the gap shrinks exponentially because b + d > 0. The code steps it forward one week at a time." },
          {
            t: 'code',
            title: 'Equilibrium by formula, and a price that finds it',
            code: `a, b = 1000, 200      # demand: Qd = a - b*P
c, d = -200, 400      # supply: Qs = c + d*P

P_star = (a - c) / (b + d)
Q_star = (a * d + b * c) / (b + d)
print(f'P* = {P_star:.2f}, Q* = {Q_star:.1f}')
print(f'demand at P*: {a - b * P_star:.1f}, '
      f'supply at P*: {c + d * P_star:.1f}')

# price adjustment: P_new = P + h * k * Z(P), one week per step
k, h = 0.001, 1.0
P = 3.0
for week in range(7):
    Z = (a - b * P) - (c + d * P)          # excess demand
    print(f'week {week}: P = {P:.4f}, excess demand = {Z:7.1f}')
    P = P + h * k * Z`,
            output: `P* = 2.00, Q* = 600.0
demand at P*: 600.0, supply at P*: 600.0
week 0: P = 3.0000, excess demand =  -600.0
week 1: P = 2.4000, excess demand =  -240.0
week 2: P = 2.1600, excess demand =   -96.0
week 3: P = 2.0640, excess demand =   -38.4
week 4: P = 2.0256, excess demand =   -15.4
week 5: P = 2.0102, excess demand =    -6.1
week 6: P = 2.0041, excess demand =    -2.5`,
            explain: [
              'The first lines are the equilibrium formulas; the second print confirms that demand and supply agree at P*.',
              'The loop is Euler’s method for dP/dt = kZ(P) with a one-week step. Each step multiplies the gap P − P* by 1 − hk(b + d) = 0.4, so the excess supply shrinks to 40% every week.',
              'Try k = 0.004: the factor becomes −1.4 and the price overshoots by more each week. Step-by-step adjustment can explode even when the smooth model is stable, as the cobweb model in the lesson on difference equations shows.'
            ]
          },
          { t: 'p', text: "Economists draw these with a convention going back to Alfred Marshall’s Principles of Economics (1890): **price goes on the vertical axis**, even though price is the input to D and S. So the demand line you see is the **inverse demand function** P = (a − Q) ÷ b = 5 − Q/200, and the supply line is P = (Q − c) ÷ d = 0.5 + Q/400. They cross at the equilibrium E." },
          { t: 'chart', chart: {
            title: 'The loaf market',
            xlabel: 'loaves per week (Q)',
            ylabel: 'price (£ per loaf)',
            series: [
              { kind: 'line', x: [0, 1000], y: [5, 0], label: 'demand, Y = £30,000' },
              { kind: 'line', x: [0, 1120], y: [5.6, 0], label: 'demand, Y = £36,000', dashed: true },
              { kind: 'line', x: [0, 1000], y: [0.5, 3], label: 'supply' }
            ],
            marks: [{ x: 600, y: 2, label: 'E' }, { x: 680, y: 2.2, label: 'E′' }]
          } },
          { t: 'p', text: "Now bring back the things held fixed. Suppose demand depends on average household income Y (£ a year) as Qd = 400 − 200P + 0.02Y. With Y = £30,000 the intercept is 1000, as before. If incomes rise to £36,000 it becomes 1120 and the whole line moves 120 loaves to the right: a **shift of demand** (dashed in the chart). A change in the good’s own price is instead a **movement along** the curve. Mixing up the two is the classic beginner’s error: a price change moves buyers along their demand curve; it does not shift it." },
          { t: 'p', text: "Supply has its own shifters: the prices of flour and energy, wages, technology and the number of bakeries. If flour becomes dearer, supply might fall to Qs = −320 + 400P. Then P* = 1320 ÷ 600 = 2.2 but Q* = 1000 − 440 = 560. A rise in demand raises price and quantity together; a fall in supply raises price but lowers quantity. That pattern is how economists tell the two kinds of shock apart in data." },
          { t: 'example', title: 'Incomes rise', question: 'With demand Qd = 400 − 200P + 0.02Y and supply Qs = −200 + 400P, find the equilibrium when Y = £30,000 and when Y = £36,000. How is the rise in demand split between price and quantity?', steps: [
            'Y = 30,000: the intercept is 400 + 0.02 × 30,000 = 1000, so P* = 2 and Q* = 600 as before.',
            'Y = 36,000: the intercept is 1120, so 1120 − 200P = −200 + 400P, 1320 = 600P and P* = 2.2.',
            'Q* = 1120 − 440 = 680, and supply gives −200 + 880 = 680 ✓.',
            'Demand rose by 120 loaves at the old price, but the quantity traded rose by only 80: the 20p price rise choked off 200 × 0.20 = 40 loaves.'
          ], answer: 'The price rises from £2.00 to £2.20 and the quantity from 600 to 680: two-thirds of the demand shift shows up as extra quantity.' },
          { t: 'box', kind: 'theorem', title: 'Comparative statics of one market', text: [
            "**Comparative statics** compares equilibria before and after a parameter changes, without tracing the path between them.",
            "Linear market: `∂P*/∂a = 1 ÷ (b + d) > 0` and `∂Q*/∂a = d ÷ (b + d) > 0` for a demand shift; `∂P*/∂c = −1 ÷ (b + d) < 0` and `∂Q*/∂c = b ÷ (b + d) > 0` for a supply shift.",
            "General market D(P, α) = S(P) with a demand shifter α: differentiating both sides with respect to α gives D_P × dP*/dα + D_α = S′(P*) × dP*/dα, so `dP*/dα = D_α ÷ (S′(P*) − D_P)`.",
            "Because S′ > 0 and D_P < 0 the denominator is positive: anything that raises demand (D_α > 0) raises the equilibrium price."
          ] },
          { t: 'p', text: "The linear results come from differentiating the formulas for P* and Q* (see Partial derivatives). The share d ÷ (b + d) = 2/3 explains the example; if supply were very steep (d small), almost all of a demand shift would go into the price. The general rule is the implicit function theorem at work, and the lesson on comparative statics in IS-LM uses it with two equations and a Jacobian matrix." },
          { t: 'check', q: 'In the loaf market a new bakery opens and supply becomes Qs = −80 + 400P. Use the box to predict the change in P* and Q* before solving, then solve to confirm.', a: 'c rises by 120, so ΔP* = −120 ÷ 600 = −0.20 and ΔQ* = 200 × 120 ÷ 600 = +40. Solving 1000 − 200P = −80 + 400P gives P* = 1080 ÷ 600 = 1.80 and Q* = 1000 − 360 = 640 ✓.' },
          { t: 'p', text: "Another view scales up to many markets at once. Treat Q and P as two unknowns: demand says Q + bP = a and supply says Q − dP = c. For the loaf market that is the linear system below, as an augmented matrix." },
          { t: 'matrix', label: 'Loaf market, unknowns (Q, P):', rows: [['1', '200', '1000'], ['1', '−400', '−200']], aug: 2 },
          { t: 'p', text: "Subtracting row 2 from row 1 gives 600P = 1200: Gaussian elimination, as in the Matrix algebra class. The determinant is 1 × (−400) − 200 × 1 = −600; in general it is −(b + d), never zero when the curves slope in opposite directions, so there is exactly one solution. For one market this is more machinery than needed, but for linked markets (in the lesson on taxes and surplus) and for IS-LM it is the natural way to work." },
          {
            t: 'code',
            title: 'Solve the market as a linear system',
            code: `import numpy as np

def equilibrium(a, b, c, d):
    """Solve Q + b*P = a and Q - d*P = c for (Q, P)."""
    A = np.array([[1.0, b], [1.0, -d]])
    v = np.array([a, c], dtype=float)
    if abs(np.linalg.det(A)) < 1e-12:
        return None
    Q, P = np.linalg.solve(A, v)
    return float(Q), float(P)

cases = [('original', 1000, -200), ('incomes up', 1120, -200),
         ('flour dearer', 1000, -320), ('new bakery', 1000, -80)]
for label, a, c in cases:
    Q, P = equilibrium(a, 200, c, 400)
    print(f'{label:12}  P* = {P:.2f}  Q* = {Q:.1f}')`,
            output: `original      P* = 2.00  Q* = 600.0
incomes up    P* = 2.20  Q* = 680.0
flour dearer  P* = 2.20  Q* = 560.0
new bakery    P* = 1.80  Q* = 640.0`,
            explain: [
              'Each row of `A` holds the coefficients of (Q, P) in one equation and `v` holds the right-hand sides: the augmented matrix above, split at the bar.',
              'The determinant test guards against parallel demand and supply lines (b + d = 0), where in-browser NumPy would return nan rather than stop with an error.',
              'The table is comparative statics in action: a rise in demand lifts both P* and Q*; a fall in supply lifts P* but lowers Q*; a rise in supply lowers P* and raises Q*.'
            ]
          },
          {
            t: 'code',
            title: 'Draw the market',
            code: `from bedrock import plot, show

def inverse_demand(Q, a=1000, b=200):
    return (a - Q) / b

def inverse_supply(Q, c=-200, d=400):
    return (Q - c) / d

Qs = [10 * i for i in range(101)]           # 0 to 1000 loaves
plot(Qs, [inverse_demand(Q) for Q in Qs], label='demand, Y = 30,000')
Q2 = [10 * i for i in range(113)]           # 0 to 1120 loaves
plot(Q2, [inverse_demand(Q, a=1120) for Q in Q2],
     label='demand, Y = 36,000')
plot(Qs, [inverse_supply(Q) for Q in Qs], label='supply')
show(title='The loaf market', xlabel='loaves per week',
     ylabel='price (£ per loaf)')

for Q in [500, 600, 700]:
    print(f'Q = {Q}: buyers will pay up to £{inverse_demand(Q):.2f}, '
          f'bakers need £{inverse_supply(Q):.2f}')`,
            output: `Q = 500: buyers will pay up to £2.50, bakers need £1.75
Q = 600: buyers will pay up to £2.00, bakers need £2.00
Q = 700: buyers will pay up to £1.50, bakers need £2.25`,
            explain: [
              'Price goes on the vertical axis, so the code plots the inverse functions P = (a − Q) ÷ b and P = (Q − c) ÷ d against Q.',
              'Inverse demand at Q is the most the buyer of the Qth loaf will pay; inverse supply is the least a baker needs to bake it. Left of Q* = 600 a loaf is worth more to its buyer than it costs to bake, and that gap is the idea behind consumer and producer surplus in the lesson on taxes and surplus.',
              'The demand shift moves the crossing point up along the supply curve, from E to E′.'
            ]
          },
          { t: 'p', text: "Straight lines are only a first approximation: real demand often flattens at high prices and supply steepens as capacity runs out. Some curved markets can still be solved by hand." },
          { t: 'example', title: 'A non-linear market', question: 'Demand is Qd = A ÷ P and supply is Qs = kP², with A = 1200 and k = 150. Find P* and Q*, then the new equilibrium if A rises by 10%.', steps: [
            'Equilibrium needs A ÷ P = kP², so P³ = A ÷ k and P* = (A ÷ k)^(1/3).',
            'P³ = 1200 ÷ 150 = 8, so P* = 2 and Q* = 1200 ÷ 2 = 600: the same point as the linear market, on curves of a different shape.',
            'In general Q* = A ÷ P* = A^(2/3) × k^(1/3) (see Laws of indices).',
            'If A becomes 1.1A, P* is multiplied by 1.1^(1/3) ≈ 1.0323 and Q* by 1.1^(2/3) ≈ 1.0656, giving P* ≈ 2.065 and Q* ≈ 639.4.'
          ], answer: 'P* = £2 and Q* = 600; after a 10% rise in demand, P* ≈ £2.06 (up about 3.2%) and Q* ≈ 639 (up about 6.6%).' },
          { t: 'p', text: "Now take demand Qd = 1600e^(−0.4P) with supply Qs = −200 + 400P. No algebra isolates P, but the excess demand Z(P) = 1600e^(−0.4P) + 200 − 400P is continuous, 1800 at P = 0 and about −1583.5 at P = 5. By the intermediate value theorem there is a root in between: bisection (from the Calculus class) traps it, and Newton’s method (see Newton’s method in the Learn tab) gets there faster using Z′(P)." },
          {
            t: 'code',
            title: 'A non-linear market: bisection and Newton',
            code: `import math

def Z(P):
    """Excess demand: Qd - Qs."""
    return 1600 * math.exp(-0.4 * P) - (-200 + 400 * P)

def Z_prime(P):
    return -640 * math.exp(-0.4 * P) - 400

lo, hi = 0.0, 5.0                  # Z(lo) > 0 > Z(hi)
for step in range(30):
    mid = (lo + hi) / 2
    if Z(mid) > 0:
        lo = mid
    else:
        hi = mid
print(f'bisection, 30 halvings: P* = {lo:.6f}')

P = 2.0
for step in range(4):
    P = P - Z(P) / Z_prime(P)
    print(f'Newton step {step + 1}: P = {P:.6f}')
print(f'Q* = {-200 + 400 * P:.1f} loaves at £{P:.2f}')`,
            output: `bisection, 30 halvings: P* = 2.175483
Newton step 1: P = 2.172966
Newton step 2: P = 2.175482
Newton step 3: P = 2.175483
Newton step 4: P = 2.175483
Q* = 670.2 loaves at £2.18`,
            explain: [
              'Bisection keeps an interval [lo, hi] with Z(lo) > 0 > Z(hi) and halves it each time; after 30 halvings it is 5 ÷ 2³⁰ ≈ 5 × 10⁻⁹ wide.',
              'Newton’s method replaces Z by its tangent line and jumps to where the tangent crosses zero: P_new = P − Z(P) ÷ Z′(P). Here Z′(P) = −640e^(−0.4P) − 400 is negative everywhere, so Z can cross zero only once and the equilibrium is unique.',
              'Newton reaches six decimal places in three steps where bisection needed 30 halvings: near the root, the number of correct digits roughly doubles with each Newton step.'
            ]
          },
          { t: 'note', text: "Three traps. A change in the good’s own price moves along a curve; only a change in something held fixed shifts one. Linear formulas have a limited range: a negative quantity means the model has left the region where it applies. And slopes depend on units: measure in pence or dozens and b and d change, which is why the next lesson measures responsiveness with unit-free elasticities." }
        ],
        practice: [
          { q: 'Weekly demand for punnets of strawberries at a market is Qd = 120 − 40P and supply is Qs = 30P − 20 (P in £, Q in hundreds of punnets). (a) Find the equilibrium. (b) Good weather raises demand by 14 at every price. Find the new equilibrium. (c) Check your answer to (b) with the comparative statics formulas.', a: '(a) 120 − 40P = 30P − 20 gives 140 = 70P, so P* = £2 and Q* = 120 − 80 = 40 hundred punnets. (b) Demand becomes Qd = 134 − 40P, and 134 − 40P = 30P − 20 gives 154 = 70P, so P* = £2.20 and Q* = 134 − 88 = 46. (c) ΔP* = Δa ÷ (b + d) = 14 ÷ 70 = 0.20 ✓ and ΔQ* = dΔa ÷ (b + d) = 30 × 14 ÷ 70 = 6 ✓.' },
          { q: 'Write the original strawberry market from problem 1 as a linear system in the unknowns (Q, P), find its determinant and solve it with Cramer’s rule.', a: 'Demand: Q + 40P = 120. Supply: Q − 30P = −20. The coefficient matrix has rows (1, 40) and (1, −30), so det = 1 × (−30) − 40 × 1 = −70. Cramer: Q = (120 × (−30) − 40 × (−20)) ÷ (−70) = (−3600 + 800) ÷ (−70) = 40, and P = (1 × (−20) − 120 × 1) ÷ (−70) = −140 ÷ (−70) = 2. Same answer: Q* = 40, P* = 2.' },
          { q: 'Demand is Qd = 64 ÷ P and supply is Qs = 4P. Find the equilibrium. Then demand doubles to Qd = 128 ÷ P: by what factor do P* and Q* change?', a: 'Before: 64 ÷ P = 4P gives P² = 16, so P* = 4 and Q* = 16. After: 128 ÷ P = 4P gives P² = 32, so P* = √32 = 4√2 ≈ 5.66 and Q* = 4P* = 16√2 ≈ 22.6. Both rise by the factor √2 ≈ 1.41, so doubling demand raises price and quantity by about 41% each.' },
          { q: 'Demand is Qd = a − bP + mY, where Y is income, and supply is Qs = c + dP. Find dP*/dY and dQ*/dY. With the loaf numbers (b = 200, d = 400, m = 0.02), how much do a £1000 rise in income change P* and Q*?', a: 'P* = (a + mY − c) ÷ (b + d), so dP*/dY = m ÷ (b + d). Q* = c + dP*, so dQ*/dY = md ÷ (b + d). With the numbers: dP*/dY = 0.02 ÷ 600 = 1 ÷ 30,000, so £1000 more income raises P* by 1000 ÷ 30,000 ≈ £0.033 (about 3.3p). dQ*/dY = 0.02 × 400 ÷ 600 ≈ 0.01333, so Q* rises by about 13.3 loaves a week.' }
        ],
        exercises: [
          {
            task: 'A town’s weekly market for haircuts has demand Qd = 900 − 30P and supply Qs = −100 + 20P. Use the equilibrium formulas to compute P* and Q*, and print them as `P* = 20.00, Q* = 300.0`.',
            starter: `a, b = 900, 30      # demand: Qd = a - b*P
c, d = -100, 20     # supply: Qs = c + d*P

P_star = 0.0        # replace with the formula
Q_star = 0.0        # replace with the formula
print(f'P* = {P_star:.2f}, Q* = {Q_star:.1f}')`,
            hint: 'P* = (a − c) ÷ (b + d). Then put P* into demand: Q* = a − b × P*.',
            solution: `a, b = 900, 30      # demand: Qd = a - b*P
c, d = -100, 20     # supply: Qs = c + d*P

P_star = (a - c) / (b + d)
Q_star = a - b * P_star
print(f'P* = {P_star:.2f}, Q* = {Q_star:.1f}')`,
            output: `P* = 20.00, Q* = 300.0`
          },
          {
            task: 'Demand is Qd = 800e^(−0.25P) and supply is Qs = 50P. Write the excess demand Z(P) = Qd − Qs, use bisection on the interval [0, 20] with 50 halvings to find the equilibrium price, and print `P* = 4.8087, Q* = 240.4` (price to 4 decimal places, quantity to 1).',
            starter: `import math

def Z(P):
    return 0.0      # replace with Qd - Qs

lo, hi = 0.0, 20.0
# halve the interval 50 times here

P = lo
print(f'P* = {P:.4f}, Q* = {50 * P:.1f}')`,
            hint: 'Z(P) = 800 × math.exp(−0.25 × P) − 50 × P. In a loop of 50 steps, set mid = (lo + hi) / 2; if Z(mid) > 0 the root is to the right, so set lo = mid, otherwise set hi = mid.',
            solution: `import math

def Z(P):
    return 800 * math.exp(-0.25 * P) - 50 * P

lo, hi = 0.0, 20.0
for step in range(50):
    mid = (lo + hi) / 2
    if Z(mid) > 0:
        lo = mid
    else:
        hi = mid

P = lo
print(f'P* = {P:.4f}, Q* = {50 * P:.1f}')`,
            output: `P* = 4.8087, Q* = 240.4`
          },
          {
            task: 'For demand Qd = a − 200P and supply Qs = −200 + 400P, print the equilibrium for a = 1000, 1060, 1120 and 1180, one line each like `a = 1000: P* = 2.00, Q* = 600.0`. Then estimate ∂P*/∂a from the first two cases as (change in P*) ÷ 60 and print it as `dP*/da = 0.001667`.',
            starter: `b, c, d = 200, -200, 400
prices = []
for a in [1000, 1060, 1120, 1180]:
    P = 0.0          # the equilibrium price for this a
    Q = 0.0          # the equilibrium quantity
    prices.append(P)
    print(f'a = {a}: P* = {P:.2f}, Q* = {Q:.1f}')`,
            hint: 'Inside the loop, P = (a − c) / (b + d) and Q = a − b × P. After the loop, the slope is (prices[1] − prices[0]) / 60.',
            solution: `b, c, d = 200, -200, 400
prices = []
for a in [1000, 1060, 1120, 1180]:
    P = (a - c) / (b + d)
    Q = a - b * P
    prices.append(P)
    print(f'a = {a}: P* = {P:.2f}, Q* = {Q:.1f}')
print(f'dP*/da = {(prices[1] - prices[0]) / 60:.6f}')`,
            output: `a = 1000: P* = 2.00, Q* = 600.0
a = 1060: P* = 2.10, Q* = 640.0
a = 1120: P* = 2.20, Q* = 680.0
a = 1180: P* = 2.30, Q* = 720.0
dP*/da = 0.001667`
          }
        ]
      },
      {
        id: 'econ-elasticity',
        title: 'Elasticity',
        summary: 'Measure how strongly quantity responds to price, income and other prices with arc and point elasticities, and use elasticity to predict what a price change does to revenue.',
        blocks: [
          { t: 'p', text: "In the loaf market, demand fell by 200 loaves for every £1 on the price. Is that a lot? It depends on the units. With prices in pence the same demand reads Qd = 1000 − 2P, a slope of −2; with loaves counted in dozens the slope is about −16.7. A slope changes whenever the units do, so it cannot compare bread with bus fares, or one town with another. Economists use percentages instead: if the price rises by 1%, by what percentage does the quantity change? Percentages have no units (see Percentage change)." },
          { t: 'box', kind: 'definition', title: 'Price elasticity of demand', text: [
            "The **price elasticity of demand** is ε = (percentage change in quantity demanded) ÷ (percentage change in price).",
            "**Arc elasticity** between two points uses the midpoints as bases: `ε = (ΔQ ÷ Q̄) ÷ (ΔP ÷ P̄)`, where Q̄ and P̄ are the averages of the two quantities and of the two prices.",
            "**Point elasticity** is the limit as ΔP → 0: `ε = (dQ/dP) × (P ÷ Q)`.",
            "Demand is **elastic** if |ε| > 1, **inelastic** if |ε| < 1 and **unit elastic** if |ε| = 1. Here ε keeps its sign, so demand elasticities are negative; many textbooks quote |ε| instead."
          ] },
          { t: 'p', text: "Why midpoints? Suppose the price of a loaf rises from £2 to £2.50 and sales fall from 600 to 500. Measured from the start, quantity falls by 100 ÷ 600 = 16.7% while price rises by 25%, a ratio of −0.667. Measured the other way, a cut from £2.50 to £2 raises quantity by 100 ÷ 500 = 20% while price falls by 20%, a ratio of −1. The same stretch of demand curve gives two answers. Using the averages Q̄ = 550 and P̄ = 2.25 as bases gives one answer, whichever way you go." },
          { t: 'example', title: 'Arc elasticity for loaves', question: 'The price of a loaf rises from £2.00 to £2.50 and weekly sales fall from 600 to 500. Find the arc elasticity of demand.', steps: [
            'Quantity: ΔQ = 500 − 600 = −100 and Q̄ = (600 + 500) ÷ 2 = 550, so ΔQ ÷ Q̄ = −0.1818.',
            'Price: ΔP = 0.50 and P̄ = (2.00 + 2.50) ÷ 2 = 2.25, so ΔP ÷ P̄ = 0.2222.',
            'ε = −0.1818 ÷ 0.2222 ≈ −0.818.',
            'Interpretation: over this range each 1% on the price loses about 0.82% of sales. |ε| < 1, so demand is inelastic here.'
          ], answer: 'ε ≈ −0.82: inelastic over this range.' },
          { t: 'p', text: "Arc elasticity is an average over a stretch of the curve. Shrink the stretch: (ΔQ ÷ Q) ÷ (ΔP ÷ P) = (ΔQ ÷ ΔP) × (P ÷ Q), and as ΔP → 0 the first factor becomes the derivative dQ/dP (see Differentiation). That is the point elasticity: the slope, rescaled by P ÷ Q so that the units cancel. For Q = 1000 − 200P at P = 2: ε = −200 × 2 ÷ 600 ≈ −0.667." },
          {
            t: 'code',
            title: 'From arc to point elasticity',
            code: `def Q(P):
    return 1000 - 200 * P            # loaf demand

def arc(P0, P1):
    """Midpoint (arc) elasticity between two prices."""
    Qbar, Pbar = (Q(P0) + Q(P1)) / 2, (P0 + P1) / 2
    return ((Q(P1) - Q(P0)) / Qbar) / ((P1 - P0) / Pbar)

point = -200 * 2 / Q(2)              # (dQ/dP) * P / Q at P = 2
for dP in [1.0, 0.5, 0.1, 0.01, 0.001]:
    print(f'P from 2 to {2 + dP:<6}: arc = {arc(2, 2 + dP):.4f}')
print(f'point elasticity at P = 2: {point:.4f}')
print(f'arc from 2.5 down to 2:    {arc(2.5, 2):.4f}')`,
            output: `P from 2 to 3.0   : arc = -1.0000
P from 2 to 2.5   : arc = -0.8182
P from 2 to 2.1   : arc = -0.6949
P from 2 to 2.01  : arc = -0.6694
P from 2 to 2.001 : arc = -0.6669
point elasticity at P = 2: -0.6667
arc from 2.5 down to 2:    -0.8182`,
            explain: [
              '`arc` applies the midpoint formula: the change in Q over the average Q, divided by the change in P over the average P.',
              'As the price step shrinks, the arc elasticity approaches the point elasticity −0.6667, just as a chord gradient approaches a tangent gradient.',
              'The last line runs the £2 to £2.50 stretch backwards and gets the same −0.8182: the midpoint formula does not care about direction.'
            ]
          },
          { t: 'p', text: "A straight demand line has a constant slope but not a constant elasticity. For Q = a − bP, ε = −bP ÷ (a − bP). Near the top of the line the price is high and the quantity small, so |ε| is large; near the bottom it is small. Elasticity is exactly −1 when bP = a − bP, that is at P = a ÷ (2b), the midpoint of the line. For the loaves that is P = £2.50 and Q = 500: demand is elastic above £2.50 and inelastic below." },
          { t: 'p', text: "Why care? Because elasticity decides what a price change does to the sellers’ **revenue** R = P × Q, the money buyers spend on the good. A higher price earns more on each unit but sells fewer units. Differentiating R(P) = P × Q(P) with the product rule: dR/dP = Q + P × dQ/dP = Q × (1 + (P ÷ Q) × dQ/dP) = Q × (1 + ε)." },
          { t: 'box', kind: 'theorem', title: 'Elasticity and revenue', text: [
            "For revenue R = P × Q(P): `dR/dP = Q × (1 + ε)`.",
            "If demand is inelastic (−1 < ε < 0), a price rise increases revenue; if it is elastic (ε < −1), a price rise reduces revenue; where ε = −1, revenue is at a stationary point.",
            "As a function of quantity, **marginal revenue** is `dR/dQ = P × (1 + 1/ε)`, which is positive only where demand is elastic."
          ] },
          { t: 'p', text: "The last line comes from writing R as a function of Q: dR/dQ = P + Q × dP/dQ = P × (1 + (Q ÷ P) × dP/dQ) = P × (1 + 1/ε), because dP/dQ = 1 ÷ (dQ/dP) (the derivative of an inverse function). It is the key to how a monopoly sets its price in the lesson on costs and profit maximisation." },
          { t: 'example', title: 'Revenue along the loaf demand curve', question: 'With Q = 1000 − 200P, find ε and the sign of dR/dP at P = 2 and at P = 3, then find the price that maximises revenue.', steps: [
            'At P = 2: Q = 600 and ε = −400 ÷ 600 ≈ −0.667, so dR/dP = 600 × (1 − 0.667) = 200 > 0. A price rise increases revenue.',
            'At P = 3: Q = 400 and ε = −600 ÷ 400 = −1.5, so dR/dP = 400 × (1 − 1.5) = −200 < 0. A price rise reduces revenue.',
            'Directly: R(P) = 1000P − 200P², so R′(P) = 1000 − 400P (which is 200 at P = 2 and −200 at P = 3 ✓). R′(P) = 0 at P = 2.5, and R″ = −400 < 0, so this is a maximum.',
            'R(2.5) = 2.5 × 500 = 1250, while R(2) = R(3) = 1200: the revenue curve is a parabola, symmetric about £2.50.'
          ], answer: 'Revenue is greatest, £1250 a week, at P = £2.50 with 500 loaves sold: exactly where ε = −1.' },
          { t: 'chart', chart: {
            title: 'Revenue along a straight demand line',
            xlabel: 'price (£ per loaf)',
            ylabel: 'revenue (£ per week)',
            series: [{ kind: 'line', x: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5], y: [0, 237.5, 450, 637.5, 800, 937.5, 1050, 1137.5, 1200, 1237.5, 1250, 1237.5, 1200, 1137.5, 1050, 937.5, 800, 637.5, 450, 237.5, 0], label: 'R = P × (1000 − 200P)' }],
            marks: [{ x: 2.5, y: 1250, label: 'ε = −1' }, { x: 2, y: 1200, label: 'ε ≈ −0.67' }, { x: 3, y: 1200, label: 'ε = −1.5' }]
          } },
          {
            t: 'code',
            title: 'Elasticity and revenue along the line',
            code: `from bedrock import plot, show

a, b = 1000, 200
print('price  quantity  revenue  elasticity')
for i in range(1, 10):
    P = 0.5 * i                       # 0.5 to 4.5
    Q = a - b * P
    eps = -b * P / Q
    print(f'{P:5.2f}  {Q:8.0f}  {P * Q:7.0f}  {eps:10.3f}')

Ps = [0.05 * i for i in range(101)]
plot(Ps, [P * (a - b * P) for P in Ps], label='revenue')
show(title='Revenue peaks where demand is unit elastic',
     xlabel='price (£)', ylabel='revenue (£ per week)')`,
            output: `price  quantity  revenue  elasticity
 0.50       900      450      -0.111
 1.00       800      800      -0.250
 1.50       700     1050      -0.429
 2.00       600     1200      -0.667
 2.50       500     1250      -1.000
 3.00       400     1200      -1.500
 3.50       300     1050      -2.333
 4.00       200      800      -4.000
 4.50       100      450      -9.000`,
            explain: [
              'Each row computes Q = a − bP, revenue P × Q and ε = −bP ÷ Q. Elasticity grows in size steadily as the price rises: the same line is inelastic at the bottom and elastic at the top.',
              'Revenue climbs while |ε| < 1, peaks at £1250 where ε = −1, then falls. A seller facing inelastic demand can raise revenue by raising the price; one facing elastic demand cannot.'
            ]
          },
          { t: 'p', text: "Is there a demand curve with the same elasticity everywhere? We need (dQ/dP) × (P ÷ Q) = −η for a constant η > 0. Separating the variables, dQ ÷ Q = −η dP ÷ P, and integrating gives ln Q = ln A − η ln P, so `Q = A × P^(−η)`: **constant-elasticity demand**. Check: dQ/dP = −ηAP^(−η−1), so (dQ/dP) × (P ÷ Q) = −ηAP^(−η) ÷ (AP^(−η)) = −η ✓. Revenue is R = A × P^(1−η), which rises with price if η < 1, falls if η > 1 and stays at A if η = 1: the demand 1200 ÷ P from the last lesson, on which buyers always spend £1200." },
          { t: 'p', text: "The log form gives a second definition: `ε = d(ln Q) ÷ d(ln P)`, because d(ln Q) = dQ ÷ Q and d(ln P) = dP ÷ P are proportional changes (see Exponentials and logarithms). On log scales, constant-elasticity demand is a straight line of gradient −η. That is how elasticities are measured in practice: take logs of price and quantity data and fit a straight line by least squares (see Linear regression, and the lesson on least squares in the Matrix algebra class)." },
          {
            t: 'code',
            title: 'Estimate an elasticity from data',
            code: `import numpy as np

# illustrative weekly sales of a snack at six different prices
P = np.array([0.80, 1.00, 1.20, 1.40, 1.60, 1.80])
Q = np.array([1645, 1160, 925, 745, 600, 520])

X = np.column_stack([np.ones(len(P)), np.log(P)])
coef = np.linalg.lstsq(X, np.log(Q), rcond=None)[0]
lnA, slope = float(coef[0]), float(coef[1])
print(f'fitted line: ln Q = {lnA:.3f} + ({slope:.3f}) ln P')
print(f'elasticity estimate: {slope:.2f}')
print(f'demand: Q = {np.exp(lnA):.0f} × P^({slope:.2f})')
rise = 1.10 ** (1 + slope) - 1
print(f'a 10% price rise changes revenue by {100 * rise:.1f}%')`,
            output: `fitted line: ln Q = 7.079 + (-1.416) ln P
elasticity estimate: -1.42
demand: Q = 1187 × P^(-1.42)
a 10% price rise changes revenue by -3.9%`,
            explain: [
              'Taking logs turns Q = AP^(−η) into the straight line ln Q = ln A − η ln P, so fitting a line to the points (ln P, ln Q) estimates η.',
              '`X` has a column of ones (for the intercept ln A) and a column of ln P; `np.linalg.lstsq` solves the least-squares problem, the same normal equations XᵀXβ = Xᵀy as in the Matrix algebra class.',
              'The slope is the elasticity, about −1.42: demand is elastic, so with revenue R = AP^(1−η) a 10% price rise multiplies revenue by 1.1^(1−1.42) and loses about 3.9% of it.'
            ]
          },
          { t: 'p', text: "Elasticity measures the response of any variable to any other. Demand depends on more than the good’s own price: Qx = D(Px, Py, Y), where Py is the price of another good and Y is buyers’ income. Each argument has its own elasticity: a partial derivative, rescaled (see Partial derivatives)." },
          { t: 'box', kind: 'definition', title: 'Income, cross-price and supply elasticities', text: [
            "**Income elasticity**: `ε_Y = (∂Q/∂Y) × (Y ÷ Q)`. **Normal goods** have ε_Y > 0 (**necessities** between 0 and 1, **luxuries** above 1); **inferior goods** have ε_Y < 0.",
            "**Cross-price elasticity**: `ε_xy = (∂Qx/∂Py) × (Py ÷ Qx)`. It is positive for **substitutes** (dearer tea, more coffee bought) and negative for **complements** (dearer pastries, less coffee bought).",
            "**Elasticity of supply**: `ε_S = (dQs/dP) × (P ÷ Qs)`, normally positive."
          ] },
          { t: 'example', title: 'Coffee, tea and pastries', question: 'A café’s daily coffee sales are Q = 300 − 50Pc + 40Pt − 20Pp + 0.002Y (illustrative), where Pc, Pt and Pp are the prices of coffee, tea and a pastry and Y is customers’ average income. At Pc = £3, Pt = £2.50, Pp = £2 and Y = £35,000, find all four elasticities and classify the goods.', steps: [
            'Quantity: Q = 300 − 150 + 100 − 40 + 70 = 280 cups a day.',
            'Own price: ∂Q/∂Pc = −50, so ε = −50 × 3 ÷ 280 ≈ −0.54. Inelastic.',
            'Tea: ∂Q/∂Pt = 40, so ε = 40 × 2.5 ÷ 280 ≈ +0.36. Positive, so tea is a substitute.',
            'Pastry: ∂Q/∂Pp = −20, so ε = −20 × 2 ÷ 280 ≈ −0.14. Negative, so pastries are complements.',
            'Income: ∂Q/∂Y = 0.002, so ε_Y = 0.002 × 35,000 ÷ 280 = 0.25. Between 0 and 1: a normal good and a necessity.'
          ], answer: 'ε ≈ −0.54 (own price), +0.36 (tea: substitute), −0.14 (pastry: complement), ε_Y = 0.25 (normal necessity).' },
          {
            t: 'code',
            title: 'Elasticities from partial derivatives',
            code: `def coffee(Pc, Pt, Pp, Y):
    """Cups of coffee a day at a café (illustrative)."""
    return 300 - 50 * Pc + 40 * Pt - 20 * Pp + 0.002 * Y

point = {'Pc': 3.0, 'Pt': 2.5, 'Pp': 2.0, 'Y': 35000.0}
Q0 = coffee(**point)
print(f'Q = {Q0:.1f} cups a day')
for name, x in point.items():
    h = 1e-4 * x
    up = dict(point, **{name: x + h})
    down = dict(point, **{name: x - h})
    dQdx = (coffee(**up) - coffee(**down)) / (2 * h)
    print(f'elasticity with respect to {name:2}: {dQdx * x / Q0:+.3f}')`,
            output: `Q = 280.0 cups a day
elasticity with respect to Pc: -0.536
elasticity with respect to Pt: +0.357
elasticity with respect to Pp: -0.143
elasticity with respect to Y : +0.250`,
            explain: [
              'Each pass nudges one variable up and down by a tiny h while holding the others fixed: a central-difference estimate of the partial derivative ∂Q/∂x.',
              'Multiplying by x ÷ Q turns the slope into an elasticity. The signs classify the goods: tea a substitute (+), pastries a complement (−), coffee a normal good (+).',
              'If demand were log-linear, Q = A × Pc^(−0.5) × Pt^(0.4) × Y^(0.3), the elasticities would simply be the exponents, the same at every point. That is why log-linear demand is popular in applied work.'
            ]
          },
          { t: 'check', q: 'Loaf supply is Qs = −200 + 400P. What is the elasticity of supply at P = £2? Is supply elastic there?', a: 'ε_S = (dQs/dP) × (P ÷ Qs) = 400 × 2 ÷ 600 ≈ 1.33 > 1, so supply is elastic: a 1% rise in the price brings out about 1.33% more loaves. This matters for who bears a tax, in the next lesson.' },
          { t: 'note', text: "Pitfalls. Slope is not elasticity: one straight demand line is elastic at the top and inelastic at the bottom. Arc and point elasticities agree only for small changes, so for big ones say which you used. Watch the sign convention: “an elasticity of 0.8” in a newspaper usually means ε = −0.8. And elasticities are local: an estimate from small price changes says little about what doubling a price would do." }
        ],
        practice: [
          { q: 'Demand is Q = 240 − 8P. (a) Find the point elasticity at P = 10 and at P = 20. (b) At what price is demand unit elastic, and what is the revenue there? (c) Show that this price maximises revenue.', a: '(a) dQ/dP = −8. At P = 10, Q = 160 and ε = −80 ÷ 160 = −0.5 (inelastic). At P = 20, Q = 80 and ε = −160 ÷ 80 = −2 (elastic). (b) −8P ÷ (240 − 8P) = −1 gives 8P = 240 − 8P, so P = 15, Q = 120 and R = 1800. (c) R = 240P − 8P², R′ = 240 − 16P = 0 at P = 15 and R″ = −16 < 0, so it is a maximum.' },
          { q: 'Demand is Q = 50P^(−2). (a) Show that the elasticity is −2 at every price. (b) The price rises by 5%. Find the exact percentage change in Q and compare it with the elasticity estimate. (c) What happens to revenue?', a: '(a) dQ/dP = −100P^(−3), so ε = −100P^(−3) × P ÷ (50P^(−2)) = −2. (b) Q is multiplied by 1.05^(−2) ≈ 0.9070, a fall of about 9.30%; the elasticity estimate is −2 × 5% = −10%, close for a small change. (c) R = PQ = 50 ÷ P, so revenue is divided by 1.05: it falls by about 4.76%. Elastic demand means a price rise loses revenue.' },
          { q: 'Demand for a good is Q = 80 − 6P + 4Ps − 2Pc + 0.002Y. At P = 5, Ps = 5, Pc = 4 and Y = 19,000, find Q, the own-price, both cross-price and the income elasticities, and say what kind of goods are involved.', a: 'Q = 80 − 30 + 20 − 8 + 38 = 100. Own price: −6 × 5 ÷ 100 = −0.30 (inelastic). Cross with Ps: 4 × 5 ÷ 100 = +0.20, a substitute. Cross with Pc: −2 × 4 ÷ 100 = −0.08, a complement. Income: 0.002 × 19,000 ÷ 100 = 0.38, so the good is normal and a necessity.' },
          { q: 'Prove that marginal revenue is MR = P(1 + 1/ε) for any demand curve, and deduce that a seller who chooses output where MR equals a positive marginal cost must be on the elastic part of the demand curve.', a: 'Write R(Q) = P(Q) × Q. By the product rule, dR/dQ = P + Q × dP/dQ = P(1 + (Q ÷ P)(dP/dQ)). Since dP/dQ = 1 ÷ (dQ/dP), (Q ÷ P)(dP/dQ) = 1 ÷ ((dQ/dP)(P ÷ Q)) = 1/ε. If MR = MC > 0 then 1 + 1/ε > 0, so 1/ε > −1; with ε < 0 this means ε < −1, that is |ε| > 1: elastic.' }
        ],
        exercises: [
          {
            task: 'A bus fare rises from £1.80 to £2.20 and journeys fall from 5200 to 4800 a day. Compute the arc (midpoint) elasticity and print it as `arc elasticity = -0.40`.',
            starter: `P0, P1 = 1.80, 2.20
Q0, Q1 = 5200, 4800

eps = 0.0      # replace with the midpoint formula
print(f'arc elasticity = {eps:.2f}')`,
            hint: 'Divide (Q1 − Q0) by the average of Q0 and Q1, divide (P1 − P0) by the average of P0 and P1, then divide the first result by the second.',
            solution: `P0, P1 = 1.80, 2.20
Q0, Q1 = 5200, 4800

dQ = (Q1 - Q0) / ((Q0 + Q1) / 2)
dP = (P1 - P0) / ((P0 + P1) / 2)
eps = dQ / dP
print(f'arc elasticity = {eps:.2f}')`,
            output: `arc elasticity = -0.40`
          },
          {
            task: 'Demand is Q = 1500 − 300P. Search the prices 0.00, 0.01, …, 5.00 for the one that gives the largest revenue P × Q, then print it as `P = 2.50, Q = 750, R = 1875.00, elasticity = -1.00`, with the point elasticity −300P ÷ Q at that price.',
            starter: `best_P, best_R = 0.0, 0.0
for i in range(501):
    P = i / 100
    Q = 1500 - 300 * P
    # keep the price with the largest revenue here

Q = 1500 - 300 * best_P
eps = 0.0      # point elasticity at best_P
print(f'P = {best_P:.2f}, Q = {Q:.0f}, R = {best_R:.2f}, '
      f'elasticity = {eps:.2f}')`,
            hint: 'Inside the loop compute R = P × Q; if R > best_R, store best_P = P and best_R = R. After the loop, eps = −300 × best_P / Q.',
            solution: `best_P, best_R = 0.0, 0.0
for i in range(501):
    P = i / 100
    Q = 1500 - 300 * P
    R = P * Q
    if R > best_R:
        best_P, best_R = P, R

Q = 1500 - 300 * best_P
eps = -300 * best_P / Q
print(f'P = {best_P:.2f}, Q = {Q:.0f}, R = {best_R:.2f}, '
      f'elasticity = {eps:.2f}')`,
            output: `P = 2.50, Q = 750, R = 1875.00, elasticity = -1.00`
          },
          {
            task: 'Demand has constant elasticity: Q = 1200 × P^(−0.6). The price rises by exactly 10%. Compute the exact percentage changes in quantity and in revenue and print them as `quantity change = -5.56%, revenue change = +3.89%`.',
            starter: `def Q(P):
    return 1200 * P ** -0.6

P0 = 2.0
P1 = 1.1 * P0
q_change = 0.0     # percentage change in Q
r_change = 0.0     # percentage change in P * Q
print(f'quantity change = {q_change:.2f}%, '
      f'revenue change = {r_change:+.2f}%')`,
            hint: 'Percentage change = 100 × (new − old) ÷ old. For revenue use P0 × Q(P0) and P1 × Q(P1). The answers do not depend on P0: why?',
            solution: `def Q(P):
    return 1200 * P ** -0.6

P0 = 2.0
P1 = 1.1 * P0
q_change = 100 * (Q(P1) - Q(P0)) / Q(P0)
r_change = 100 * (P1 * Q(P1) - P0 * Q(P0)) / (P0 * Q(P0))
print(f'quantity change = {q_change:.2f}%, '
      f'revenue change = {r_change:+.2f}%')`,
            output: `quantity change = -5.56%, revenue change = +3.89%`
          }
        ]
      },
      {
        id: 'econ-tax-surplus',
        title: 'Surplus, taxes and linked markets',
        summary: 'Measure consumer and producer surplus as integrals, work out who really bears a per-unit tax and how much it wastes, and solve two linked markets as a matrix system.',
        blocks: [
          { t: 'p', text: "A market does more than set a price: it creates gains for the people who trade. This lesson measures those gains with integrals, uses them to judge a tax, and then links two markets with a matrix. We keep the loaf market from the first lesson: Qd = 1000 − 200P and Qs = −200 + 400P, with equilibrium P* = £2 and Q* = 600 loaves a week." },
          { t: 'p', text: "Read the demand curve sideways. Inverse demand P = 5 − Q/200 says the buyer of the first loaf would have paid almost £5, the buyer of the 200th would pay up to £4, and the buyer of the 600th exactly £2. That height is the buyer’s **willingness to pay**. Each buyer pays only the market price of £2, so the buyer of the 200th loaf gains £4 − £2 = £2 of value over what they paid. Adding these gains over every loaf bought gives a Riemann sum, and in the limit an integral: the area between the demand curve and the price line (see Integration as area)." },
          { t: 'p', text: "Sellers gain in the same way. Inverse supply P = 0.5 + Q/400 is the least a baker needs to be paid to bake the Qth loaf: its **marginal cost**, as the lesson on costs and profit maximisation shows. Every loaf sells for £2, so the 200th loaf, which costs £1 to bake, earns its baker £1 more than it costs." },
          { t: 'box', kind: 'definition', title: 'Consumer surplus, producer surplus and deadweight loss', text: [
            "With inverse demand D(Q) and inverse supply S(Q), at a price P and quantity traded Q:",
            "**Consumer surplus** `CS = ∫₀^Q (D(q) − P) dq`: buyers’ total willingness to pay minus what they actually pay.",
            "**Producer surplus** `PS = ∫₀^Q (P − S(q)) dq`: what sellers receive minus their marginal costs of production.",
            "**Total surplus** is CS + PS, plus any tax revenue, which is also a gain to society. A **deadweight loss** (DWL) is the fall in total surplus compared with the best possible outcome."
          ] },
          { t: 'example', title: 'Surplus in the loaf market', question: 'For Qd = 1000 − 200P and Qs = −200 + 400P at the equilibrium P* = 2, Q* = 600, find CS and PS by integration and check with triangle areas.', steps: [
            'Inverse demand: D(Q) = 5 − Q/200. CS = ∫₀⁶⁰⁰ (5 − q/200 − 2) dq = [3q − q²/400] from 0 to 600 = 1800 − 900 = 900.',
            'Triangle check: base 600, height 5 − 2 = 3, so CS = ½ × 600 × 3 = 900 ✓.',
            'Inverse supply: S(Q) = 0.5 + Q/400. PS = ∫₀⁶⁰⁰ (2 − 0.5 − q/400) dq = [1.5q − q²/800] from 0 to 600 = 900 − 450 = 450.',
            'Triangle check: base 600, height 2 − 0.5 = 1.5, so PS = ½ × 600 × 1.5 = 450 ✓.',
            'Integrating over price instead gives the same CS: ∫₂⁵ (1000 − 200P) dP = [1000P − 100P²] from 2 to 5 = 2500 − 1600 = 900 ✓.'
          ], answer: 'CS = £900 a week and PS = £450 a week, so the market creates £1350 a week of total surplus.' },
          {
            t: 'code',
            title: 'Surplus by numerical integration',
            code: `def D(Q):
    return 5 - Q / 200          # inverse demand: willingness to pay

def S(Q):
    return 0.5 + Q / 400        # inverse supply: marginal cost

def midpoint(f, a, b, n=1000):
    """Midpoint rule for the integral of f from a to b."""
    h = (b - a) / n
    return h * sum(f(a + (i + 0.5) * h) for i in range(n))

P, Q = 2.0, 600.0
CS = midpoint(lambda q: D(q) - P, 0, Q)
PS = midpoint(lambda q: P - S(q), 0, Q)
print(f'CS = {CS:.2f}, PS = {PS:.2f}, total = {CS + PS:.2f}')

for Qx in [400, 500, 600, 700, 800]:
    TS = midpoint(lambda q: D(q) - S(q), 0, Qx)
    print(f'if {Qx} loaves were traded: total surplus = {TS:7.2f}')`,
            output: `CS = 900.00, PS = 450.00, total = 1350.00
if 400 loaves were traded: total surplus = 1200.00
if 500 loaves were traded: total surplus = 1312.50
if 600 loaves were traded: total surplus = 1350.00
if 700 loaves were traded: total surplus = 1312.50
if 800 loaves were traded: total surplus = 1200.00`,
            explain: [
              '`midpoint` adds up thin strips of width h, each as tall as the integrand at its middle. For straight-line integrands the midpoint rule is exact, so it reproduces 900 and 450.',
              'The loop asks what total surplus would be if the quantity traded were forced to some other value. It peaks at the equilibrium quantity of 600: trading less wastes gains, and trading more produces loaves that cost more to bake than they are worth to anyone.'
            ]
          },
          { t: 'p', text: "That last result holds in general. Total surplus when Q units are traded is TS(Q) = ∫₀^Q (D(q) − S(q)) dq, whatever the price, because a payment from buyer to seller only moves surplus from one to the other. By the fundamental theorem of calculus, TS′(Q) = D(Q) − S(Q), which is zero exactly where demand and supply cross, and TS″(Q) = D′(Q) − S′(Q) < 0. So the competitive equilibrium maximises total surplus. This is the simplest version of a deep result of welfare economics, and the reason economists worry about anything that pushes a market away from Q*." },
          { t: 'p', text: "A **per-unit tax** is such a push. The government charges t pounds on every unit sold; UK excise duties, such as fuel duty charged per litre, work this way. (VAT is a percentage of the price instead, and most food, including ordinary bread, is zero-rated, so the tax on loaves below is purely illustrative.) With a tax there are two prices: buyers pay Pb, sellers keep Ps = Pb − t. The market clears when the quantity buyers want at Pb equals the quantity sellers offer at Ps: Qd(Pb) = Qs(Pb − t), where Qd and Qs are the demand and supply functions of price." },
          { t: 'p', text: "With linear curves, a − bPb = c + d(Pb − t) gives Pb = (a − c + dt) ÷ (b + d) = P* + dt ÷ (b + d), and so Ps = Pb − t = P* − bt ÷ (b + d). The quantity falls to Qt = Q* − bdt ÷ (b + d). The tax is split between the two sides in the ratio d : b." },
          { t: 'box', kind: 'theorem', title: 'Tax incidence', text: [
            "For a per-unit tax t with linear demand Qd = a − bP and supply Qs = c + dP: buyers’ price rises by `dt ÷ (b + d)` and sellers’ price falls by `bt ÷ (b + d)`.",
            "In elasticities, the buyers’ share of the tax is ε_S ÷ (ε_S − ε_D) and the sellers’ share is −ε_D ÷ (ε_S − ε_D), measured at the original equilibrium: **the less elastic side bears more of the tax**.",
            "Who legally hands the tax to the government (the **statutory incidence**) makes no difference to the outcome (the **economic incidence**).",
            "Deadweight loss with linear curves: `DWL = ½ × t × (Q* − Qt) = ½ × t² × bd ÷ (b + d)`. It grows with the square of the tax."
          ] },
          { t: 'example', title: 'A 60p tax on loaves', question: 'An illustrative tax of t = £0.60 per loaf is charged to sellers. Find Pb, Ps and the quantity, then the tax revenue, CS, PS and the deadweight loss.', steps: [
            'Buyers’ price: Pb = 2 + 400 × 0.6 ÷ 600 = 2.40. Sellers’ price: Ps = 2.40 − 0.60 = 1.80 (or 2 − 200 × 0.6 ÷ 600 = 1.80 ✓).',
            'Quantity: Qt = 1000 − 200 × 2.40 = 520, and supply at Ps gives −200 + 400 × 1.80 = 520 ✓.',
            'Tax revenue: 0.60 × 520 = £312.',
            'CS = ½ × 520 × (5 − 2.40) = 676. PS = ½ × 520 × (1.80 − 0.5) = 338.',
            'Total: 676 + 338 + 312 = 1326, down from 1350. DWL = 1350 − 1326 = 24, which matches ½ × 0.60 × (600 − 520) = 24 ✓.'
          ], answer: 'Buyers pay £2.40 (40p of the tax), sellers keep £1.80 (20p of it), 520 loaves are traded, the government raises £312 and £24 of surplus is lost.' },
          { t: 'chart', chart: {
            title: 'A 60p tax drives a wedge between the two prices',
            xlabel: 'loaves per week (Q)',
            ylabel: 'price (£ per loaf)',
            series: [
              { kind: 'line', x: [0, 1000], y: [5, 0], label: 'demand' },
              { kind: 'line', x: [0, 1000], y: [0.5, 3], label: 'supply' },
              { kind: 'line', x: [0, 1000], y: [1.1, 3.6], label: 'supply plus tax', dashed: true },
              { kind: 'line', x: [520, 520], y: [1.8, 2.4], label: 'tax wedge' }
            ],
            marks: [{ x: 600, y: 2, label: 'E' }, { x: 520, y: 2.4, label: 'Pb = 2.40' }, { x: 520, y: 1.8, label: 'Ps = 1.80' }]
          } },
          { t: 'p', text: "The split matches the elasticities from the last lesson: at E, ε_S = 1.33 and ε_D = −0.67, so buyers bear 1.33 ÷ 2 = 2/3 of the tax. Buyers are less responsive than bakers, so they cannot dodge the tax as easily and end up bearing more of it. The DWL is the small triangle between the demand and supply curves from Q = 520 to Q = 600: 80 loaves that were worth more to buyers than they cost to bake, no longer traded." },
          {
            t: 'code',
            title: 'Taxes of different sizes',
            code: `a, b, c, d = 1000, 200, -200, 400

def taxed_market(t):
    Pb = (a - c + d * t) / (b + d)       # buyers' price
    Ps = Pb - t                          # sellers' price
    Q = a - b * Pb
    CS = 0.5 * Q * (a / b - Pb)          # triangle under demand
    PS = 0.5 * Q * (Ps + c / d)          # triangle above supply
    return Pb, Ps, Q, t * Q, CS + PS + t * Q

TS0 = taxed_market(0)[4]
print('  t     Pb    Ps      Q   revenue    DWL')
for t in [0, 0.3, 0.6, 0.9, 1.2]:
    Pb, Ps, Q, R, TS = taxed_market(t)
    DWL = TS0 - TS
    formula = 0.5 * t ** 2 * b * d / (b + d)
    print(f'{t:.2f}  {Pb:.2f}  {Ps:.2f}  {Q:5.0f}  {R:8.2f}  {DWL:6.2f}'
          f'  (formula {formula:.2f})')`,
            output: `  t     Pb    Ps      Q   revenue    DWL
0.00  2.00  2.00    600      0.00    0.00  (formula 0.00)
0.30  2.20  1.90    560    168.00    6.00  (formula 6.00)
0.60  2.40  1.80    520    312.00   24.00  (formula 24.00)
0.90  2.60  1.70    480    432.00   54.00  (formula 54.00)
1.20  2.80  1.60    440    528.00   96.00  (formula 96.00)`,
            explain: [
              '`taxed_market` uses Pb = (a − c + dt) ÷ (b + d) and Ps = Pb − t. The choke price a ÷ b = 5 is where demand hits zero and −c ÷ d = 0.5 is where supply starts, so the surpluses are triangle areas.',
              'Doubling the tax from 30p to 60p less than doubles the revenue (£168 to £312, because fewer loaves are sold) but quadruples the DWL, from £6 to £24, exactly as ½t² × bd ÷ (b + d) predicts.'
            ]
          },
          { t: 'p', text: "Why does the legal payer not matter? If the tax is charged to buyers instead, buyers pay Pb to sellers plus t to the government, and the market clears when Qd(Ps + t) = Qs(Ps). Writing Pb = Ps + t, that is exactly Qd(Pb) = Qs(Pb − t): the same equation with the same solution. The law can decide who writes the cheque, but the curves decide who pays." },
          { t: 'check', q: 'In the loaf market, the 60p tax is moved from sellers to buyers: shops charge Ps and buyers pay an extra 60p to the government at the till. What do buyers now pay in total, and what do sellers keep?', a: 'Exactly as before: sellers keep Ps = £1.80 and buyers pay 1.80 + 0.60 = £2.40 in total, with 520 loaves traded. The market clears when Qd(Ps + 0.6) = Qs(Ps), which is the same equation as Qd(Pb) = Qs(Pb − 0.6).' },
          { t: 'p', text: "Tax revenue is T(t) = t × Qt = t(Q* − kt) with k = bd ÷ (b + d) = 133.3 for the loaves. It is a parabola in t: zero with no tax, zero again at t = Q*/k = £4.50 (the tax that shuts the market down, since 5 − 0.5 = 4.5), and largest at t = Q*/(2k) = £2.25, raising £675. Beyond £2.25 a higher tax raises less revenue. The deadweight loss ½kt² keeps rising all the while, so each extra pound of revenue costs more and more lost surplus." },
          {
            t: 'code',
            title: 'Tax revenue and deadweight loss',
            code: `from bedrock import plot, show

Qstar, k = 600, 200 * 400 / 600      # k = bd / (b + d)
ts = [0.05 * i for i in range(91)]   # taxes from 0 to 4.50
revenue = [t * (Qstar - k * t) for t in ts]
dwl = [0.5 * k * t ** 2 for t in ts]
plot(ts, revenue, label='tax revenue')
plot(ts, dwl, label='deadweight loss')
show(title='Revenue peaks, losses keep rising', xlabel='tax per loaf (£)',
     ylabel='£ per week')

best = max(range(len(ts)), key=lambda i: revenue[i])
print(f'revenue is largest at t = {ts[best]:.2f}: £{revenue[best]:.2f}')
for t in [0.5, 1.0, 2.0]:
    loss = 0.5 * k * t ** 2
    per_pound = loss / (t * (Qstar - k * t))
    print(f't = {t:.2f}: lost surplus per £1 raised = £{per_pound:.3f}')`,
            output: `revenue is largest at t = 2.25: £675.00
t = 0.50: lost surplus per £1 raised = £0.062
t = 1.00: lost surplus per £1 raised = £0.143
t = 2.00: lost surplus per £1 raised = £0.400`,
            explain: [
              'Both curves come from the linear formulas: revenue t(Q* − kt) and DWL ½kt². The grid search finds the peak of the revenue parabola at £2.25.',
              'Lost surplus per pound raised is ½kt ÷ (Q* − kt), which grows quickly with t. Economists call this the excess burden of a tax: small taxes on many goods waste less than a big tax on one.'
            ]
          },
          { t: 'p', text: "Markets are rarely alone. Coffee and tea are substitutes, so the price of each enters the other’s demand. Take two illustrative markets (quantities in thousands of packs a week): coffee with Qd1 = 85 − 10P1 + 5P2 and Qs1 = −25 + 15P1, and tea with Qd2 = 80 + 4P1 − 20P2 and Qs2 = −20 + 20P2. Setting demand equal to supply in each market and moving the prices to the left gives 25P1 − 5P2 = 110 and −4P1 + 40P2 = 100: a 2 × 2 linear system in the two prices." },
          { t: 'matrix', label: 'Coffee and tea, unknowns (P1, P2):', rows: [['25', '−5', '110'], ['−4', '40', '100']], aug: 2 },
          { t: 'example', title: 'Two linked markets by Cramer’s rule', question: 'Solve the coffee and tea system for the equilibrium prices, then find how both prices respond to a per-unit tax t on coffee.', steps: [
            'det A = 25 × 40 − (−5)(−4) = 1000 − 20 = 980. It is non-zero, so there is a unique solution (see the lesson on Cramer’s rule in the Matrix algebra class).',
            'P1 = det[[110, −5], [100, 40]] ÷ 980 = (4400 + 500) ÷ 980 = 5, and P2 = det[[25, 110], [−4, 100]] ÷ 980 = (2500 + 440) ÷ 980 = 3.',
            'Quantities: coffee 85 − 50 + 15 = 50 and tea 80 + 20 − 60 = 40 thousand packs, matching supply (−25 + 75 = 50 and −20 + 60 = 40 ✓).',
            'A tax on coffee sellers makes supply −25 + 15(P1 − t), so the first right-hand side becomes 110 + 15t. By Cramer, dP1/dt = 15 × 40 ÷ 980 ≈ 0.612 and dP2/dt = 15 × 4 ÷ 980 ≈ 0.061.'
          ], answer: 'P1 = £5 and P2 = £3. A £1 tax on coffee raises the coffee price buyers pay by about 61p and also lifts the tea price by about 6p, as buyers switch to tea.' },
          {
            t: 'code',
            title: 'Linked markets with NumPy',
            code: `import numpy as np

A = np.array([[25.0, -5.0], [-4.0, 40.0]])
rhs = np.array([110.0, 100.0])
assert abs(np.linalg.det(A)) > 1e-9

P1, P2 = np.linalg.solve(A, rhs)
print(f'no tax:    coffee £{P1:.4f}, tea £{P2:.4f}')

t = 1.0
P1t, P2t = np.linalg.solve(A, rhs + np.array([15 * t, 0.0]))
print(f'£1 tax:    coffee £{P1t:.4f}, tea £{P2t:.4f}')
print(f'coffee sellers keep £{P1t - t:.4f}, '
      f'coffee sold {-25 + 15 * (P1t - t):.2f}k')
print(f'tea sold {-20 + 20 * P2t:.2f}k (was {-20 + 20 * P2:.2f}k)')

# the same responses from the inverse: d(prices)/dt = A^-1 (15, 0)
resp = np.linalg.inv(A) @ np.array([15.0, 0.0])
print(f'dP1/dt = {resp[0]:.4f}, dP2/dt = {resp[1]:.4f}')`,
            output: `no tax:    coffee £5.0000, tea £3.0000
£1 tax:    coffee £5.6122, tea £3.0612
coffee sellers keep £4.6122, coffee sold 44.18k
tea sold 41.22k (was 40.00k)
dP1/dt = 0.6122, dP2/dt = 0.0612`,
            explain: [
              'The rows of `A` are the two market-clearing equations; the tax only changes the right-hand side, by 15t in the coffee row.',
              'The coffee price rises by 61p, slightly more than the 60p a one-market model would predict (d ÷ (b + d) = 15 ÷ 25): dearer coffee pushes buyers to tea, lifting the tea price, which in turn props up coffee demand.',
              'Because the system is linear, the price responses are A⁻¹ times the shift in the right-hand side: comparative statics with a matrix inverse, the same tool the IS-LM lessons use.'
            ]
          },
          { t: 'note', text: "Pitfalls. Surplus is measured in money, so it adds up gains to rich and poor people as if a pound meant the same to each; it is a measure of efficiency, not fairness. The triangle formulas need straight lines: for curved demand, integrate. And a tax analysed one market at a time misses spillovers into related markets, which the matrix form captures." }
        ],
        practice: [
          { q: 'Strawberries: Qd = 120 − 40P and Qs = 30P − 20 (Q in hundreds of punnets a week), with equilibrium P* = £2 and Q* = 40. Find consumer and producer surplus in pounds.', a: 'Inverse demand P = 3 − Q/40, so CS = ½ × 40 × (3 − 2) = 20 (hundreds of punnets × £) = £2000. Inverse supply P = (Q + 20) ÷ 30, which starts at £2/3 ≈ 0.667, so PS = ½ × 40 × (2 − 2/3) ≈ 26.67, that is about £2667. Check one by integration: ∫₀⁴⁰ (3 − q/40 − 2) dq = [q − q²/80] from 0 to 40 = 40 − 20 = 20 ✓.' },
          { q: 'A tax of 70p a punnet is put on the strawberry market from problem 1. Find the buyers’ and sellers’ prices, the quantity, the tax revenue and the deadweight loss, all in pounds. What share of the tax do buyers bear?', a: 'Pb = 2 + 30 × 0.7 ÷ 70 = £2.30 and Ps = 2.30 − 0.70 = £1.60. Q = 120 − 40 × 2.30 = 28 hundred punnets (check: 30 × 1.60 − 20 = 28 ✓). Revenue = 0.70 × 2800 = £1960. DWL = ½ × 0.70 × (40 − 28) × 100 = £420. Buyers bear 0.30 of the 0.70, that is d ÷ (b + d) = 30 ÷ 70 ≈ 43%.' },
          { q: 'Show for general linear curves that a per-unit tax t charged to buyers gives the same quantity and the same buyers’ and sellers’ prices as the same tax charged to sellers.', a: 'Tax on sellers: buyers pay Pb, sellers keep Pb − t, and a − bPb = c + d(Pb − t), so Pb = (a − c + dt) ÷ (b + d). Tax on buyers: sellers charge Ps and buyers pay Ps + t, so a − b(Ps + t) = c + dPs, giving Ps = (a − c − bt) ÷ (b + d). Then Ps + t = (a − c − bt + bt + dt) ÷ (b + d) = (a − c + dt) ÷ (b + d), the same Pb as before, and so the same Ps and Q.' },
          { q: 'Demand is Q = 1200P^(−2) and the price is £2. Find the consumer surplus, using an improper integral over price. What goes wrong if demand were Q = 1200 ÷ P?', a: 'CS = ∫₂^∞ 1200P^(−2) dP = lim (M → ∞) [−1200 ÷ P] from 2 to M = lim (600 − 1200 ÷ M) = 600, so CS = £600. For Q = 1200 ÷ P the antiderivative is 1200 ln P, which grows without limit, so the integral diverges: buyers on that curve would pay any price for small amounts, so the model cannot be trusted at very high prices.' }
        ],
        exercises: [
          {
            task: 'The haircut market has inverse demand P = 30 − Q/30 and inverse supply P = 5 + Q/20, with equilibrium P* = 20 and Q* = 300. Use the midpoint rule with 1000 strips to compute consumer and producer surplus, and print `CS = 1500.00, PS = 2250.00`.',
            starter: `def D(Q):
    return 30 - Q / 30

def S(Q):
    return 5 + Q / 20

def midpoint(f, a, b, n=1000):
    h = (b - a) / n
    return h * sum(f(a + (i + 0.5) * h) for i in range(n))

P, Q = 20.0, 300.0
CS = 0.0     # integrate D(q) - P from 0 to Q
PS = 0.0     # integrate P - S(q) from 0 to Q
print(f'CS = {CS:.2f}, PS = {PS:.2f}')`,
            hint: 'Pass a function of q to `midpoint`, for example `midpoint(lambda q: D(q) - P, 0, Q)`.',
            solution: `def D(Q):
    return 30 - Q / 30

def S(Q):
    return 5 + Q / 20

def midpoint(f, a, b, n=1000):
    h = (b - a) / n
    return h * sum(f(a + (i + 0.5) * h) for i in range(n))

P, Q = 20.0, 300.0
CS = midpoint(lambda q: D(q) - P, 0, Q)
PS = midpoint(lambda q: P - S(q), 0, Q)
print(f'CS = {CS:.2f}, PS = {PS:.2f}')`,
            output: `CS = 1500.00, PS = 2250.00`
          },
          {
            task: 'The haircut market has demand Qd = 900 − 30P and supply Qs = −100 + 20P. A tax of £5 per haircut is charged to sellers. Compute the buyers’ price, the sellers’ price, the quantity, the tax revenue and the deadweight loss, and print them on one line as `Pb = 22.00, Ps = 17.00, Q = 240.0, revenue = 1200.00, DWL = 150.00`.',
            starter: `a, b, c, d = 900, 30, -100, 20
t = 5.0
Q0 = (a * d + b * c) / (b + d)      # quantity with no tax

Pb = 0.0       # buyers' price with the tax
Ps = 0.0       # sellers' price
Q = 0.0
revenue = 0.0
DWL = 0.0
print(f'Pb = {Pb:.2f}, Ps = {Ps:.2f}, Q = {Q:.1f}, '
      f'revenue = {revenue:.2f}, DWL = {DWL:.2f}')`,
            hint: 'Pb = (a − c + d × t) / (b + d), Ps = Pb − t and Q = a − b × Pb. Revenue is t × Q, and the deadweight loss is the triangle ½ × t × (Q0 − Q).',
            solution: `a, b, c, d = 900, 30, -100, 20
t = 5.0
Q0 = (a * d + b * c) / (b + d)      # quantity with no tax

Pb = (a - c + d * t) / (b + d)
Ps = Pb - t
Q = a - b * Pb
revenue = t * Q
DWL = 0.5 * t * (Q0 - Q)
print(f'Pb = {Pb:.2f}, Ps = {Ps:.2f}, Q = {Q:.1f}, '
      f'revenue = {revenue:.2f}, DWL = {DWL:.2f}')`,
            output: `Pb = 22.00, Ps = 17.00, Q = 240.0, revenue = 1200.00, DWL = 150.00`
          },
          {
            task: 'In the coffee and tea markets, the equilibrium prices solve 25P1 − 5P2 = 110 + 15t and −4P1 + 40P2 = 100, where t is a per-unit tax on coffee. Use `np.linalg.solve` with t = 2 and print `coffee: 6.22, tea: 3.12`.',
            starter: `import numpy as np

t = 2.0
A = np.array([[25.0, -5.0], [-4.0, 40.0]])
rhs = np.array([0.0, 0.0])      # fill in the right-hand sides
P1, P2 = 0.0, 0.0               # solve the system here
print(f'coffee: {P1:.2f}, tea: {P2:.2f}')`,
            hint: 'The right-hand side is `np.array([110 + 15 * t, 100.0])`. Then `P1, P2 = np.linalg.solve(A, rhs)`.',
            solution: `import numpy as np

t = 2.0
A = np.array([[25.0, -5.0], [-4.0, 40.0]])
rhs = np.array([110 + 15 * t, 100.0])
P1, P2 = np.linalg.solve(A, rhs)
print(f'coffee: {P1:.2f}, tea: {P2:.2f}')`,
            output: `coffee: 6.22, tea: 3.12`
          }
        ]
      }
    ]
  },
  {
    id: 'econ-optimisation',
    title: 'Optimisation in economics',
    summary: 'Use derivatives and Lagrange multipliers to find how much a firm should produce, the cheapest way to combine its inputs, and what a consumer chooses to buy.',
    lessons: [
      {
        id: 'econ-firm',
        title: 'Costs and profit maximisation',
        summary: 'Build a firm’s cost curves, find the output that maximises profit by setting marginal revenue equal to marginal cost, check the second-order condition, and compare a competitive firm with a monopoly.',
        blocks: [
          { t: 'p', text: "The first unit took supply curves as given. Where do they come from? From firms choosing how much to produce. This unit treats economic agents as optimisers: a firm chooses output to make profit as large as possible, then chooses inputs to make cost as small as possible, and a consumer chooses what to buy to make satisfaction as large as possible. The maths is the optimisation from the Calculus class: stationary points, second-derivative tests and Lagrange multipliers." },
          { t: 'p', text: "A firm’s **profit** is π = R − C: revenue from sales minus the cost of production. Take a small jam-maker producing q batches a day (all numbers illustrative). Some costs do not depend on q at all: rent on the kitchen and the lease on the equipment, £98 a day, are paid even if nothing is made. These are **fixed costs**. Others rise with output: fruit, sugar, jars, energy and labour. These are **variable costs**. Suppose the variable cost of q batches is VC(q) = q³ − 12q² + 60q, so total cost is C(q) = q³ − 12q² + 60q + 98." },
          { t: 'p', text: "Why that shape? The derivative tells the story. The **marginal cost** MC(q) = C′(q) = 3q² − 24q + 60 is the extra cost of one more batch (strictly, the rate at which cost rises). It first falls, from £60 for the very first batch to £12 at q = 4, because a few batches let the kitchen be used efficiently. Then it rises, reaching £60 again at q = 8, because more batches mean crowding, overtime and rushed work. This U-shape, with marginal returns that eventually diminish, is typical of production in the short run, when the kitchen cannot be enlarged." },
          { t: 'box', kind: 'definition', title: 'Cost concepts', text: [
            "**Total cost** C(q) = FC + VC(q): fixed cost plus variable cost.",
            "**Average cost** AC(q) = C(q) ÷ q and **average variable cost** AVC(q) = VC(q) ÷ q: the cost per unit.",
            "**Marginal cost** MC(q) = C′(q) = VC′(q): the rate at which total cost rises with output. Fixed cost does not affect it.",
            "**Revenue** R(q) = P × q and **marginal revenue** MR(q) = R′(q). **Profit** π(q) = R(q) − C(q)."
          ] },
          { t: 'p', text: "Averages and marginals are linked by a theorem with a one-line proof. By the quotient rule, d(AC)/dq = (q × C′(q) − C(q)) ÷ q² = (MC − AC) ÷ q. So average cost falls while marginal cost is below it and rises while marginal cost is above it, and **MC crosses AC at the minimum of AC**. The same argument applies to AVC. Think of exam marks: if your next mark is below your average, your average falls." },
          { t: 'example', title: 'The jam-maker’s cost curves', question: 'For C(q) = q³ − 12q² + 60q + 98, find the minimum of MC, of AVC and of AC, and check that MC passes through the minima of AVC and AC.', steps: [
            'MC = 3q² − 24q + 60, so MC′ = 6q − 24 = 0 at q = 4, where MC = 48 − 96 + 60 = 12.',
            'AVC = q² − 12q + 60, so AVC′ = 2q − 12 = 0 at q = 6, where AVC = 36 − 72 + 60 = 24. MC(6) = 108 − 144 + 60 = 24 ✓.',
            'AC = q² − 12q + 60 + 98/q, so AC′ = 2q − 12 − 98/q² = 0, that is 2q³ − 12q² − 98 = 0 or q³ − 6q² − 49 = 0. Try q = 7: 343 − 294 − 49 = 0 ✓.',
            'AC(7) = 49 − 84 + 60 + 14 = 39 and MC(7) = 147 − 168 + 60 = 39 ✓.'
          ], answer: 'MC is smallest at q = 4 (£12), AVC at q = 6 (£24) and AC at q = 7 (£39), and MC equals AVC and AC at their minima.' },
          { t: 'chart', chart: {
            title: 'The jam-maker’s cost curves',
            xlabel: 'batches per day (q)',
            ylabel: '£ per batch',
            series: [
              { kind: 'line', x: [2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.25, 7.5, 7.75, 8, 8.25, 8.5, 8.75, 9, 9.25, 9.5, 9.75, 10], y: [89, 81.62, 75.45, 70.2, 65.67, 61.72, 58.25, 55.2, 52.5, 50.12, 48.03, 46.19, 44.6, 43.23, 42.07, 41.11, 40.33, 39.74, 39.33, 39.08, 39, 39.08, 39.32, 39.71, 40.25, 40.94, 41.78, 42.76, 43.89, 45.16, 46.57, 48.11, 49.8], label: 'AC' },
              { kind: 'line', x: [2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.25, 7.5, 7.75, 8, 8.25, 8.5, 8.75, 9, 9.25, 9.5, 9.75, 10], y: [40, 38.06, 36.25, 34.56, 33, 31.56, 30.25, 29.06, 28, 27.06, 26.25, 25.56, 25, 24.56, 24.25, 24.06, 24, 24.06, 24.25, 24.56, 25, 25.56, 26.25, 27.06, 28, 29.06, 30.25, 31.56, 33, 34.56, 36.25, 38.06, 40], label: 'AVC' },
              { kind: 'line', x: [2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.25, 7.5, 7.75, 8, 8.25, 8.5, 8.75, 9, 9.25, 9.5, 9.75, 10], y: [24, 21.19, 18.75, 16.69, 15, 13.69, 12.75, 12.19, 12, 12.19, 12.75, 13.69, 15, 16.69, 18.75, 21.19, 24, 27.19, 30.75, 34.69, 39, 43.69, 48.75, 54.19, 60, 66.19, 72.75, 79.69, 87, 94.69, 102.75, 111.19, 120], label: 'MC' },
              { kind: 'line', x: [2, 10], y: [60, 60], label: 'price £60', dashed: true }
            ],
            marks: [{ x: 6, y: 24, label: 'min AVC' }, { x: 7, y: 39, label: 'min AC' }, { x: 8, y: 60, label: 'q* = 8' }]
          } },
          {
            t: 'code',
            title: 'Cost curves and the average–marginal link',
            code: `FC = 98

def C(q):
    return q ** 3 - 12 * q ** 2 + 60 * q + FC

def MC(q):
    return 3 * q ** 2 - 24 * q + 60

print(' q     C      AC     AVC     MC')
for q in range(2, 11):
    print(f'{q:2}  {C(q):4}  {C(q) / q:6.2f}  {(C(q) - FC) / q:6.2f}'
          f'  {MC(q):5}')

# check d(AC)/dq = (MC - AC) / q numerically at q = 5
q, h = 5.0, 1e-5
slope = (C(q + h) / (q + h) - C(q - h) / (q - h)) / (2 * h)
print(f'd(AC)/dq at q = 5: numerical {slope:.4f}, '
      f'formula {(MC(q) - C(q) / q) / q:.4f}')`,
            output: ` q     C      AC     AVC     MC
 2   178   89.00   40.00     24
 3   197   65.67   33.00     15
 4   210   52.50   28.00     12
 5   223   44.60   25.00     15
 6   242   40.33   24.00     24
 7   273   39.00   25.00     39
 8   322   40.25   28.00     60
 9   395   43.89   33.00     87
10   498   49.80   40.00    120
d(AC)/dq at q = 5: numerical -5.9200, formula -5.9200`,
            explain: [
              'The table shows the pattern in the chart: MC bottoms out first (q = 4), then AVC (q = 6), then AC (q = 7), and MC passes through each minimum.',
              'The last lines check the quotient-rule result d(AC)/dq = (MC − AC) ÷ q with a central difference. At q = 5, MC = 15 is below AC = 44.6, so average cost is still falling.'
            ]
          },
          { t: 'p', text: "Now revenue. If the jam-maker is one of many sellers of a standard product, it cannot affect the market price: it is a **price-taker** in a **perfectly competitive** market, and R(q) = pq with MR = p. A firm that is the only seller, a **monopoly**, faces the whole downward-sloping market demand, so selling more means accepting a lower price. Either way, profit is largest where its derivative is zero." },
          { t: 'box', kind: 'rule', title: 'Profit maximisation', text: [
            "**First-order condition**: π′(q) = MR(q) − MC(q) = 0, so produce where `MR = MC`.",
            "**Second-order condition**: π″(q) = MR′(q) − MC′(q) < 0. For a price-taker MR′ = 0, so MC must be rising: MC must cut MR from below.",
            "**Shutdown rule**: in the short run, produce only if price covers average variable cost, p ≥ min AVC; otherwise make nothing and lose only the fixed cost. In the long run, when fixed costs can be escaped too, stay in business only if p ≥ min AC.",
            "So a competitive firm’s **supply curve** is its MC curve above the minimum of AVC."
          ] },
          { t: 'example', title: 'A price-taker at £60 a batch', question: 'The jam-maker sells at p = £60 a batch. Find the output that maximises profit, and the profit.', steps: [
            'First-order condition: 60 = 3q² − 24q + 60, so 3q² − 24q = 0 and q(3q − 24) = 0: q = 0 or q = 8.',
            'Second-order condition: π″(q) = −MC′(q) = −(6q − 24). At q = 0 this is +24 > 0: a local minimum of profit, where MC is falling. At q = 8 it is −24 < 0: a local maximum.',
            'Profit at q = 8: R = 60 × 8 = 480 and C(8) = 512 − 768 + 480 + 98 = 322, so π = 158.',
            'Shutdown check: p = 60 is above min AVC = 24 (and above min AC = 39), so producing beats shutting down, which would lose £98.'
          ], answer: 'Produce 8 batches a day for a profit of £158 a day. The other solution of MR = MC, q = 0, is where profit is smallest.' },
          { t: 'p', text: "Repeat this for every price and you have the firm’s supply curve. Setting MC = p gives 3q² − 24q + (60 − p) = 0, and taking the root on the rising part of MC: q(p) = 4 + √((p − 12) ÷ 3). At p = 60 this gives 4 + 4 = 8 ✓. Below p = 24 (min AVC), the firm makes nothing; at p = 24 it is indifferent, making 6 batches and losing exactly its £98 fixed cost either way. Adding the supply curves of all firms in a market gives the market supply curve of the first unit, which is why inverse supply measures marginal cost." },
          {
            t: 'code',
            title: 'Profit maximisation, checked three ways',
            code: `import numpy as np

FC, p = 98, 60.0
C = lambda q: q ** 3 - 12 * q ** 2 + 60 * q + FC
profit = lambda q: p * q - C(q)

# 1. first-order condition MC = p: 3q^2 - 24q + (60 - p) = 0
roots = np.roots([3.0, -24.0, 60.0 - p])
for q in sorted(round(float(r.real), 9) + 0.0 for r in roots):
    soc = -(6 * q - 24)                  # pi''(q) = -MC'(q)
    kind = 'maximum' if soc < 0 else 'minimum'
    print(f"q = {q:.4f}: pi = {profit(q):8.2f}, pi'' = {soc:+.0f} ({kind})")

# 2. the supply-curve formula
print(f'formula: q = {4 + np.sqrt((p - 12) / 3):.4f}')

# 3. brute force over a fine grid
grid = np.linspace(0, 15, 15001)
best = grid[np.argmax(profit(grid))]
print(f'grid search: q = {best:.4f}, pi = {profit(best):.2f}')`,
            output: `q = 0.0000: pi =   -98.00, pi'' = +24 (minimum)
q = 8.0000: pi =   158.00, pi'' = -24 (maximum)
formula: q = 8.0000
grid search: q = 8.0000, pi = 158.00`,
            explain: [
              '`np.roots` solves the quadratic MC(q) = p. Its roots are 0 and 8, and the sign of π″(q) = −MC′(q) tells them apart: only q = 8 is a maximum.',
              'The supply-curve formula and a brute-force search over 15,001 outputs agree. A grid search is slow but makes no assumptions, which makes it a good check on calculus.'
            ]
          },
          { t: 'check', q: 'The price falls to £30 a batch. Should the jam-maker keep producing in the short run? How many batches, and what is its profit?', a: 'p = 30 is above min AVC = 24, so yes. q = 4 + √(18 ÷ 3) = 4 + √6 ≈ 6.45 batches. Profit = 30 × 6.45 − C(6.45) ≈ −60.6: a loss, but smaller than the £98 it would lose by shutting down. With p below min AC = 39, it would leave the industry in the long run.' },
          { t: 'p', text: "A monopoly faces inverse demand P(q), so R(q) = P(q) × q and MR = P + q × P′(q) < P: to sell one more unit it must cut the price on all the others. The elasticity lesson showed MR = P(1 + 1/ε). Setting this equal to MC and rearranging gives the **Lerner rule** `(P − MC) ÷ P = −1/ε`: the monopoly’s markup, as a fraction of price, is one over the size of the elasticity. Since MC > 0 needs MR > 0, a monopoly always operates on the elastic part of demand." },
          { t: 'example', title: 'Monopoly against competition', question: 'A monopoly faces demand P = 100 − q and has cost C(q) = 100 + 10q + 0.5q². Find its output, price and profit, compare with the competitive outcome P = MC, and find the deadweight loss.', steps: [
            'MR = d(100q − q²)/dq = 100 − 2q and MC = 10 + q. MR = MC gives 90 = 3q, so q = 30 and P = 70. Second-order: MR′ − MC′ = −2 − 1 < 0 ✓.',
            'Profit: R = 70 × 30 = 2100 and C = 100 + 300 + 450 = 850, so π = 1250.',
            'Competitive benchmark (price = marginal cost): 100 − q = 10 + q gives q = 45 and P = 55. The monopoly makes 15 fewer units and charges £15 more.',
            'Lerner check: at q = 30, MC = 40, so (70 − 40) ÷ 70 ≈ 0.429; and ε = (dq/dP)(P ÷ q) = −1 × 70 ÷ 30 ≈ −2.33, with −1/ε ≈ 0.429 ✓.',
            'DWL: the units from 30 to 45 were worth more than they cost: ∫₃₀⁴⁵ ((100 − q) − (10 + q)) dq = [90q − q²] from 30 to 45 = 2025 − 1800 = 225.'
          ], answer: 'The monopoly sells 30 units at £70 for a profit of £1250; competition would give 45 units at £55; the monopoly’s deadweight loss is £225.' },
          {
            t: 'code',
            title: 'Monopoly, competition and the Lerner rule',
            code: `def P(q):
    return 100 - q              # inverse demand

def MC(q):
    return 10 + q

def C(q):
    return 100 + 10 * q + 0.5 * q ** 2

q_m = 90 / 3                     # MR = MC: 100 - 2q = 10 + q
q_c = 90 / 2                     # P = MC:  100 - q = 10 + q
for name, q in [('monopoly', q_m), ('competitive', q_c)]:
    pi = P(q) * q - C(q)
    cs = 0.5 * q * (100 - P(q))
    print(f'{name:11}: q = {q:.0f}, P = {P(q):.0f}, '
          f'profit = {pi:.1f}, consumer surplus = {cs:.1f}')

eps = -1 * P(q_m) / q_m          # (dq/dP) * P / q
print(f'Lerner index {(P(q_m) - MC(q_m)) / P(q_m):.4f}, '
      f'-1/elasticity {-1 / eps:.4f}')
n = 1500
h = (q_c - q_m) / n
dwl = h * sum(P(q_m + (i + 0.5) * h) - MC(q_m + (i + 0.5) * h)
              for i in range(n))
print(f'deadweight loss = {dwl:.2f}')`,
            output: `monopoly   : q = 30, P = 70, profit = 1250.0, consumer surplus = 450.0
competitive: q = 45, P = 55, profit = 912.5, consumer surplus = 1012.5
Lerner index 0.4286, -1/elasticity 0.4286
deadweight loss = 225.00`,
            explain: [
              'Both outcomes come from one equation each: MR = MC for the monopoly and P = MC for competition. The monopoly gains profit, but consumers lose more than it gains.',
              'The Lerner index (P − MC) ÷ P equals −1/ε at the monopoly point, as the rule says.',
              'The deadweight loss is the integral of (P − MC) over the units the monopoly does not produce, computed with the midpoint rule: the same idea as the tax wedge in the lesson on taxes and surplus.'
            ]
          },
          { t: 'note', text: "Pitfalls. MR = MC is necessary, not sufficient: always check the second-order condition, since the same equation finds the point of lowest profit. Check the shutdown rule too, because the best positive output can still lose more than producing nothing. Fixed costs never change the best output, only whether to stay in business. And do not confuse average and marginal: a firm decides on the next unit by comparing MR with MC, not with AC." }
        ],
        practice: [
          { q: 'A firm has cost C(q) = 2q² + 10q + 200. (a) Find AC and MC, and the output where AC is smallest. Check that MC = AC there. (b) The firm is a price-taker at p = 70. Find its best output and profit.', a: '(a) AC = 2q + 10 + 200/q and MC = 4q + 10. AC′ = 2 − 200/q² = 0 at q = 10, where AC = 20 + 10 + 20 = 50 and MC = 40 + 10 = 50 ✓. (b) 70 = 4q + 10 gives q = 15; π″ = −4 < 0. Profit = 70 × 15 − (450 + 150 + 200) = 1050 − 800 = 250.' },
          { q: 'A monopoly faces P = 60 − 2q and has constant marginal cost 12 (no fixed cost). Find its output, price and profit, the competitive output, the deadweight loss, and check the Lerner rule.', a: 'MR = 60 − 4q = 12 gives q = 12 and P = 36; profit = (36 − 12) × 12 = 288. Competition: 60 − 2q = 12 gives q = 24 at P = 12. DWL = ½ × (36 − 12) × (24 − 12) = 144. Lerner: (36 − 12) ÷ 36 = 2/3. Demand is q = 30 − P/2, so ε = −½ × 36 ÷ 12 = −1.5 and −1/ε = 2/3 ✓.' },
          { q: 'Prove that d(AC)/dq = (MC − AC) ÷ q, and use it to explain why the MC curve passes through the lowest point of the AC curve.', a: 'AC = C(q) ÷ q. By the quotient rule, d(AC)/dq = (qC′(q) − C(q)) ÷ q² = (C′(q) − C(q)/q) ÷ q = (MC − AC) ÷ q. Since q > 0, AC is falling when MC < AC and rising when MC > AC. At the minimum of AC its derivative is zero, so MC = AC there.' },
          { q: 'A monopoly faces constant-elasticity demand q = AP^(−3) and has constant marginal cost £10. Use the Lerner rule to find its price. Why can a monopoly facing demand with elasticity −0.5 not have a profit-maximising price?', a: '(P − 10) ÷ P = −1/ε = 1/3, so P − 10 = P/3, giving P = 15: a markup of 50% on marginal cost. With ε = −0.5, MR = P(1 + 1/ε) = P(1 − 2) = −P < 0 at every price, so cutting output always raises revenue and lowers cost; profit keeps rising as output falls, and there is no interior optimum.' }
        ],
        exercises: [
          {
            task: 'A price-taking firm has cost C(q) = 2q³ − 24q² + 100q + 50 and sells at p = 100. Solve MC(q) = p, keep the root where the second-order condition holds (MC′(q) > 0), and print `q* = 8.00, profit = 462.00`.',
            starter: `import numpy as np

p = 100.0
C = lambda q: 2 * q ** 3 - 24 * q ** 2 + 100 * q + 50
# MC(q) = 6q^2 - 48q + 100, and MC'(q) = 12q - 48

q_star = 0.0      # choose the right root of MC(q) = p
print(f'q* = {q_star:.2f}, profit = {p * q_star - C(q_star):.2f}')`,
            hint: 'MC(q) = p means 6q² − 48q + (100 − p) = 0, so use `np.roots([6, -48, 100 - p])`. Loop over the real parts of the roots and keep the one where 12q − 48 > 0.',
            solution: `import numpy as np

p = 100.0
C = lambda q: 2 * q ** 3 - 24 * q ** 2 + 100 * q + 50
# MC(q) = 6q^2 - 48q + 100, and MC'(q) = 12q - 48

q_star = 0.0
for r in np.roots([6.0, -48.0, 100.0 - p]):
    q = float(r.real)
    if 12 * q - 48 > 0:
        q_star = q
print(f'q* = {q_star:.2f}, profit = {p * q_star - C(q_star):.2f}')`,
            output: `q* = 8.00, profit = 462.00`
          },
          {
            task: 'A monopoly faces inverse demand P = 120 − q and has cost C(q) = 50 + 20q + q². Set MR = MC to find its output, then print `q = 25.00, P = 95.00, profit = 1200.00, Lerner = 0.263`, where the Lerner index is (P − MC) ÷ P.',
            starter: `def C(q):
    return 50 + 20 * q + q ** 2

# MR = 120 - 2q and MC = 20 + 2q
q = 0.0          # solve MR = MC
P = 120 - q
MC = 20 + 2 * q
profit = P * q - C(q)
lerner = 0.0
print(f'q = {q:.2f}, P = {P:.2f}, profit = {profit:.2f}, '
      f'Lerner = {lerner:.3f}')`,
            hint: '120 − 2q = 20 + 2q gives 4q = 100. The Lerner index is (P − MC) / P.',
            solution: `def C(q):
    return 50 + 20 * q + q ** 2

# MR = 120 - 2q and MC = 20 + 2q
q = (120 - 20) / 4
P = 120 - q
MC = 20 + 2 * q
profit = P * q - C(q)
lerner = (P - MC) / P
print(f'q = {q:.2f}, P = {P:.2f}, profit = {profit:.2f}, '
      f'Lerner = {lerner:.3f}')`,
            output: `q = 25.00, P = 95.00, profit = 1200.00, Lerner = 0.263`
          },
          {
            task: 'For the jam-maker, C(q) = q³ − 12q² + 60q + 98, average cost is smallest where g(q) = 2q − 12 − 98/q² = 0. Starting from q = 5, apply Newton’s method six times to g and print `minimum AC at q = 7.0000: AC = 39.0000, MC = 39.0000`.',
            starter: `def C(q):
    return q ** 3 - 12 * q ** 2 + 60 * q + 98

def MC(q):
    return 3 * q ** 2 - 24 * q + 60

def g(q):
    return 2 * q - 12 - 98 / q ** 2     # d(AC)/dq

def g_prime(q):
    return 0.0                          # differentiate g

q = 5.0
# six Newton steps here
print(f'minimum AC at q = {q:.4f}: AC = {C(q) / q:.4f}, '
      f'MC = {MC(q):.4f}')`,
            hint: 'g′(q) = 2 + 196 ÷ q³. Each Newton step is q = q − g(q) / g_prime(q).',
            solution: `def C(q):
    return q ** 3 - 12 * q ** 2 + 60 * q + 98

def MC(q):
    return 3 * q ** 2 - 24 * q + 60

def g(q):
    return 2 * q - 12 - 98 / q ** 2     # d(AC)/dq

def g_prime(q):
    return 2 + 196 / q ** 3

q = 5.0
for step in range(6):
    q = q - g(q) / g_prime(q)
print(f'minimum AC at q = {q:.4f}: AC = {C(q) / q:.4f}, '
      f'MC = {MC(q):.4f}')`,
            output: `minimum AC at q = 7.0000: AC = 39.0000, MC = 39.0000`
          }
        ]
      },
      {
        id: 'econ-production',
        title: 'Production and cost minimisation',
        summary: 'Describe how inputs make output with a Cobb–Douglas production function, measure marginal products and returns to scale, and find the cheapest way to make a given output with a Lagrange multiplier.',
        blocks: [
          { t: 'p', text: "The last lesson started from a cost function. Where does it come from? A firm turns **inputs** into output, and its costs are what it pays for the inputs. Economists usually group inputs into **capital** K (machines, buildings, vehicles: measured here in machine-hours per week) and **labour** L (worker-hours per week). A **production function** Q = F(K, L) gives the most output that can be made from each combination. In the short run capital is fixed and only labour varies; in the long run both can be chosen, and that is the case this lesson studies." },
          { t: 'p', text: "The workhorse is the **Cobb–Douglas** production function `Q = A × K^α × L^β`, with positive constants A, α and β. Charles Cobb and Paul Douglas fitted it to data on American manufacturing in 1928, and it has been used ever since in models from single factories to whole economies (the growth lessons later use it for a country). A measures overall productivity; α and β say how strongly output responds to each input." },
          { t: 'box', kind: 'definition', title: 'Production concepts', text: [
            "**Marginal products**: MPK = ∂F/∂K and MPL = ∂F/∂L, the extra output from a little more of one input with the other held fixed. For Cobb–Douglas, `MPK = αQ ÷ K` and `MPL = βQ ÷ L`.",
            "**Isoquant**: a curve of input combinations giving the same output, F(K, L) = Q₀: a contour line of F.",
            "**Marginal rate of technical substitution**: MRTS = MPL ÷ MPK, the number of machine-hours that one extra worker-hour can replace while keeping output fixed. It is minus the slope of the isoquant.",
            "**Returns to scale**: if F(sK, sL) = s^k F(K, L), returns are increasing (k > 1), constant (k = 1) or decreasing (k < 1). Cobb–Douglas has k = α + β."
          ] },
          { t: 'p', text: "The marginal products follow from the power rule: ∂Q/∂L = βAK^αL^(β−1) = βQ ÷ L. Differentiating again, ∂²Q/∂L² = β(β − 1)Q ÷ L², which is negative when β < 1: **diminishing marginal returns**. Each extra worker-hour adds less than the one before, because each worker has less machinery to work with. Note also that (∂Q/∂L) × (L ÷ Q) = β, so the exponents are elasticities of output (see the lesson on elasticity): a 1% rise in labour raises output by about β%." },
          { t: 'p', text: "Returns to scale ask a different question: what happens if all inputs are scaled up together? Then F(sK, sL) = A(sK)^α(sL)^β = s^(α+β) × F(K, L). With α + β = 1, doubling both inputs exactly doubles output, as if building a second identical factory. Diminishing returns to one input and constant returns to scale happily coexist. A function with this scaling property is **homogeneous of degree α + β**, and it satisfies **Euler’s theorem**: K × MPK + L × MPL = (α + β)Q, which follows by differentiating F(sK, sL) = s^(α+β)F(K, L) with respect to s and setting s = 1." },
          { t: 'example', title: 'Marginal products and returns to scale', question: 'A firm has Q = 8K^0.25 L^0.5 and uses K = 16 machine-hours and L = 16 worker-hours. Find Q, MPK, MPL and the MRTS, check Euler’s theorem, and say what kind of returns to scale it has.', steps: [
            'Q = 8 × 16^0.25 × 16^0.5 = 8 × 2 × 4 = 64 units.',
            'MPK = 0.25 × 64 ÷ 16 = 1 and MPL = 0.5 × 64 ÷ 16 = 2.',
            'MRTS = MPL ÷ MPK = 2: one extra worker-hour can replace 2 machine-hours.',
            'Euler: K × MPK + L × MPL = 16 + 32 = 48 = 0.75 × 64 ✓.',
            'α + β = 0.75 < 1, so returns to scale are decreasing: doubling both inputs multiplies output by 2^0.75 ≈ 1.68, not 2.'
          ], answer: 'Q = 64, MPK = 1, MPL = 2, MRTS = 2; decreasing returns to scale (degree 0.75).' },
          {
            t: 'code',
            title: 'Marginal products, scale and Euler’s theorem',
            code: `A, alpha, beta = 8.0, 0.25, 0.5

def F(K, L):
    return A * K ** alpha * L ** beta

K, L, h = 16.0, 16.0, 1e-5
Q = F(K, L)
MPK = (F(K + h, L) - F(K - h, L)) / (2 * h)
MPL = (F(K, L + h) - F(K, L - h)) / (2 * h)
print(f'Q = {Q:.4f}')
print(f'MPK = {MPK:.4f} (formula {alpha * Q / K:.4f})')
print(f'MPL = {MPL:.4f} (formula {beta * Q / L:.4f})')
print(f'Euler: K*MPK + L*MPL = {K * MPK + L * MPL:.4f}, '
      f'(alpha + beta) * Q = {(alpha + beta) * Q:.4f}')
for s in [2, 3, 10]:
    print(f'scale inputs by {s:2}: output x {F(s * K, s * L) / Q:.4f}'
          f' = {s}^{alpha + beta}')`,
            output: `Q = 64.0000
MPK = 1.0000 (formula 1.0000)
MPL = 2.0000 (formula 2.0000)
Euler: K*MPK + L*MPL = 48.0000, (alpha + beta) * Q = 48.0000
scale inputs by  2: output x 1.6818 = 2^0.75
scale inputs by  3: output x 2.2795 = 3^0.75
scale inputs by 10: output x 5.6234 = 10^0.75`,
            explain: [
              'Central differences estimate the partial derivatives, and they match the formulas αQ ÷ K and βQ ÷ L (see Partial derivatives).',
              'Euler’s theorem holds: the inputs, each paid its marginal product, would use up 0.75 of output. With constant returns they would use up all of it, a fact the growth lessons use.',
              'Scaling both inputs by s multiplies output by s^0.75, whatever the starting point: that is what homogeneous of degree 0.75 means.'
            ]
          },
          { t: 'p', text: "Along an isoquant F(K, L) = Q₀, the implicit function theorem from the Calculus class gives the slope dK/dL = −F_L ÷ F_K = −MRTS. For Cobb–Douglas, MRTS = (βQ/L) ÷ (αQ/K) = (β ÷ α) × (K ÷ L). As the firm swaps machines for workers, moving right along an isoquant, K ÷ L falls and so does the MRTS: the isoquants are convex, bowed towards the origin. Workers are easy to substitute for machines when there are many machines per worker, and hard when there are few." },
          { t: 'p', text: "Now costs. The firm pays a wage w per worker-hour and a rental rate r per machine-hour (what it would cost to hire the machine, or the return it gives up by owning one). The cost of the input bundle (K, L) is C = rK + wL. Bundles with the same cost lie on a straight **isocost line** with slope −w ÷ r. To make Q₀ units as cheaply as possible, the firm slides to the lowest isocost line that still touches the isoquant. At that point the two curves are tangent: their slopes are equal, so MRTS = w ÷ r." },
          { t: 'chart', chart: {
            title: 'The cheapest way to make 400 units: Q = 2√(KL), w = 16, r = 4',
            xlabel: 'labour L (worker-hours)',
            ylabel: 'capital K (machine-hours)',
            series: [
              { kind: 'line', x: [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195, 200], y: [250, 222.2, 200, 181.8, 166.7, 153.8, 142.9, 133.3, 125, 117.6, 111.1, 105.3, 100, 95.2, 90.9, 87, 83.3, 80, 76.9, 74.1, 71.4, 69, 66.7, 64.5, 62.5, 60.6, 58.8, 57.1, 55.6, 54.1, 52.6, 51.3, 50], label: 'isoquant Q = 200' },
              { kind: 'line', x: [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195, 200], y: [1000, 888.9, 800, 727.3, 666.7, 615.4, 571.4, 533.3, 500, 470.6, 444.4, 421.1, 400, 381, 363.6, 347.8, 333.3, 320, 307.7, 296.3, 285.7, 275.9, 266.7, 258.1, 250, 242.4, 235.3, 228.6, 222.2, 216.2, 210.5, 205.1, 200], label: 'isoquant Q = 400' },
              { kind: 'line', x: [90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195, 200], y: [1000, 947.4, 900, 857.1, 818.2, 782.6, 750, 720, 692.3, 666.7, 642.9, 620.7, 600, 580.6, 562.5, 545.5, 529.4, 514.3, 500, 486.5, 473.7, 461.5, 450], label: 'isoquant Q = 600' },
              { kind: 'line', x: [40, 200], y: [640, 0], label: 'isocost £3200' },
              { kind: 'line', x: [40, 150], y: [440, 0], label: 'isocost £2400', dashed: true }
            ],
            marks: [{ x: 100, y: 400, label: 'cheapest: L = 100, K = 400' }]
          } },
          { t: 'box', kind: 'method', title: 'Cost minimisation with a Lagrange multiplier', text: [
            "Problem: minimise C = rK + wL subject to F(K, L) = Q₀.",
            "Lagrangian: ℒ = rK + wL + λ(Q₀ − F(K, L)) (see Constrained optimisation).",
            "First-order conditions: ∂ℒ/∂K = r − λ × MPK = 0, ∂ℒ/∂L = w − λ × MPL = 0, and the constraint F(K, L) = Q₀.",
            "Dividing the first two: `MPL ÷ MPK = w ÷ r` (tangency). Equivalently `MPK ÷ r = MPL ÷ w = 1/λ`: the last pound spent on each input buys the same extra output.",
            "**λ is marginal cost**: λ = dC*/dQ₀, the extra cost of making one more unit at the cheapest input mix."
          ] },
          { t: 'p', text: "For Cobb–Douglas the tangency condition is (βK) ÷ (αL) = w ÷ r, so K = (αw ÷ βr) × L: the cost-minimising capital–labour ratio depends only on the price ratio. Putting K into the constraint and solving for L gives the **conditional factor demands**, so called because they hold output fixed: `L* = (Q₀/A)^(1/(α+β)) × (βr ÷ αw)^(α/(α+β))` and `K* = (Q₀/A)^(1/(α+β)) × (αw ÷ βr)^(β/(α+β))`. Each falls when its own price rises, as the firm substitutes towards the other input." },
          { t: 'example', title: 'The cheapest way to make 400 units', question: 'A firm has Q = 2√(KL) (so A = 2 and α = β = 0.5), pays w = £16 per worker-hour and r = £4 per machine-hour, and must make 400 units a week. Find the cheapest K and L, the cost and λ.', steps: [
            'Marginal products: MPK = 0.5Q ÷ K = √(L/K) and MPL = 0.5Q ÷ L = √(K/L), so MRTS = MPL ÷ MPK = K ÷ L.',
            'Tangency: K ÷ L = w ÷ r = 16 ÷ 4 = 4, so K = 4L. Labour is dear relative to machines, so the firm uses 4 machine-hours per worker-hour.',
            'Constraint: 2√(4L × L) = 2 × 2L = 4L = 400, so L = 100 and K = 400.',
            'Cost: 16 × 100 + 4 × 400 = 1600 + 1600 = £3200 (with α = β, the firm spends equal amounts on each input).',
            'λ: at the optimum MPL = √4 = 2 and MPK = √(1/4) = 0.5, so λ = w ÷ MPL = 16 ÷ 2 = 8 and also r ÷ MPK = 4 ÷ 0.5 = 8 ✓.'
          ], answer: 'L = 100 worker-hours, K = 400 machine-hours, cost £3200, and λ = £8: one more unit costs £8, which with constant returns is also the average cost 3200 ÷ 400.' },
          { t: 'p', text: "Why is λ the marginal cost? The minimum cost C*(Q₀) = rK* + wL* depends on Q₀ through K* and L*. By the chain rule, dC*/dQ₀ = r × dK*/dQ₀ + w × dL*/dQ₀ = λ(MPK × dK*/dQ₀ + MPL × dL*/dQ₀), using the first-order conditions. Differentiating the constraint F(K*, L*) = Q₀ shows that the bracket equals 1, so dC*/dQ₀ = λ. This is a first case of the **envelope theorem**, which the next lesson states in general. With constant returns, C* is proportional to Q₀ and marginal cost is constant; with decreasing returns, marginal cost rises with output, giving the upward-sloping cost curves of the last lesson." },
          {
            t: 'code',
            title: 'Cheapest inputs: formula, brute force and λ',
            code: `A, alpha, beta, w, r = 8.0, 0.25, 0.5, 10.0, 5.0
k = alpha + beta

def cheapest(Q):
    """Conditional factor demands and minimum cost for output Q."""
    base = (Q / A) ** (1 / k)
    L = base * (beta * r / (alpha * w)) ** (alpha / k)
    K = base * (alpha * w / (beta * r)) ** (beta / k)
    return K, L, r * K + w * L

K, L, C = cheapest(64)
print(f'formula:     K = {K:.4f}, L = {L:.4f}, cost = {C:.4f}')

# brute force: walk along the isoquant, choosing L and solving for K
best = min((r * (64 / (A * Li ** beta)) ** (1 / alpha) + w * Li, Li)
           for Li in [5 + 0.01 * i for i in range(3000)])
print(f'brute force: L = {best[1]:.2f}, cost = {best[0]:.4f}')

lam = w / (beta * 64 / L)                # lambda = w / MPL
dC = (cheapest(64.5)[2] - cheapest(63.5)[2]) / 1.0
print(f'lambda = {lam:.4f}, dC/dQ = {dC:.4f}, '
      f'average cost = {C / 64:.4f}')`,
            output: `formula:     K = 16.0000, L = 16.0000, cost = 240.0000
brute force: L = 16.00, cost = 240.0000
lambda = 5.0000, dC/dQ = 5.0000, average cost = 3.7500`,
            explain: [
              '`cheapest` codes the conditional factor demands. With w ÷ r = 2 = β ÷ α the firm uses K = L = 16, costing £240.',
              'The brute-force search tries 3000 labour inputs, works out the capital each needs to make 64 units from K = (Q ÷ (AL^β))^(1/α), and keeps the cheapest. It lands on the same answer.',
              'λ = w ÷ MPL = 10 ÷ 2 = 5 matches a numerical derivative of the cost function, and it is above the average cost of £3.75: with decreasing returns, marginal cost lies above average cost and rises with output.'
            ]
          },
          { t: 'p', text: "Taking logs turns the Cobb–Douglas first-order conditions into a linear system. The tangency condition becomes ln K − ln L = ln(αw ÷ βr) and the constraint becomes α ln K + β ln L = ln(Q₀ ÷ A): two linear equations in the unknowns ln K and ln L, with coefficient matrix rows (1, −1) and (α, β) and determinant α + β ≠ 0. That is exactly the kind of system the Matrix algebra class solves." },
          {
            t: 'code',
            title: 'The first-order conditions as a linear system',
            code: `import numpy as np

A, alpha, beta, w, r, Q0 = 2.0, 0.5, 0.5, 16.0, 4.0, 400.0

M = np.array([[1.0, -1.0], [alpha, beta]])     # unknowns: ln K, ln L
v = np.array([np.log(alpha * w / (beta * r)), np.log(Q0 / A)])
print(f'det = {np.linalg.det(M):.2f}')
lnK, lnL = np.linalg.solve(M, v)
K, L = float(np.exp(lnK)), float(np.exp(lnL))
print(f'K = {K:.2f}, L = {L:.2f}, cost = {r * K + w * L:.2f}')

# second-order check: bordered Hessian of the Lagrangian at the optimum
lam = w / (beta * Q0 / L)
FK, FL = alpha * Q0 / K, beta * Q0 / L
FKK = alpha * (alpha - 1) * Q0 / K ** 2
FLL = beta * (beta - 1) * Q0 / L ** 2
FKL = alpha * beta * Q0 / (K * L)
H = np.array([[0, FK, FL], [FK, -lam * FKK, -lam * FKL],
              [FL, -lam * FKL, -lam * FLL]])
print(f'lambda = {lam:.2f}, bordered Hessian det = {np.linalg.det(H):.4f}')`,
            output: `det = 1.00
K = 400.00, L = 100.00, cost = 3200.00
lambda = 8.00, bordered Hessian det = -0.0800`,
            explain: [
              'The two rows of `M` are the logged tangency condition and the logged constraint; solving gives ln K and ln L, and `np.exp` turns them back into K = 400 and L = 100.',
              'The bordered Hessian from the lesson on Lagrange multipliers in the Calculus class has the constraint’s gradient in its border and the second derivatives of ℒ inside. For a minimum with two variables and one constraint its determinant must be negative, and it is: the tangency point is the cheapest bundle, not the dearest.'
            ]
          },
          { t: 'check', q: 'In the example (Q = 2√(KL), r = £4, 400 units), the wage doubles from £16 to £32. What happens to the capital–labour ratio, to L and K, and to the minimum cost?', a: 'Tangency gives K ÷ L = w ÷ r = 8, so K = 8L. Then 2√(8L²) = 2√8 × L = 400, so L = 200 ÷ √8 ≈ 70.7 and K ≈ 565.7. Cost ≈ 32 × 70.7 + 4 × 565.7 ≈ £4525.5. The firm swaps workers for machines, so cost rises by a factor of only √2 ≈ 1.41, not 2.' },
          { t: 'note', text: "Pitfalls. Diminishing marginal returns (one input varied) and returns to scale (all inputs varied together) are different ideas: Cobb–Douglas with α + β = 1 has both diminishing returns to each input and constant returns to scale. Tangency needs smooth, convex isoquants; if the inputs are perfect substitutes the cheapest choice may use only one of them (a corner), and the Lagrange conditions do not hold with equality. And conditional factor demands hold output fixed: they are not the same as how much labour a firm hires once it also chooses its output." }
        ],
        practice: [
          { q: 'A firm has Q = 6K^(1/3)L^(2/3). At K = 27 and L = 8, find Q, MPK, MPL and the MRTS. What are the returns to scale? Check Euler’s theorem.', a: 'K^(1/3) = 3 and L^(2/3) = 4, so Q = 72. MPK = (1/3) × 72 ÷ 27 ≈ 0.889 and MPL = (2/3) × 72 ÷ 8 = 6. MRTS = 6 ÷ 0.889 = 6.75: one worker-hour can replace 6.75 machine-hours here. 1/3 + 2/3 = 1, so constant returns to scale. Euler: 27 × 0.889 + 8 × 6 = 24 + 48 = 72 = Q ✓.' },
          { q: 'A firm has Q = √(KL) and must make 60 units. The wage is £9 and the rental rate £4. Find the cost-minimising K and L, the cost, and λ. Interpret λ.', a: 'MRTS = K ÷ L = w ÷ r = 9/4, so K = 2.25L. Then √(2.25L²) = 1.5L = 60, so L = 40 and K = 90. Cost = 9 × 40 + 4 × 90 = £720. MPL = 0.5√(K/L) = 0.5 × 1.5 = 0.75, so λ = w ÷ MPL = 9 ÷ 0.75 = £12. One more unit would cost about £12; with constant returns this equals the average cost 720 ÷ 60.' },
          { q: 'For Q = AK^αL^β with α + β = 1, show that the minimum cost of making Q is C = (Q/A) × (r/α)^α × (w/β)^β, and deduce that marginal cost is constant.', a: 'With α + β = 1 the factor demands are L* = (Q/A)(βr ÷ αw)^α and K* = (Q/A)(αw ÷ βr)^β. Then wL* = (Q/A) × w × (βr)^α(αw)^(−α) = (Q/A) × w^β × r^α × β^α × α^(−α), and multiplying top and bottom by β^β this is β × (Q/A)(r/α)^α(w/β)^β. Similarly rK* = α × (Q/A)(r/α)^α(w/β)^β. Adding, with α + β = 1, gives C = (Q/A)(r/α)^α(w/β)^β. It is a constant times Q, so dC/dQ is constant and equals average cost.' },
          { q: 'Show that Cobb–Douglas isoquants are convex: along an isoquant, the MRTS falls as L rises.', a: 'MRTS = (β/α)(K/L). Along an isoquant, K = (Q₀ ÷ (AL^β))^(1/α), which falls as L rises. So K/L falls (the top falls, the bottom rises), and MRTS falls. A falling MRTS means the isoquant gets flatter from left to right, which is what convex towards the origin means.' }
        ],
        exercises: [
          {
            task: 'A firm has Q = 5K^0.4 L^0.6 with K = 32 and L = 243. Print Q and the two marginal products as `Q = 540.00, MPK = 6.7500, MPL = 1.3333`, then the factor by which output grows when both inputs double, as `scale factor when inputs double: 2.0000`.',
            starter: `A, alpha, beta = 5.0, 0.4, 0.6
K, L = 32.0, 243.0

def F(K, L):
    return A * K ** alpha * L ** beta

Q = F(K, L)
MPK = 0.0      # alpha * Q / K
MPL = 0.0      # beta * Q / L
print(f'Q = {Q:.2f}, MPK = {MPK:.4f}, MPL = {MPL:.4f}')`,
            hint: 'Use the Cobb–Douglas formulas MPK = αQ ÷ K and MPL = βQ ÷ L. For the scale factor, divide F(2K, 2L) by Q.',
            solution: `A, alpha, beta = 5.0, 0.4, 0.6
K, L = 32.0, 243.0

def F(K, L):
    return A * K ** alpha * L ** beta

Q = F(K, L)
MPK = alpha * Q / K
MPL = beta * Q / L
print(f'Q = {Q:.2f}, MPK = {MPK:.4f}, MPL = {MPL:.4f}')
print(f'scale factor when inputs double: {F(2 * K, 2 * L) / Q:.4f}')`,
            output: `Q = 540.00, MPK = 6.7500, MPL = 1.3333
scale factor when inputs double: 2.0000`
          },
          {
            task: 'A firm has Q = √(KL), wage w = 25 and rental rate r = 4. Write a function `cost(Q)` that returns the minimum cost of making Q units (use the tangency K ÷ L = w ÷ r and the constraint). Print the inputs and cost for Q = 100 and a numerical marginal cost (cost(101) − cost(99)) ÷ 2, as `L = 40.00, K = 250.00, cost = 2000.00, MC = 20.0000`.',
            starter: `import math

w, r = 25.0, 4.0

def inputs(Q):
    ratio = w / r            # K / L at the optimum
    L = 0.0                  # solve sqrt(ratio * L * L) = Q for L
    K = ratio * L
    return K, L

def cost(Q):
    K, L = inputs(Q)
    return r * K + w * L

K, L = inputs(100)
MC = 0.0
print(f'L = {L:.2f}, K = {K:.2f}, cost = {cost(100):.2f}, MC = {MC:.4f}')`,
            hint: '√(ratio × L²) = √ratio × L, so L = Q ÷ math.sqrt(ratio). Then MC = (cost(101) − cost(99)) / 2.',
            solution: `import math

w, r = 25.0, 4.0

def inputs(Q):
    ratio = w / r            # K / L at the optimum
    L = Q / math.sqrt(ratio)
    K = ratio * L
    return K, L

def cost(Q):
    K, L = inputs(Q)
    return r * K + w * L

K, L = inputs(100)
MC = (cost(101) - cost(99)) / 2
print(f'L = {L:.2f}, K = {K:.2f}, cost = {cost(100):.2f}, MC = {MC:.4f}')`,
            output: `L = 40.00, K = 250.00, cost = 2000.00, MC = 20.0000`
          },
          {
            task: 'For Q = 8K^0.25 L^0.5 with w = 10, r = 5 and Q₀ = 64, solve the logged first-order conditions ln K − ln L = ln(αw ÷ βr) and α ln K + β ln L = ln(Q₀ ÷ A) with `np.linalg.solve`, and print `K = 16.0000, L = 16.0000, cost = 240.00`.',
            starter: `import numpy as np

A, alpha, beta, w, r, Q0 = 8.0, 0.25, 0.5, 10.0, 5.0, 64.0

M = np.array([[1.0, -1.0], [0.0, 0.0]])   # fix the second row
v = np.array([0.0, 0.0])                  # fill in both entries
K, L = 1.0, 1.0                           # solve, then undo the logs
print(f'K = {K:.4f}, L = {L:.4f}, cost = {r * K + w * L:.2f}')`,
            hint: 'The second row of M is [alpha, beta]. v = [np.log(alpha * w / (beta * r)), np.log(Q0 / A)]. After `lnK, lnL = np.linalg.solve(M, v)`, use `float(np.exp(lnK))`.',
            solution: `import numpy as np

A, alpha, beta, w, r, Q0 = 8.0, 0.25, 0.5, 10.0, 5.0, 64.0

M = np.array([[1.0, -1.0], [alpha, beta]])
v = np.array([np.log(alpha * w / (beta * r)), np.log(Q0 / A)])
lnK, lnL = np.linalg.solve(M, v)
K, L = float(np.exp(lnK)), float(np.exp(lnL))
print(f'K = {K:.4f}, L = {L:.4f}, cost = {r * K + w * L:.2f}')`,
            output: `K = 16.0000, L = 16.0000, cost = 240.00`
          }
        ]
      },
      {
        id: 'econ-consumer',
        title: 'Consumer choice',
        summary: 'Model preferences with a utility function, find the best affordable bundle with a Lagrange multiplier, derive demand curves from it, and read λ as the marginal utility of income through the envelope theorem.',
        blocks: [
          { t: 'p', text: "The first lesson took demand curves as given. This lesson derives them from people making the best choices they can afford, completing the picture: firms’ optimisation lies behind supply, consumers’ optimisation lies behind demand. To keep the geometry visible, take a consumer choosing between just two goods. Imagine a student with £60 a week to spend on coffees (x, at px = £3 each) and sandwiches (y, at py = £4 each); all numbers are illustrative. A **bundle** is a pair (x, y)." },
          { t: 'p', text: "Economists describe tastes by a **utility function** U(x, y) that gives a higher number to bundles the person prefers. Only the ranking matters, not the numbers themselves: U and any increasing transformation of it, such as ln U or 2U + 7, rank bundles the same way and so describe the same person. Utility is **ordinal**. Its partial derivatives are the **marginal utilities** MUx = ∂U/∂x and MUy = ∂U/∂y, normally positive (more is better) and diminishing (the fifth coffee of the week adds less than the first)." },
          { t: 'box', kind: 'definition', title: 'Preferences and the budget', text: [
            "An **indifference curve** is a set of bundles the consumer likes equally, U(x, y) = constant: a contour line of U.",
            "The **marginal rate of substitution** MRS = MUx ÷ MUy is how many units of y the consumer would give up for one more unit of x and feel no worse off. It is minus the slope of the indifference curve.",
            "The **budget constraint** is px x + py y = m, where m is income. The **budget line** has slope −px ÷ py: the market rate at which y can be swapped for x.",
            "**Cobb–Douglas** utility U = x^a y^(1−a), with 0 < a < 1, is the standard example. Its MRS is (a ÷ (1 − a)) × (y ÷ x)."
          ] },
          { t: 'p', text: "The MRS formula is the implicit function theorem again: along U(x, y) = c, dy/dx = −MUx ÷ MUy. For our student take U = x^0.4 y^0.6. Then MUx = 0.4U ÷ x and MUy = 0.6U ÷ y, so MRS = (0.4 ÷ 0.6)(y ÷ x) = 2y ÷ 3x. With many sandwiches and few coffees the MRS is large: the student would give up a lot of sandwiches for one more coffee. As coffees replace sandwiches it falls, so indifference curves are convex, as the chart shows." },
          { t: 'chart', chart: {
            title: 'Indifference curves of U = x^0.4 y^0.6 and the budget 3x + 4y = 60',
            xlabel: 'coffees per week (x)',
            ylabel: 'sandwiches per week (y)',
            series: [
              { kind: 'line', x: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20], y: [19.81, 15.12, 12.48, 10.76, 9.52, 8.59, 7.86, 7.27, 6.78, 6.36, 6, 5.69, 5.41, 5.17, 4.95, 4.76, 4.58, 4.42, 4.27, 4.13, 4.01, 3.89, 3.78, 3.68, 3.58, 3.49, 3.41, 3.33, 3.26, 3.19, 3.12, 3.06, 3, 2.94, 2.88, 2.83, 2.78, 2.73, 2.69], label: 'U = 6' },
              { kind: 'line', x: [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20], y: [22.68, 19.54, 17.31, 15.62, 14.29, 13.21, 12.31, 11.55, 10.9, 10.34, 9.84, 9.4, 9, 8.64, 8.32, 8.03, 7.76, 7.51, 7.28, 7.07, 6.87, 6.68, 6.51, 6.35, 6.2, 6.05, 5.92, 5.79, 5.67, 5.55, 5.45, 5.34, 5.24, 5.15, 5.06, 4.97, 4.89], label: 'U = 8.59 (best affordable)' },
              { kind: 'line', x: [3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20], y: [23.6, 21.59, 19.96, 18.61, 17.46, 16.48, 15.62, 14.87, 14.2, 13.6, 13.06, 12.57, 12.13, 11.72, 11.35, 11, 10.68, 10.38, 10.1, 9.84, 9.6, 9.37, 9.15, 8.95, 8.75, 8.57, 8.39, 8.23, 8.07, 7.92, 7.78, 7.64, 7.51, 7.38], label: 'U = 11 (out of reach)' },
              { kind: 'line', x: [0, 20], y: [15, 0], label: 'budget line', dashed: true }
            ],
            marks: [{ x: 8, y: 9, label: 'best bundle (8, 9)' }]
          } },
          { t: 'p', text: "Which affordable bundle is best? Suppose the student is at a point on the budget line where MRS = 3 but px ÷ py = 0.75. They would happily give up 3 sandwiches for one more coffee, but the shop asks only 0.75 of a sandwich’s price for it. Trading sandwiches for coffee makes them better off, so this cannot be the best bundle. Only where MRS = px ÷ py is there no gain left from swapping: the indifference curve is **tangent** to the budget line. Written as MUx ÷ px = MUy ÷ py, it says the last pound spent on each good brings the same extra utility." },
          { t: 'box', kind: 'method', title: 'Utility maximisation with a Lagrange multiplier', text: [
            "Problem: maximise U(x, y) subject to px x + py y = m.",
            "Lagrangian: ℒ = U(x, y) + λ(m − px x − py y).",
            "First-order conditions: MUx = λpx, MUy = λpy and px x + py y = m. Dividing the first two gives the tangency condition MRS = px ÷ py.",
            "The solutions x*(px, py, m) and y*(px, py, m) are the **Marshallian demand functions**. λ is the **marginal utility of income**: how much utility one more pound of income buys at the optimum.",
            "With convex indifference curves (diminishing MRS) the tangency point is the maximum; the bordered Hessian test from the Calculus class confirms it."
          ] },
          { t: 'example', title: 'Cobb–Douglas demand', question: 'Maximise U = x^a y^(1−a) subject to px x + py y = m. Then apply the result to the student: a = 0.4, m = 60, px = 3, py = 4.', steps: [
            'FOCs: MUx = aU ÷ x = λpx and MUy = (1 − a)U ÷ y = λpy.',
            'Rearrange: px x = aU ÷ λ and py y = (1 − a)U ÷ λ. Adding and using the budget: m = U ÷ λ, so λ = U ÷ m.',
            'Substitute back: px x = a × m, so `x* = am ÷ px`; and py y = (1 − a)m, so `y* = (1 − a)m ÷ py`. The consumer spends the fixed share a of income on x.',
            'Student: x* = 0.4 × 60 ÷ 3 = 8 coffees and y* = 0.6 × 60 ÷ 4 = 9 sandwiches, spending £24 and £36.',
            'Check tangency: MRS = 2y ÷ 3x = 18 ÷ 24 = 0.75 = px ÷ py ✓. Utility U* = 8^0.4 × 9^0.6 ≈ 8.586 and λ = U* ÷ m ≈ 0.143.'
          ], answer: 'x* = am ÷ px and y* = (1 − a)m ÷ py; the student buys 8 coffees and 9 sandwiches a week, with λ ≈ 0.143 utils per pound.' },
          {
            t: 'code',
            title: 'The best bundle by formula and by search',
            code: `a, m, px, py = 0.4, 60.0, 3.0, 4.0

def U(x, y):
    return x ** a * y ** (1 - a)

x_star, y_star = a * m / px, (1 - a) * m / py
print(f'formula: x* = {x_star:.2f}, y* = {y_star:.2f}, '
      f'U* = {U(x_star, y_star):.4f}')

# search along the budget line: spend s on x and the rest on y
best = max((U(s / px, (m - s) / py), s) for s in
           [0.01 * i for i in range(1, 6000)])
print(f'search:  x* = {best[1] / px:.2f}, y* = {(m - best[1]) / py:.2f},'
      f' U* = {best[0]:.4f}')

for x in [4, 6, 8, 10, 12]:
    y = (m - px * x) / py                  # stay on the budget line
    mrs = (a / (1 - a)) * y / x
    print(f'x = {x:2}, y = {y:5.2f}: U = {U(x, y):.4f}, MRS = {mrs:.3f}')`,
            output: `formula: x* = 8.00, y* = 9.00, U* = 8.5858
search:  x* = 8.00, y* = 9.00, U* = 8.5858
x =  4, y = 12.00: U = 7.7327, MRS = 2.000
x =  6, y = 10.50: U = 8.3941, MRS = 1.167
x =  8, y =  9.00: U = 8.5858, MRS = 0.750
x = 10, y =  7.50: U = 8.4147, MRS = 0.500
x = 12, y =  6.00: U = 7.9170, MRS = 0.333`,
            explain: [
              'The search spends s pounds on coffee and the rest on sandwiches, for every s from 1p to £59.99, and keeps the bundle with the highest utility. It agrees with the formula.',
              'Moving along the budget line, utility peaks at x = 8, exactly where the MRS falls to the price ratio 0.75. Left of it MRS > 0.75 (swap towards coffee); right of it MRS < 0.75 (swap back).'
            ]
          },
          { t: 'p', text: "The demand functions x* = am ÷ px and y* = (1 − a)m ÷ py are real demand curves of the kind used in the first unit, now derived from tastes. They have three properties worth checking against the elasticity lesson. Coffee demand slopes down in its own price with elasticity exactly −1, so spending on coffee stays at am whatever its price. Its income elasticity is +1: coffee is a normal good. Its cross-price elasticity with sandwiches is 0. And doubling all prices and income together leaves x* and y* unchanged: demand is **homogeneous of degree zero**, so there is no money illusion." },
          { t: 'p', text: "Cobb–Douglas is convenient but special. Another useful form is **quadratic utility** U = αx − x²/2 + βy − y²/2, whose marginal utilities α − x and β − y fall in a straight line. Then the three first-order conditions are linear in the unknowns (x, y, λ), and the whole problem becomes a 3 × 3 linear system. Its coefficient matrix has the prices in its border and the second derivatives of U inside: it is the bordered Hessian." },
          { t: 'matrix', label: 'Quadratic utility, unknowns (x, y, λ):', rows: [['1', '0', 'px', 'α'], ['0', '1', 'py', 'β'], ['px', 'py', '0', 'm']], aug: 3 },
          { t: 'example', title: 'Choice as a linear system', question: 'U = 11x − x²/2 + 13y − y²/2, with px = 3, py = 4 and m = 60. Find the best bundle and λ.', steps: [
            'FOCs: 11 − x = 3λ and 13 − y = 4λ, so x = 11 − 3λ and y = 13 − 4λ.',
            'Budget: 3(11 − 3λ) + 4(13 − 4λ) = 60, so 85 − 25λ = 60 and λ = 1.',
            'Then x = 11 − 3 = 8 and y = 13 − 4 = 9: the same bundle as the Cobb–Douglas student, from different tastes.',
            'Matrix check: the determinant of the coefficient matrix is 1 × (0 − 16) − 0 + 3 × (0 − 3) = −25 ≠ 0, so the solution is unique.'
          ], answer: 'x = 8, y = 9 and λ = 1: one more pound of income would add about 1 unit of utility.' },
          {
            t: 'code',
            title: 'Solve the first-order conditions with NumPy',
            code: `import numpy as np

alpha, beta, px, py, m = 11.0, 13.0, 3.0, 4.0, 60.0
A = np.array([[1.0, 0.0, px],
              [0.0, 1.0, py],
              [px, py, 0.0]])
v = np.array([alpha, beta, m])
print(f'det = {np.linalg.det(A):.2f}')
x, y, lam = np.linalg.solve(A, v)
print(f'x = {x:.2f}, y = {y:.2f}, lambda = {lam:.2f}')

for m_new in [50.0, 60.0, 70.0]:           # comparative statics in m
    x, y, lam = np.linalg.solve(A, np.array([alpha, beta, m_new]))
    print(f'm = {m_new:.0f}: x = {x:.2f}, y = {y:.2f}, lambda = {lam:.2f}')`,
            output: `det = -25.00
x = 8.00, y = 9.00, lambda = 1.00
m = 50: x = 6.80, y = 7.40, lambda = 1.40
m = 60: x = 8.00, y = 9.00, lambda = 1.00
m = 70: x = 9.20, y = 10.60, lambda = 0.60`,
            explain: [
              'Rows 1 and 2 are the first-order conditions x + pxλ = α and y + pyλ = β; row 3 is the budget. The determinant is −25, so `np.linalg.solve` is safe.',
              'As income rises, both goods rise and λ falls: each extra pound buys less extra utility, because marginal utilities decline as the consumer gets more of everything. With Cobb–Douglas utility, by contrast, λ = U ÷ m happens to be the same at every income.'
            ]
          },
          { t: 'p', text: "Now the meaning of λ. Let V(px, py, m) = U(x*, y*) be the most utility the consumer can reach: the **indirect utility function**. For Cobb–Douglas, putting in the demands gives V = m × (a/px)^a × ((1 − a)/py)^(1−a), so ∂V/∂m = V ÷ m, which is exactly the λ found above. This is no coincidence. It is a case of a general result that saves a great deal of work in economics." },
          { t: 'box', kind: 'theorem', title: 'The envelope theorem', text: [
            "Let V(θ) be the maximum of f(x, θ) subject to g(x, θ) = 0, with Lagrangian ℒ = f + λg and optimum x*(θ), λ*(θ). Then `dV/dθ = ∂ℒ/∂θ`, evaluated at the optimum.",
            "Why: V(θ) = f(x*(θ), θ). By the chain rule, dV/dθ = ∇f · dx*/dθ + ∂f/∂θ. At the optimum ∇f = −λ∇g, and differentiating g(x*(θ), θ) = 0 gives ∇g · dx*/dθ = −∂g/∂θ. So dV/dθ = λ∂g/∂θ + ∂f/∂θ = ∂ℒ/∂θ. The indirect effects through x* cancel.",
            "For the consumer: ∂V/∂m = λ (λ is the marginal utility of income) and ∂V/∂px = −λx*. Dividing gives **Roy’s identity**: `x* = −(∂V/∂px) ÷ (∂V/∂m)`.",
            "For the firm of the last lesson: dC*/dQ₀ = λ (marginal cost), and ∂C*/∂w = L* (**Shephard’s lemma**)."
          ] },
          { t: 'p', text: "In words: when a parameter changes, the optimiser re-optimises, but to first order the re-optimising is worth nothing, because the choice was already at the top of the hill. Only the direct effect of the parameter counts. A 1p rise in the price of coffee costs the student about 1p × x* = 8p of spending power, worth λ × 0.08 in utility, whatever adjustments they then make." },
          {
            t: 'code',
            title: 'Checking the envelope theorem numerically',
            code: `a, px, py, m = 0.4, 3.0, 4.0, 60.0

def V(px, py, m):
    """Indirect utility: utility at the best affordable bundle."""
    x, y = a * m / px, (1 - a) * m / py
    return x ** a * y ** (1 - a)

x_star = a * m / px
lam = V(px, py, m) / m                   # lambda = U* / m
h = 1e-4
dV_dm = (V(px, py, m + h) - V(px, py, m - h)) / (2 * h)
dV_dpx = (V(px + h, py, m) - V(px - h, py, m)) / (2 * h)
print(f'lambda = {lam:.5f}, dV/dm = {dV_dm:.5f}')
print(f'-lambda * x* = {-lam * x_star:.5f}, dV/dpx = {dV_dpx:.5f}')
print(f"Roy's identity: x* = {-dV_dpx / dV_dm:.4f} (demand {x_star:.4f})")`,
            output: `lambda = 0.14310, dV/dm = 0.14310
-lambda * x* = -1.14478, dV/dpx = -1.14478
Roy's identity: x* = 8.0000 (demand 8.0000)`,
            explain: [
              '`V` re-optimises at every set of prices and income, so its numerical derivatives include all the indirect effects of the consumer adjusting x and y.',
              'Yet ∂V/∂m equals λ and ∂V/∂px equals −λx*, the derivatives of the Lagrangian with x and y held fixed: the indirect effects cancel, as the envelope theorem promises.',
              'Roy’s identity recovers the demand for coffee from V alone. The same trick, differentiating the value of an optimum instead of solving the whole problem again, runs all through economics.'
            ]
          },
          { t: 'check', q: 'The student’s tastes are U = x^0.4 y^0.6 and income is £60. The price of coffee rises from £3 to £4. What are the new demands? What happens to sandwich purchases, and why?', a: 'x* = 0.4 × 60 ÷ 4 = 6 coffees and y* = 0.6 × 60 ÷ 4 = 9 sandwiches. Sandwiches do not change: with Cobb–Douglas utility the student always spends 60% of income (£36) on sandwiches, so their demand depends only on m and py. Spending on coffee stays at £24 too (6 × £4): own-price elasticity −1.' },
          { t: 'note', text: "Pitfalls. Utility is ordinal, so the size of λ depends on how U is scaled; its sign and its role as a rate of exchange between income and utility are what matter. Tangency can fail: with perfect substitutes or a very low income the best bundle may be a corner where one good is not bought at all, and the Lagrange conditions do not hold with equality. Always check that the answer is affordable, non-negative and on the budget line." }
        ],
        practice: [
          { q: 'U = xy, px = £2, py = £5 and m = £100. Find the best bundle, U* and λ. Then show that V = m² ÷ (4px py) and check that ∂V/∂m = λ.', a: 'MRS = y ÷ x = px ÷ py = 2/5, so y = 0.4x. Budget: 2x + 5 × 0.4x = 4x = 100, so x = 25 and y = 10, with U* = 250. λ = MUx ÷ px = y ÷ 2 = 5. In general x* = m ÷ (2px) and y* = m ÷ (2py), so V = m² ÷ (4px py) = 10,000 ÷ 40 = 250 ✓, and ∂V/∂m = m ÷ (2px py) = 100 ÷ 20 = 5 = λ ✓.' },
          { q: 'For Cobb–Douglas demand x* = am ÷ px, find the own-price, cross-price and income elasticities, and show that x* is unchanged when px, py and m are all multiplied by the same t > 0.', a: '∂x*/∂px = −am ÷ px², so the own-price elasticity is (−am ÷ px²)(px ÷ x*) = −am ÷ (px x*) = −1. x* does not depend on py, so the cross-price elasticity is 0. ∂x*/∂m = a ÷ px, so the income elasticity is (a ÷ px)(m ÷ x*) = 1. Scaling: a(tm) ÷ (tpx) = am ÷ px, unchanged (homogeneous of degree zero).' },
          { q: 'Quasi-linear utility: U = 24 ln x + y, where y is pounds left for everything else (py = 1) and px = 3. Find the demand for x when m = 60, then when m = 18. What is special about the second case?', a: 'MRS = (24 ÷ x) ÷ 1 = px ÷ py = 3 gives x = 8 and y = 60 − 24 = 36. The demand for x does not depend on income: all extra income goes on y. With m = 18 the tangency bundle would need y = 18 − 24 = −6 < 0, which is impossible, so the best choice is a corner: x = 18 ÷ 3 = 6 and y = 0. The Lagrange tangency condition fails at a corner: there MRS = 24 ÷ 6 = 4 > 3.' },
          { q: 'Use Roy’s identity on V = m² ÷ (4px py) to recover the demand for x, and explain in words why ∂V/∂px = −λx*.', a: '∂V/∂px = −m² ÷ (4px² py) and ∂V/∂m = m ÷ (2px py). Roy: x* = (m² ÷ (4px² py)) ÷ (m ÷ (2px py)) = m ÷ (2px) ✓. In words: a small rise dpx in the price of x costs the consumer x* × dpx pounds on the bundle they already buy; each pound is worth λ in utility, so utility falls by λx* dpx. Re-optimising adds nothing to first order, by the envelope theorem.' }
        ],
        exercises: [
          {
            task: 'A consumer has U = x^0.3 y^0.7, income m = 200 and prices px = 5 and py = 7. Use the Cobb–Douglas demand formulas to print `x* = 12.00, y* = 20.00, U* = 17.16`, then print the marginal utility of income λ = U* ÷ m as `lambda = 0.0858`.',
            starter: `a, m, px, py = 0.3, 200.0, 5.0, 7.0

x = 0.0        # the demand for x
y = 0.0        # the demand for y
U = 0.0        # utility at (x, y)
print(f'x* = {x:.2f}, y* = {y:.2f}, U* = {U:.2f}')`,
            hint: 'x* = a × m / px and y* = (1 − a) × m / py; utility is x ** a * y ** (1 − a).',
            solution: `a, m, px, py = 0.3, 200.0, 5.0, 7.0

x = a * m / px
y = (1 - a) * m / py
U = x ** a * y ** (1 - a)
print(f'x* = {x:.2f}, y* = {y:.2f}, U* = {U:.2f}')
print(f'lambda = {U / m:.4f}')`,
            output: `x* = 12.00, y* = 20.00, U* = 17.16
lambda = 0.0858`
          },
          {
            task: 'A consumer has U = 20x − x² + 30y − y², prices px = 2 and py = 3 and income m = 39. The first-order conditions are 20 − 2x = 2λ, 30 − 2y = 3λ and 2x + 3y = 39. Write them as a 3 × 3 system in (x, y, λ), solve it with `np.linalg.solve` and print `x = 6.00, y = 9.00, lambda = 4.00`.',
            starter: `import numpy as np

A = np.array([[2.0, 0.0, 2.0],
              [0.0, 0.0, 0.0],      # fix this row: 2y + 3*lambda = 30
              [2.0, 3.0, 0.0]])
v = np.array([20.0, 30.0, 39.0])
x, y, lam = 0.0, 0.0, 0.0             # solve the system here
print(f'x = {x:.2f}, y = {y:.2f}, lambda = {lam:.2f}')`,
            hint: 'Move the λ terms to the left: 2x + 2λ = 20, 2y + 3λ = 30, 2x + 3y = 39. The middle row of A is [0, 2, 3].',
            solution: `import numpy as np

A = np.array([[2.0, 0.0, 2.0],
              [0.0, 2.0, 3.0],
              [2.0, 3.0, 0.0]])
v = np.array([20.0, 30.0, 39.0])
x, y, lam = np.linalg.solve(A, v)
print(f'x = {x:.2f}, y = {y:.2f}, lambda = {lam:.2f}')`,
            output: `x = 6.00, y = 9.00, lambda = 4.00`
          },
          {
            task: 'For the student (U = x^0.4 y^0.6, px = 3, py = 4), write the indirect utility V(m) by putting the demands into U. Estimate dV/dm at m = 60 with a central difference (h = 0.001) and compare it with λ = V(60) ÷ 60, printing `dV/dm = 0.1431, lambda = 0.1431`.',
            starter: `a, px, py = 0.4, 3.0, 4.0

def V(m):
    x, y = 0.0, 0.0      # the best bundle at income m
    return 0.0           # utility of that bundle

h = 0.001
dV = 0.0                 # central difference at m = 60
print(f'dV/dm = {dV:.4f}, lambda = {V(60) / 60:.4f}')`,
            hint: 'Inside V: x = a × m / px, y = (1 − a) × m / py, and return x ** a * y ** (1 − a). The central difference is (V(60 + h) − V(60 − h)) / (2 × h).',
            solution: `a, px, py = 0.4, 3.0, 4.0

def V(m):
    x, y = a * m / px, (1 - a) * m / py
    return x ** a * y ** (1 - a)

h = 0.001
dV = (V(60 + h) - V(60 - h)) / (2 * h)
print(f'dV/dm = {dV:.4f}, lambda = {V(60) / 60:.4f}')`,
            output: `dV/dm = 0.1431, lambda = 0.1431`
          }
        ]
      }
    ]
  }
];
