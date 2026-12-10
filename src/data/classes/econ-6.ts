import type { ClassUnit } from './types';

// Economic models: capstone projects.
// Three multi-step projects that pull the whole class together: calibrate and solve an IS-LM-AS model,
// estimate a consumption function and a Phillips curve by least squares, and run a policy lab with a Taylor rule.
// Every number is illustrative and every data set is generated in code with a fixed seed.
export const ECON_6: ClassUnit[] = [
  {
    id: 'econ-capstone',
    title: 'Capstone: build, calibrate and use a model',
    summary: 'Three projects that bring the class together: calibrate and solve an IS-LM-AS model, estimate its key equations by least squares, and use a policy lab to compare interest-rate rules.',
    lessons: [
      {
        id: 'econ-calibration',
        title: 'Project 1: calibrate and solve an IS-LM-AS model',
        summary: 'Choose parameter values so an IS-LM-AS model reproduces a set of stylised facts, solve it with numpy (including Newton’s method for the price level), and run short-run and long-run scenarios.',
        blocks: [
          { t: 'p', text: "Each lesson in this unit is a **project**: a longer build, in stages, that uses almost everything in the class. The three projects follow the life of a real piece of economic modelling. You **build and calibrate** a model and use it (this lesson), **estimate** some of its equations from data (Project 2), and run a **policy lab** in which a central bank follows a rule and you compare rules (Project 3)." },
          { t: 'p', text: "The model is the one you have assembled since the Keynesian cross: the goods market (IS), the money market (LM) and aggregate supply (AS). Here you put a number on every parameter, solve the full model on a computer, and ask “what if” questions about fiscal policy, monetary policy and supply shocks. All figures are **illustrative**: a made-up closed economy loosely shaped like the UK, in £ billion a year." },
          { t: 'note', text: "Milestones for this project. (1) Write the model down and sort its symbols into unknowns and parameters. (2) Choose the stylised facts the model must match. (3) Back out the parameters and check them. (4) Write IS-LM in matrix form and solve it with numpy. (5) Add the price level and solve the non-linear system with Newton’s method. (6) Run scenarios, short run and long run. (7) Test how sensitive the answers are to the calibration. Tick each one off before moving on: a mistake in milestone 3 spoils everything after it." },
          { t: 'p', text: "**Calibration** means choosing parameter values so that the model reproduces a handful of facts you trust, such as the share of consumption in output. **Estimation** (Project 2) instead fits many observations as closely as possible and measures how uncertain each parameter is. Calibration became a standard tool after Kydland and Prescott used it for their business-cycle model in 1982. It is quick and transparent, and it makes you say exactly which facts the model is built to match." },
          { t: 'box', kind: 'model', title: 'The IS-LM-AS model (closed economy)', text: [
            "Goods market: `Y = C + I + G`, with consumption `C = c₀ + c(Y − T)` and investment `I = i₀ − b·r`.",
            "Money market: real money supply equals real money demand, `M/P = k·Y − h·r`.",
            "Short-run aggregate supply: `P = Pᵉ·(1 + θ·(Y − Yₙ)/Yₙ)`: prices rise above what firms expected when output Y is above its natural level Yₙ.",
            "Unknowns (endogenous): output Y, the interest rate r (in % a year) and the price level P. Policy and outside variables (exogenous): G, T, M, Pᵉ and Yₙ. Parameters: c₀, c, i₀, b, k, h and θ.",
            "Long run: expectations catch up, so `P = Pᵉ` and therefore `Y = Yₙ`."
          ] },
          { t: 'p', text: "**Milestone 1: unknowns and parameters.** Three unknowns need three equations: IS, LM and AS. Two parameters are slopes that national accounts do not show (b and h, how strongly investment and money demand react to r), so we pin them down with elasticities. The rest follow from shares and averages." },
          { t: 'p', text: "**Milestone 2: the targets.** In a starting year, assumed to be a calm year with output at its natural level, our illustrative economy has Y = 2,000, consumption 60% of output, investment 18% and government purchases 22% (in a closed economy the shares add up to 100%). Net taxes are T = 400, so the government runs a deficit of 40, or 2% of output. The interest rate is 4%. From other evidence we take a marginal propensity to consume c = 0.6 (Project 2 shows how such a number is estimated). Real money balances are M/P = 800 with P = 1, so the **velocity** of money, Y ÷ (M/P), is 2.5. Investment falls by 5% for each extra percentage point on r, and money demand by 2.5%." },
          { t: 'example', title: 'Back out the parameters by hand', question: 'Use the targets above to find c₀, b, i₀, h and k.', steps: [
            "Spending: C = 0.60 × 2,000 = 1,200, I = 0.18 × 2,000 = 360, G = 0.22 × 2,000 = 440.",
            "Consumption: 1,200 = c₀ + 0.6 × (2,000 − 400) = c₀ + 960, so c₀ = 240.",
            "Investment slope: a 1-point rise in r cuts I by 5% of 360, so b = 0.05 × 360 = 18. Then 360 = i₀ − 18 × 4 gives i₀ = 432.",
            "Money slope: a 1-point rise in r cuts money demand by 2.5% of 800, so h = 0.025 × 800 = 20.",
            "Money demand: 800 = k × 2,000 − 20 × 4, so k = 880 ÷ 2,000 = 0.44."
          ], answer: "c₀ = 240, b = 18, i₀ = 432, h = 20 and k = 0.44 (with c = 0.6 given). Each parameter comes from exactly one fact, solved in an order where every step uses only numbers already known." },
          {
            t: 'code',
            title: 'Milestones 2 and 3: targets in, parameters out, then check',
            code: `# Milestone 2: targets (illustrative), in £ billion a year
Y = 2000.0                     # output, at its natural level
C, I, G = 0.60 * Y, 0.18 * Y, 0.22 * Y
T = 400.0                      # net taxes
r = 4.0                        # interest rate, % a year
c = 0.6                        # marginal propensity to consume
inv_semi = 0.05                # I falls 5% per point on r
m = 800.0                      # real money balances M/P, with P = 1
mon_semi = 0.025               # money demand falls 2.5% per point

# Milestone 3: back out the parameters, one fact at a time
c0 = C - c * (Y - T)
b = inv_semi * I
i0 = I + b * r
h = mon_semi * m
k = (m + h * r) / Y
for name, v in [('c0', c0), ('c', c), ('i0', i0), ('b', b),
                ('k', k), ('h', h)]:
    print(f'{name:>2} = {v:7.3f}')

# the calibrated model must give the targets back
print(f'C + I + G at r = 4: {c0 + c * (Y - T) + i0 - b * r + G:.1f}')
print(f'money demand kY - hr: {k * Y - h * r:.1f}')
print(f'velocity Y/(M/P): {Y / m:.2f}')`,
            output: `c0 = 240.000
 c =   0.600
i0 = 432.000
 b =  18.000
 k =   0.440
 h =  20.000
C + I + G at r = 4: 2000.0
money demand kY - hr: 800.0
velocity Y/(M/P): 2.50`,
            explain: [
              "The targets go in first and the parameters are computed from them, never typed in by hand. If a target changes, every parameter updates with it.",
              "The order matters: b needs I, and i₀ needs b. This is the same back-substitution idea as solving a triangular system.",
              "The last three lines are the **calibration check**: put the parameters back into the model and confirm that it returns Y = 2,000 and M/P = 800. Never skip this step; a slip in a sign shows up here at once.",
            ],
          },
          { t: 'check', q: "We used five facts (two shares, two elasticities and the money stock) plus a given c to fix six parameters. What would go wrong with one fact fewer?", a: "One parameter would be left free: infinitely many calibrations would match the remaining facts equally well, just as a linear system with more unknowns than equations has infinitely many solutions. The model is **exactly identified** when the number of independent targets equals the number of parameters." },
          { t: 'p', text: "**Milestone 4: IS-LM in matrix form.** Hold P fixed for now. Substitute C and I into Y = C + I + G and collect the unknowns on the left: (1 − c)·Y + b·r = c₀ − c·T + i₀ + G. The LM equation is already linear: k·Y − h·r = M/P. Two linear equations in Y and r are a matrix equation A·x = d, exactly as in IS-LM: goods and money, and with our numbers the right-hand side of IS is 240 − 240 + 432 + 440 = 872." },
          { t: 'matrix', label: '[A | d] =', rows: [['0.4', '18', '872'], ['0.44', '−20', '800']], aug: 2 },
          { t: 'p', text: "The determinant is det A = 0.4 × (−20) − 18 × 0.44 = −15.92, so there is exactly one solution. In general det A = −[h(1 − c) + b·k], negative whenever the slopes have their usual signs: a falling IS curve and a rising LM curve cross exactly once." },
          { t: 'p', text: "The columns of A⁻¹ are the **multipliers**. Since x = A⁻¹d, a change Δd moves the solution by Δx = A⁻¹Δd. Raising G by 1 raises d₁ by 1, so (Y, r) responds by the first column of A⁻¹; raising M/P by 1 gives the second column; a tax rise of 1 lowers d₁ by c, giving −c times the first column." },
          {
            t: 'code',
            title: 'Milestone 4: solve IS-LM with numpy and read off the multipliers',
            code: `import numpy as np

c0, c, i0, b, k, h = 240.0, 0.6, 432.0, 18.0, 0.44, 20.0
G, T, M, P = 440.0, 400.0, 800.0, 1.0

A = np.array([[1 - c, b],
              [k, -h]])
d = np.array([c0 - c * T + i0 + G, M / P])
det = np.linalg.det(A)
print(f'det A = {det:.2f}')
if abs(det) > 1e-12:                   # test before solving
    Y, r = np.linalg.solve(A, d)
    print(f'Y* = {Y:.1f}, r* = {r:.3f}')

    Ainv = np.linalg.inv(A)            # columns = multipliers
    print(f'dY/dG = {Ainv[0, 0]:.4f}, dr/dG = {Ainv[1, 0]:.5f}')
    print(f'dY/dT = {-c * Ainv[0, 0]:.4f}')
    print(f'dY/d(M/P) = {Ainv[0, 1]:.4f}, '
          f'dr/d(M/P) = {Ainv[1, 1]:.5f}')

    dY, dr = Ainv @ np.array([20.0, 0.0])   # G up by 20
    print(f'G + 20: dY = {dY:.2f}, dr = {dr:.3f}, dI = {-b * dr:.2f}')
    print(f'Keynesian cross (r fixed) would give {20 / (1 - c):.1f}')`,
            output: `det A = -15.92
Y* = 2000.0, r* = 4.000
dY/dG = 1.2563, dr/dG = 0.02764
dY/dT = -0.7538
dY/d(M/P) = 1.1307, dr/d(M/P) = -0.02513
G + 20: dY = 25.13, dr = 0.553, dI = -9.95
Keynesian cross (r fixed) would give 50.0`,
            explain: [
              "`A` and `d` are written straight from the two equations, so the code can be checked line by line against the maths. The determinant test comes before `np.linalg.solve`, as always.",
              "The solve returns Y* = 2,000 and r* = 4: the model reproduces its own calibration, a second check that milestone 3 was done right.",
              "`Ainv[0, 0]` = 20 ÷ 15.92 ≈ 1.256 is the fiscal multiplier h ÷ [h(1 − c) + b·k] from Cramer’s rule. It is half the Keynesian-cross value 2.5 because the interest rate rises and **crowds out** about 9.95 of investment.",
            ],
          },
          { t: 'example', title: 'Check the fiscal multiplier with Cramer’s rule', question: 'Use Cramer’s rule to find dY/dG and dr/dG, then check that ΔY = ΔC + ΔI + ΔG for ΔG = 20.', steps: [
            "A change in G changes only d₁, so replace the first column of A by (1, 0) for Y: det [[1, 18], [0, −20]] = −20. Then dY/dG = −20 ÷ (−15.92) ≈ 1.2563.",
            "For r, replace the second column by (1, 0): det [[0.4, 1], [0.44, 0]] = −0.44, so dr/dG = −0.44 ÷ (−15.92) ≈ 0.02764.",
            "With ΔG = 20: ΔY ≈ 25.13 and Δr ≈ 0.553 percentage points.",
            "Consumption rises by c·ΔY = 0.6 × 25.13 ≈ 15.08. Investment falls by b·Δr = 18 × 0.553 ≈ 9.95.",
            "Add up: 15.08 − 9.95 + 20 = 25.13, the same as ΔY. The goods market still balances."
          ], answer: "dY/dG ≈ 1.256 and dr/dG ≈ 0.0276. A £20 billion rise in government purchases raises output by about £25.1 billion and the interest rate by about 0.55 points, crowding out about £10 billion of investment." },
          { t: 'chart', chart: { title: 'IS-LM: fiscal expansion of 20 (P = 1)', xlabel: 'output Y (£ billion)', ylabel: 'interest rate r (%)', series: [
            { kind: 'line', x: [1940, 2080], y: [5.333, 2.222], label: 'IS (G = 440)' },
            { kind: 'line', x: [1940, 2080], y: [6.444, 3.333], label: 'IS′ (G = 460)', dashed: true },
            { kind: 'line', x: [1940, 2080], y: [2.68, 5.76], label: 'LM (M/P = 800)' }
          ], marks: [{ x: 2000, y: 4, label: 'E' }, { x: 2025.1, y: 4.553, label: 'E′' }] } },
          { t: 'p', text: "**Milestone 5: let the price level move.** With the AS equation added there are three unknowns, and the system is no longer linear, because P appears in M/P. The cleanest way to solve it is **Newton’s method** in three dimensions, the same idea as in Newton’s method but with vectors. Write the model as F(x) = 0, where x = (Y, r, P) and the three entries of F are IS, LM and AS with everything moved to one side. Near a guess x, F(x + Δx) ≈ F(x) + J·Δx, where J is the **Jacobian**: the matrix of partial derivatives ∂Fᵢ/∂xⱼ you met in the comparative statics of IS-LM. Setting the approximation to zero gives the Newton step: solve J·Δx = −F(x), then move to x + Δx." },
          { t: 'matrix', label: 'J =', rows: [['1 − c', 'b', '0'], ['k', '−h', 'M/P²'], ['−Pᵉθ/Yₙ', '0', '1']] },
          { t: 'p', text: "Each row is one equation differentiated by Y, r and P. Only M/P², the derivative of −M/P with respect to P, changes as you iterate: a higher price level shrinks real money, like a cut in the money supply. With θ = 0.5, output 1% above Yₙ raises P by 0.5% in the short run." },
          {
            t: 'code',
            title: 'Milestone 5: Newton’s method for IS-LM-AS (G up by 20)',
            code: `import numpy as np

c0, c, i0, b, k, h = 240.0, 0.6, 432.0, 18.0, 0.44, 20.0
G, T, M, Pe, Yn, theta = 460.0, 400.0, 800.0, 1.0, 2000.0, 0.5

def F(x):
    Y, r, P = x
    return np.array([(1 - c) * Y + b * r - (c0 - c * T + i0 + G),
                     k * Y - h * r - M / P,
                     P - Pe * (1 + theta * (Y - Yn) / Yn)])

def J(x):
    Y, r, P = x
    return np.array([[1 - c, b, 0.0],
                     [k, -h, M / P**2],
                     [-Pe * theta / Yn, 0.0, 1.0]])

x = np.array([2000.0, 4.0, 1.0])     # start at the old equilibrium
for it in range(1, 10):
    x = x + np.linalg.solve(J(x), -F(x))
    err = np.abs(F(x)).max()
    print(f'step {it}: Y = {x[0]:.3f}, r = {x[1]:.4f}, '
          f'P = {x[2]:.5f}, largest |F| = {err:.1e}')
    if err < 1e-6:
        break`,
            output: `step 1: Y = 2020.492, r = 4.6557, P = 1.00512, largest |F| = 2.1e-02
step 2: Y = 2020.511, r = 4.6553, P = 1.00513, largest |F| = 1.8e-08`,
            explain: [
              "`F` returns the three equations with everything moved to one side, so the solution is where all three entries are zero. `J` is the Jacobian matrix shown above, written out entry by entry.",
              "Each pass solves J·Δx = −F(x) with `np.linalg.solve` (never by inverting J) and moves to x + Δx.",
              "The error falls from about 0.02 to about 0.00000002 in one step: Newton’s method roughly squares the error each time, because the model is almost linear near the solution.",
            ],
          },
          { t: 'p', text: "Compared with fixed prices, output now rises by about 20.5 rather than 25.1, and r by 0.66 points rather than 0.55: the 0.5% rise in P cuts real money balances, shifting LM up and crowding out more investment. In the AD-AS diagram, AD shifts right and the economy slides up the short-run AS curve to E₁. Later, expected prices catch up, AS shifts up, and the economy ends at E₂: back at Yₙ, with a higher price level." },
          { t: 'chart', chart: { title: 'AD-AS: fiscal expansion, short run and long run', xlabel: 'output Y (£ billion)', ylabel: 'price level P', series: [
            { kind: 'line', x: [2013.8, 2009.1, 2004.5, 2000.0, 1995.5, 1991.0, 1986.6, 1982.3, 1977.9, 1973.7, 1969.4, 1965.2, 1961.0], y: [0.985, 0.99, 0.995, 1.0, 1.005, 1.01, 1.015, 1.02, 1.025, 1.03, 1.035, 1.04, 1.045], label: 'AD (G = 440)' },
            { kind: 'line', x: [2038.9, 2034.3, 2029.7, 2025.1, 2020.6, 2016.2, 2011.8, 2007.4, 2003.1, 1998.8, 1994.5, 1990.3, 1986.2], y: [0.985, 0.99, 0.995, 1.0, 1.005, 1.01, 1.015, 1.02, 1.025, 1.03, 1.035, 1.04, 1.045], label: 'AD′ (G = 460)', dashed: true },
            { kind: 'line', x: [1960, 2050], y: [0.99, 1.0125], label: 'SRAS (Pᵉ = 1)' },
            { kind: 'line', x: [1960, 2050], y: [1.0183, 1.0414], label: 'SRAS′ (Pᵉ = 1.029)', dashed: true },
            { kind: 'line', x: [2000, 2000], y: [0.985, 1.045], label: 'LRAS (Yₙ = 2,000)' }
          ], marks: [{ x: 2000, y: 1, label: 'E' }, { x: 2020.5, y: 1.0051, label: 'E₁' }, { x: 2000, y: 1.0286, label: 'E₂' }] } },
          { t: 'p', text: "**Milestone 6: scenarios.** Wrap the Newton solver in a function, add a long-run solver, and run a table of scenarios. The long run needs no iteration at all: with Y = Yₙ, the IS equation alone gives r, and then the LM equation gives the P that makes real money demand equal M/P. That is the **classical dichotomy**: in the long run, real variables are set by the goods market and money only sets the price level." },
          {
            t: 'code',
            title: 'Milestone 6: a scenario table, short run and long run',
            code: `import numpy as np

c0, c, i0, b, k, h, th = 240.0, 0.6, 432.0, 18.0, 0.44, 20.0, 0.5

def short_run(G=440.0, T=400.0, M=800.0, Pe=1.0, Yn=2000.0):
    x = np.array([Yn, 4.0, Pe])
    for it in range(20):
        Y, r, P = x
        F = np.array([(1 - c) * Y + b * r - (c0 - c * T + i0 + G),
                      k * Y - h * r - M / P,
                      P - Pe * (1 + th * (Y - Yn) / Yn)])
        J = np.array([[1 - c, b, 0.0], [k, -h, M / P**2],
                      [-Pe * th / Yn, 0.0, 1.0]])
        x = x - np.linalg.solve(J, F)
    return x

def long_run(G=440.0, T=400.0, M=800.0, Yn=2000.0):
    r = (c0 - c * T + i0 + G - (1 - c) * Yn) / b   # IS at Yn
    return Yn, r, M / (k * Yn - h * r)              # LM gives P

scenarios = [('baseline', {}), ('G + 20', {'G': 460.0}),
             ('T - 20', {'T': 380.0}), ('M + 5%', {'M': 840.0}),
             ('cost push', {'Pe': 1.02}), ('Yn - 2%', {'Yn': 1960.0})]
print('scenario   short run: Y      r      P | long run: Y      r      P')
for name, kw in scenarios:
    Y, r, P = short_run(**kw)
    lr = long_run(**{key: v for key, v in kw.items() if key != 'Pe'})
    print(f'{name:<10} {Y:12.1f} {r:6.2f} {P:6.3f} |'
          f'{lr[0]:12.1f} {lr[1]:6.2f} {lr[2]:6.3f}')`,
            output: `scenario   short run: Y      r      P | long run: Y      r      P
baseline         2000.0   4.00  1.000 |      2000.0   4.00  1.000
G + 20           2020.5   4.66  1.005 |      2000.0   5.11  1.029
T - 20           2012.3   4.39  1.003 |      2000.0   4.67  1.017
M + 5%           2036.6   3.19  1.009 |      2000.0   4.00  1.050
cost push        1985.5   4.32  1.016 |      2000.0   4.00  1.000
Yn - 2%          1992.6   4.17  1.008 |      1960.0   4.89  1.046`,
            explain: [
              "Each scenario is a dictionary of the exogenous variables that change; everything else keeps its baseline value through the default arguments.",
              "The long-run solver drops `Pe`, because in the long run expectations are correct and Pᵉ = P, whatever the starting shock.",
              "Read across each row: the short run shows the first-year effect, the long run where the economy ends up. A 5% rise in M raises output for a while, but in the long run only P moves, by exactly 5%: money is **neutral** in the long run.",
            ],
          },
          { t: 'p', text: "The table tells a consistent story. Fiscal expansion and the tax cut raise output in the short run but in the long run only raise r and P: investment is fully crowded out. The **cost-push** shock (firms building 2% higher prices into their plans) gives **stagflation**: output falls to about 1,985 while prices rise. A 2% fall in natural output is permanent, and the price level ends about 4.6% higher." },
          {
            t: 'code',
            title: 'From short run to long run: expectations catch up',
            code: `import numpy as np
from bedrock import plot, show

c0, c, i0, b, k, h, th = 240.0, 0.6, 432.0, 18.0, 0.44, 20.0, 0.5
G, T, M, Yn = 460.0, 400.0, 800.0, 2000.0     # G stays 20 higher

def short_run(Pe):
    x = np.array([Yn, 4.0, Pe])
    for it in range(20):
        Y, r, P = x
        F = np.array([(1 - c) * Y + b * r - (c0 - c * T + i0 + G),
                      k * Y - h * r - M / P,
                      P - Pe * (1 + th * (Y - Yn) / Yn)])
        J = np.array([[1 - c, b, 0.0], [k, -h, M / P**2],
                      [-Pe * th / Yn, 0.0, 1.0]])
        x = x - np.linalg.solve(J, F)
    return x

Pe, gaps, prices = 1.0, [], []
for year in range(25):
    Y, r, P = short_run(Pe)
    gaps.append(100 * (Y / Yn - 1))
    prices.append(100 * (P - 1))
    if year in (0, 1, 2, 5, 10, 24):
        print(f'year {year:2d}: gap {gaps[-1]:5.2f}%, r = {r:.3f}, '
              f'P = {P:.4f}')
    Pe = P                          # next year's expected price level
years = list(range(25))
plot(years, gaps, label='output gap (%)')
plot(years, prices, label='price level (% above start)')
show(title='Adjustment after a fiscal expansion', xlabel='year')`,
            output: `year  0: gap  1.03%, r = 4.655, P = 1.0051
year  1: gap  0.84%, r = 4.739, P = 1.0093
year  2: gap  0.68%, r = 4.807, P = 1.0128
year  5: gap  0.38%, r = 4.944, P = 1.0199
year 10: gap  0.14%, r = 5.050, P = 1.0253
year 24: gap  0.01%, r = 5.107, P = 1.0284`,
            explain: [
              "This is **adaptive expectations** from the Phillips curve lesson: each year firms expect last year’s price level, Pᵉ = P from the year before.",
              "Every year the AS curve shifts up a little, the output gap shrinks by roughly a fifth, and the price level creeps towards its long-run value 1.0286 from the scenario table.",
              "The path is a first-order linear difference equation in disguise (Difference equations): the gap shrinks by a nearly constant factor each year, so it dies out geometrically.",
            ],
          },
          { t: 'example', title: 'The long run of a fiscal expansion by hand', question: 'G rises from 440 to 460 for good. Find the long-run r, P and investment, and explain where the extra 20 of spending comes from.', steps: [
            "In the long run Y = Yₙ = 2,000. The IS equation 0.4 × 2,000 + 18r = 892 gives 18r = 92, so r ≈ 5.111%.",
            "LM: M/P = 0.44 × 2,000 − 20 × 5.111 = 880 − 102.22 = 777.78, so P = 800 ÷ 777.78 ≈ 1.0286.",
            "Investment: I = 432 − 18 × 5.111 = 340, down from 360.",
            "Consumption is unchanged because Y and T are unchanged: C = 240 + 0.6 × 1,600 = 1,200."
          ], answer: "r ≈ 5.11%, P ≈ 1.029 (2.9% higher) and I = 340. The extra 20 of government purchases is matched exactly by 20 less investment: **full crowding out** in the long run. In the short run, the same policy raised output by about 20.5." },
          { t: 'p', text: "**Milestone 7: how sure are we?** The elasticities behind b and h are hard to measure, so report how the answer moves when they change. From Cramer’s rule the fiscal multiplier at fixed P is dY/dG = h ÷ [h(1 − c) + b·k]. With h small, LM is steep and the multiplier is near 0. With h large (close to a liquidity trap), LM is flat and the multiplier approaches the Keynesian-cross value 1 ÷ (1 − c) = 2.5. A larger b means more crowding out." },
          {
            t: 'code',
            title: 'Milestone 7: sensitivity of the fiscal multiplier',
            code: `c, k = 0.6, 0.44

def multiplier(b, h):
    return h / (h * (1 - c) + b * k)     # dY/dG from Cramer's rule

print('dY/dG with P fixed')
print('           h = 10   h = 20   h = 40  h large')
for b in [9.0, 18.0, 36.0]:
    cells = ''.join(f'{multiplier(b, h):9.3f}' for h in [10, 20, 40])
    print(f'b = {b:4.0f}{cells}{1 / (1 - c):9.3f}')

# each elasticity half or one and a half times its calibrated value
low = multiplier(0.075 * 360, 0.0125 * 800)
high = multiplier(0.025 * 360, 0.0375 * 800)
print(f'range of plausible multipliers: {low:.2f} to {high:.2f}')`,
            output: `dY/dG with P fixed
           h = 10   h = 20   h = 40  h large
b =    9    1.256    1.672    2.004    2.500
b =   18    0.839    1.256    1.672    2.500
b =   36    0.504    0.839    1.256    2.500
range of plausible multipliers: 0.63 to 1.88`,
            explain: [
              "`multiplier` is the closed-form answer from Cramer’s rule, so the whole table costs nothing to compute. The middle cell (b = 18, h = 20) is our calibration, 1.256.",
              "Each row moves towards 2.5 as h grows: with a flat LM curve the interest rate barely rises and there is little crowding out.",
              "The last lines turn the uncertainty in the two elasticities into a range for the answer. Reporting “between about 0.6 and 1.9” is more honest than reporting 1.256 alone.",
            ],
          },
          { t: 'note', text: "Pitfalls. (1) **Units**: r is in percentage points, so b = 18 means £18 billion of investment per point; mixing 4 and 0.04 changes b a hundredfold. (2) **Check every milestone**: the model must return its own targets before you trust a scenario. (3) **Calibrated is not estimated**: there are no error bars without a sensitivity analysis. (4) **Parameters may move with policy**: the Lucas critique (Rational expectations) warns that b, h and especially Pᵉ may change when the policy rule changes, which is why Project 3 models the central bank’s rule explicitly." },
          { t: 'check', q: "In the scenario table, a 5% rise in M raises output by about 1.8% in the short run but by 0% in the long run. Which equation stops it, and what happens to r in the long run?", a: "The AS equation: with Pᵉ = P in the long run, output must equal Yₙ. Then IS fixes r at its old value of 4%, and LM can only balance if M/P is back at 800, so P rises by exactly 5%. Real variables return to baseline; only the price level changes." },
        ],
        practice: [
          { q: "An illustrative economy has Y = 1,000, C/Y = 0.65, T = 200 and c = 0.75. Investment is 15% of output, the interest rate is 3%, and investment falls 4% for each extra percentage point on r. Find c₀, b and i₀, and check that C + I + G = Y if G = 200.", a: "C = 650, so c₀ = 650 − 0.75 × (1,000 − 200) = 650 − 600 = 50. I = 150, so b = 0.04 × 150 = 6 and i₀ = 150 + 6 × 3 = 168. Check: C + I + G = 650 + 150 + 200 = 1,000 = Y." },
          { q: "For the model 0.4Y + 18r = 872, 0.44Y − 20r = M/P, use Cramer’s rule to find dY/d(M/P) and dr/d(M/P). By how much must the real money supply rise to cut the interest rate by half a percentage point, and what happens to output?", a: "det A = −15.92. For Y, replace column 1 by (0, 1): det [[0, 18], [1, −20]] = −18, so dY/d(M/P) = −18 ÷ (−15.92) ≈ 1.131. For r, replace column 2 by (0, 1): det [[0.4, 0], [0.44, 1]] = 0.4, so dr/d(M/P) = 0.4 ÷ (−15.92) ≈ −0.0251. To lower r by 0.5 needs Δ(M/P) = 0.5 ÷ 0.0251 ≈ 19.9, about £20 billion, which raises Y by about 1.131 × 19.9 ≈ 22.5." },
          { q: "In the lesson’s model, taxes are cut from 400 to 380 for good. Find the long-run r, P, consumption and investment.", a: "Long run Y = 2,000. IS: 0.4 × 2,000 + 18r = 240 − 0.6 × 380 + 432 + 440 = 884, so 18r = 84 and r ≈ 4.667%. LM: M/P = 880 − 20 × 4.667 = 786.67, so P = 800 ÷ 786.67 ≈ 1.017. C = 240 + 0.6 × 1,620 = 1,212 (up 12) and I = 432 − 18 × 4.667 = 348 (down 12): consumption crowds out investment one for one." },
          { q: "Why is det A = −[h(1 − c) + b·k] always negative when 0 < c < 1 and b, h, k > 0? What would det A = 0 mean geometrically, and when could it nearly happen?", a: "det A = (1 − c)(−h) − b·k = −[h(1 − c) + b·k], a sum of positive terms with a minus sign in front. det A = 0 would mean the IS and LM lines are parallel, with no single crossing point. With usual signs this cannot happen, but the system becomes ill-conditioned when b and h are both tiny: then both curves are almost vertical, nearly parallel, and the solution is very sensitive to small errors in the data." }
        ],
        exercises: [
          {
            task: "Recalibrate the model with a marginal propensity to consume of c = 0.7, keeping every other target the same (C = 1,200, Y = 2,000, T = 400, b = 18, k = 0.44, h = 20). Compute the new c₀ and the new fiscal multiplier dY/dG = h ÷ (h(1 − c) + b·k), and print them as `c0 = 80.0, dY/dG = 1.4368`.",
            starter: `Y, C, T = 2000.0, 1200.0, 400.0
c = 0.7
b, k, h = 18.0, 0.44, 20.0

c0 = 0.0          # back out c0 from the consumption target
mult = 0.0        # the fiscal multiplier
print(f'c0 = {c0:.1f}, dY/dG = {mult:.4f}')`,
            hint: "From C = c₀ + c(Y − T), c₀ = C − c(Y − T) = 1,200 − 0.7 × 1,600. Then put c = 0.7 into h ÷ (h(1 − c) + b·k).",
            solution: `Y, C, T = 2000.0, 1200.0, 400.0
c = 0.7
b, k, h = 18.0, 0.44, 20.0

c0 = C - c * (Y - T)
mult = h / (h * (1 - c) + b * k)
print(f'c0 = {c0:.1f}, dY/dG = {mult:.4f}')`,
            output: `c0 = 80.0, dY/dG = 1.4368`,
          },
          {
            task: "Taxes are cut from 400 to 380 with P fixed at 1. Build the IS-LM matrix system A·x = d for the calibrated model (c₀ = 240, c = 0.6, i₀ = 432, b = 18, k = 0.44, h = 20, G = 440, M = 800), test the determinant, solve it with `np.linalg.solve`, and print output, the interest rate and investment I = i₀ − b·r as `Y = 2015.08, r = 4.332, I = 354.03`.",
            starter: `import numpy as np

c0, c, i0, b, k, h = 240.0, 0.6, 432.0, 18.0, 0.44, 20.0
G, T, M, P = 440.0, 380.0, 800.0, 1.0

A = np.array([[1.0, 0.0],
              [0.0, 1.0]])       # replace with the IS and LM rows
d = np.array([0.0, 0.0])         # replace with the right-hand sides
Y, r = 0.0, 0.0
# test det(A), then solve here
print(f'Y = {Y:.2f}, r = {r:.3f}, I = {i0 - b * r:.2f}')`,
            hint: "The rows of A are (1 − c, b) and (k, −h). The right-hand side is (c₀ − c·T + i₀ + G, M/P). Only call `np.linalg.solve` if `abs(np.linalg.det(A)) > 1e-12`.",
            solution: `import numpy as np

c0, c, i0, b, k, h = 240.0, 0.6, 432.0, 18.0, 0.44, 20.0
G, T, M, P = 440.0, 380.0, 800.0, 1.0

A = np.array([[1 - c, b],
              [k, -h]])
d = np.array([c0 - c * T + i0 + G, M / P])
Y, r = 0.0, 0.0
if abs(np.linalg.det(A)) > 1e-12:
    Y, r = np.linalg.solve(A, d)
print(f'Y = {Y:.2f}, r = {r:.3f}, I = {i0 - b * r:.2f}')`,
            output: `Y = 2015.08, r = 4.332, I = 354.03`,
          },
          {
            task: "Solve the full IS-LM-AS model for a cost-push shock: expected prices jump to Pᵉ = 1.02, with G = 440, T = 400, M = 800, Yₙ = 2,000 and θ = 0.5. The functions `F` and `J` are written for you. Starting from x = (2000, 4, 1), take 10 Newton steps x ← x + Δx with J·Δx = −F(x), then print `Y = 1985.49, r = 4.322, P = 1.0163`.",
            starter: `import numpy as np

c0, c, i0, b, k, h = 240.0, 0.6, 432.0, 18.0, 0.44, 20.0
G, T, M, Pe, Yn, theta = 440.0, 400.0, 800.0, 1.02, 2000.0, 0.5

def F(x):
    Y, r, P = x
    return np.array([(1 - c) * Y + b * r - (c0 - c * T + i0 + G),
                     k * Y - h * r - M / P,
                     P - Pe * (1 + theta * (Y - Yn) / Yn)])

def J(x):
    Y, r, P = x
    return np.array([[1 - c, b, 0.0],
                     [k, -h, M / P**2],
                     [-Pe * theta / Yn, 0.0, 1.0]])

x = np.array([2000.0, 4.0, 1.0])
# Newton steps here
print(f'Y = {x[0]:.2f}, r = {x[1]:.3f}, P = {x[2]:.4f}')`,
            hint: "Inside `for it in range(10):` compute `step = np.linalg.solve(J(x), -F(x))` and then `x = x + step`.",
            solution: `import numpy as np

c0, c, i0, b, k, h = 240.0, 0.6, 432.0, 18.0, 0.44, 20.0
G, T, M, Pe, Yn, theta = 440.0, 400.0, 800.0, 1.02, 2000.0, 0.5

def F(x):
    Y, r, P = x
    return np.array([(1 - c) * Y + b * r - (c0 - c * T + i0 + G),
                     k * Y - h * r - M / P,
                     P - Pe * (1 + theta * (Y - Yn) / Yn)])

def J(x):
    Y, r, P = x
    return np.array([[1 - c, b, 0.0],
                     [k, -h, M / P**2],
                     [-Pe * theta / Yn, 0.0, 1.0]])

x = np.array([2000.0, 4.0, 1.0])
for it in range(10):
    step = np.linalg.solve(J(x), -F(x))
    x = x + step
print(f'Y = {x[0]:.2f}, r = {x[1]:.3f}, P = {x[2]:.4f}')`,
            output: `Y = 1985.49, r = 4.322, P = 1.0163`,
          },
        ],
      },
      {
        id: 'econ-estimation',
        title: 'Project 2: estimate a consumption function and a Phillips curve',
        summary: 'Estimate a consumption function and an expectations-augmented Phillips curve by least squares in matrix form, measure how precise the estimates are, check the residuals, and turn the numbers into economics.',
        blocks: [
          { t: 'p', text: "In Project 1 we simply assumed a marginal propensity to consume of 0.6. Where would such a number come from? From data: you fit the model’s equations to observations, choosing the parameters that make the fit as close as possible. This project estimates the two behavioural equations that matter most for policy: the **consumption function** behind the multiplier, and the **Phillips curve** behind inflation. The tool is least squares in matrix form, from Vector spaces and least squares in the Matrix algebra class (Linear regression in the Learn tab is the one-variable version)." },
          { t: 'p', text: "We work in a **laboratory**: the data are generated in Python from a model with known parameters and a fixed random seed. That sounds like cheating, but it is how econometricians test their methods. If an estimator cannot recover the true values from made-up data where we know the answer, it cannot be trusted on real data where we do not." },
          { t: 'note', text: "Milestones. (1) Generate the data and look at it. (2) Write the equation as y = Xβ + ε. (3) Solve the normal equations for β̂. (4) Measure precision: standard errors, t-values, R². (5) Check the residuals. (6) Estimate the Phillips curve, first naively, then with expectations. (7) Turn the estimates into economics (the MPC, the NAIRU, the cost of disinflation) and write them up." },
          { t: 'box', kind: 'theorem', title: 'Least squares in matrix form', text: [
            "Stack the n observations of the dependent variable in a vector y and the explanatory variables in an n × k matrix X, whose first column is all ones for the intercept. The model is `y = Xβ + ε`.",
            "The least-squares estimate β̂ minimises the sum of squared residuals `S(β) = (y − Xβ)ᵀ(y − Xβ)`.",
            "β̂ solves the **normal equations** `XᵀX β̂ = Xᵀy`. If the columns of X are linearly independent, XᵀX is invertible and `β̂ = (XᵀX)⁻¹Xᵀy`.",
            "The residuals `e = y − Xβ̂` are orthogonal to every column of X: `Xᵀe = 0`. With an intercept, they add up to exactly zero."
          ] },
          { t: 'p', text: "**Why the normal equations?** Multiply out: S(β) = yᵀy − 2βᵀXᵀy + βᵀXᵀXβ. This is a quadratic in β, the matrix version of aβ² − 2bβ + const, whose minimum is at β = b ÷ a. The gradient is ∇S = −2Xᵀy + 2XᵀXβ (see Partial derivatives), and setting it to zero gives XᵀXβ = Xᵀy. The Hessian 2XᵀX is positive definite when X has full rank, so this stationary point is the minimum. Geometrically, Xβ̂ is the orthogonal projection of y onto the column space of X, so the error e is perpendicular to that space, which is exactly what Xᵀe = 0 says." },
          { t: 'example', title: 'A consumption function from five observations', question: 'Five years of illustrative data for a small region give disposable income Yd = 10, 12, 14, 16, 18 and consumption C = 9, 10, 12, 13, 15 (£ billion). Fit C = β₀ + β₁·Yd by least squares.', steps: [
            "Build X with a column of ones and a column of incomes. Then XᵀX holds n = 5, ΣYd = 70 and ΣYd² = 1,020, and Xᵀy holds ΣC = 59 and ΣYd·C = 856.",
            "The normal equations are 5β₀ + 70β₁ = 59 and 70β₀ + 1,020β₁ = 856.",
            "det(XᵀX) = 5 × 1,020 − 70² = 5,100 − 4,900 = 200. By Cramer’s rule, β₁ = (5 × 856 − 70 × 59) ÷ 200 = 150 ÷ 200 = 0.75.",
            "β₀ = (1,020 × 59 − 70 × 856) ÷ 200 = 260 ÷ 200 = 1.3.",
            "Fitted values 8.8, 10.3, 11.8, 13.3, 14.8 give residuals 0.2, −0.3, 0.2, −0.3, 0.2, which add to 0 as the theorem promises."
          ], answer: "C = 1.3 + 0.75·Yd. The estimated marginal propensity to consume is 0.75: each extra £1 of disposable income raises consumption by about 75p." },
          { t: 'matrix', label: '[XᵀX | Xᵀy] =', rows: [['5', '70', '59'], ['70', '1020', '856']], aug: 2 },
          {
            t: 'code',
            title: 'Milestone 1: generate 40 years of illustrative data',
            code: `import numpy as np
from bedrock import scatter, show

rng = np.random.default_rng(5)        # fixed seed: same data every run
n = 40                                # 40 years
t = np.arange(n)
yd = 1300 * 1.02**t * (1 + 0.03 * rng.standard_normal(n))
cons = 240 + 0.6 * yd + rng.normal(0, 15, n)   # true c0 = 240, c = 0.6

print('year   Yd (£bn)   C (£bn)')
for i in [0, 1, 2, 37, 38, 39]:
    print(f'{i:4d} {yd[i]:10.1f} {cons[i]:9.1f}')
print(f'average saving rate: {1 - cons.sum() / yd.sum():.3f}')
scatter(yd, cons, label='one year')
show(title='Consumption against disposable income',
     xlabel='disposable income Yd (£bn)', ylabel='consumption C (£bn)')`,
            output: `year   Yd (£bn)   C (£bn)
   0     1268.7    1018.8
   1     1273.3    1014.7
   2     1342.4    1015.5
  37     2594.9    1777.7
  38     2777.6    1921.1
  39     2720.5    1866.9
average saving rate: 0.276`,
            explain: [
              "Disposable income grows about 2% a year with random wobbles of about 3%. Consumption follows the true equation C = 240 + 0.6·Yd plus a shock ε with a standard deviation of £15 billion.",
              "The seed makes the “random” data identical on every run and every device, so your numbers match the lesson’s. The shocks stand for everything the equation leaves out: confidence, wealth, the weather.",
            ],
          },
          {
            t: 'code',
            title: 'Milestones 2 and 3: the normal equations',
            code: `import numpy as np

rng = np.random.default_rng(5)
n = 40
t = np.arange(n)
yd = 1300 * 1.02**t * (1 + 0.03 * rng.standard_normal(n))
cons = 240 + 0.6 * yd + rng.normal(0, 15, n)

X = np.column_stack([np.ones(n), yd])    # columns: 1 and Yd
y = cons
XtX, Xty = X.T @ X, X.T @ y
print(f'XtX = [[{XtX[0, 0]:.0f}, {XtX[0, 1]:.0f}], '
      f'[{XtX[1, 0]:.0f}, {XtX[1, 1]:.4g}]]')
print(f'Xty = [{Xty[0]:.0f}, {Xty[1]:.4g}]')

if abs(np.linalg.det(XtX)) > 1e-9:
    beta = np.linalg.solve(XtX, Xty)       # solve, don't invert
    print(f'normal equations: c0 = {beta[0]:.2f}, c = {beta[1]:.4f}')
    check = np.linalg.lstsq(X, y, rcond=None)[0]
    print(f'np.linalg.lstsq:  c0 = {check[0]:.2f}, c = {check[1]:.4f}')`,
            output: `XtX = [[40, 77654], [77654, 1.582e+08]]
Xty = [56184, 1.135e+08]
normal equations: c0 = 241.70, c = 0.5990
np.linalg.lstsq:  c0 = 241.70, c = 0.5990`,
            explain: [
              "`np.column_stack` puts the column of ones next to the incomes, giving the 40 × 2 matrix X. The products XᵀX (2 × 2) and Xᵀy (2 × 1) hold the same sums as in the five-point example.",
              "Solving the normal equations gives ĉ₀ ≈ 241.7 and ĉ ≈ 0.599, close to the true 240 and 0.6. `np.linalg.lstsq` uses the singular value decomposition instead, which never forms XᵀX, and agrees to every printed digit.",
            ],
          },
          { t: 'p', text: "Read the result as economics: an extra £1 billion of disposable income raises consumption by about £0.60 billion. This is the kind of evidence behind the c = 0.6 used in Project 1, and through it behind every multiplier there. But an estimate on its own is not enough: a different 40 years would give different numbers. We need to know how far β̂ could be from the truth." },
          { t: 'box', kind: 'definition', title: 'Precision of the estimates', text: [
            "Write β̂ = (XᵀX)⁻¹Xᵀ(Xβ + ε) = β + (XᵀX)⁻¹Xᵀε. If the shocks average zero whatever X is, the last term averages zero: β̂ is **unbiased**.",
            "If the shocks are independent with variance σ², then `Var(β̂) = σ²(XᵀX)⁻¹`. Estimate σ² by `σ̂² = eᵀe ÷ (n − k)`.",
            "The **standard error** of β̂ⱼ is the square root of the j-th diagonal entry of σ̂²(XᵀX)⁻¹. The **t-value** β̂ⱼ ÷ se tests whether the true βⱼ could be 0, and β̂ⱼ ± 2 se is roughly a 95% confidence interval.",
            "`R² = 1 − eᵀe ÷ Σ(yᵢ − ȳ)²` is the share of the variation in y that the fitted line explains."
          ] },
          {
            t: 'code',
            title: 'Milestone 4: standard errors, t-values and R²',
            code: `import numpy as np

rng = np.random.default_rng(5)
n = 40
t = np.arange(n)
yd = 1300 * 1.02**t * (1 + 0.03 * rng.standard_normal(n))
cons = 240 + 0.6 * yd + rng.normal(0, 15, n)
X = np.column_stack([np.ones(n), yd])
XtX = X.T @ X
beta = np.linalg.solve(XtX, X.T @ cons)

e = cons - X @ beta                       # residuals
k = X.shape[1]
s2 = e @ e / (n - k)                      # estimate of sigma squared
se = np.sqrt(s2 * np.diag(np.linalg.inv(XtX)))
r2 = 1 - (e @ e) / np.sum((cons - cons.mean())**2)
tcrit = 2.024                             # t table, 38 degrees of freedom

print(f'sigma-hat = {np.sqrt(s2):.2f}')
for name, b, s in zip(['c0', 'c'], beta, se):
    lo, hi = b - tcrit * s, b + tcrit * s
    print(f'{name:>2}: {b:8.4f}  se {s:.4f}  t {b / s:6.1f}  '
          f'95% CI [{lo:.4f}, {hi:.4f}]')
print(f'R2 = {r2:.4f}')`,
            output: `sigma-hat = 14.73
c0: 241.7047  se 10.7467  t   22.5  95% CI [219.9533, 263.4561]
 c:   0.5990  se 0.0054  t  110.8  95% CI [0.5881, 0.6099]
R2 = 0.9969`,
            explain: [
              "σ̂ ≈ 14.7 is close to the true shock size of 15. Like β̂, it is only an estimate: a different 40 years would give a different value.",
              "The 95% interval for c is about 0.588 to 0.610 and contains the true 0.6. The interval for c₀ (about 220 to 263) contains 240. The t-values say both are far from zero.",
              "The inverse matrix is used here only for its diagonal; for β̂ itself we still solve the normal equations.",
            ],
          },
          { t: 'check', q: "R² is 0.997. Does that show the consumption function is a very good model?", a: "Not by itself. Both C and Yd grow over time, so almost any line through trending data has a high R². The real tests are whether the coefficients make economic sense, whether they are precise, and whether the residuals look like pure noise (Milestone 5)." },
          { t: 'p', text: "**Milestone 5: check the residuals.** Least squares always produces an answer, even for a wrong model. The residuals e are our estimates of the shocks, so they should look like the shocks were assumed to be: no trend, no pattern against the fitted values, and no memory from one year to the next. A simple measure of memory is the first-order **autocorrelation** r₁ = Σeₜeₜ₋₁ ÷ Σeₜ² and the closely related **Durbin–Watson statistic** DW = Σ(eₜ − eₜ₋₁)² ÷ Σeₜ², which is about 2(1 − r₁). Values of DW near 2 are healthy; values well below 2 mean positive autocorrelation, the classic sign that something persistent has been left out of the equation." },
          {
            t: 'code',
            title: 'Milestone 5: residual checks for the consumption function',
            code: `import numpy as np
from bedrock import plot, show

rng = np.random.default_rng(5)
n = 40
t = np.arange(n)
yd = 1300 * 1.02**t * (1 + 0.03 * rng.standard_normal(n))
cons = 240 + 0.6 * yd + rng.normal(0, 15, n)
X = np.column_stack([np.ones(n), yd])
beta = np.linalg.solve(X.T @ X, X.T @ cons)
e = cons - X @ beta

orth = X.T @ e                             # should be (0, 0)
print(f'X^T e = ({round(orth[0], 4) + 0.0}, {round(orth[1], 4) + 0.0})')
r1 = np.sum(e[1:] * e[:-1]) / np.sum(e * e)
dw = np.sum(np.diff(e)**2) / np.sum(e * e)
print(f'r1 = {r1:.3f}, DW = {dw:.2f}, 2(1 - r1) = {2 * (1 - r1):.2f}')
big = int(np.sum(np.abs(e) > 2 * e.std()))
print(f'residuals bigger than 2 sd: {big} of {n}')
plot(t, e, label='residual')
plot([0, n - 1], [0, 0], label='zero')
show(title='Consumption residuals over time', xlabel='year',
     ylabel='£ billion')`,
            output: `X^T e = (0.0, 0.0)
r1 = -0.042, DW = 2.05, 2(1 - r1) = 2.08
residuals bigger than 2 sd: 3 of 40`,
            explain: [
              "Xᵀe prints as zero (to rounding): the residuals are orthogonal to the column of ones, so they add to zero, and to the income column. This is a property of least squares, not a test of the model.",
              "r₁ ≈ −0.04 and DW ≈ 2.05: no sign of memory in the residuals. For pure noise about 5% of residuals (2 in 40) lie beyond two standard deviations, so 3 is unremarkable.",
            ],
          },
          { t: 'p', text: "**Milestone 6: the Phillips curve.** In the Phillips curve lesson you met the expectations-augmented version πₜ = πᵉₜ − α(uₜ − uₙ) + εₜ: inflation is higher than expected when unemployment u is below the natural rate uₙ (the NAIRU). With adaptive expectations πᵉₜ = πₜ₋₁, subtract πₜ₋₁ from both sides: Δπₜ = α·uₙ − α·uₜ + εₜ. That is a straight line in uₜ, so regress Δπ on a column of ones and u: the slope estimates −α and the intercept estimates α·uₙ." },
          { t: 'p', text: "Phillips’s original 1958 study used almost a century of UK data on unemployment and wage inflation, with no expectations term at all. To see why that version broke down in the 1970s, our generated economy has a central bank that leans against inflation: after a year of high inflation, unemployment tends to rise. We fit both the original (naive) curve, π on u, and the augmented one, Δπ on u." },
          {
            t: 'code',
            title: 'Milestone 6: naive and expectations-augmented Phillips curves',
            code: `import numpy as np

rng = np.random.default_rng(1)
n, alpha, un = 60, 0.5, 5.0            # true slope and NAIRU
u, pi = np.empty(n), np.empty(n)
u[0], pi[0] = 5.0, 2.0
for t in range(1, n):
    u[t] = (un + 0.6 * (u[t - 1] - un) + 0.4 * (pi[t - 1] - 2.0)
            + rng.normal(0, 0.5))     # policy leans against inflation
    pi[t] = pi[t - 1] - alpha * (u[t] - un) + rng.normal(0, 0.6)

def ols(X, y):
    beta = np.linalg.solve(X.T @ X, X.T @ y)
    e = y - X @ beta
    s2 = e @ e / (len(y) - X.shape[1])
    se = np.sqrt(s2 * np.diag(np.linalg.inv(X.T @ X)))
    dw = np.sum(np.diff(e)**2) / (e @ e)
    return beta, se, dw

b, se, dw = ols(np.column_stack([np.ones(n), u]), pi)
print(f'naive:     pi  = {b[0]:.3f} {b[1]:+.3f} u   '
      f'(se {se[1]:.3f}, DW {dw:.2f})')
dpi = pi[1:] - pi[:-1]
b, se, dw = ols(np.column_stack([np.ones(n - 1), u[1:]]), dpi)
print(f'augmented: dpi = {b[0]:.3f} {b[1]:+.3f} u   '
      f'(se {se[1]:.3f}, DW {dw:.2f})')
print(f'alpha = {-b[1]:.3f}, NAIRU = {-b[0] / b[1]:.2f}%')`,
            output: `naive:     pi  = 1.823 +0.018 u   (se 0.149, DW 0.73)
augmented: dpi = 2.797 -0.571 u   (se 0.103, DW 2.27)
alpha = 0.571, NAIRU = 4.90%`,
            explain: [
              "The data follow the true augmented curve with α = 0.5 and uₙ = 5%, so inflation is pushed down whenever unemployment is above 5%.",
              "The naive regression finds almost no relationship (slope +0.018, far smaller than its standard error) and a DW of 0.73: the residuals have strong memory, because the persistent missing variable, expected inflation, has been dumped into them.",
              "The augmented regression recovers α̂ ≈ 0.57 and a NAIRU of 4.90%, close to the truth, with DW ≈ 2.27: the residuals now look like noise.",
            ],
          },
          { t: 'chart', chart: { title: 'Naive Phillips curve: inflation against unemployment', xlabel: 'unemployment u (%)', ylabel: 'inflation π (%)', series: [
            { kind: 'scatter', x: [5.0, 5.17, 5.43, 5.48, 4.79, 5.01, 5.05, 4.81, 4.79, 5.22, 4.96, 5.14, 5.8, 4.27, 4.32, 4.57, 5.82, 4.88, 5.35, 5.14, 4.93, 4.15, 4.26, 4.24, 4.47, 4.87, 5.21, 5.39, 5.37, 5.04, 3.75, 3.8, 3.62, 4.11, 4.49, 4.06, 5.49, 5.16, 5.64, 5.72, 5.38, 5.44, 4.23, 4.63, 4.34, 4.85, 5.51, 5.38, 5.74, 4.67, 3.46, 3.51, 4.31, 5.76, 5.52, 6.22, 5.16, 4.77, 4.9, 4.62], y: [2.0, 2.41, 1.41, 1.44, 1.89, 2.06, 2.37, 2.36, 2.83, 2.54, 2.41, 2.17, 2.37, 1.6, 1.69, 2.03, 0.96, 2.24, 2.46, 1.41, 1.51, 1.52, 1.33, 1.76, 1.73, 2.33, 1.73, 1.24, 0.41, 0.38, 0.81, 1.58, 1.6, 1.76, 2.47, 3.1, 2.67, 3.05, 3.27, 2.02, 1.56, 1.45, 1.12, 1.72, 2.04, 2.4, 2.3, 1.96, 0.24, 0.42, 1.39, 2.66, 3.41, 3.26, 2.09, 1.41, 1.42, 2.05, 2.11, 2.58], label: 'one year' },
            { kind: 'line', x: [3.4, 6.3], y: [1.883, 1.933], label: 'naive fit' }
          ] } },
          { t: 'chart', chart: { title: 'Augmented Phillips curve: change in inflation against unemployment', xlabel: 'unemployment u (%)', ylabel: 'change in inflation Δπ (points)', series: [
            { kind: 'scatter', x: [5.17, 5.43, 5.48, 4.79, 5.01, 5.05, 4.81, 4.79, 5.22, 4.96, 5.14, 5.8, 4.27, 4.32, 4.57, 5.82, 4.88, 5.35, 5.14, 4.93, 4.15, 4.26, 4.24, 4.47, 4.87, 5.21, 5.39, 5.37, 5.04, 3.75, 3.8, 3.62, 4.11, 4.49, 4.06, 5.49, 5.16, 5.64, 5.72, 5.38, 5.44, 4.23, 4.63, 4.34, 4.85, 5.51, 5.38, 5.74, 4.67, 3.46, 3.51, 4.31, 5.76, 5.52, 6.22, 5.16, 4.77, 4.9, 4.62], y: [0.41, -1.0, 0.03, 0.45, 0.17, 0.3, 0, 0.47, -0.29, -0.13, -0.24, 0.2, -0.77, 0.09, 0.34, -1.08, 1.28, 0.22, -1.06, 0.1, 0.02, -0.2, 0.44, -0.04, 0.6, -0.6, -0.49, -0.83, -0.03, 0.44, 0.76, 0.02, 0.16, 0.71, 0.62, -0.42, 0.37, 0.22, -1.25, -0.46, -0.1, -0.33, 0.59, 0.33, 0.36, -0.1, -0.34, -1.72, 0.19, 0.97, 1.26, 0.75, -0.15, -1.17, -0.68, 0.01, 0.63, 0.06, 0.47], label: 'one year' },
            { kind: 'line', x: [3.4, 6.3], y: [0.857, -0.798], label: 'fitted: Δπ = 2.797 − 0.571u' }
          ], marks: [{ x: 4.9, y: 0, label: 'NAIRU ≈ 4.9%' }] } },
          { t: 'p', text: "The two charts tell the 1970s story in miniature. Plotted against u alone, inflation looks unrelated to unemployment, and a policymaker reading the naive chart might conclude there is no trade-off at all, or worse, try to exploit one that is not there. The trade-off is real but it is between unemployment and the **change** in inflation: hold u below the NAIRU and inflation keeps rising. The residual check is what gave the naive model away." },
          { t: 'example', title: 'From estimates to economics: the NAIRU and the cost of disinflation', question: 'The augmented regression gives Δπ = 2.797 − 0.571u. Find α̂ and the NAIRU. How many point-years of extra unemployment does it take to lower inflation by 2 points? With Okun’s law (1 point of unemployment ≈ 2% of output), what is the output cost?', steps: [
            "The slope is −α, so α̂ = 0.571.",
            "The intercept is α·uₙ, so ûₙ = 2.797 ÷ 0.571 ≈ 4.90%: inflation is stable when unemployment is about 4.9%.",
            "Each year, Δπ = −0.571 × (u − uₙ). To lower inflation by 2 points in total, the sum over years of (u − uₙ) must be 2 ÷ 0.571 ≈ 3.5 point-years, for example 1.75 points above the NAIRU for two years.",
            "Okun’s law turns 3.5 point-years of unemployment into about 7 point-years of lost output: about 3.5% of a year’s output per point of disinflation, the **sacrifice ratio**.",
            "Note that the timing does not change the total cost in this model: a short sharp squeeze and a long gentle one cost the same number of point-years."
          ], answer: "α̂ ≈ 0.571 and NAIRU ≈ 4.90%. Lowering inflation by 2 points needs about 3.5 point-years of unemployment above the NAIRU, roughly 7% of a year’s output in total. Project 3 rounds α to 0.5 and converts it to the output gap: κ = 0.5 ÷ 2 = 0.25." },
          { t: 'p', text: "One more test is worth doing. The augmented model assumes the coefficient on last year’s inflation is exactly 1. We can let the data speak by estimating πₜ = β₀ + β₁πₜ₋₁ + β₂uₜ, a regression with three columns. The matrix formula does not change at all; X just gains a column." },
          {
            t: 'code',
            title: 'An extra test: is the coefficient on expected inflation 1?',
            code: `import numpy as np

rng = np.random.default_rng(1)
n = 60
u, pi = np.empty(n), np.empty(n)
u[0], pi[0] = 5.0, 2.0
for t in range(1, n):
    u[t] = (5.0 + 0.6 * (u[t - 1] - 5.0) + 0.4 * (pi[t - 1] - 2.0)
            + rng.normal(0, 0.5))
    pi[t] = pi[t - 1] - 0.5 * (u[t] - 5.0) + rng.normal(0, 0.6)

X = np.column_stack([np.ones(n - 1), pi[:-1], u[1:]])   # 59 x 3
y = pi[1:]
beta = np.linalg.solve(X.T @ X, X.T @ y)
e = y - X @ beta
s2 = e @ e / (len(y) - 3)
se = np.sqrt(s2 * np.diag(np.linalg.inv(X.T @ X)))
for name, b, s in zip(['const', 'pi(t-1)', 'u(t)'], beta, se):
    print(f'{name:>8}: {b:7.3f}  (se {s:.3f})')
print(f't-value for "coefficient on pi(t-1) = 1": '
      f'{(beta[1] - 1) / se[1]:.2f}')`,
            output: `   const:   2.668  (se 0.517)
 pi(t-1):   0.867  (se 0.107)
    u(t):  -0.493  (se 0.121)
t-value for "coefficient on pi(t-1) = 1": -1.24`,
            explain: [
              "X now has three columns: ones, last year’s inflation and this year’s unemployment. The normal equations are a 3 × 3 system, solved exactly as before.",
              "The coefficient on πₜ₋₁ is 0.867 with a standard error of 0.107. Its distance from 1 is only 1.24 standard errors, so the data do not reject the accelerationist assumption (we generated them with exactly 1).",
            ],
          },
          { t: 'note', text: "Pitfalls. (1) **Simultaneity**: in the Keynesian cross, income depends on consumption, so a positive consumption shock also raises income, and least squares then overstates the MPC (exercise below). (2) **Trends** make almost any two growing series look related; check residuals, not just R². (3) **Omitted variables** bias the coefficients that remain, as the naive Phillips curve shows. (4) **Structural breaks**: if the policy regime changes, so may the coefficients (the Lucas critique). (5) Our data were made up: real estimates come with wider intervals and harder choices." },
          { t: 'p', text: "**Writing it up.** Report each equation as an estimate with its standard error in brackets, the number of observations, R² and a residual diagnostic, then say what it means in words: “ĉ = 0.599 (0.005), n = 40, DW = 2.05: each extra £1 of disposable income raises consumption by about 60p.” Then say how the numbers will be used: here, the MPC feeds the multipliers of Project 1, and the Phillips slope feeds the policy lab of Project 3." },
          { t: 'check', q: "Why is it safe to regress Δπₜ on uₜ in our generated economy, even though unemployment responds to inflation?", a: "Unemployment this year responds to last year’s inflation and its own shock, not to this year’s inflation shock εₜ. So uₜ is unrelated to εₜ, the condition that makes least squares unbiased. If uₜ reacted to εₜ within the same year, the estimate would be biased, as with the consumption function in a Keynesian cross." },
        ],
        practice: [
          { q: "Show that if X contains a column of ones, the least-squares residuals add up to zero and the fitted line passes through the point of means (x̄, ȳ).", a: "The normal equations say Xᵀe = 0. The row of Xᵀ that comes from the column of ones gives 1·e₁ + … + 1·eₙ = Σeᵢ = 0. Then Σyᵢ = Σ(β̂₀ + β̂₁xᵢ + eᵢ) = nβ̂₀ + β̂₁Σxᵢ + 0, and dividing by n gives ȳ = β̂₀ + β̂₁x̄: the point of means lies on the fitted line." },
          { q: "Four observations give XᵀX = [[4, 20], [20, 120]] and Xᵀy = [36, 200] for the model y = β₀ + β₁x. Find β̂₀ and β̂₁.", a: "det(XᵀX) = 4 × 120 − 20² = 480 − 400 = 80. β̂₁ = (4 × 200 − 20 × 36) ÷ 80 = (800 − 720) ÷ 80 = 1. β̂₀ = (120 × 36 − 20 × 200) ÷ 80 = (4,320 − 4,000) ÷ 80 = 4. So ŷ = 4 + x. Check through the means: x̄ = 5, ȳ = 9 = 4 + 5." },
          { q: "A regression with n = 27 and k = 2 has eᵀe = 50 and the diagonal of (XᵀX)⁻¹ equal to (0.5, 0.0008). The slope estimate is β̂₁ = 0.08. Find σ̂², the standard error and t-value of β̂₁, and a rough 95% interval.", a: "σ̂² = 50 ÷ (27 − 2) = 2. Var(β̂₁) = 2 × 0.0008 = 0.0016, so se = 0.04. t = 0.08 ÷ 0.04 = 2.0. A rough 95% interval is 0.08 ± 2 × 0.04 = [0, 0.16]: the slope is on the borderline of being distinguishable from zero." },
          { q: "An estimated augmented Phillips curve is Δπ = 2.4 − 0.48u. Find α̂ and the NAIRU. If unemployment is held at 6% for two years starting from 3% inflation, what is inflation after two years?", a: "α̂ = 0.48 and NAIRU = 2.4 ÷ 0.48 = 5%. Each year at u = 6, Δπ = 2.4 − 2.88 = −0.48, so after two years inflation is 3 − 0.96 = 2.04%." }
        ],
        exercises: [
          {
            task: "Use the five observations from the worked example: Yd = 10, 12, 14, 16, 18 and C = 9, 10, 12, 13, 15. Build X, solve the normal equations XᵀXβ = Xᵀy with `np.linalg.solve`, and print `intercept = 1.30, slope = 0.75`, then the residuals on one line as `residuals: 0.20 -0.30 0.20 -0.30 0.20`.",
            starter: `import numpy as np

yd = np.array([10.0, 12.0, 14.0, 16.0, 18.0])
c = np.array([9.0, 10.0, 12.0, 13.0, 15.0])
X = np.column_stack([np.ones(5), yd])
beta = np.array([0.0, 0.0])        # solve the normal equations here
e = c - X @ beta
print(f'intercept = {beta[0]:.2f}, slope = {beta[1]:.2f}')
print('residuals:', ' '.join(f'{v:.2f}' for v in e))`,
            hint: "`beta = np.linalg.solve(X.T @ X, X.T @ c)`. The residuals are then c − Xβ̂.",
            solution: `import numpy as np

yd = np.array([10.0, 12.0, 14.0, 16.0, 18.0])
c = np.array([9.0, 10.0, 12.0, 13.0, 15.0])
X = np.column_stack([np.ones(5), yd])
beta = np.linalg.solve(X.T @ X, X.T @ c)
e = c - X @ beta
print(f'intercept = {beta[0]:.2f}, slope = {beta[1]:.2f}')
print('residuals:', ' '.join(f'{v:.2f}' for v in e))`,
            output: `intercept = 1.30, slope = 0.75
residuals: 0.20 -0.30 0.20 -0.30 0.20`,
          },
          {
            task: "**Simultaneity bias.** In a Keynesian cross with no government, Y = C + I and C = 240 + 0.6Y + ε, so Y = (240 + I + ε) ÷ 0.4 moves with the shock ε. The starter generates 2,000 years of such data. Estimate c by least squares (regress C on a column of ones and Y), then by the **instrumental-variable** formula c_IV = cov(C, I) ÷ cov(Y, I), which uses investment because it moves Y but is unrelated to ε (the true c is 0.6). Print `OLS c = 0.6458, IV c = 0.5956`.",
            starter: `import numpy as np

rng = np.random.default_rng(1)
n = 2000
inv = 360 + 40 * rng.standard_normal(n)     # investment, unrelated to eps
eps = 15 * rng.standard_normal(n)           # consumption shocks
Y = (240 + inv + eps) / (1 - 0.6)           # Keynesian cross
C = 240 + 0.6 * Y + eps

def cov(a, b):
    return np.mean((a - a.mean()) * (b - b.mean()))

c_ols = 0.0      # least squares slope of C on [1, Y]
c_iv = 0.0       # cov(C, I) / cov(Y, I)
print(f'OLS c = {c_ols:.4f}, IV c = {c_iv:.4f}')`,
            hint: "Build `X = np.column_stack([np.ones(n), Y])` and take the second entry of `np.linalg.solve(X.T @ X, X.T @ C)`. For the IV estimate, use the `cov` function with `inv`.",
            solution: `import numpy as np

rng = np.random.default_rng(1)
n = 2000
inv = 360 + 40 * rng.standard_normal(n)     # investment, unrelated to eps
eps = 15 * rng.standard_normal(n)           # consumption shocks
Y = (240 + inv + eps) / (1 - 0.6)           # Keynesian cross
C = 240 + 0.6 * Y + eps

def cov(a, b):
    return np.mean((a - a.mean()) * (b - b.mean()))

X = np.column_stack([np.ones(n), Y])
c_ols = np.linalg.solve(X.T @ X, X.T @ C)[1]
c_iv = cov(C, inv) / cov(Y, inv)
print(f'OLS c = {c_ols:.4f}, IV c = {c_iv:.4f}')`,
            output: `OLS c = 0.6458, IV c = 0.5956`,
          },
          {
            task: "Estimate the NAIRU. The starter generates the 60 years of Phillips-curve data from the lesson. Regress the change in inflation Δπₜ = πₜ − πₜ₋₁ on a column of ones and uₜ (for t = 1 to 59), then print α̂ = −slope and the NAIRU = −intercept ÷ slope as `alpha = 0.571, NAIRU = 4.90`.",
            starter: `import numpy as np

rng = np.random.default_rng(1)
n = 60
u, pi = np.empty(n), np.empty(n)
u[0], pi[0] = 5.0, 2.0
for t in range(1, n):
    u[t] = (5.0 + 0.6 * (u[t - 1] - 5.0) + 0.4 * (pi[t - 1] - 2.0)
            + rng.normal(0, 0.5))
    pi[t] = pi[t - 1] - 0.5 * (u[t] - 5.0) + rng.normal(0, 0.6)

dpi = pi[1:] - pi[:-1]
# build X from a column of ones and u[1:], then solve for beta
alpha, nairu = 0.0, 0.0
print(f'alpha = {alpha:.3f}, NAIRU = {nairu:.2f}')`,
            hint: "`X = np.column_stack([np.ones(n - 1), u[1:]])` and `b = np.linalg.solve(X.T @ X, X.T @ dpi)`. Then α̂ = −b[1] and NAIRU = −b[0] ÷ b[1].",
            solution: `import numpy as np

rng = np.random.default_rng(1)
n = 60
u, pi = np.empty(n), np.empty(n)
u[0], pi[0] = 5.0, 2.0
for t in range(1, n):
    u[t] = (5.0 + 0.6 * (u[t - 1] - 5.0) + 0.4 * (pi[t - 1] - 2.0)
            + rng.normal(0, 0.5))
    pi[t] = pi[t - 1] - 0.5 * (u[t] - 5.0) + rng.normal(0, 0.6)

dpi = pi[1:] - pi[:-1]
X = np.column_stack([np.ones(n - 1), u[1:]])
b = np.linalg.solve(X.T @ X, X.T @ dpi)
alpha, nairu = -b[1], -b[0] / b[1]
print(f'alpha = {alpha:.3f}, NAIRU = {nairu:.2f}')`,
            output: `alpha = 0.571, NAIRU = 4.90`,
          },
        ],
      },
      {
        id: 'econ-policy-lab',
        title: 'Project 3: a monetary policy lab',
        summary: 'Build an AD-AS model with a Taylor rule and shocks, check its stability with eigenvalues, compare interest-rate rules by a loss function in simulations, search for the best rule, test it for robustness and write up the findings.',
        blocks: [
          { t: 'p', text: "In the UK, the Bank of England’s Monetary Policy Committee sets Bank Rate to keep consumer price inflation close to a 2% target set by the government. If inflation strays more than 1 percentage point from the target, the Governor must write an open letter to the Chancellor explaining why. How hard should the Committee lean on interest rates when inflation rises, and should it also react to the state of the economy? This project answers that question in a **policy lab**: a small model, a family of interest-rate rules, thousands of simulated years of shocks, and a scorecard." },
          { t: 'p', text: "The lab brings together the Taylor rule and loss function from Monetary policy rules, the accelerationist Phillips curve from Project 2, and the matrix methods for difference equations from Dynamic models. Everything is **illustrative**: a made-up but plausible economy, and conclusions about that economy only." },
          { t: 'note', text: "Milestones. (1) Write the model. (2) Put it in state-space form and check stability with eigenvalues. (3) Trace the response to one supply shock and one demand shock. (4) Score each response with a loss function. (5) Simulate 2,000 years of random shocks, the same shocks for every rule, and compare rules. (6) Search a grid of rules for the best one. (7) Test the winner against a different Phillips slope. (8) Write up the findings." },
          { t: 'box', kind: 'model', title: 'The policy lab model (one period = one year)', text: [
            "IS curve (demand side): `yₜ = −a(rₜ₋₁ − r*) + dₜ`. The output gap y (in %) falls when last year’s real interest rate was above the neutral rate r*: interest rates take time to work. Demand shocks persist: `dₜ = 0.5dₜ₋₁ + eₜ`.",
            "Phillips curve (aggregate supply): `πₜ = πₜ₋₁ + κyₜ + sₜ`, with adaptive expectations and cost-push shocks sₜ.",
            "Taylor rule: with πᵀ the inflation target, Bank Rate is `iₜ = r* + πₜ + φ_π(πₜ − πᵀ) + φ_y·yₜ`, so the real rate is `rₜ = iₜ − πₜ = r* + φ_π(πₜ − πᵀ) + φ_y·yₜ`.",
            "Loss: the average over years of `(πₜ − πᵀ)² + λ·yₜ²`.",
            "Calibration: a = 1, κ = 0.25, r* = 2%, πᵀ = 2%, λ = 0.5; shocks eₜ and sₜ have standard deviations 0.8 and 0.4 points."
          ] },
          { t: 'p', text: "The IS curve and the rule together make up the AD side of the model; the Phillips curve is the AS side. Where do the numbers come from? κ = 0.25 is the Phillips slope from Project 2 (α ≈ 0.5 per point of unemployment), converted to the output gap with Okun’s rule of thumb that 1 point of unemployment goes with about 2% of output. Neutral Bank Rate is r* + πᵀ = 4%, the rate in Project 1. The IS curve in Project 1 implies a ≈ 2.25 (−b ÷ (1 − c) = −45 on output of 2,000), but that static curve ignores how slowly spending responds, so we take a cautious a = 1. Taylor’s 1993 rule, φ_π = 0.5 and φ_y = 0.5, is our benchmark." },
          { t: 'p', text: "**Milestone 2: state-space form.** Write x = π − πᵀ for the inflation gap. Last year’s rule says rₜ₋₁ − r* = φ_π·xₜ₋₁ + φ_y·yₜ₋₁, so the IS curve becomes yₜ = −aφ_y·yₜ₋₁ − aφ_π·xₜ₋₁ + dₜ. Put that into the Phillips curve: xₜ = −aκφ_y·yₜ₋₁ + (1 − aκφ_π)·xₜ₋₁ + κdₜ + sₜ. With zₜ = (yₜ, xₜ), the whole model is zₜ = M·zₜ₋₁ + shocks, a linear difference equation in matrix form, just like Samuelson’s multiplier-accelerator model." },
          { t: 'matrix', label: 'M =', rows: [['−aφ_y', '−aφ_π'], ['−aκφ_y', '1 − aκφ_π']] },
          { t: 'box', kind: 'rule', title: 'Stability of the policy lab', text: [
            "After a shock, zₜ = Mᵗ·z₀ dies away exactly when every eigenvalue of M has |λ| < 1 (Eigenvalues and eigenvectors; Diagonalisation).",
            "For a 2 × 2 matrix with real eigenvalues, that holds exactly when 1 − tr M + det M > 0, 1 + tr M + det M > 0 and |det M| < 1, because the characteristic polynomial p(λ) = λ² − tr M·λ + det M must be positive at λ = 1 and λ = −1, and the product of the eigenvalues is det M.",
            "Here tr M = 1 − aκφ_π − aφ_y and det M = −aφ_y (so the eigenvalues are real). The three conditions become: (i) aκφ_π > 0, that is φ_π > 0; (ii) aκφ_π + 2aφ_y < 2; (iii) aφ_y < 1.",
            "Condition (i) is the **Taylor principle**: Bank Rate must rise by more than inflation, so that the real rate rises. Conditions (ii) and (iii) say: do not overreact, because policy works with a lag."
          ] },
          { t: 'example', title: 'Eigenvalues for two rules', question: 'Find the eigenvalues of M for Taylor’s 1993 rule (φ_π = φ_y = 0.5) and for a hawkish rule (φ_π = 1.5, φ_y = 0), with a = 1 and κ = 0.25. How quickly does each rule close an inflation gap?', steps: [
            "Taylor 1993: M = [[−0.5, −0.5], [−0.125, 0.875]]. tr M = 0.375 and det M = −0.4375 − 0.0625 = −0.5.",
            "The eigenvalues solve λ² − 0.375λ − 0.5 = 0: λ = (0.375 ± √(0.140625 + 2)) ÷ 2 = (0.375 ± 1.463) ÷ 2, so λ ≈ 0.919 or −0.544. Both lie inside (−1, 1): stable.",
            "The slow eigenvalue 0.919 sets the pace: a gap halves in about ln 0.5 ÷ ln 0.919 ≈ 8.2 years. The negative eigenvalue adds a small year-to-year zigzag, the price of reacting to output with a lag.",
            "Hawk: M = [[0, −1.5], [0, 0.625]] is upper triangular, so its eigenvalues are its diagonal entries 0 and 0.625. A gap halves in ln 0.5 ÷ ln 0.625 ≈ 1.5 years."
          ], answer: "Taylor 1993: λ ≈ 0.919 and −0.544, half-life about 8.2 years. Hawk: λ = 0 and 0.625, half-life about 1.5 years. Both rules are stable, but the benchmark rule lets inflation linger for years." },
          {
            t: 'code',
            title: 'Milestone 2: stability check for five rules',
            code: `import numpy as np

a, kappa = 1.0, 0.25           # IS slope, Phillips curve slope

def transition(fp, fy):
    """M in z_t = M z_(t-1) + shocks, z = (output gap, inflation gap)"""
    return np.array([[-a * fy, -a * fp],
                     [-a * kappa * fy, 1 - a * kappa * fp]])

rules = [('Taylor 1993', 0.5, 0.5), ('hawk', 1.5, 0.0),
         ('strong', 1.5, 0.5), ('passive', -0.2, 0.5),
         ('output-heavy', 0.5, 1.2)]
for name, fp, fy in rules:
    M = transition(fp, fy)
    lam = np.linalg.eigvals(M)
    ev = sorted(round(float(v.real), 3) + 0.0 for v in lam)
    stable = np.abs(lam).max() < 1
    det = round(float(np.linalg.det(M)), 3) + 0.0
    print(f'{name:<12} tr = {np.trace(M):6.3f}  det = {det:6.3f}  '
          f'eigenvalues {ev[0]:6.3f} {ev[1]:6.3f}  '
          f'{"stable" if stable else "UNSTABLE"}')`,
            output: `Taylor 1993  tr =  0.375  det = -0.500  eigenvalues -0.544  0.919  stable
hawk         tr =  0.625  det =  0.000  eigenvalues  0.000  0.625  stable
strong       tr =  0.125  det = -0.500  eigenvalues -0.647  0.772  stable
passive      tr =  0.550  det = -0.500  eigenvalues -0.484  1.034  UNSTABLE
output-heavy tr = -0.325  det = -1.200  eigenvalues -1.270  0.945  UNSTABLE`,
            explain: [
              "`transition` builds M from the two rule coefficients, exactly as in the matrix above. The eigenvalues are real here (det M ≤ 0), so the real parts are printed, sorted, with `+ 0.0` to avoid printing −0.0.",
              "The **passive** rule (φ_π = −0.2: Bank Rate rises only 0.8 for each point of inflation) breaks the Taylor principle: an eigenvalue of 1.034 means any inflation gap grows by 3.4% a year, an inflation spiral.",
              "The **output-heavy** rule (φ_y = 1.2) breaks condition (iii): the eigenvalue −1.27 means ever-larger swings, because the bank keeps overcorrecting for a gap its last move has already closed.",
            ],
          },
          { t: 'p', text: "**Milestones 3 and 4: shocks and losses.** An **impulse response** shows what one shock does over time. Take a cost-push shock: sₜ = 1 in year 1 only (say, a jump in energy prices). Inflation jumps 1 point above target at once; the bank raises rates; a year later output falls below potential, which drags inflation back down. To score a response, add up the loss (πₜ − πᵀ)² + λyₜ² over the years. Squaring treats overshooting and undershooting alike and punishes big misses more than small ones; λ says how much the bank cares about output relative to inflation. For these experiments each shock lasts exactly one year (the persistence of demand shocks is switched off)." },
          {
            t: 'code',
            title: 'Milestone 3: impulse responses to a cost-push shock',
            code: `from bedrock import plot, show

a, kappa, rstar, piT = 1.0, 0.25, 2.0, 2.0

def irf(fp, fy, shock, years=15):
    """Paths after a one-off 1-point shock in year 1."""
    y, pi, r = 0.0, piT, rstar
    path = []
    for t in range(1, years + 1):
        d = 1.0 if (shock == 'demand' and t == 1) else 0.0
        s = 1.0 if (shock == 'supply' and t == 1) else 0.0
        y = -a * (r - rstar) + d               # IS: last year's rate
        pi = pi + kappa * y + s                 # Phillips curve
        r = rstar + fp * (pi - piT) + fy * y    # the rule sets r now
        path.append((y, pi - piT, r + pi))      # Bank Rate i = r + pi
    return path

for name, fp, fy in [('Taylor 1993', 0.5, 0.5), ('hawk', 1.5, 0.0)]:
    path = irf(fp, fy, 'supply')
    print(name)
    print('  year  output gap  inflation gap  Bank Rate')
    for t in [1, 2, 3, 5, 10]:
        y, x, i = path[t - 1]
        print(f'{t:6d} {y + 0.0:11.3f} {x:14.3f} {i:10.2f}')
    years = range(1, 16)
    plot(years, [p[1] for p in path], label=f'inflation gap, {name}')
    plot(years, [p[0] for p in path], label=f'output gap, {name}')
show(title='A 1-point cost-push shock in year 1', xlabel='year',
     ylabel='percentage points')`,
            output: `Taylor 1993
  year  output gap  inflation gap  Bank Rate
     1       0.000          1.000       5.50
     2      -0.500          0.875       5.06
     3      -0.188          0.828       5.15
     5      -0.214          0.695       4.93
    10      -0.161          0.454       4.60
hawk
  year  output gap  inflation gap  Bank Rate
     1       0.000          1.000       6.50
     2      -1.500          0.625       5.56
     3      -0.938          0.391       4.98
     5      -0.366          0.153       4.38
    10      -0.035          0.015       4.04`,
            explain: [
              "The loop follows the model’s timing: output responds to last year’s real rate, inflation to this year’s output, and then the bank sets this year’s rate. Bank Rate is the real rate plus inflation.",
              "In year 1 the hawk raises Bank Rate to 6.5% against 5.5% under Taylor 1993. That costs a deeper recession in year 2 (−1.5% against −0.5%), but inflation is back to about 0.15 points above target by year 5, whereas under Taylor 1993 it is still 0.45 points above after ten years.",
            ],
          },
          { t: 'chart', chart: { title: 'Responses to a 1-point cost-push shock', xlabel: 'year', ylabel: 'percentage points', series: [
            { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], y: [1.0, 0.875, 0.828, 0.748, 0.695, 0.634, 0.585, 0.537, 0.494, 0.454, 0.417, 0.383, 0.352, 0.324, 0.297], label: 'inflation gap, Taylor 1993' },
            { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], y: [0, -0.5, -0.188, -0.32, -0.214, -0.24, -0.197, -0.194, -0.171, -0.161, -0.146, -0.135, -0.124, -0.114, -0.105], label: 'output gap, Taylor 1993', dashed: true },
            { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], y: [1.0, 0.625, 0.391, 0.244, 0.153, 0.095, 0.06, 0.037, 0.023, 0.015, 0.009, 0.006, 0.004, 0.002, 0.001], label: 'inflation gap, hawk' },
            { kind: 'line', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], y: [0, -1.5, -0.938, -0.586, -0.366, -0.229, -0.143, -0.089, -0.056, -0.035, -0.022, -0.014, -0.009, -0.005, -0.003], label: 'output gap, hawk', dashed: true }
          ] } },
          { t: 'example', title: 'The loss of the hawk’s response, by geometric series', question: 'Under the hawk rule (φ_π = 1.5, φ_y = 0), find the total loss after the 1-point cost-push shock with λ = 0.5.', steps: [
            "Year 1: the rate was set before the shock, so y₁ = 0 and x₁ = 1.",
            "From then on yₜ = −aφ_π·xₜ₋₁ = −1.5xₜ₋₁ and xₜ = xₜ₋₁ + 0.25yₜ = 0.625xₜ₋₁. So xₜ = 0.625ᵗ⁻¹ for t ≥ 1 and yₜ = −1.5 × 0.625ᵗ⁻² for t ≥ 2.",
            "Σxₜ² = 1 + 0.625² + 0.625⁴ + … = 1 ÷ (1 − 0.390625) ≈ 1.641, a geometric series with ratio 0.390625.",
            "Σyₜ² = 2.25 × (1 + 0.390625 + …) = 2.25 ÷ 0.609375 ≈ 3.692.",
            "Total loss = 1.641 + 0.5 × 3.692 ≈ 3.487."
          ], answer: "About 3.487: about 1.64 from inflation and 1.85 from lost output. The next code block gets the same number by brute force, a good check that both are right." },
          {
            t: 'code',
            title: 'Milestone 4: score each response with the loss function',
            code: `a, kappa, rstar, piT, lam = 1.0, 0.25, 2.0, 2.0, 0.5

def irf_loss(fp, fy, shock, years=40):
    y, pi, r, loss = 0.0, piT, rstar, 0.0
    for t in range(1, years + 1):
        d = 1.0 if (shock == 'demand' and t == 1) else 0.0
        s = 1.0 if (shock == 'supply' and t == 1) else 0.0
        y = -a * (r - rstar) + d
        pi = pi + kappa * y + s
        r = rstar + fp * (pi - piT) + fy * y
        loss += (pi - piT)**2 + lam * y**2       # this year's loss
    return loss

rules = [('Taylor 1993', 0.5, 0.5), ('hawk', 1.5, 0.0),
         ('strong', 1.5, 0.5)]
print('rule          loss after a 1-point shock to')
print('                 supply    demand')
for name, fp, fy in rules:
    ls, ld = irf_loss(fp, fy, 'supply'), irf_loss(fp, fy, 'demand')
    print(f'{name:<12} {ls:10.3f} {ld:9.3f}')`,
            output: `rule          loss after a 1-point shock to
                 supply    demand
Taylor 1993       6.469     0.952
hawk              3.487     0.718
strong            3.733     1.156`,
            explain: [
              "Forty years is long enough for every stable rule here: what is left after that adds almost nothing. The hawk’s supply-shock loss matches the geometric-series answer, 3.487.",
              "Supply shocks create a real dilemma: fighting inflation costs output. Demand shocks do not: they push output and inflation the same way, so leaning against inflation helps on both counts. That is why the hawk wins both columns here.",
            ],
          },
          { t: 'p', text: "**Milestone 5: a stochastic simulation.** Real economies are hit by a stream of shocks, not one. So draw 2,000 years of random demand and cost-push shocks and run every rule through the **same** shocks. Using common shocks matters: if each rule got its own random history, some of the difference in scores would be luck. We report the root-mean-square gaps (the typical distance from target), the average loss, and the share of years in which inflation ends more than 1 point from target: open-letter years." },
          {
            t: 'code',
            title: 'Milestone 5: 2,000 years of shocks, the same for every rule',
            code: `import numpy as np

a, kappa, rstar, piT, rd, lam = 1.0, 0.25, 2.0, 2.0, 0.5, 0.5
rng = np.random.default_rng(1)
T = 2000                               # years of simulated history
e_d = rng.normal(0, 0.8, T)            # demand shocks, sd 0.8 points
e_s = rng.normal(0, 0.4, T)            # cost-push shocks, sd 0.4 points

def simulate(fp, fy):
    y = d = 0.0
    pi, r = piT, rstar
    xs, ys = np.empty(T), np.empty(T)
    for t in range(T):
        d = rd * d + e_d[t]            # demand shocks persist
        y = -a * (r - rstar) + d
        pi = pi + kappa * y + e_s[t]
        r = rstar + fp * (pi - piT) + fy * y
        xs[t], ys[t] = pi - piT, y
    return xs, ys

print('rule         rms(pi)  rms(y)   loss letters')
for name, fp, fy in [('Taylor 1993', 0.5, 0.5), ('hawk', 1.5, 0.0),
                     ('strong', 1.5, 0.5), ('gentle', 0.25, 0.2)]:
    xs, ys = simulate(fp, fy)        # the same shocks for every rule
    loss = np.mean(xs**2) + lam * np.mean(ys**2)
    letters = np.mean(np.abs(xs) > 1)  # years more than 1 point off
    print(f'{name:<12} {np.sqrt(np.mean(xs**2)):7.3f} '
          f'{np.sqrt(np.mean(ys**2)):7.3f} {loss:6.3f} {letters:7.1%}')`,
            output: `rule         rms(pi)  rms(y)   loss letters
Taylor 1993    1.180   0.906  1.804   40.9%
hawk           0.649   1.156  1.089   12.4%
strong         0.676   1.145  1.113   13.1%
gentle         1.634   0.887  3.064   56.5%`,
            explain: [
              "The shocks are drawn once, before any rule is tried, and every call to `simulate` reads the same arrays `e_d` and `e_s`.",
              "rms(π) is the square root of the average squared inflation gap, so the loss is rms(π)² + λ·rms(y)².",
              "Under Taylor 1993 inflation is more than 1 point off target in about 41% of years; under the hawk, about 12%. The hawk accepts a little more output volatility (1.16 against 0.91) for much steadier inflation.",
            ],
          },
          { t: 'check', q: "A classmate simulates each rule with a different random seed and finds that the ‘strong’ rule beats the hawk. Why should you not trust that result yet?", a: "The two rules score within about 2% of each other, which is smaller than the luck of drawing different shock histories. Comparing rules on the same shocks (common random numbers) removes that luck, so any difference left is due to the rules. A longer simulation also helps." },
          { t: 'p', text: "**Milestone 6: search for the best rule.** Now let the computer try every rule on a grid, φ_π from 0.25 to 3 and φ_y from 0 to 0.8, after throwing out the unstable ones with the eigenvalue test. A neat trick makes this fast: simulate all the rules at once, with one entry of a numpy array per rule, so the loop over 2,000 years runs only once." },
          {
            t: 'code',
            title: 'Milestone 6: grid search over rules',
            code: `import numpy as np

a, kappa, rd = 1.0, 0.25, 0.5
rng = np.random.default_rng(1)
T = 2000
e_d = rng.normal(0, 0.8, T)
e_s = rng.normal(0, 0.4, T)

def stable(fp, fy):
    M = np.array([[-a * fy, -a * fp],
                  [-a * kappa * fy, 1 - a * kappa * fp]])
    return np.abs(np.linalg.eigvals(M)).max() < 1

rules = [(p, q) for p in np.arange(0.25, 3.01, 0.25)
         for q in np.arange(0.0, 0.81, 0.1) if stable(p, q)]
fp = np.array([p for p, q in rules])
fy = np.array([q for p, q in rules])

n = len(rules)                      # entry j of each array is rule j
x, y, gap, sx, sy = (np.zeros(n) for k in range(5))
d = 0.0
for t in range(T):
    d = rd * d + e_d[t]
    y = -a * gap + d                # gap = r - r* set last year
    x = x + kappa * y + e_s[t]      # x = inflation gap
    gap = fp * x + fy * y
    sx, sy = sx + x * x, sy + y * y
vx, vy = sx / T, sy / T

print(f'{n} stable rules out of {12 * 9}')
for lam in [0.25, 0.5, 1.0, 2.0]:
    j = int(np.argmin(vx + lam * vy))
    print(f'lambda = {lam:4.2f}: phi_pi = {fp[j]:.2f}, phi_y = {fy[j]:.1f},'
          f' rms(pi) = {np.sqrt(vx[j]):.3f}, rms(y) = {np.sqrt(vy[j]):.3f}')`,
            output: `99 stable rules out of 108
lambda = 0.25: phi_pi = 2.00, phi_y = 0.2, rms(pi) = 0.572, rms(y) = 1.216
lambda = 0.50: phi_pi = 1.50, phi_y = 0.3, rms(pi) = 0.659, rms(y) = 1.092
lambda = 1.00: phi_pi = 1.25, phi_y = 0.3, rms(pi) = 0.721, rms(y) = 1.037
lambda = 2.00: phi_pi = 1.00, phi_y = 0.3, rms(pi) = 0.806, rms(y) = 0.987`,
            explain: [
              "Nine of the 108 grid rules fail the stability test: they react so strongly that conditions (ii) or (iii) break. They are dropped before simulating.",
              "Inside the loop, `fp * x` multiplies entry by entry, so each array entry follows its own rule through the same shocks: 99 simulations for the price of one loop.",
              "With λ = 0.5 the best grid rule is φ_π = 1.5, φ_y = 0.3, with an average loss of about 1.03 against 1.80 for Taylor 1993. The more weight on output (larger λ), the gentler the best response to inflation.",
            ],
          },
          { t: 'chart', chart: { title: 'The policy trade-off: each point is one rule', xlabel: 'rms output gap (points)', ylabel: 'rms inflation gap (points)', series: [
            { kind: 'line', x: [0.869, 0.902, 0.942, 0.987, 1.037, 1.092, 1.153, 1.219, 1.292, 1.372, 1.462, 1.562], y: [1.65, 1.152, 0.934, 0.806, 0.721, 0.659, 0.612, 0.576, 0.548, 0.525, 0.507, 0.493], label: 'φ_y = 0.3, φ_π from 0.25 to 3' },
            { kind: 'line', x: [0.955, 0.984, 1.02, 1.061, 1.107, 1.156, 1.208, 1.263, 1.321, 1.383, 1.448, 1.517], y: [1.617, 1.128, 0.915, 0.791, 0.708, 0.649, 0.605, 0.57, 0.543, 0.521, 0.503, 0.489], label: 'φ_y = 0, φ_π from 0.25 to 3', dashed: true }
          ], marks: [{ x: 0.906, y: 1.18, label: 'Taylor 1993' }, { x: 1.156, y: 0.649, label: 'hawk' }, { x: 1.092, y: 0.659, label: 'best for λ = 0.5' }] } },
          { t: 'p', text: "Moving along a curve from left to right, a stronger response to inflation buys steadier inflation with less steady output. No rule reaches the origin: demand shocks move output before policy can react, and cost-push shocks move inflation at once. Taylor’s 1993 rule sits close to the steep part of the curves, where a little extra output volatility would buy a large fall in inflation volatility. Each λ picks a different point on the curve; a central bank’s choice of rule is really a choice of λ." },
          { t: 'p', text: "**Milestone 7: robustness.** Our winning rule was chosen for κ = 0.25. But in Project 2 the Phillips slope was estimated as α̂ = 0.571 with a standard error of 0.103, so a plausible range for κ = α ÷ 2 is (0.571 ± 0.206) ÷ 2, about 0.18 to 0.39. A rule that is only good for one exact value of κ is a fragile recommendation. So re-run the search under each κ and see how much the chosen rule loses compared with the best rule for that κ." },
          {
            t: 'code',
            title: 'Milestone 7: what if the Phillips slope is wrong?',
            code: `import numpy as np

a, rd, lam = 1.0, 0.5, 0.5
rng = np.random.default_rng(1)
T = 2000
e_d = rng.normal(0, 0.8, T)
e_s = rng.normal(0, 0.4, T)
grid = [(p, q) for p in np.arange(0.25, 3.01, 0.25)
        for q in np.arange(0.0, 0.81, 0.1)]

def losses(kappa, rules):
    """Average loss of each rule if the true Phillips slope is kappa."""
    fp = np.array([p for p, q in rules])
    fy = np.array([q for p, q in rules])
    x, y, gap, sx, sy = (np.zeros(len(rules)) for k in range(5))
    d = 0.0
    for t in range(T):
        d = rd * d + e_d[t]
        y = -a * gap + d
        x = x + kappa * y + e_s[t]
        gap = fp * x + fy * y
        sx, sy = sx + x * x, sy + y * y
    return (sx + lam * sy) / T

def stable(fp, fy, kappa):
    M = np.array([[-a * fy, -a * fp],
                  [-a * kappa * fy, 1 - a * kappa * fp]])
    return np.abs(np.linalg.eigvals(M)).max() < 1

chosen = (1.5, 0.3)                    # best rule when kappa = 0.25
print('kappa   best rule     its loss   chosen rule')
for kappa in [0.18, 0.25, 0.39]:
    rules = [r for r in grid if stable(r[0], r[1], kappa)]
    L = losses(kappa, rules)
    j = int(np.argmin(L))
    Lc = losses(kappa, [chosen])[0]
    print(f'{kappa:5.2f}   ({rules[j][0]:.2f}, {rules[j][1]:.1f})  '
          f'{L[j]:9.3f} {Lc:13.3f} ({100 * (Lc / L[j] - 1):.1f}% worse)')`,
            output: `kappa   best rule     its loss   chosen rule
 0.18   (1.75, 0.3)      1.154         1.155 (0.1% worse)
 0.25   (1.50, 0.3)      1.031         1.031 (0.0% worse)
 0.39   (1.50, 0.2)      0.978         0.995 (1.7% worse)`,
            explain: [
              "`losses` is the grid simulation from Milestone 6 wrapped in a function, so it can be re-run for any κ and any list of rules.",
              "The best rule hardly moves across the plausible range of κ, and the chosen rule (1.5, 0.3) is never more than about 2% worse than the best rule for that κ. That is a **robust** recommendation.",
            ],
          },
          { t: 'p', text: "**Milestone 8: write it up.** A lab is only useful if someone who did not run it can read its findings. State the question, the model and its sources, the results, the recommendation, its robustness and what the model leaves out. Here is a short version." },
          { t: 'example', title: 'A one-page policy note from the lab', question: 'Write the findings of this project as a short note to a monetary policy committee.', steps: [
            "**Question.** Which simple interest-rate rule best keeps inflation near the 2% target without needless swings in output?",
            "**Model.** A small AD-AS model: an IS curve with a one-year lag, an accelerationist Phillips curve with slope 0.25 (based on Project 2), and a Taylor-type rule. Illustrative shocks: persistent demand shocks and cost-push shocks. Loss: squared inflation gap plus 0.5 times squared output gap.",
            "**Results.** Over 2,000 simulated years, Taylor’s 1993 rule (0.5, 0.5) gives an average loss of 1.80 and misses the target by more than a point in 41% of years. The best rule on our grid, φ_π = 1.5 and φ_y = 0.3, gives 1.03: in a typical year inflation is about 0.66 points from target rather than 1.18, at the cost of output volatility of 1.09 points instead of 0.91.",
            "**Recommendation.** Respond to inflation about three times as strongly as the 1993 rule (Bank Rate up about 2.5 points for each point of inflation), with a modest output term. Never let the response to inflation fall to one for one or below: such rules are unstable.",
            "**Robustness and caveats.** For Phillips slopes anywhere from 0.18 to 0.39, the recommended rule stays within 2% of the best rule on the grid. The model ignores the lower bound on Bank Rate, forward-looking expectations and uncertainty about the output gap itself; each could change the answer."
          ], answer: "A good note fits on a page, leads with the answer, gives numbers with their source, and is honest about what the model cannot see." },
          { t: 'note', text: "Pitfalls and limits. (1) **The lower bound**: Bank Rate cannot fall far below zero (UK Bank Rate stayed below 1% from 2009 until 2022), so after a large negative demand shock the rule may ask for a rate the bank cannot set, and losses are bigger than the lab says. (2) **The Lucas critique**: with rational rather than adaptive expectations, a credible hawkish rule would also change how expectations form, as in the New Keynesian model. (3) **Lags and data**: the output gap is not observed and is revised for years. (4) **Model uncertainty**: test rules across models, not just across parameter values." },
          { t: 'check', q: "Using the stability conditions, what is the largest output coefficient φ_y that is stable when φ_π = 2, with a = 1 and κ = 0.25?", a: "Condition (ii): 0.25 × 2 + 2φ_y < 2, so φ_y < 0.75. Condition (iii) gives φ_y < 1, which is weaker, and (i) holds since φ_π > 0. So φ_y must be below 0.75." },
        ],
        practice: [
          { q: "Show that for M = [[−aφ_y, −aφ_π], [−aκφ_y, 1 − aκφ_π]], det M = −aφ_y and 1 − tr M + det M = aκφ_π. Explain why the second fact is the Taylor principle.", a: "det M = (−aφ_y)(1 − aκφ_π) − (−aφ_π)(−aκφ_y) = −aφ_y + a²κφ_πφ_y − a²κφ_πφ_y = −aφ_y. tr M = 1 − aκφ_π − aφ_y, so 1 − tr M + det M = aκφ_π + aφ_y − aφ_y = aκφ_π. Stability needs this to be positive, so φ_π > 0: Bank Rate i = r* + π + φ_π(π − πᵀ) + φ_y·y must rise by 1 + φ_π, more than one for one, when inflation rises. Otherwise the real rate does not rise when inflation rises (it falls if φ_π < 0), so nothing pulls inflation back." },
          { q: "A demand shock d₁ = 1 hits in year 1 (and dies out at once), with the economy at target before it. Under Taylor’s 1993 rule (a = 1, κ = 0.25, φ_π = φ_y = 0.5), find y, the inflation gap x and Bank Rate in years 1 and 2.", a: "Year 1: rates were neutral, so y₁ = 1, x₁ = 0.25 × 1 = 0.25, and r₁ − r* = 0.5 × 0.25 + 0.5 × 1 = 0.625, so r₁ = 2.625 and Bank Rate = r₁ + π₁ = 2.625 + 2.25 = 4.875%. Year 2: y₂ = −0.625, x₂ = 0.25 − 0.15625 = 0.09375, r₂ − r* = 0.5 × 0.09375 + 0.5 × (−0.625) = −0.265625, so r₂ ≈ 1.734 and Bank Rate ≈ 1.734 + 2.094 = 3.83%." },
          { q: "For a hawkish rule with φ_y = 0 and general φ_π, a 1-point cost-push shock gives xₜ = ρᵗ⁻¹ and yₜ = −aφ_π·ρᵗ⁻² (t ≥ 2), with ρ = 1 − aκφ_π. Show that the total loss is (1 + λa²φ_π²) ÷ (1 − ρ²), and evaluate it for φ_π = 1.5 and φ_π = 2.5 with a = 1, κ = 0.25 and λ = 0.5.", a: "Σxₜ² = 1 + ρ² + ρ⁴ + … = 1 ÷ (1 − ρ²) and Σyₜ² = a²φ_π²(1 + ρ² + …) = a²φ_π² ÷ (1 − ρ²), so the loss is (1 + λa²φ_π²) ÷ (1 − ρ²). For φ_π = 1.5: ρ = 0.625, loss = (1 + 1.125) ÷ 0.609375 ≈ 3.487. For φ_π = 2.5: ρ = 0.375, loss = (1 + 3.125) ÷ 0.859375 = 4.8. Reacting too hard to a supply shock costs more output than the faster disinflation is worth." },
          { q: "Why can no rule in the lab make both the inflation gap and the output gap zero every year? Which shocks would a rule have to see in advance to do better?", a: "The rate set this year only affects output next year, so this year’s demand shock moves output (and, through the Phillips curve, inflation) before policy can respond; and a cost-push shock raises inflation at once. To do better the bank would need to know next year’s shocks in advance. Persistent demand shocks are partly predictable, which is why reacting a little to the output gap (which carries news about next year’s demand) helps." }
        ],
        exercises: [
          {
            task: "Check the stability of the rule φ_π = 1.0, φ_y = 0.5 with a = 1 and κ = 0.25. Build M, find its eigenvalues with `np.linalg.eigvals`, sort them, and print them with the verdict and the half-life ln 0.5 ÷ ln λ of the larger one as `eigenvalues -0.593, 0.843: stable, half-life 4.06 years`.",
            starter: `import math
import numpy as np

a, kappa, fp, fy = 1.0, 0.25, 1.0, 0.5
M = np.array([[0.0, 0.0],
              [0.0, 0.0]])        # fill in the transition matrix
ev = sorted(float(v.real) for v in np.linalg.eigvals(M))
verdict = 'stable'                # decide from the eigenvalues
half = 0.0                        # half-life of the larger eigenvalue
print(f'eigenvalues {ev[0]:.3f}, {ev[1]:.3f}: {verdict}, '
      f'half-life {half:.2f} years')`,
            hint: "M = [[−a·φ_y, −a·φ_π], [−a·κ·φ_y, 1 − a·κ·φ_π]]. The rule is stable if `max(abs(v) for v in ev) < 1`, and the half-life is `math.log(0.5) / math.log(ev[1])`.",
            solution: `import math
import numpy as np

a, kappa, fp, fy = 1.0, 0.25, 1.0, 0.5
M = np.array([[-a * fy, -a * fp],
              [-a * kappa * fy, 1 - a * kappa * fp]])
ev = sorted(float(v.real) for v in np.linalg.eigvals(M))
verdict = 'stable' if max(abs(v) for v in ev) < 1 else 'unstable'
half = math.log(0.5) / math.log(ev[1])
print(f'eigenvalues {ev[0]:.3f}, {ev[1]:.3f}: {verdict}, '
      f'half-life {half:.2f} years')`,
            output: `eigenvalues -0.593, 0.843: stable, half-life 4.06 years`,
          },
          {
            task: "A central bank that cares as much about output as about inflation has λ = 1. Complete `irf_loss` (40 years, the lesson’s timing) and print the total loss after a 1-point demand shock and after a 1-point cost-push shock for Taylor 1993 (0.5, 0.5) and for the hawk (1.5, 0), as two lines: `Taylor 1993: demand 1.714, supply 6.849` and `hawk: demand 1.333, supply 5.333`.",
            starter: `a, kappa, rstar, piT, lam = 1.0, 0.25, 2.0, 2.0, 1.0

def irf_loss(fp, fy, shock, years=40):
    y, pi, r, loss = 0.0, piT, rstar, 0.0
    for t in range(1, years + 1):
        d = 1.0 if (shock == 'demand' and t == 1) else 0.0
        s = 1.0 if (shock == 'supply' and t == 1) else 0.0
        # update y, pi and r here, then add this year's loss
    return loss

for name, fp, fy in [('Taylor 1993', 0.5, 0.5), ('hawk', 1.5, 0.0)]:
    ld, ls = irf_loss(fp, fy, 'demand'), irf_loss(fp, fy, 'supply')
    print(f'{name}: demand {ld:.3f}, supply {ls:.3f}')`,
            hint: "Each year: `y = -a * (r - rstar) + d`, then `pi = pi + kappa * y + s`, then `r = rstar + fp * (pi - piT) + fy * y`, then `loss += (pi - piT)**2 + lam * y**2`.",
            solution: `a, kappa, rstar, piT, lam = 1.0, 0.25, 2.0, 2.0, 1.0

def irf_loss(fp, fy, shock, years=40):
    y, pi, r, loss = 0.0, piT, rstar, 0.0
    for t in range(1, years + 1):
        d = 1.0 if (shock == 'demand' and t == 1) else 0.0
        s = 1.0 if (shock == 'supply' and t == 1) else 0.0
        y = -a * (r - rstar) + d
        pi = pi + kappa * y + s
        r = rstar + fp * (pi - piT) + fy * y
        loss += (pi - piT)**2 + lam * y**2
    return loss

for name, fp, fy in [('Taylor 1993', 0.5, 0.5), ('hawk', 1.5, 0.0)]:
    ld, ls = irf_loss(fp, fy, 'demand'), irf_loss(fp, fy, 'supply')
    print(f'{name}: demand {ld:.3f}, supply {ls:.3f}')`,
            output: `Taylor 1993: demand 1.714, supply 6.849
hawk: demand 1.333, supply 5.333`,
          },
          {
            task: "Find the best pure inflation rule (φ_y = 0) for λ = 1. The starter simulates 2,000 years of the lab’s shocks for one rule. Try φ_π = 0.25, 0.5, …, 3.0 (use `np.arange(0.25, 3.01, 0.25)`), keep the rule with the smallest average loss, and print `best phi_pi = 1.25, loss = 1.727`.",
            starter: `import numpy as np

a, kappa, rstar, piT, rd, lam = 1.0, 0.25, 2.0, 2.0, 0.5, 1.0
rng = np.random.default_rng(1)
T = 2000
e_d = rng.normal(0, 0.8, T)
e_s = rng.normal(0, 0.4, T)

def avg_loss(fp, fy):
    y = d = total = 0.0
    pi, r = piT, rstar
    for t in range(T):
        d = rd * d + e_d[t]
        y = -a * (r - rstar) + d
        pi = pi + kappa * y + e_s[t]
        r = rstar + fp * (pi - piT) + fy * y
        total += (pi - piT)**2 + lam * y**2
    return total / T

best_fp, best_loss = 0.0, avg_loss(0.5, 0.5)
# try every phi_pi on the grid with phi_y = 0 here
print(f'best phi_pi = {best_fp:.2f}, loss = {best_loss:.3f}')`,
            hint: "Start with `best_loss = float('inf')`. In a loop over `np.arange(0.25, 3.01, 0.25)`, compute `L = avg_loss(fp, 0.0)` and keep `fp` and `L` whenever `L < best_loss`.",
            solution: `import numpy as np

a, kappa, rstar, piT, rd, lam = 1.0, 0.25, 2.0, 2.0, 0.5, 1.0
rng = np.random.default_rng(1)
T = 2000
e_d = rng.normal(0, 0.8, T)
e_s = rng.normal(0, 0.4, T)

def avg_loss(fp, fy):
    y = d = total = 0.0
    pi, r = piT, rstar
    for t in range(T):
        d = rd * d + e_d[t]
        y = -a * (r - rstar) + d
        pi = pi + kappa * y + e_s[t]
        r = rstar + fp * (pi - piT) + fy * y
        total += (pi - piT)**2 + lam * y**2
    return total / T

best_fp, best_loss = 0.0, float('inf')
for fp in np.arange(0.25, 3.01, 0.25):
    L = avg_loss(fp, 0.0)
    if L < best_loss:
        best_fp, best_loss = fp, L
print(f'best phi_pi = {best_fp:.2f}, loss = {best_loss:.3f}')`,
            output: `best phi_pi = 1.25, loss = 1.727`,
          },
        ],
      },
    ],
  },
];
