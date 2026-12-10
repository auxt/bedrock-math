import type { ClassUnit } from './types';

// Economic models: policy in IS-LM, from IS-LM to AD-AS.
// All numbers in the examples are illustrative unless a source is named.
export const ECON_3: ClassUnit[] = [
  {
    id: 'econ-policy',
    title: 'Policy in IS-LM',
    summary: 'Use the IS-LM model to analyse fiscal and monetary policy, from crowding out and the liquidity trap to the policy mix, and derive every multiplier in general form with the Jacobian and the implicit function theorem.',
    lessons: [
      {
        id: 'econ-fiscal-policy',
        title: 'Fiscal policy and crowding out',
        summary: 'Work out what a change in government spending or taxes does to income and the interest rate in IS-LM, measure crowding out, and explain how the slopes of IS and LM set the size of the multiplier.',
        blocks: [
          {
            t: 'p',
            text: "In **IS-LM as a linear system** (econ-is-lm-equilibrium) you wrote the goods market and the money market as two equations in two unknowns, national income Y and the interest rate r, and solved them with Cramer's rule. That was the engine. Now we drive it. The first question governments ask of any macro model is: if we spend more, how much extra income do we get? The Keynesian cross (econ-keynesian-cross and econ-fiscal-multipliers) gave a clean answer, the multiplier 1/(1 − c). IS-LM gives a smaller answer, and this lesson explains exactly why, by how much, and what decides the size.",
          },
          {
            t: 'p',
            text: 'Throughout this unit we use one **baseline economy**. The numbers are illustrative, chosen to be roughly UK-sized and easy to work with by hand. Income Y and spending are in £ billion per year, the interest rate r is in per cent per year, and the price level P is an index equal to 1 for now.',
          },
          {
            t: 'box',
            kind: 'model',
            title: 'The baseline IS-LM economy (illustrative)',
            text: [
              'Goods market: `Y = C + I + G`, with `C = c₀ + c(Y − T)` and `I = i₀ − b·r`.',
              'Numbers: c₀ = 150, c = 0.75, T = 400, i₀ = 350, b = 25, G = 400.',
              'Money market: `M/P = k·Y − h·r`, with k = 0.5, h = 50, M = 800 and P = 1.',
              'Collect the autonomous spending into one number: `A = c₀ − cT + i₀ + G = 150 − 300 + 350 + 400 = 600`.',
              'IS: `(1 − c)Y + b·r = A`.  LM: `k·Y − h·r = M/P`.',
            ],
          },
          {
            t: 'p',
            text: 'In matrix form the two equations are one statement, with the coefficient matrix on the left and the column of exogenous values on the right. Here it is in symbols, and then as an augmented matrix with our numbers.',
          },
          { t: 'matrix', label: 'coefficient matrix =', rows: [['1 − c', 'b'], ['k', '−h']] },
          {
            t: 'matrix',
            label: 'augmented matrix =',
            rows: [['0.25', '25', '600'], ['0.5', '−50', '800']],
            aug: 2,
          },
          {
            t: 'p',
            text: "The determinant is `(1 − c)(−h) − b·k = −[(1 − c)h + bk]`. Call the bracket **D**; it is positive because every parameter is positive, so the determinant is never zero and the model always has exactly one equilibrium. Here D = 0.25 × 50 + 25 × 0.5 = 12.5 + 12.5 = 25. Cramer's rule gives `Y* = (h·A + b·M/P)/D = (30 000 + 20 000)/25 = 2000` and `r* = (k·A − (1 − c)·M/P)/D = (300 − 200)/25 = 4`. As a check, C = 150 + 0.75 × 1600 = 1350 and I = 350 − 25 × 4 = 250, so C + I + G = 1350 + 250 + 400 = 2000. Call this point **E**.",
          },
          {
            t: 'p',
            text: 'Now let the government raise G by £20 billion a year. Follow the story in three steps. **Step 1, the goods market alone.** At the old interest rate, the Keynesian cross applies: extra spending becomes extra income, part of which is spent again, and so on, so income would rise by 20 × 1/(1 − 0.75) = £80 billion. **Step 2, the money market reacts.** More income means more transactions, so people want to hold more money: money demand rises by k × ΔY. But the stock of real money M/P has not changed. The only way the money market can clear is for the interest rate to rise, which makes holding money less attractive. **Step 3, investment falls.** A higher r makes borrowing for new machines and buildings dearer, so I falls, and through the multiplier that pulls income back down. The economy settles where both markets clear at once.',
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Fiscal policy in IS-LM',
            text: [
              "A change ΔG adds ΔG to the right-hand side of IS and nothing to LM. By Cramer's rule, with `D = (1 − c)h + bk`:",
              '`ΔY = (h/D)·ΔG`  and  `Δr = (k/D)·ΔG`.',
              'Dividing top and bottom by h gives the form that is easiest to read: `ΔY/ΔG = 1 / [(1 − c) + bk/h]`.',
              'The extra term bk/h in the denominator is the **crowding-out term**. Without it you would have the Keynesian cross multiplier 1/(1 − c).',
            ],
          },
          {
            t: 'p',
            text: "Why Cramer's rule gives these formulas: the change in the solution solves the same system with the change in the right-hand side, because the system is linear. So [ΔY, Δr] solves the coefficient system with right-hand side [ΔG, 0]. Replace the first column by [ΔG, 0] to get ΔY = (ΔG·(−h) − b·0)/(−D) = hΔG/D, and the second column to get Δr = ((1 − c)·0 − k·ΔG)/(−D) = kΔG/D.",
          },
          {
            t: 'example',
            title: 'A £20 billion fiscal expansion',
            question: 'In the baseline economy G rises from 400 to 420. Find the new equilibrium, and split the rise in income into its parts C, I and G.',
            steps: [
              'The right-hand side changes by [ΔG, Δ(M/P)] = [20, 0]. D = 25 as before.',
              'ΔY = h·ΔG/D = 50 × 20/25 = 40. So Y rises from 2000 to 2040.',
              'Δr = k·ΔG/D = 0.5 × 20/25 = 0.4. So r rises from 4% to 4.4%.',
              'Consumption: ΔC = c·ΔY = 0.75 × 40 = 30 (taxes are unchanged, so disposable income rises by the full 40).',
              'Investment: ΔI = −b·Δr = −25 × 0.4 = −10. This is the crowding out.',
              'Check the goods market: ΔC + ΔI + ΔG = 30 − 10 + 20 = 40 = ΔY. Check the money market: money demand changes by k·ΔY − h·Δr = 20 − 20 = 0, as it must with M/P fixed.',
            ],
            answer: 'The new equilibrium E′ is Y = 2040, r = 4.4. The multiplier is 40/20 = 2, half the Keynesian cross value of 4, because £10 billion of investment was crowded out.',
          },
          {
            t: 'chart',
            chart: {
              title: 'A fiscal expansion shifts IS to the right',
              xlabel: 'income Y (£ billion)',
              ylabel: 'interest rate r (%)',
              series: [
                { kind: 'line', x: [1900, 2140], y: [5, 2.6], label: 'IS (G = 400)' },
                { kind: 'line', x: [1900, 2140], y: [5.8, 3.4], label: 'IS′ (G = 420)', dashed: true },
                { kind: 'line', x: [1900, 2140], y: [3, 5.4], label: 'LM' },
              ],
              marks: [
                { x: 2000, y: 4, label: 'E' },
                { x: 2040, y: 4.4, label: 'E′' },
                { x: 2080, y: 4, label: 'K: fixed-r outcome' },
              ],
            },
          },
          {
            t: 'p',
            text: 'The chart shows the whole argument. IS shifts right by ΔG/(1 − c) = 80 at every interest rate: that horizontal distance from E to K is the Keynesian cross answer. But K is not on the LM curve, so it is not an equilibrium. The economy slides up the LM curve to E′, where only half of the shift survives.',
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Crowding out',
            text: [
              '**Crowding out** is the fall in interest-sensitive private spending (here investment) caused by the rise in the interest rate that a fiscal expansion brings about.',
              'Measured in income, crowding out is the gap between the fixed-r outcome and the IS-LM outcome: here 80 − 40 = 40, which is exactly the Keynesian multiplier 4 times the £10 billion fall in investment.',
              '**Full crowding out** means ΔY = 0: investment falls by as much as G rises. **No crowding out** means ΔY = ΔG/(1 − c).',
            ],
          },
          {
            t: 'code',
            title: 'Solve before and after with numpy',
            code: `import numpy as np

c0, c, T, i0, b = 150, 0.75, 400, 350, 25
k, h, M, P = 0.5, 50, 800, 1.0

def solve(G):
    A = c0 - c * T + i0 + G            # autonomous spending
    coef = np.array([[1 - c, b], [k, -h]])
    rhs = np.array([A, M / P])
    assert abs(np.linalg.det(coef)) > 1e-12, 'no unique solution'
    Y, r = np.linalg.solve(coef, rhs)
    return float(Y), float(r)

Y0, r0 = solve(400)
Y1, r1 = solve(420)
print(f'Before: Y = {Y0:.1f}, r = {r0:.2f}')
print(f'After:  Y = {Y1:.1f}, r = {r1:.2f}')
print(f'dY/dG = {(Y1 - Y0) / 20:.2f}, dr/dG = {(r1 - r0) / 20:.3f}')
print(f'Formula h/D = {h / ((1 - c) * h + b * k):.2f}')
print(f'Keynesian cross 1/(1 - c) = {1 / (1 - c):.2f}')`,
            output: `Before: Y = 2000.0, r = 4.00
After:  Y = 2040.0, r = 4.40
dY/dG = 2.00, dr/dG = 0.020
Formula h/D = 2.00
Keynesian cross 1/(1 - c) = 4.00`,
            explain: [
              '`solve` builds the IS-LM system `[[1 − c, b], [k, −h]]·[Y, r] = [A, M/P]` and hands it to `np.linalg.solve`, exactly as in econ-is-lm-equilibrium. The determinant test comes first because browser numpy does not always complain about a singular matrix.',
              'Solving twice and dividing the change by ΔG = 20 is the most direct way to measure a multiplier. Because the model is linear, the answer does not depend on the size of ΔG.',
              'The measured multiplier 2.00 matches the formula h/D, and is half the Keynesian cross value 4.00.',
            ],
          },
          {
            t: 'p',
            text: '**How the slopes decide the multiplier.** Solve IS for r: r = (A − (1 − c)Y)/b, so IS slopes down with slope −(1 − c)/b. Solve LM for r: r = (kY − M/P)/h, so LM slopes up with slope k/h. Write s_IS = (1 − c)/b for the steepness of IS and s_LM = k/h for the slope of LM. A little algebra turns the multiplier into a statement about these two slopes:',
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'The two-slopes rule',
            text: [
              '`ΔY = [ΔG/(1 − c)] × s_IS/(s_IS + s_LM)`.',
              'The first factor is the horizontal shift of IS. The second is the **fraction of that shift that survives**, a number between 0 and 1.',
              'Flat LM (s_LM small) or steep IS (s_IS large): the fraction is near 1, little crowding out. Steep LM or flat IS: the fraction is near 0, heavy crowding out.',
            ],
          },
          {
            t: 'p',
            text: 'To prove it, multiply out: [1/(1 − c)] × [(1 − c)/b] / [(1 − c)/b + k/h] = (1/b) / [((1 − c)h + bk)/(bh)] = h/D. In the baseline s_IS = 0.25/25 = 0.01 and s_LM = 0.5/50 = 0.01, so exactly half the shift survives.',
          },
          {
            t: 'p',
            text: 'Now read off the economics. **A flat LM curve** (h large) means money demand is very sensitive to the interest rate. A tiny rise in r frees up plenty of money for the extra transactions, so r hardly rises and little investment is crowded out. **A steep LM curve** (h small) means people need a big rise in r before they will economise on money, so crowding out is severe; with a vertical LM (h = 0) income cannot change at all, because M/P = kY pins Y down. **A steep IS curve** (b small) means investment barely reacts to r, so whatever happens to r, little investment is lost.',
          },
          {
            t: 'example',
            title: 'Three economies, three multipliers',
            question: 'Keep c = 0.75, b = 25 and k = 0.5, but compare an economy with a steep LM curve (h = 10), the baseline (h = 50) and an economy with a flat LM curve (h = 250). Find dY/dG and the fraction of the IS shift that survives in each.',
            steps: [
              'h = 10: D = 0.25 × 10 + 25 × 0.5 = 2.5 + 12.5 = 15, so dY/dG = 10/15 ≈ 0.667.',
              'h = 50: D = 12.5 + 12.5 = 25, so dY/dG = 50/25 = 2.',
              'h = 250: D = 62.5 + 12.5 = 75, so dY/dG = 250/75 ≈ 3.333.',
              'Divide each by the Keynesian value 4 to get the surviving fraction: 1/6, 1/2 and 5/6.',
              'Check one with the slopes rule: for h = 10, s_LM = 0.5/10 = 0.05 and s_IS = 0.01, so the fraction is 0.01/0.06 = 1/6. It agrees.',
            ],
            answer: 'dY/dG ≈ 0.667, 2 and 3.333. The same £20 billion of spending raises income by about £13, £40 or £67 billion depending only on how sensitive money demand is to the interest rate.',
          },
          {
            t: 'code',
            title: 'Crowding out from scratch with Cramer',
            code: `c, b, k = 0.75, 25, 0.5

def cramer2(a11, a12, a21, a22, e1, e2):
    det = a11 * a22 - a12 * a21
    x = (e1 * a22 - a12 * e2) / det
    y = (a11 * e2 - e1 * a21) / det
    return x, y

dG = 20
print('   h     dY     dr     dC     dI   Y lost')
for h in [10, 50, 250]:
    dY, dr = cramer2(1 - c, b, k, -h, dG, 0)
    dC, dI = c * dY, -b * dr
    lost = dG / (1 - c) - dY            # fixed-r answer minus IS-LM
    print(f'{h:4d} {dY:6.1f} {dr:6.2f} {dC:6.1f} {dI:6.1f} {lost:8.1f}')`,
            output: `   h     dY     dr     dC     dI   Y lost
  10   13.3   0.67   10.0  -16.7     66.7
  50   40.0   0.40   30.0  -10.0     40.0
 250   66.7   0.13   50.0   -3.3     13.3`,
            explain: [
              "`cramer2` is Cramer's rule for a 2×2 system written out by hand: each unknown is a determinant with one column replaced by the right-hand side, divided by the determinant of the coefficient matrix.",
              'The right-hand side of the change system is [ΔG, 0]: the shock moves IS and leaves LM alone.',
              'In every row ΔC + ΔI + ΔG = ΔY, and the last column is 4 × (−ΔI): the income lost to crowding out is the Keynesian multiplier applied to the investment that disappears.',
            ],
          },
          {
            t: 'code',
            title: 'The multiplier as LM gets flatter',
            code: `from bedrock import plot, show

c, b, k = 0.75, 25, 0.5

def fiscal_multiplier(h):
    return h / ((1 - c) * h + b * k)

hs = [2 * i for i in range(151)]           # h from 0 to 300
plot(hs, [fiscal_multiplier(h) for h in hs], label='IS-LM dY/dG')
plot([0, 300], [1 / (1 - c)] * 2, label='Keynesian cross 1/(1 - c)')
show(title='Crowding out shrinks as LM flattens',
     xlabel='interest sensitivity of money demand h',
     ylabel='fiscal multiplier')

for h in [0, 10, 50, 250, 1000]:
    print(f'h = {h:4d}: dY/dG = {fiscal_multiplier(h):.3f}')`,
            output: `h =    0: dY/dG = 0.000
h =   10: dY/dG = 0.667
h =   50: dY/dG = 2.000
h =  250: dY/dG = 3.333
h = 1000: dY/dG = 3.810`,
            explain: [
              'The curve starts at 0 when h = 0 (vertical LM, full crowding out) and rises towards the flat ceiling line 1/(1 − c) = 4 as h grows (flat LM, no crowding out).',
              'Even at h = 1000 the multiplier is only 3.810: the ceiling is approached but never reached, because bk/h is never exactly zero.',
              'Try changing b to 5 or 100 and rerun: a smaller b lifts the whole curve towards 4, because investment then barely responds to the interest rate.',
            ],
          },
          {
            t: 'check',
            q: 'Suppose money demand does not depend on the interest rate at all (h = 0), with the other baseline slopes unchanged. What happens to Y, r and I when G rises by £20 billion?',
            a: 'With h = 0 the multiplier h/D is 0, so Y does not change: LM then reads M/P = kY, and with M/P fixed, Y is fixed. The goods market must still balance, so from IS, b·Δr = ΔG, giving Δr = 20/25 = 0.8 percentage points, and ΔI = −25 × 0.8 = −20. Investment falls by exactly the rise in G: **full crowding out**.',
          },
          {
            t: 'p',
            text: '**Taxes and the balanced budget.** A tax change enters IS through consumption: ΔA = −c·ΔT. So `ΔY/ΔT = −c·h/D`, which is −0.75 × 50/25 = −1.5 in the baseline. A tax cut of £20 billion raises income by £30 billion, less than the £40 billion from the same rise in G, because a quarter of the tax cut is saved before it is ever spent. If G and T rise together (a **balanced-budget** expansion), ΔA = ΔG − cΔG = (1 − c)ΔG and `ΔY/ΔG = (1 − c)h/D = 0.5`. In the Keynesian cross the balanced-budget multiplier was exactly 1; in IS-LM it is smaller, because the rise in income pushes up the interest rate.',
          },
          {
            t: 'note',
            text: 'Crowding out in IS-LM works through the **interest rate**: a rise in income raises money demand, the fixed money stock forces r up, and r cuts investment. Its size is set by the slopes: ΔY/ΔG = 1/[(1 − c) + bk/h].',
          },
          {
            t: 'p',
            text: '**Pitfalls.** (1) Crowding out is rarely one for one; full crowding out needs a vertical LM curve, an extreme case. (2) The result assumes the central bank holds M fixed. If instead it holds r fixed, by adding money as income rises, there is no crowding out and the full multiplier returns. That choice is the subject of the next lesson, econ-monetary-policy. (3) Prices are fixed here. Once the price level can rise (econ-aggregate-demand and econ-aggregate-supply), a fiscal expansion is fully crowded out in the long run. (4) In an open economy, a higher interest rate also attracts capital and strengthens the pound, so net exports are crowded out too (econ-mundell-fleming).',
          },
        ],
        practice: [
          {
            q: 'An economy has c = 0.8, b = 40, k = 0.25 and h = 100. (a) Find dY/dG and dr/dG. (b) G rises by £15 billion: by how much do Y, r and I change? (c) How much income is lost to crowding out?',
            a: '(a) D = (1 − c)h + bk = 0.2 × 100 + 40 × 0.25 = 20 + 10 = 30. dY/dG = h/D = 100/30 ≈ 3.333 and dr/dG = k/D = 0.25/30 ≈ 0.00833. (b) ΔY = 3.333 × 15 = 50, Δr = 0.00833 × 15 = 0.125 percentage points, ΔI = −b·Δr = −40 × 0.125 = −5. (c) At a fixed interest rate income would rise by 15/(1 − 0.8) = 75, so 75 − 50 = 25 is lost. Check: the Keynesian multiplier 5 times the £5 billion fall in investment is 25.',
          },
          {
            q: 'Show that in IS-LM the balanced-budget multiplier (ΔG = ΔT) equals (1 − c)h/D, and evaluate it for the baseline economy. Why is it less than 1?',
            a: 'With ΔG = ΔT, autonomous spending A = c₀ − cT + i₀ + G changes by ΔA = ΔG − cΔG = (1 − c)ΔG. Since ΔY = (h/D)ΔA, ΔY/ΔG = (1 − c)h/D. In the baseline this is 0.25 × 50/25 = 0.5. In the Keynesian cross it would be (1 − c)/(1 − c) = 1, but in IS-LM the rise in income raises money demand, pushes r up and crowds out some investment, so the multiplier falls below 1.',
          },
          {
            q: 'Using the formula ΔY/ΔG = 1/[(1 − c) + bk/h], find the limit of the fiscal multiplier (a) as h → ∞ and (b) as b → 0. Explain each in words, and say what the LM or IS curve looks like.',
            a: '(a) As h → ∞, bk/h → 0 and the multiplier → 1/(1 − c). LM is flat (horizontal): the interest rate does not rise, so nothing is crowded out. This is the liquidity trap case met in the next lesson. (b) As b → 0, bk/h → 0 again and the multiplier → 1/(1 − c). IS is vertical: investment does not respond to r, so even though r rises, no investment is lost.',
          },
        ],
        exercises: [
          {
            task: 'In the baseline economy (c₀ = 150, c = 0.75, T = 400, i₀ = 350, b = 25, k = 0.5, h = 50, M = 800, P = 1), G rises from 400 to 430. Solve the IS-LM system and print the new equilibrium as `Y = 2060.0, r = 4.60`.',
            starter: `import numpy as np

c0, c, T, i0, b = 150, 0.75, 400, 350, 25
k, h, M, P = 0.5, 50, 800, 1.0
G = 430

A = 0  # autonomous spending: fill this in
coef = np.array([[1.0, 0.0], [0.0, 1.0]])   # replace with the IS-LM matrix
rhs = np.array([A, M / P])
Y, r = np.linalg.solve(coef, rhs)
print(f'Y = {float(Y):.1f}, r = {float(r):.2f}')`,
            hint: 'A = c₀ − cT + i₀ + G. The coefficient matrix has rows [1 − c, b] (IS) and [k, −h] (LM).',
            solution: `import numpy as np

c0, c, T, i0, b = 150, 0.75, 400, 350, 25
k, h, M, P = 0.5, 50, 800, 1.0
G = 430

A = c0 - c * T + i0 + G
coef = np.array([[1 - c, b], [k, -h]])
rhs = np.array([A, M / P])
Y, r = np.linalg.solve(coef, rhs)
print(f'Y = {float(Y):.1f}, r = {float(r):.2f}')`,
            output: `Y = 2060.0, r = 4.60`,
          },
          {
            task: 'Keep c = 0.75, b = 25 and k = 0.5. For h = 20, 50, 100 and 200, compute the fiscal multiplier h/[(1 − c)h + bk] and print one line each in the form `h = 20: dY/dG = 1.143`.',
            starter: `c, b, k = 0.75, 25, 0.5

for h in [20, 50, 100, 200]:
    m = 0.0   # the fiscal multiplier
    print(f'h = {h}: dY/dG = {m:.3f}')`,
            hint: 'D = (1 − c)h + bk, and the multiplier is h/D.',
            solution: `c, b, k = 0.75, 25, 0.5

for h in [20, 50, 100, 200]:
    m = h / ((1 - c) * h + b * k)
    print(f'h = {h}: dY/dG = {m:.3f}')`,
            output: `h = 20: dY/dG = 1.143
h = 50: dY/dG = 2.000
h = 100: dY/dG = 2.667
h = 200: dY/dG = 3.200`,
          },
          {
            task: 'The government wants to raise income by £50 billion in the baseline economy using G alone. Use the multipliers dY/dG = h/D and dr/dG = k/D to find the rise in G needed, the rise in r, and the change in investment, and print them as `dG = 25.0, dr = 0.50, dI = -12.5`.',
            starter: `c, b, k, h = 0.75, 25, 0.5, 50
D = (1 - c) * h + b * k
target = 50

dG = 0.0
dr = 0.0
dI = 0.0
print(f'dG = {dG:.1f}, dr = {dr:.2f}, dI = {dI:.1f}')`,
            hint: 'Divide the target by dY/dG to get ΔG. Then Δr = (k/D)·ΔG and ΔI = −b·Δr.',
            solution: `c, b, k, h = 0.75, 25, 0.5, 50
D = (1 - c) * h + b * k
target = 50

dG = target / (h / D)
dr = k / D * dG
dI = -b * dr
print(f'dG = {dG:.1f}, dr = {dr:.2f}, dI = {dI:.1f}')`,
            output: `dG = 25.0, dr = 0.50, dI = -12.5`,
          },
        ],
      },
      {
        id: 'econ-monetary-policy',
        title: 'Monetary policy, traps and the policy mix',
        summary: 'Trace a change in the money supply through the interest rate to investment and income, recognise the liquidity and investment traps, design a fiscal–monetary policy mix with the multiplier matrix, and choose between targeting money and targeting the interest rate.',
        blocks: [
          {
            t: 'p',
            text: "In the last lesson (econ-fiscal-policy) the government moved the IS curve and the central bank sat still, holding the money supply M fixed. Now the central bank acts. In the UK that is the Bank of England, whose Monetary Policy Committee sets **Bank Rate**, the interest rate it pays on reserves held with it, with the aim of keeping consumer price inflation at the government's 2% target. In IS-LM we start with the older textbook version of that lever, a change in the money supply, and then ask whether a central bank should target money at all or target the interest rate directly.",
          },
          {
            t: 'p',
            text: 'Keep the baseline economy: IS is `0.25Y + 25r = 600` and LM is `0.5Y − 50r = M/P` with M = 800 and P = 1, giving E = (2000, 4). Suppose the Bank adds £20 billion to the money supply, for example by buying government bonds from banks and paying with newly created reserves. Only the LM equation changes.',
          },
          {
            t: 'p',
            text: '**The transmission mechanism, step by step.** Step 1, the money market: at the old income there is now more money than people want to hold. They try to swap it for bonds, bond prices rise and interest rates fall. With Y still at 2000 the new LM curve needs `0.5 × 2000 − 50r = 820`, so r = 3.6: the **liquidity effect** is a fall of ΔM/h = 20/50 = 0.4 points. Step 2, the goods market: cheaper borrowing raises investment, and the multiplier raises income. Step 3, feedback: higher income raises money demand, which pushes r part of the way back up. The economy settles where both markets clear.',
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Monetary policy in IS-LM',
            text: [
              "A change ΔM adds ΔM/P to the right-hand side of LM and nothing to IS. By Cramer's rule, with `D = (1 − c)h + bk`:",
              '`ΔY = (b/D)·ΔM/P`  and  `Δr = −((1 − c)/D)·ΔM/P`.',
              'Dividing by b: `ΔY/Δ(M/P) = 1 / [k + (1 − c)h/b]`.',
              'Money works only through investment: if b = 0 the multiplier is zero, whatever else is true.',
            ],
          },
          {
            t: 'p',
            text: 'To see the Cramer step, the change system has right-hand side [0, ΔM/P]. Replacing the first column: ΔY = (0·(−h) − b·ΔM/P)/(−D) = bΔM/(PD). Replacing the second: Δr = ((1 − c)ΔM/P − k·0)/(−D) = −(1 − c)ΔM/(PD). The determinant −D is the same one as in fiscal policy; only the right-hand side has changed.',
          },
          {
            t: 'example',
            title: 'A £20 billion monetary expansion',
            question: 'In the baseline economy M rises from 800 to 820 (P = 1). Find the new equilibrium and trace the change in investment.',
            steps: [
              'The right-hand side changes by [0, 20]. D = 25.',
              'ΔY = b·ΔM/D = 25 × 20/25 = 20, so Y rises from 2000 to 2020.',
              'Δr = −(1 − c)ΔM/D = −0.25 × 20/25 = −0.2, so r falls from 4% to 3.8%.',
              'The liquidity effect alone was −0.4; half of it has been undone by the rise in money demand as income grew.',
              'ΔI = −b·Δr = −25 × (−0.2) = +5. The goods market multiplier 1/(1 − c) = 4 turns this into ΔY = 4 × 5 = 20, which matches.',
              'Money market check: k·ΔY − h·Δr = 0.5 × 20 − 50 × (−0.2) = 10 + 10 = 20 = ΔM. The extra money is willingly held.',
            ],
            answer: 'E′ = (2020, 3.8). Each £1 billion of extra money raises income by £1 billion here, because dY/dM = b/D = 1.',
          },
          {
            t: 'chart',
            chart: {
              title: 'A monetary expansion shifts LM to the right',
              xlabel: 'income Y (£ billion)',
              ylabel: 'interest rate r (%)',
              series: [
                { kind: 'line', x: [1900, 2140], y: [5, 2.6], label: 'IS' },
                { kind: 'line', x: [1900, 2140], y: [3, 5.4], label: 'LM (M = 800)' },
                { kind: 'line', x: [1900, 2140], y: [2.6, 5], label: 'LM′ (M = 820)', dashed: true },
              ],
              marks: [
                { x: 2000, y: 4, label: 'E' },
                { x: 2000, y: 3.6, label: 'L: liquidity effect' },
                { x: 2020, y: 3.8, label: 'E′' },
              ],
            },
          },
          {
            t: 'code',
            title: 'Transmission in numbers',
            code: `import numpy as np

c, b, k, h = 0.75, 25, 0.5, 50
A, P = 600, 1.0
coef = np.array([[1 - c, b], [k, -h]])
assert abs(np.linalg.det(coef)) > 1e-12

def solve(M):
    Y, r = np.linalg.solve(coef, np.array([A, M / P]))
    return float(Y), float(r)

Y0, r0 = solve(800)
Y1, r1 = solve(820)
r_liq = (k * Y0 - 820 / P) / h        # new LM at the old income
print(f'Start:            Y = {Y0:.1f}, r = {r0:.2f}')
print(f'Liquidity effect: Y = {Y0:.1f}, r = {r_liq:.2f}')
print(f'New equilibrium:  Y = {Y1:.1f}, r = {r1:.2f}')
dI = -b * (r1 - r0)
print(f'dI = {dI:.1f}, dI/(1 - c) = {dI / (1 - c):.1f}')
print(f'dY/dM = {(Y1 - Y0) / 20:.2f} (formula b/D = {b / 25:.2f})')`,
            output: `Start:            Y = 2000.0, r = 4.00
Liquidity effect: Y = 2000.0, r = 3.60
New equilibrium:  Y = 2020.0, r = 3.80
dI = 5.0, dI/(1 - c) = 20.0
dY/dM = 1.00 (formula b/D = 1.00)`,
            explain: [
              'The coefficient matrix is the same for every policy, so it is built once; only the right-hand side [A, M/P] changes.',
              '`r_liq` reads the interest rate off the new LM curve while income is still at its old value: the first, purely financial, step of the transmission.',
              'The last two lines confirm the chain: the £5 billion of extra investment, multiplied by 1/(1 − c) = 4, is exactly the £20 billion rise in income.',
            ],
          },
          {
            t: 'p',
            text: '**What decides the power of money?** Write the monetary multiplier as 1/[k + (1 − c)h/b]. It is large when b is large (investment responds strongly to r) and when h is small (a steep LM curve, so extra money must push r down a long way before people will hold it). There are two classic cases in which money does nothing at all.',
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Liquidity trap and investment trap',
            text: [
              '**Liquidity trap**: money demand becomes extremely sensitive to the interest rate (h → ∞), so LM is flat. Extra money is simply held, r does not fall, and dY/dM → 0. In practice this happens when interest rates reach their **effective lower bound** near zero: nobody lends at a negative rate when they can hold cash at zero.',
              '**Investment trap**: investment stops responding to the interest rate (b → 0), so IS is vertical. Money lowers r, but firms do not invest more, and again dY/dM → 0.',
              'In both cases fiscal policy is at its strongest: from econ-fiscal-policy, ΔY/ΔG = 1/[(1 − c) + bk/h] → 1/(1 − c).',
            ],
          },
          {
            t: 'p',
            text: 'The lower bound is not just theory. The Bank of England cut Bank Rate to 0.5% in March 2009 and kept it there until August 2016, and cut it to 0.1% in March 2020. With little room left to cut, it turned to **quantitative easing**, buying large amounts of bonds to push down longer-term interest rates. Our linear model can show the bound by adding one rule: r cannot fall below 0. Then LM has a kink: flat along r = 0 up to the income where the normal LM curve crosses zero, and the usual upward line after that.',
          },
          {
            t: 'example',
            title: 'Money and spending in a slump',
            question: 'Business confidence collapses: i₀ falls by 200, so A falls from 600 to 400. The central bank has already raised M to 900. With the rule r ≥ 0, find equilibrium income, then the effect of (a) a further rise in M of 100 and (b) a rise in G of 20.',
            steps: [
              'Without the floor: r = (k·A − (1 − c)M)/D = (0.5 × 400 − 0.25 × 900)/25 = (200 − 225)/25 = −1. This breaks the rule, so the floor binds and r = 0.',
              'With r = 0, IS alone fixes income: 0.25Y = 400, so Y = 1600. (Money demand is 0.5 × 1600 = 800 < 900: the extra money is held idle.)',
              '(a) M = 1000: the unconstrained r would be (200 − 250)/25 = −2, still below zero. So r = 0 and Y = 1600 again. ΔY = 0.',
              '(b) G + 20 makes A = 420: the unconstrained r is (210 − 225)/25 = −0.6, still below zero, so r = 0 and Y = 420/0.25 = 1680.',
              'ΔY = 80 for ΔG = 20: the full Keynesian multiplier of 4, because r does not rise and nothing is crowded out.',
            ],
            answer: 'In the trap, more money leaves income at 1600, while £20 billion of government spending raises it to 1680. The two policies swap roles compared with normal times.',
          },
          {
            t: 'chart',
            chart: {
              title: 'In the liquidity trap, more money only lengthens the flat part of LM',
              xlabel: 'income Y (£ billion)',
              ylabel: 'interest rate r (%)',
              series: [
                { kind: 'line', x: [1400, 1700], y: [2, -1], label: 'IS after the slump (A = 400)' },
                { kind: 'line', x: [1400, 1600, 1900], y: [0, 0, 3], label: 'LM, M = 800' },
                { kind: 'line', x: [1400, 1800, 1900], y: [0, 0, 1], label: 'LM′, M = 900', dashed: true },
              ],
              marks: [
                { x: 1600, y: 0, label: 'E: stuck at r = 0' },
              ],
            },
          },
          {
            t: 'code',
            title: 'A floor under the interest rate',
            code: `c, b, k, h, P = 0.75, 25, 0.5, 50, 1.0
D = (1 - c) * h + b * k

def solve(A, M):
    """IS-LM with the rule r >= 0 (Cramer, then the floor)."""
    Y = (h * A + b * M / P) / D
    r = (k * A - (1 - c) * M / P) / D
    if r < 0:                       # floor binds: LM is flat at 0
        r = 0.0
        Y = A / (1 - c)             # IS with r = 0
    return Y, r

for label, A in [('normal times', 600), ('slump', 400)]:
    Y0, r0 = solve(A, 900)
    Ym, rm = solve(A, 1000)
    Yg, rg = solve(A + 20, 900)
    print(f'{label}: Y = {Y0:.0f}, r = {r0:.2f}')
    print(f'  M + 100: dY = {Ym - Y0:5.1f}   G + 20: dY = {Yg - Y0:5.1f}')`,
            output: `normal times: Y = 2100, r = 3.00
  M + 100: dY = 100.0   G + 20: dY =  40.0
slump: Y = 1600, r = 0.00
  M + 100: dY =   0.0   G + 20: dY =  80.0`,
            explain: [
              '`solve` first uses the ordinary Cramer formulas. If they give a negative rate, it imposes r = 0 and solves IS on its own: money demand no longer pins down r, so LM drops out.',
              'In normal times (A = 600, with M = 900 so r starts at 3%) both policies work: £100 billion of money adds £100 billion of income, £20 billion of spending adds £40 billion.',
              'In the slump the money expansion does nothing, and the fiscal multiplier jumps from 2 to the Keynesian value 4.',
            ],
          },
          {
            t: 'p',
            text: '**The policy mix.** The government controls G and the central bank controls M. Together they can steer two targets at once, income Y and the interest rate r. For example, the authorities might want higher income without a higher r, so that the investment that builds future capacity is not squeezed. The two instruments affect the two targets through a **multiplier matrix**: with P = 1, [ΔY, Δr] = (multiplier matrix) × [ΔG, ΔM], where the matrix, in symbols and then for the baseline, is',
          },
          { t: 'matrix', label: 'multiplier matrix =', rows: [['h/D', 'b/D'], ['k/D', '−(1 − c)/D']] },
          { t: 'matrix', label: 'baseline =', rows: [['2', '1'], ['0.02', '−0.01']] },
          {
            t: 'p',
            text: "Its determinant is (2)(−0.01) − (1)(0.02) = −0.04 = −1/D, which is never zero, so any pair of targets can be hit. This is **Tinbergen's rule**: to hit n independent targets you need at least n independent instruments. And there is a short cut. The inverse of the multiplier matrix is the original coefficient matrix [[1 − c, b], [k, −h]], so the policy needed is found by putting the targets straight into the structural equations: `ΔG = (1 − c)ΔY + b·Δr` and `ΔM/P = k·ΔY − h·Δr`.",
          },
          {
            t: 'example',
            title: 'Swapping public spending for investment',
            question: 'The government wants to cut G by £20 billion without reducing income. What change in M does the central bank need, and what happens to r and I?',
            steps: [
              'The targets are ΔY = 0, and ΔG = −20 is given. From the IS equation: ΔG = (1 − c)ΔY + b·Δr, so −20 = 0 + 25·Δr and Δr = −0.8.',
              'From the LM equation: ΔM = k·ΔY − h·Δr = 0 − 50 × (−0.8) = 40.',
              'Investment: ΔI = −b·Δr = −25 × (−0.8) = +20.',
              'Check with the multiplier matrix: ΔY = 2 × (−20) + 1 × 40 = 0 and Δr = 0.02 × (−20) − 0.01 × 40 = −0.8.',
            ],
            answer: 'The central bank adds £40 billion of money, r falls by 0.8 points, and £20 billion of extra private investment exactly replaces the £20 billion cut in public spending: same income, different mix.',
          },
          {
            t: 'code',
            title: 'Solving for the policy mix',
            code: `import numpy as np

c, b, k, h = 0.75, 25, 0.5, 50
D = (1 - c) * h + b * k
mult = np.array([[h / D, b / D], [k / D, -(1 - c) / D]])
print(f'det(multiplier matrix) = {np.linalg.det(mult):.3f}')

def policy(dY, dr):
    """The (dG, dM) that move income by dY and the rate by dr."""
    dG, dM = np.linalg.solve(mult, np.array([dY, dr]))
    return float(dG), float(dM)

for dY, dr in [(40, 0.0), (0, -0.8), (30, -0.5)]:
    dG, dM = policy(dY, dr)
    print(f'dY = {dY:3d}, dr = {dr:4.1f}: dG = {dG:6.1f}, dM = {dM:6.1f}')

coef = np.array([[1 - c, b], [k, -h]])
print('inverse equals coefficients:', np.allclose(np.linalg.inv(mult), coef))`,
            output: `det(multiplier matrix) = -0.040
dY =  40, dr =  0.0: dG =   10.0, dM =   20.0
dY =   0, dr = -0.8: dG =  -20.0, dM =   40.0
dY =  30, dr = -0.5: dG =   -5.0, dM =   40.0
inverse equals coefficients: True`,
            explain: [
              '`mult` holds the four multipliers. Its determinant is −0.040 = −1/D, so it is invertible and `np.linalg.solve` can recover the instruments from the targets.',
              'Raising income by 40 with r unchanged needs ΔG = 10 and ΔM = 20. The central bank **accommodates** the fiscal expansion, and the fiscal multiplier is back to the Keynesian 4.',
              'The final line checks the short cut: the inverse of the multiplier matrix is the IS-LM coefficient matrix, so the structural equations themselves tell you the policy.',
            ],
          },
          {
            t: 'p',
            text: '**Interest-rate targeting or money-supply targeting?** Real central banks face shocks they cannot see in advance. Spending can jump (an IS shock u adds to A), and so can the demand for money (an LM shock v: `M/P = kY − hr + v`, for example when new payment technology changes how much cash people hold). A central bank can fix M and let r move, or fix r and supply whatever money is demanded. With r fixed, LM is horizontal.',
          },
          {
            t: 'box',
            kind: 'rule',
            title: "Poole's rule for choosing the instrument",
            text: [
              'With M fixed: `ΔY = (h·u − b·v)/D`. With r fixed: `ΔY = u/(1 − c)`, and v has no effect on income.',
              'So fixing M dampens IS shocks (multiplier h/D instead of 1/(1 − c)) but lets money-demand shocks through. Fixing r blocks money-demand shocks completely but lets IS shocks through at full strength.',
              'If money-demand shocks dominate, target the interest rate; if spending shocks dominate, target the money supply. (William Poole, 1970.)',
            ],
          },
          {
            t: 'p',
            text: 'Money demand has proved very unstable in practice, as financial innovation changed how people hold money, and this is one reason the Bank of England and other central banks steer an interest rate rather than a quantity of money. That is why later lessons replace the LM curve with an interest-rate rule (econ-monetary-rules and econ-new-keynesian).',
          },
          {
            t: 'code',
            title: "Poole's comparison by simulation",
            code: `import numpy as np

c, b, k, h = 0.75, 25, 0.5, 50
D = (1 - c) * h + b * k
rng = np.random.default_rng(1)

def spread(sd_u, sd_v, n=20000):
    u = rng.normal(0, sd_u, n)        # spending (IS) shocks
    v = rng.normal(0, sd_v, n)        # money demand (LM) shocks
    y_money = (h * u - b * v) / D     # M fixed
    y_rate = u / (1 - c)              # r fixed
    return float(np.std(y_money)), float(np.std(y_rate))

for sd_u, sd_v in [(10, 10), (5, 30)]:
    sm, sr = spread(sd_u, sd_v)
    best = 'money' if sm < sr else 'rate'
    print(f'sd_u = {sd_u:2d}, sd_v = {sd_v:2d}: sd(Y) money target {sm:5.1f},'
          f' rate target {sr:5.1f} -> {best}')`,
            output: `sd_u = 10, sd_v = 10: sd(Y) money target  22.2, rate target  39.8 -> money
sd_u =  5, sd_v = 30: sd(Y) money target  31.7, rate target  20.0 -> rate`,
            explain: [
              "Each shock is drawn from a normal distribution with a fixed seed, so the run is repeatable. The two lines `y_money` and `y_rate` are the two formulas in Poole's rule.",
              'With equal shocks the money target gives a smaller spread of income (about 22 against 40), because it halves the effect of spending shocks.',
              'When money-demand shocks are six times larger, the rate target wins (about 20 against 32). The exact values are √(4σᵤ² + σᵥ²) and 4σᵤ; the simulation gets close to them.',
            ],
          },
          {
            t: 'check',
            q: 'In a liquidity trap, which should the government use, G or M, and why? What does the IS-LM diagram look like?',
            a: 'Use G. In a liquidity trap LM is flat at the lower bound, so extra money does not lower r and dY/dM ≈ 0. A fiscal expansion moves IS along the flat part of LM without raising r, so nothing is crowded out and the multiplier is close to the full 1/(1 − c).',
          },
          {
            t: 'note',
            text: 'Money works through the interest rate and investment: ΔY/Δ(M/P) = b/D. It fails in a liquidity trap (h → ∞) or an investment trap (b → 0). Two instruments can hit two targets (Tinbergen), and the choice between fixing M and fixing r depends on which shocks are larger (Poole).',
          },
          {
            t: 'p',
            text: '**Pitfalls.** (1) Do not confuse a movement along LM with a shift of LM: a rise in income moves the economy along LM; only a change in M/P or in money demand shifts it. (2) With the price level fixed, money looks powerful for ever. Once prices can adjust (econ-aggregate-supply), a rise in M is eventually matched by a rise in P and real balances M/P return to where they were: money is **neutral in the long run**. (3) In an open economy, a lower interest rate also weakens the currency, which adds a second channel through net exports (econ-mundell-fleming).',
          },
        ],
        practice: [
          {
            q: 'An economy has c = 0.8, b = 40, k = 0.25 and h = 100, with P = 1. (a) Find dY/dM and dr/dM. (b) M rises by £15 billion: find ΔY, Δr and ΔI, and check that ΔY = ΔI/(1 − c).',
            a: '(a) D = 0.2 × 100 + 40 × 0.25 = 30. dY/dM = b/D = 40/30 ≈ 1.333 and dr/dM = −(1 − c)/D = −0.2/30 ≈ −0.00667. (b) ΔY = 1.333 × 15 = 20, Δr = −0.00667 × 15 = −0.1 points, ΔI = −40 × (−0.1) = +4. Check: ΔI/(1 − c) = 4/0.2 = 20 = ΔY.',
          },
          {
            q: 'In the baseline economy, the authorities want income £60 billion higher with the interest rate unchanged. Find ΔG and ΔM, and the effective fiscal multiplier.',
            a: 'Use the structural equations with ΔY = 60 and Δr = 0. IS: ΔG = (1 − c)ΔY + b·Δr = 0.25 × 60 = 15. LM: ΔM = k·ΔY − h·Δr = 0.5 × 60 = 30. Income rises by 60 for ΔG = 15, a multiplier of 4 = 1/(1 − c): with the central bank accommodating, nothing is crowded out.',
          },
          {
            q: "Using Poole's rule in the baseline economy (M fixed: ΔY = 2u − v; r fixed: ΔY = 4u), with independent shocks of standard deviations σᵤ and σᵥ, show that the money target gives the smaller spread of income exactly when σᵥ < √12·σᵤ ≈ 3.46σᵤ.",
            a: 'For independent shocks the variance of a sum is the sum of the variances, so under the money target Var(Y) = 4σᵤ² + σᵥ², and under the rate target Var(Y) = 16σᵤ². The money target is better when 4σᵤ² + σᵥ² < 16σᵤ², that is σᵥ² < 12σᵤ², or σᵥ < √12·σᵤ ≈ 3.46σᵤ.',
          },
          {
            q: 'Explain, using the formula ΔY/Δ(M/P) = 1/[k + (1 − c)h/b], why monetary policy is powerless in both a liquidity trap and an investment trap, and why fiscal policy is then at its strongest.',
            a: 'As h → ∞, (1 − c)h/b → ∞ so the monetary multiplier → 0: extra money is held and r does not fall. As b → 0, (1 − c)h/b → ∞ again: r falls but investment does not respond. In both cases the crowding-out term bk/h in the fiscal multiplier 1/[(1 − c) + bk/h] goes to 0, so ΔY/ΔG → 1/(1 − c): either r does not rise, or investment does not care that it rises.',
          },
        ],
        exercises: [
          {
            task: 'In the baseline economy (c = 0.75, b = 25, k = 0.5, h = 50, A = 600, P = 1) the money supply rises from 800 to 830. Use the Cramer formulas Y = (h·A + b·M/P)/D and r = (k·A − (1 − c)·M/P)/D with D = (1 − c)h + bk, and print `Y = 2030.0, r = 3.70`.',
            starter: `c, b, k, h = 0.75, 25, 0.5, 50
A, P, M = 600, 1.0, 830

D = 0.0   # fill in
Y = 0.0
r = 0.0
print(f'Y = {Y:.1f}, r = {r:.2f}')`,
            hint: 'D = 0.25 × 50 + 25 × 0.5 = 25. Then use the two formulas with M/P = 830.',
            solution: `c, b, k, h = 0.75, 25, 0.5, 50
A, P, M = 600, 1.0, 830

D = (1 - c) * h + b * k
Y = (h * A + b * M / P) / D
r = (k * A - (1 - c) * M / P) / D
print(f'Y = {Y:.1f}, r = {r:.2f}')`,
            output: `Y = 2030.0, r = 3.70`,
          },
          {
            task: 'The authorities want income £30 billion higher and the interest rate 0.5 points lower. Using the baseline slopes (c = 0.75, b = 25, k = 0.5, h = 50, P = 1), find the changes in G and M from the structural equations ΔG = (1 − c)ΔY + b·Δr and ΔM = k·ΔY − h·Δr. Print `dG = -5.0, dM = 40.0`.',
            starter: `c, b, k, h = 0.75, 25, 0.5, 50
dY, dr = 30, -0.5

dG = 0.0
dM = 0.0
print(f'dG = {dG:.1f}, dM = {dM:.1f}')`,
            hint: 'Put ΔY = 30 and Δr = −0.5 into the two equations. A negative ΔG is allowed: the central bank does the heavy lifting.',
            solution: `c, b, k, h = 0.75, 25, 0.5, 50
dY, dr = 30, -0.5

dG = (1 - c) * dY + b * dr
dM = k * dY - h * dr
print(f'dG = {dG:.1f}, dM = {dM:.1f}')`,
            output: `dG = -5.0, dM = 40.0`,
          },
          {
            task: "Using Poole's formulas for the baseline (money target: sd(Y) = √(h²σᵤ² + b²σᵥ²)/D; rate target: sd(Y) = σᵤ/(1 − c)), compute both standard deviations for σᵤ = 8 and σᵥ = 20, and print `money: 25.6, rate: 32.0, choose money` (print `choose rate` if the rate target gives the smaller value).",
            starter: `import math

c, b, k, h = 0.75, 25, 0.5, 50
D = (1 - c) * h + b * k
sd_u, sd_v = 8, 20

money = 0.0
rate = 0.0
choice = 'money'
print(f'money: {money:.1f}, rate: {rate:.1f}, choose {choice}')`,
            hint: 'Use `math.sqrt` for the money-target formula. Then compare the two numbers with an `if`.',
            solution: `import math

c, b, k, h = 0.75, 25, 0.5, 50
D = (1 - c) * h + b * k
sd_u, sd_v = 8, 20

money = math.sqrt(h**2 * sd_u**2 + b**2 * sd_v**2) / D
rate = sd_u / (1 - c)
choice = 'money' if money < rate else 'rate'
print(f'money: {money:.1f}, rate: {rate:.1f}, choose {choice}')`,
            output: `money: 25.6, rate: 32.0, choose money`,
          },
        ],
      },
      {
        id: 'econ-comparative-statics',
        title: 'Comparative statics: the general IS-LM model',
        summary: 'Differentiate a general non-linear IS-LM model, use the Jacobian, the implicit function theorem and Cramer’s rule to sign and size every policy effect, and check the results numerically.',
        blocks: [
          {
            t: 'p',
            text: "So far every IS-LM formula has come from straight lines: consumption c₀ + c(Y − T), investment i₀ − b·r, money demand kY − hr. Real behaviour is not linear. Investment may respond more strongly to a cut from 2% to 1% than to a cut from 9% to 8%, and the demand for money may become very sensitive to the interest rate when rates are low. Economists still want to know the signs and sizes of the policy effects, without committing to particular straight lines. The tool that does this is **comparative statics**: differentiate the equilibrium conditions, and solve the resulting linear system. It is the same Cramer's rule as before, applied to derivatives.",
          },
          {
            t: 'box',
            kind: 'model',
            title: 'General IS-LM',
            text: [
              'IS: `Y = C(Y − T) + I(r) + G`, with 0 < C′ < 1 (the marginal propensity to consume) and I′(r) < 0.',
              'LM: `L(Y, r) = M/P`, with L_Y = ∂L/∂Y > 0 and L_r = ∂L/∂r < 0.',
              'Write both as equations equal to zero: `F¹(Y, r; G, T) = Y − C(Y − T) − I(r) − G = 0` and `F²(Y, r; M, P) = L(Y, r) − M/P = 0`.',
              'Y and r are **endogenous** (solved for). G, T, M and P are **exogenous parameters** (given from outside).',
            ],
          },
          {
            t: 'p',
            text: '**Step 1: total differentials.** Take the total differential of each equation (calc-gradient-chain; for the idea of a partial derivative see the Learn topic Partial derivatives). Every variable that can move gets a term: its partial derivative times its change. For IS, d of Y is dY; d of C(Y − T) is C′·(dY − dT) by the chain rule; d of I(r) is I′·dr. For LM, dL = L_Y·dY + L_r·dr and d(M/P) = dM/P − (M/P²)dP. Moving the parameter changes to the right:',
          },
          {
            t: 'box',
            kind: 'method',
            title: 'The comparative statics system',
            text: [
              '`(1 − C′)·dY − I′·dr = dG − C′·dT`',
              '`L_Y·dY + L_r·dr = dM/P − (M/P²)·dP`',
              'In matrix form `J·[dY, dr] = [dG − C′dT, dM/P − (M/P²)dP]`, where J is the **Jacobian** of (F¹, F²) with respect to (Y, r): `J = [[1 − C′, −I′], [L_Y, L_r]]`.',
              "Solve with Cramer's rule for the effect of one parameter at a time, holding the others fixed.",
            ],
          },
          { t: 'matrix', label: 'J =', rows: [['∂F¹/∂Y', '∂F¹/∂r'], ['∂F²/∂Y', '∂F²/∂r']] },
          { t: 'matrix', label: 'J =', rows: [['1 − C′', '−I′'], ['L_Y', 'L_r']] },
          {
            t: 'p',
            text: '**Step 2: the sign of the determinant.** det J = (1 − C′)L_r − (−I′)L_Y = (1 − C′)L_r + I′·L_Y. The first term is positive times negative; the second is negative times positive. Both are negative, so **det J < 0** for every model that satisfies the sign assumptions. That single fact is what makes the comparative statics determinate.',
          },
          {
            t: 'p',
            text: "**Step 3: Cramer's rule.** For a change in G alone, the right-hand side is [1, 0] per unit of dG. Replace the first column of J by it: `dY/dG = det[[1, −I′], [0, L_r]]/det J = L_r/det J`, negative over negative, so **positive**. Replace the second column: `dr/dG = det[[1 − C′, 1], [L_Y, 0]]/det J = −L_Y/det J`, also **positive**. For a change in M alone the right-hand side is [0, 1/P], and `dY/dM = (I′/P)/det J > 0`, `dr/dM = ((1 − C′)/P)/det J < 0`. We know the direction of every effect without knowing a single number.",
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The implicit function theorem (two equations)',
            text: [
              'Let F(x, θ) = 0 be two equations in two unknowns x = (Y, r), with parameters θ, and F continuously differentiable. If at a solution (x*, θ*) the Jacobian J = ∂F/∂x has **det J ≠ 0**, then near θ* the equations define x as a differentiable function x(θ), and',
              '`∂x/∂θ = −J⁻¹·∂F/∂θ`.',
              'This is the two-equation version of `dy/dx = −Fₓ/F_y` from calc-gradient-chain. It justifies Step 1: the solution really does move smoothly, so its derivatives exist and are what the differentials say.',
            ],
          },
          {
            t: 'p',
            text: 'For G, ∂F/∂G = [−1, 0] (G enters F¹ with a minus sign), so ∂x/∂G = −J⁻¹[−1, 0] = J⁻¹[1, 0], exactly the system we solved. The minus signs always cancel this way; in practice you just move parameter terms to the right-hand side as in Step 1.',
          },
          {
            t: 'p',
            text: '**The linear model is the special case.** Put C′ = c, I′ = −b, L_Y = k, L_r = −h. Then J = [[1 − c, b], [k, −h]], the coefficient matrix from econ-is-lm-equilibrium, det J = −D, and dY/dG = −h/(−D) = h/D, just as in econ-fiscal-policy. In the linear model the Jacobian is the same everywhere, so the multipliers are constants. In a non-linear model the Jacobian is evaluated **at the equilibrium**, so the multipliers depend on where the economy is.',
          },
          {
            t: 'p',
            text: '**A non-linear example.** Keep C = 150 + 0.75(Y − T) with T = 400 and G = 400, but let investment be `I(r) = 500/√r` and money demand `L(Y, r) = 0.8·Y/√r`, with M = 800 and P = 1. Both curve: halving r raises investment by a factor √2, and money demand has an interest elasticity of −0.5. These forms are illustrative; constant-elasticity forms like them are common in applied work. Here the curves can be found in closed form. IS: 0.25Y = 150 − 300 + 400 + 500/√r, so `Y = 1000 + 2000/√r`. LM: 0.8Y/√r = 800, so `Y = 1000√r`. Setting them equal with s = √r gives 1000s = 1000 + 2000/s, so s² − s − 2 = 0, (s − 2)(s + 1) = 0 and s = 2: the equilibrium is again **E = (2000, 4)**.',
          },
          {
            t: 'chart',
            chart: {
              title: 'Curved IS and LM, with their tangent lines at E',
              xlabel: 'income Y (£ billion)',
              ylabel: 'interest rate r (%)',
              series: [
                {
                  kind: 'line',
                  x: [2414, 2380, 2348, 2319, 2291, 2265, 2240, 2217, 2195, 2174, 2155, 2136, 2118, 2101, 2085, 2069, 2054, 2040, 2026, 2013, 2000, 1988, 1976, 1964, 1953, 1943, 1933, 1923, 1913, 1904, 1894, 1886, 1877, 1869, 1861, 1853, 1845, 1838, 1830, 1823, 1816, 1810, 1803, 1797, 1791, 1784, 1778, 1773, 1767, 1761, 1756],
                  y: [2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7],
                  label: 'IS: Y = 1000 + 2000/√r',
                },
                {
                  kind: 'line',
                  x: [1414, 1449, 1483, 1517, 1549, 1581, 1612, 1643, 1673, 1703, 1732, 1761, 1789, 1817, 1844, 1871, 1897, 1924, 1949, 1975, 2000, 2025, 2049, 2074, 2098, 2121, 2145, 2168, 2191, 2214, 2236, 2258, 2280, 2302, 2324, 2345, 2366, 2387, 2408, 2429, 2449, 2470, 2490, 2510, 2530, 2550, 2569, 2588, 2608, 2627, 2646],
                  y: [2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7],
                  label: 'LM: Y = 1000√r',
                },
                { kind: 'line', x: [1750, 2250], y: [6, 2], label: 'IS tangent at E', dashed: true },
                { kind: 'line', x: [1750, 2250], y: [3, 5], label: 'LM tangent at E', dashed: true },
              ],
              marks: [
                { x: 2000, y: 4, label: 'E' },
              ],
            },
          },
          {
            t: 'example',
            title: 'Multipliers of the non-linear model at E',
            question: 'For the non-linear model above, find J at E = (2000, 4), det J, and the four multipliers dY/dG, dr/dG, dY/dM, dr/dM.',
            steps: [
              'Derivatives: C′ = 0.75. I(r) = 500r^(−1/2), so I′(r) = −250r^(−3/2) = −250/8 = −31.25 at r = 4.',
              'L = 0.8Y·r^(−1/2): L_Y = 0.8/√r = 0.8/2 = 0.4, and L_r = −0.4Y·r^(−3/2) = −0.4 × 2000/8 = −100.',
              'J = [[1 − C′, −I′], [L_Y, L_r]] = [[0.25, 31.25], [0.4, −100]], and det J = 0.25 × (−100) − 31.25 × 0.4 = −25 − 12.5 = −37.5.',
              'dY/dG = L_r/det J = −100/−37.5 = 8/3 ≈ 2.667, and dr/dG = −L_Y/det J = −0.4/−37.5 ≈ 0.01067.',
              'dY/dM = (I′/P)/det J = −31.25/−37.5 = 5/6 ≈ 0.833, and dr/dM = ((1 − C′)/P)/det J = 0.25/−37.5 ≈ −0.00667.',
            ],
            answer: 'At E, £1 billion more spending raises income by about £2.67 billion and r by about 0.011 points; £1 billion more money raises income by about £0.83 billion and lowers r by about 0.0067 points. All signs are as the general theory predicts.',
          },
          {
            t: 'check',
            q: 'The tangent lines in the chart have slopes −0.008 (IS) and +0.004 (LM) in the (Y, r) plane. Where do these numbers come from?',
            a: 'Along IS only Y and r move, so (1 − C′)dY − I′dr = 0, giving dr/dY = (1 − C′)/I′ = 0.25/(−31.25) = −0.008. Along LM, L_Y·dY + L_r·dr = 0, giving dr/dY = −L_Y/L_r = −0.4/(−100) = 0.004. The rows of J are exactly the information in the two tangent lines.',
          },
          {
            t: 'p',
            text: "Before trusting derivatives, we need the equilibrium itself. In general there is no closed form, so we solve F(Y, r) = 0 numerically with **Newton's method in two variables** (see the Learn topic Newton’s method for one variable). From a guess x, replace F by its tangent-plane approximation F(x) + J(x)·Δx = 0, solve that linear system for Δx and step to x + Δx. The same Jacobian that gives the multipliers drives the solver.",
          },
          {
            t: 'code',
            title: "Newton's method for non-linear IS-LM",
            code: `import math
import numpy as np

def F(Y, r, G=400, T=400, M=800, P=1.0):
    C = 150 + 0.75 * (Y - T)
    I = 500 / math.sqrt(r)
    L = 0.8 * Y / math.sqrt(r)
    return np.array([Y - C - I - G, L - M / P])

def J(Y, r):
    return np.array([[0.25, 250 * r**-1.5],
                     [0.8 / math.sqrt(r), -0.4 * Y * r**-1.5]])

x = np.array([1800.0, 5.0])                 # a rough guess
for n in range(6):
    f = F(*x)
    size = float(np.max(np.abs(f)))
    print(f'step {n}: Y = {x[0]:9.4f}, r = {x[1]:.6f}, |F| = {size:.1e}')
    if size < 1e-6:
        break
    x = x - np.linalg.solve(J(*x), f)`,
            output: `step 0: Y = 1800.0000, r = 5.000000, |F| = 1.6e+02
step 1: Y = 2007.8364, r = 3.732047, |F| = 3.1e+01
step 2: Y = 2000.0908, r = 3.985729, |F| = 1.5e+00
step 3: Y = 2000.0001, r = 3.999961, |F| = 3.9e-03
step 4: Y = 2000.0000, r = 4.000000, |F| = 2.8e-08`,
            explain: [
              '`F` returns the two residuals: excess supply of goods (Y − C − I − G) and excess demand for money (L − M/P). Both are zero at an equilibrium.',
              '`J` codes the four partial derivatives: ∂F¹/∂Y = 1 − 0.75, ∂F¹/∂r = −I′(r) = 250r^(−3/2), ∂F²/∂Y = 0.8/√r and ∂F²/∂r = −0.4Y·r^(−3/2).',
              "Each step solves J·Δx = −F. The residual falls 156 → 31 → 1.5 → 0.004 → 0.00000003: the number of correct digits roughly doubles each step, the signature of Newton's method.",
            ],
          },
          {
            t: 'code',
            title: 'All the multipliers at once',
            code: `import math
import numpy as np

Y, r, M, P, Cp = 2000.0, 4.0, 800.0, 1.0, 0.75
J = np.array([[1 - Cp, 250 * r**-1.5],
              [0.8 / math.sqrt(r), -0.4 * Y * r**-1.5]])
det = float(np.linalg.det(J))
print(f'det J = {det:.2f}')

# columns: dF/dtheta for theta = G, T, M, P
dF = np.array([[-1.0, Cp, 0.0, 0.0],
               [0.0, 0.0, -1 / P, M / P**2]])
X = np.linalg.solve(J, -dF)                 # implicit function theorem
for j, name in enumerate(['G', 'T', 'M', 'P']):
    print(f'd/d{name}: dY = {X[0, j]:9.4f}   dr = {X[1, j]:8.5f}')

# Cramer by hand for G, as a check
print(f'Cramer: dY/dG = {J[1, 1] / det:.4f}, dr/dG = {-J[1, 0] / det:.5f}')`,
            output: `det J = -37.50
d/dG: dY =    2.6667   dr =  0.01067
d/dT: dY =   -2.0000   dr = -0.00800
d/dM: dY =    0.8333   dr = -0.00667
d/dP: dY = -666.6667   dr =  5.33333
Cramer: dY/dG = 2.6667, dr/dG = 0.01067`,
            explain: [
              '`dF` holds ∂F/∂θ for the four parameters as columns. G enters F¹ as −G, so its column is [−1, 0]; T enters through −C(Y − T), so ∂F¹/∂T = +C′; M/P enters F² with a minus sign.',
              'One call `np.linalg.solve(J, −dF)` solves J·X = −∂F/∂θ for all four columns at once: this is ∂x/∂θ = −J⁻¹·∂F/∂θ without forming the inverse.',
              'dY/dT = −2 is −C′ × dY/dG = −0.75 × 8/3, and dY/dP ≈ −666.7 is negative: a higher price level lowers income. That is the slope of the aggregate demand curve, the subject of econ-aggregate-demand.',
            ],
          },
          {
            t: 'p',
            text: '**Numerical checks.** A derivative is a limit, so check it the way a limit is defined: change G by a small ε, re-solve the full non-linear model, and divide the change in Y by ε. As ε shrinks, the ratio should approach 8/3. Because this model has a closed-form solution, we can re-solve exactly: with s = √r, IS and LM give 1.25(M/P)s = 4G − 600 + 2000/s, a quadratic in s.',
          },
          {
            t: 'code',
            title: 'Finite differences against the derivative',
            code: `import math

def equilibrium(G, M=800.0, P=1.0):
    """Solve 1.25(M/P)s^2 - (4G - 600)s - 2000 = 0 for s = sqrt(r)."""
    a, bq, cq = 1.25 * M / P, -(4 * G - 600), -2000.0
    s = (-bq + math.sqrt(bq * bq - 4 * a * cq)) / (2 * a)
    return 1.25 * M / P * s, s * s          # Y and r

Y0, r0 = equilibrium(400)
print(f'E: Y = {Y0:.1f}, r = {r0:.3f}')
for eps in [100, 10, 1, 0.1, 0.01]:
    Y1, r1 = equilibrium(400 + eps)
    print(f'eps = {eps:6}: dY/dG ~ {(Y1 - Y0) / eps:.4f},'
          f' dr/dG ~ {(r1 - r0) / eps:.5f}')
print(f'derivatives: dY/dG = {8 / 3:.4f}, dr/dG = {0.4 / 37.5:.5f}')`,
            output: `E: Y = 2000.0, r = 4.000
eps =    100: dY/dG ~ 2.7797, dr/dG ~ 0.01189
eps =     10: dY/dG ~ 2.6785, dr/dG ~ 0.01079
eps =      1: dY/dG ~ 2.6679, dr/dG ~ 0.01068
eps =    0.1: dY/dG ~ 2.6668, dr/dG ~ 0.01067
eps =   0.01: dY/dG ~ 2.6667, dr/dG ~ 0.01067
derivatives: dY/dG = 2.6667, dr/dG = 0.01067`,
            explain: [
              '`equilibrium` substitutes the LM curve Y = 1.25(M/P)s into IS and solves the quadratic in s = √r with the formula from Expanding brackets and quadratics, keeping the positive root.',
              'With ε = 100 the average multiplier is 2.78, above 8/3: the curvature matters for large changes. As ε shrinks the ratio approaches 2.6667, confirming the Jacobian calculation.',
              'This is the standard way to test comparative statics in any model: an analytic derivative and a small finite change must agree.',
            ],
          },
          {
            t: 'example',
            title: 'How a big fiscal expansion differs from a small one',
            question: 'In the non-linear model, G rises by 100. Compare the linear prediction from the multipliers at E with the exact new equilibrium.',
            steps: [
              'Linear prediction: ΔY ≈ (8/3) × 100 ≈ 266.7 and Δr ≈ 0.01067 × 100 ≈ 1.07, so Y ≈ 2266.7 and r ≈ 5.07.',
              'Exact: with G = 500 and M = 800, the quadratic is 1000s² − 1400s − 2000 = 0, or 5s² − 7s − 10 = 0.',
              's = (7 + √(49 + 200))/10 = (7 + 15.780)/10 = 2.278, so r = s² ≈ 5.189 and Y = 1000s ≈ 2278.0.',
              'The exact rise in income, about 278, is 11 more than predicted. Why? Dividing top and bottom of L_r/det J by L_r gives dY/dG = 1/[(1 − C′) + |I′|·L_Y/|L_r|], the general form of 1/[(1 − c) + bk/h]. In this model the crowding-out term |I′|·L_Y/|L_r| = 250r^(−3/2) × 0.8r^(−1/2)/(0.4Y·r^(−3/2)) works out as 500/(Y√r): 0.125 at E but only about 0.096 at the new equilibrium, because both Y and r are higher. So each extra £1 billion of G is crowded out a little less than the one before.',
            ],
            answer: 'The multipliers at E are excellent for small changes and still good to about 4% for a change of £100 billion. For large policy changes, re-solve the model rather than extrapolating.',
          },
          {
            t: 'p',
            text: '**State dependence.** Because J depends on (Y, r), so do the multipliers. With L = 0.8Y/√r, the interest sensitivity of money demand |L_r| = 0.4Y·r^(−3/2) grows as r falls, so the LM curve flattens at low interest rates: the liquidity-trap mechanism of econ-monetary-policy. But here investment also becomes more sensitive at low rates, since |I′| = 250r^(−3/2). Does fiscal policy get stronger or weaker as rates fall? Intuition cannot settle a race between two effects; the Jacobian can. The code moves the economy to lower interest rates by raising M and recomputes the multipliers at each new equilibrium.',
          },
          {
            t: 'code',
            title: 'Multipliers depend on where you are',
            code: `import math
import numpy as np

def equilibrium(M, G=400.0):
    a, bq, cq = 1.25 * M, -(4 * G - 600), -2000.0
    s = (-bq + math.sqrt(bq * bq - 4 * a * cq)) / (2 * a)
    return 1.25 * M * s, s * s

print('    M       Y      r   dY/dG   dY/dM')
for M in [600, 800, 1200, 2000, 4000]:
    Y, r = equilibrium(M)
    J = np.array([[0.25, 250 * r**-1.5],
                  [0.8 / math.sqrt(r), -0.4 * Y * r**-1.5]])
    det = J[0, 0] * J[1, 1] - J[0, 1] * J[1, 0]
    dYdG = J[1, 1] / det
    dYdM = -J[0, 1] / det               # (I'/P)/det with P = 1
    print(f'{M:5d} {Y:7.1f} {r:6.3f} {dYdG:7.3f} {dYdM:7.3f}')`,
            output: `    M       Y      r   dY/dG   dY/dM
  600  1822.9  5.907   2.756   0.945
  800  2000.0  4.000   2.667   0.833
 1200  2302.8  2.357   2.555   0.693
 2000  2791.3  1.247   2.436   0.546
 4000  3701.6  0.548   2.312   0.390`,
            explain: [
              'Each row is a different monetary stance. A larger M gives a lower equilibrium r, and the Jacobian is re-evaluated there. `dYdM = −J[0, 1]/det` is (I′/P)/det J with P = 1, since J[0, 1] = −I′.',
              'Money weakens as r falls, from 0.945 to 0.390, just as the liquidity-trap story predicts.',
              "Fiscal policy weakens too, from 2.756 to 2.312: the crowding-out term 500/(Y√r) rises, because r falls faster than Y rises. Investment's growing sensitivity beats the flattening LM curve. With I(r) = 750 − 250√r instead (the same 250 at r = 4), the term becomes 200/M and the fiscal multiplier rises towards 4 as M grows. Signs are robust; sizes depend on functional forms.",
            ],
          },
          {
            t: 'note',
            text: "The recipe for any model: (1) write the equilibrium as F(x, θ) = 0; (2) differentiate to get J·dx = −(∂F/∂θ)dθ; (3) check det J ≠ 0 and find its sign; (4) use Cramer's rule for one parameter at a time; (5) check numerically by re-solving. You will use the same Jacobian again in econ-is-lm-dynamics, where its eigenvalues decide whether the equilibrium is stable.",
          },
          {
            t: 'p',
            text: '**Pitfalls.** (1) Evaluate every partial derivative at the equilibrium, not at some other point. (2) Keep track of how each parameter enters: T works through −C′dT, and P through −(M/P²)dP. (3) A sign is determinate only if both terms in det J have the same sign. If investment also rises with income, the top-left entry becomes 1 − C′ − I_Y, which could be negative, and then the signs can flip; economists rule this out with a stability argument. (4) The implicit function theorem is local: it promises nothing about large changes, as the £100 billion example showed.',
          },
        ],
        practice: [
          {
            q: "In the general IS-LM model, find dY/dT and dr/dT using Cramer's rule, state their signs, and evaluate them for the non-linear example at E.",
            a: 'The right-hand side for a change in T alone is [−C′, 0] per unit of dT. dY/dT = det[[−C′, −I′], [0, L_r]]/det J = −C′L_r/det J. Since L_r < 0 and det J < 0, this is −C′ × (positive) < 0. dr/dT = det[[1 − C′, −C′], [L_Y, 0]]/det J = C′L_Y/det J < 0. At E: dY/dT = −0.75 × (−100)/(−37.5) = −2 and dr/dT = 0.75 × 0.4/(−37.5) = −0.008. A tax rise lowers both income and the interest rate.',
          },
          {
            q: 'In the non-linear example, show that the equilibrium satisfies 1000s² − (4G − 600)s − 2000 = 0, where s = √r (with M = 800, P = 1). Solve it for G = 450 and compare with the linear prediction from the multipliers at E.',
            a: 'IS gives Y = 4G − 600 + 2000/s and LM gives Y = 1000s. Equate and multiply by s: 1000s² = (4G − 600)s + 2000. For G = 450: 1000s² − 1200s − 2000 = 0, or 5s² − 6s − 10 = 0, so s = (6 + √(36 + 200))/10 = (6 + 15.362)/10 = 2.1362. Then r = s² ≈ 4.563 and Y = 1000s ≈ 2136.2. Linear prediction: Y ≈ 2000 + 50 × 8/3 ≈ 2133.3 and r ≈ 4 + 50 × 0.01067 ≈ 4.533. The prediction is close; the gap comes from curvature.',
          },
          {
            q: 'Use comparative statics to find dY/dP in the general model, show it is negative, and evaluate it at E in the non-linear example.',
            a: 'A change in P alone gives the right-hand side [0, −M/P²]. Replace the first column of J by it: the determinant is 0·L_r − (−I′)(−M/P²) = −I′M/P², so dY/dP = −I′M/(P²·det J). The numerator −I′M/P² is positive (I′ < 0) and det J is negative, so dY/dP < 0. At E: dY/dP = −(−31.25)(800)/(1 × (−37.5)) = 25 000/(−37.5) ≈ −666.7. A 1% rise in P (ΔP = 0.01) lowers income by about £6.7 billion.',
          },
          {
            q: 'Suppose investment also depends on income, I = I(r, Y) with I_Y > 0. Write down J and det J. Under what condition are the signs of dY/dG and dr/dG the same as before?',
            a: 'IS becomes Y − C(Y − T) − I(r, Y) − G = 0, so the first row of J is [1 − C′ − I_Y, −I_r]. det J = (1 − C′ − I_Y)L_r + I_r·L_Y. The second term is still negative. If 1 − C′ − I_Y > 0 (the combined marginal propensity to spend C′ + I_Y is below 1), the first term is negative too, det J < 0, and dY/dG = L_r/det J > 0, dr/dG = −L_Y/det J > 0 as before. If C′ + I_Y > 1, det J could change sign, and the model is then typically unstable (econ-is-lm-dynamics).',
          },
        ],
        exercises: [
          {
            task: "An economy has C′ = 0.8, I′ = −40, L_Y = 0.25 and L_r = −100 at its equilibrium. Build J = [[1 − C′, −I′], [L_Y, L_r]], compute det J and, by Cramer's rule, dY/dG = L_r/det J and dr/dG = −L_Y/det J. Print `det J = -30.0, dY/dG = 3.333, dr/dG = 0.00833`.",
            starter: `Cp, Ip, LY, Lr = 0.8, -40.0, 0.25, -100.0

a11, a12 = 1 - Cp, -Ip
a21, a22 = LY, Lr
det = 0.0     # fill in
dYdG = 0.0
drdG = 0.0
print(f'det J = {det:.1f}, dY/dG = {dYdG:.3f}, dr/dG = {drdG:.5f}')`,
            hint: 'det J = a11·a22 − a12·a21. Then divide L_r and −L_Y by it.',
            solution: `Cp, Ip, LY, Lr = 0.8, -40.0, 0.25, -100.0

a11, a12 = 1 - Cp, -Ip
a21, a22 = LY, Lr
det = a11 * a22 - a12 * a21
dYdG = a22 / det
drdG = -a21 / det
print(f'det J = {det:.1f}, dY/dG = {dYdG:.3f}, dr/dG = {drdG:.5f}')`,
            output: `det J = -30.0, dY/dG = 3.333, dr/dG = 0.00833`,
          },
          {
            task: 'Check dY/dM = 5/6 for the non-linear model numerically. Use the closed-form `equilibrium(G, M)` given in the starter, and print the central difference (Y(M + ε) − Y(M − ε))/(2ε) at M = 800 with ε = 0.01 as `dY/dM ~ 0.8333`.',
            starter: `import math

def equilibrium(G, M, P=1.0):
    a, bq, cq = 1.25 * M / P, -(4 * G - 600), -2000.0
    s = (-bq + math.sqrt(bq * bq - 4 * a * cq)) / (2 * a)
    return 1.25 * M / P * s, s * s

eps = 0.01
Y_up, r_up = equilibrium(400, 800)       # change M here
Y_dn, r_dn = equilibrium(400, 800)       # and here
estimate = 0.0
print(f'dY/dM ~ {estimate:.4f}')`,
            hint: 'Call `equilibrium(400, 800 + eps)` and `equilibrium(400, 800 - eps)`, then divide the difference in Y by 2ε.',
            solution: `import math

def equilibrium(G, M, P=1.0):
    a, bq, cq = 1.25 * M / P, -(4 * G - 600), -2000.0
    s = (-bq + math.sqrt(bq * bq - 4 * a * cq)) / (2 * a)
    return 1.25 * M / P * s, s * s

eps = 0.01
Y_up, r_up = equilibrium(400, 800 + eps)
Y_dn, r_dn = equilibrium(400, 800 - eps)
estimate = (Y_up - Y_dn) / (2 * eps)
print(f'dY/dM ~ {estimate:.4f}')`,
            output: `dY/dM ~ 0.8333`,
          },
          {
            task: 'Show by experiment that the signs do not depend on the numbers. With `random.seed(1)`, draw 1000 random models: C′ uniform on (0, 1), I′ uniform on (−100, 0), L_Y uniform on (0, 1), L_r uniform on (−100, 0). For each, compute dY/dM = I′/det J and dr/dM = (1 − C′)/det J (P = 1), and count the models with dY/dM > 0 and dr/dM < 0. Print `1000 of 1000 models: dY/dM > 0 and dr/dM < 0`.',
            starter: `import random

random.seed(1)
count = 0
n = 1000
for i in range(n):
    Cp = random.uniform(0, 1)
    Ip = random.uniform(-100, 0)
    LY = random.uniform(0, 1)
    Lr = random.uniform(-100, 0)
    # compute det J and the two multipliers, then count
print(f'{count} of {n} models: dY/dM > 0 and dr/dM < 0')`,
            hint: 'det J = (1 − C′)·L_r + I′·L_Y. Increase `count` when both conditions hold.',
            solution: `import random

random.seed(1)
count = 0
n = 1000
for i in range(n):
    Cp = random.uniform(0, 1)
    Ip = random.uniform(-100, 0)
    LY = random.uniform(0, 1)
    Lr = random.uniform(-100, 0)
    det = (1 - Cp) * Lr + Ip * LY
    dYdM = Ip / det
    drdM = (1 - Cp) / det
    if dYdM > 0 and drdM < 0:
        count += 1
print(f'{count} of {n} models: dY/dM > 0 and dr/dM < 0')`,
            output: `1000 of 1000 models: dY/dM > 0 and dr/dM < 0`,
          },
        ],
      },
    ],
  },
  {
    id: 'econ-ad-as',
    title: 'From IS-LM to AD-AS',
    summary: 'Let the price level move: derive aggregate demand from IS-LM, add short-run and long-run aggregate supply, follow the economy as it adjusts over time, and connect output, unemployment and inflation through Okun’s law and the Phillips curve.',
    lessons: [
      {
        id: 'econ-aggregate-demand',
        title: 'Aggregate demand from IS-LM',
        summary: 'Bring the price level into the LM curve, derive the aggregate demand curve from IS-LM, explain its slope through real balances and the interest rate, and tell shifts of AD from movements along it.',
        blocks: [
          {
            t: 'p',
            text: 'Every IS-LM result so far has held the price level P fixed at 1. That is a sensible first step for a few months, since most prices are set in advance and change only now and then. Over a year or two, though, prices respond to demand, and a model that ignores this would tell a government it can raise income for ever just by spending. This unit lets P move. The first step is to ask what IS-LM says about the demand side when P is allowed to vary: the result is the **aggregate demand curve**, AD.',
          },
          {
            t: 'p',
            text: '**Where P enters.** The goods market is written in real terms: Y, C, I and G are all measured in £ billion at constant prices, so P does not appear in IS. The money market is different. The central bank fixes the **nominal** money supply M in pounds, but people care about what their money can buy, so the supply of money that matters is real balances M/P. A higher price level means the same number of pounds buys less, so real balances fall. With M = 800, a rise in P from 1 to 1.25 cuts M/P from 800 to 640.',
          },
          {
            t: 'p',
            text: '**The chain of cause and effect.** Raise P with everything else fixed. Real balances M/P fall. At the old income and interest rate people now hold less money than they want, so they sell bonds and the interest rate rises: the LM curve shifts left. A higher r lowers investment, and through the multiplier, income. So **a higher price level means lower equilibrium income**. This is called the **interest-rate effect** or **Keynes effect**, and it is the reason AD slopes down in IS-LM.',
          },
          {
            t: 'chart',
            chart: {
              title: 'One IS curve, three price levels',
              xlabel: 'income Y (£ billion)',
              ylabel: 'interest rate r (%)',
              series: [
                { kind: 'line', x: [1700, 2300], y: [7, 1], label: 'IS' },
                { kind: 'line', x: [2000, 2300], y: [0, 3], label: 'LM, P = 0.8', dashed: true },
                { kind: 'line', x: [1700, 2300], y: [1, 7], label: 'LM, P = 1' },
                { kind: 'line', x: [1700, 2080], y: [4.2, 8], label: 'LM, P = 1.25', dashed: true },
              ],
              marks: [
                { x: 2200, y: 2, label: 'P = 0.8' },
                { x: 2000, y: 4, label: 'P = 1' },
                { x: 1840, y: 5.6, label: 'P = 1.25' },
              ],
            },
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The aggregate demand curve',
            text: [
              'The **aggregate demand (AD) curve** is the set of pairs (Y, P) at which the goods market and the money market are both in equilibrium, for given fiscal policy (G, T), money supply M and private behaviour.',
              'It is drawn with output Y on the horizontal axis and the price level P on the vertical axis, so that it can be combined with aggregate supply in the next lesson.',
              'Each point on AD is an IS-LM equilibrium: behind it sits a particular interest rate.',
            ],
          },
          {
            t: 'p',
            text: "**Deriving AD.** We already have the solution of linear IS-LM for any value of M/P, from Cramer's rule: `Y = (h·A + b·M/P)/D` with D = (1 − c)h + bk. Up to now P was a constant; now read the same formula as a function of P. That is the AD curve.",
          },
          {
            t: 'box',
            kind: 'model',
            title: 'Aggregate demand in linear IS-LM',
            text: [
              '`Y = (h/D)·A + (b/D)·(M/P)`, where A = c₀ − cT + i₀ + G and D = (1 − c)h + bk.',
              'The interest rate along AD is `r = (k/D)·A − ((1 − c)/D)·(M/P)`.',
              'Slope: `dY/dP = −(b/D)·M/P²`, which is negative. Equivalently, on the usual axes, `dP/dY = −D·P²/(b·M)`.',
              'In the baseline economy h/D = 2 and b/D = 1, so AD is `Y = 2A + M/P = 1200 + 800/P`.',
            ],
          },
          {
            t: 'example',
            title: 'The baseline AD curve, point by point',
            question: 'In the baseline economy (A = 600, M = 800), find income, the interest rate, investment and consumption on AD at P = 0.8, 1 and 1.25, and check the goods market at each.',
            steps: [
              'AD: Y = 1200 + 800/P. Interest rate: r = (k/D)A − ((1 − c)/D)(M/P) = 0.02 × 600 − 0.01 × 800/P = 12 − 8/P.',
              'P = 0.8: M/P = 1000, Y = 2200, r = 12 − 10 = 2, I = 350 − 25 × 2 = 300, C = 150 + 0.75 × 1800 = 1500. Check: 1500 + 300 + 400 = 2200.',
              'P = 1: M/P = 800, Y = 2000, r = 4, I = 250, C = 1350. Check: 1350 + 250 + 400 = 2000.',
              'P = 1.25: M/P = 640, Y = 1840, r = 12 − 6.4 = 5.6, I = 350 − 140 = 210, C = 150 + 0.75 × 1440 = 1230. Check: 1230 + 210 + 400 = 1840.',
              'As P rises, r rises and investment falls; consumption falls too, because income falls.',
            ],
            answer: 'Three points on AD: (2200, 0.8), (2000, 1) and (1840, 1.25). Along AD, a 25% rise in P from 1 to 1.25 lowers demand by £160 billion, through a 1.6-point rise in the interest rate.',
          },
          {
            t: 'chart',
            chart: {
              title: 'The aggregate demand curve and a fiscal shift',
              xlabel: 'income Y (£ billion)',
              ylabel: 'price level P',
              series: [
                {
                  kind: 'line',
                  x: [2343, 2311, 2281, 2253, 2226, 2200, 2176, 2152, 2130, 2109, 2089, 2070, 2051, 2033, 2016, 2000, 1984, 1969, 1955, 1941, 1927, 1914, 1902, 1890, 1878, 1867, 1856, 1845, 1835, 1825, 1815, 1806, 1797, 1788, 1780, 1771, 1763, 1756, 1748, 1741, 1733, 1726, 1719, 1713, 1706, 1700],
                  y: [0.7, 0.72, 0.74, 0.76, 0.78, 0.8, 0.82, 0.84, 0.86, 0.88, 0.9, 0.92, 0.94, 0.96, 0.98, 1, 1.02, 1.04, 1.06, 1.08, 1.1, 1.12, 1.14, 1.16, 1.18, 1.2, 1.22, 1.24, 1.26, 1.28, 1.3, 1.32, 1.34, 1.36, 1.38, 1.4, 1.42, 1.44, 1.46, 1.48, 1.5, 1.52, 1.54, 1.56, 1.58, 1.6],
                  label: 'AD: Y = 1200 + 800/P',
                },
                {
                  kind: 'line',
                  x: [2383, 2351, 2321, 2293, 2266, 2240, 2216, 2192, 2170, 2149, 2129, 2110, 2091, 2073, 2056, 2040, 2024, 2009, 1995, 1981, 1967, 1954, 1942, 1930, 1918, 1907, 1896, 1885, 1875, 1865, 1855, 1846, 1837, 1828, 1820, 1811, 1803, 1796, 1788, 1781, 1773, 1766, 1759, 1753, 1746, 1740],
                  y: [0.7, 0.72, 0.74, 0.76, 0.78, 0.8, 0.82, 0.84, 0.86, 0.88, 0.9, 0.92, 0.94, 0.96, 0.98, 1, 1.02, 1.04, 1.06, 1.08, 1.1, 1.12, 1.14, 1.16, 1.18, 1.2, 1.22, 1.24, 1.26, 1.28, 1.3, 1.32, 1.34, 1.36, 1.38, 1.4, 1.42, 1.44, 1.46, 1.48, 1.5, 1.52, 1.54, 1.56, 1.58, 1.6],
                  label: 'AD′ after G + 20',
                  dashed: true,
                },
              ],
              marks: [
                { x: 2200, y: 0.8, label: 'P = 0.8' },
                { x: 2000, y: 1, label: 'E' },
                { x: 1840, y: 1.25, label: 'P = 1.25' },
                { x: 2040, y: 1, label: 'E′ at fixed P' },
              ],
            },
          },
          {
            t: 'code',
            title: 'Build AD by solving IS-LM at many price levels',
            code: `import numpy as np

c, b, k, h = 0.75, 25, 0.5, 50
A, M = 600.0, 800.0
coef = np.array([[1 - c, b], [k, -h]])
assert abs(np.linalg.det(coef)) > 1e-12
D = (1 - c) * h + b * k

print('   P   M/P       Y   formula      r       I')
for P in [0.8, 0.9, 1.0, 1.1, 1.25, 1.5]:
    Y, r = np.linalg.solve(coef, np.array([A, M / P]))
    formula = h / D * A + b / D * M / P
    I = 350 - b * r
    print(f'{P:4.2f} {M / P:5.0f} {Y:7.1f} {formula:9.1f}'
          f' {r:6.2f} {I:7.1f}')`,
            output: `   P   M/P       Y   formula      r       I
0.80  1000  2200.0    2200.0   2.00   300.0
0.90   889  2088.9    2088.9   3.11   272.2
1.00   800  2000.0    2000.0   4.00   250.0
1.10   727  1927.3    1927.3   4.73   231.8
1.25   640  1840.0    1840.0   5.60   210.0
1.50   533  1733.3    1733.3   6.67   183.3`,
            explain: [
              'The loop is the definition of AD in code: for each price level, put real balances M/P into the LM equation and solve the IS-LM system.',
              'The `formula` column is (h/D)A + (b/D)(M/P), which agrees with the numerical solution at every P.',
              'Reading down the table: P up, M/P down, r up, I down, Y down. That is the Keynes effect, one row at a time.',
            ],
          },
          {
            t: 'p',
            text: '**The slope of AD.** Differentiate Y = (h/D)A + (b/D)M/P with respect to P: `dY/dP = −(b/D)·M/P²`. At the baseline point this is −1 × 800/1 = −800: a rise of 0.01 in P (1%) lowers demand by about £8 billion. A unit-free measure is the **price elasticity of aggregate demand**, (dY/dP)·(P/Y) = −800 × 1/2000 = −0.4. This agrees with the general comparative statics result from econ-comparative-statics, dY/dP = −I′M/(P²·det J): with I′ = −b and det J = −D it becomes −bM/(P²D).',
          },
          {
            t: 'p',
            text: '**What makes AD steep or flat?** The slope is proportional to b/D = 1/[k + (1 − c)h/b], the monetary multiplier from econ-monetary-policy. That is no coincidence: a fall in P raises real balances exactly as a rise in M does. So AD is **flat** (demand very responsive to prices) when money is powerful: investment sensitive to r (large b) and money demand insensitive to r (small h). AD is **steep** when money is weak. In the extreme cases, the liquidity trap (h → ∞) and the investment trap (b = 0), AD is **vertical**: a lower price level raises real balances, but that does not raise demand.',
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'Movements along AD versus shifts of AD',
            text: [
              'A change in P moves the economy **along** AD.',
              'Anything else that changes IS-LM equilibrium income at a given P **shifts** AD: G, T, c₀, i₀ (business confidence), M, or the money demand function.',
              'A fiscal change shifts AD horizontally by the same amount at every P: ΔY = (h/D)ΔA. A change in M shifts it by (b/D)ΔM/P, more at low P than at high P.',
            ],
          },
          {
            t: 'example',
            title: 'Shifting AD with fiscal and monetary policy',
            question: 'In the baseline economy, find the new AD curve after (a) G rises by 20, (b) M rises by 80. In each case find the horizontal shift at P = 1 and at P = 1.25, and the price level at which income would stay at 2000.',
            steps: [
              '(a) A rises to 620, so AD becomes Y = 2 × 620 + 800/P = 1240 + 800/P. The shift is 2 × 20 = 40 at every P, matching the fiscal multiplier h/D = 2 from econ-fiscal-policy.',
              'Income stays at 2000 when 1240 + 800/P = 2000, so 800/P = 760 and P = 800/760 ≈ 1.0526.',
              '(b) AD becomes Y = 1200 + 880/P. At P = 1 the shift is 80/1 = 80; at P = 1.25 it is 80/1.25 = 64.',
              'Income stays at 2000 when 880/P = 800, so P = 1.1. A 10% rise in M is exactly offset by a 10% rise in P, because then M/P is back at 800.',
            ],
            answer: 'Both policies shift AD to the right. If the price level rose by the right amount (5.26% after the fiscal expansion, 10% after the monetary one), income would be back at 2000. Whether and how fast prices rise is the job of aggregate supply, in the next lesson.',
          },
          {
            t: 'code',
            title: 'Draw AD and its shifts',
            code: `from bedrock import plot, show

c, b, k, h = 0.75, 25, 0.5, 50
D = (1 - c) * h + b * k

def ad(P, A=600.0, M=800.0):
    return h / D * A + b / D * M / P

Ps = [0.7 + 0.02 * i for i in range(46)]      # P from 0.7 to 1.6
plot([ad(P) for P in Ps], Ps, label='AD')
plot([ad(P, A=620) for P in Ps], Ps, label='G + 20')
plot([ad(P, M=880) for P in Ps], Ps, label='M + 80')
show(title='Aggregate demand and two shifts', xlabel='income Y',
     ylabel='price level P')

for P in [1.0, 1.25]:
    print(f'P = {P}: G shift = {ad(P, A=620) - ad(P):.1f},'
          f' M shift = {ad(P, M=880) - ad(P):.1f}')`,
            output: `P = 1.0: G shift = 40.0, M shift = 80.0
P = 1.25: G shift = 40.0, M shift = 64.0`,
            explain: [
              '`ad(P)` is the AD formula. Plotting Y against P (income across, price level up) puts AD on the axes that the AD-AS diagram uses.',
              'The fiscal shift is 40 at every price level: the two curves are parallel horizontally.',
              'The monetary shift is 80/P, so it shrinks as P rises. In fact the M + 80 curve is the old AD curve stretched upwards by 10%: P = M/(Y − 2A), so multiplying M by 1.1 multiplies P by 1.1 at every Y.',
            ],
          },
          {
            t: 'check',
            q: 'Investment becomes completely insensitive to the interest rate (b = 0). What does the AD curve look like, and why?',
            a: 'AD is vertical at Y = A/(1 − c). With b = 0, AD is Y = (h/D)A with D = (1 − c)h, so Y = A/(1 − c), and P has disappeared. A lower price level still raises real balances and lowers the interest rate, but investment does not respond, so demand does not change.',
          },
          {
            t: 'p',
            text: "**AD at the lower bound.** The vertical AD also appears in the liquidity trap. Along our AD the interest rate is r = 12 − 8/P, which reaches zero at P = 2/3. At lower prices the formula would ask for a negative interest rate. With the floor r ≥ 0 from econ-monetary-policy, income is then fixed by IS at r = 0: Y = A/(1 − c) = 2400. Below P = 2/3 the AD curve is vertical. This was Keynes's answer to economists who said falling prices would cure a slump: if interest rates cannot fall further, cheaper prices do not raise demand. Worse, falling prices raise the real value of debts, which can cut spending further.",
          },
          {
            t: 'code',
            title: 'Slope, elasticity and the vertical section',
            code: `c, b, k, h = 0.75, 25, 0.5, 50
A, M = 600.0, 800.0
D = (1 - c) * h + b * k

def ad(P):
    r = k / D * A - (1 - c) / D * M / P
    if r < 0:                       # floor: r stays at 0
        return A / (1 - c), 0.0
    return h / D * A + b / D * M / P, r

eps = 1e-6
for P in [0.8, 1.0, 1.25]:
    Y, r = ad(P)
    slope = (ad(P + eps)[0] - ad(P - eps)[0]) / (2 * eps)
    exact = -b / D * M / P**2
    print(f'P = {P:4.2f}: dY/dP = {slope:7.1f} (exact {exact:7.1f}),'
          f' elasticity = {slope * P / Y:.3f}')

for P in [0.5, 0.6, 2 / 3, 0.7]:
    Y, r = ad(P)
    print(f'P = {P:.3f}: Y = {Y:.1f}, r = {r:.2f}')`,
            output: `P = 0.80: dY/dP = -1250.0 (exact -1250.0), elasticity = -0.455
P = 1.00: dY/dP =  -800.0 (exact  -800.0), elasticity = -0.400
P = 1.25: dY/dP =  -512.0 (exact  -512.0), elasticity = -0.348
P = 0.500: Y = 2400.0, r = 0.00
P = 0.600: Y = 2400.0, r = 0.00
P = 0.667: Y = 2400.0, r = 0.00
P = 0.700: Y = 2342.9, r = 0.57`,
            explain: [
              'The slope is estimated by a central difference and compared with −(b/D)M/P². They agree; the elasticity falls in size from −0.455 to −0.348 as P rises, because AD is a curve, not a straight line.',
              '`ad` imposes the interest-rate floor: whenever the formula would give r < 0, income comes from IS alone at r = 0.',
              'For every P at or below 2/3, income is stuck at 2400 and r at 0: the vertical section of AD.',
            ],
          },
          {
            t: 'note',
            text: 'AD is not a demand curve for a single good. A market demand curve (econ-supply-demand) holds income fixed and asks how buyers react when one price changes relative to others. Along AD, every price changes together, income itself changes, and the mechanism is financial: real balances, the interest rate and investment.',
          },
          {
            t: 'p',
            text: '**Pitfalls.** (1) Do not draw AD with income on the vertical axis: the convention is P up, Y across. (2) A change in G or M shifts AD; a change in P never does. (3) AD alone does not determine P or Y. It says what demand would be at each price level; aggregate supply (econ-aggregate-supply) says which price level actually occurs. (4) In an open economy a higher UK price level also makes UK goods dearer relative to foreign goods, adding an exchange-rate channel to the slope of AD (econ-exchange-rates).',
          },
        ],
        practice: [
          {
            q: 'An economy has c = 0.8, b = 40, k = 0.25, h = 100, autonomous spending A = 600 and M = 600. Derive its AD curve, find Y and r on AD at P = 1 and P = 2, and find the slope dY/dP and the price elasticity of demand at P = 1.',
            a: 'D = 0.2 × 100 + 40 × 0.25 = 30, so h/D = 10/3 and b/D = 4/3. AD: Y = (10/3) × 600 + (4/3) × 600/P = 2000 + 800/P. Along AD, r = (k/D)A − ((1 − c)/D)M/P = (0.25/30) × 600 − (0.2/30) × 600/P = 5 − 4/P. At P = 1: Y = 2800 and r = 1. At P = 2: Y = 2400 and r = 3. The slope is dY/dP = −(b/D)M/P² = −(4/3) × 600 = −800 at P = 1, and the elasticity is −800 × 1/2800 ≈ −0.286.',
          },
          {
            q: 'Show that the AD curve is vertical when h → ∞ (a liquidity trap without a floor), and find where it lies.',
            a: 'AD is Y = (h/D)A + (b/D)M/P with D = (1 − c)h + bk. As h → ∞, h/D = 1/[(1 − c) + bk/h] → 1/(1 − c), and b/D → 0. So Y → A/(1 − c), whatever P is: a vertical line at the Keynesian cross level of income. Changes in P change real balances, but with money demand infinitely sensitive to r, the interest rate does not move, so investment and income do not move either.',
          },
          {
            q: 'Using P = M/(Y − 2A) for the baseline economy, show that raising M by 10% raises the price level on the AD curve by 10% at every level of income. What does this suggest about the long-run effect of money?',
            a: 'Solve Y = 2A + M/P for P: P = M/(Y − 2A). With M replaced by 1.1M, P becomes 1.1M/(Y − 2A) = 1.1 × the old value, at every Y. So AD shifts up by exactly 10%. If income ends up back where it started, as it will in the long run once supply adjusts, the price level rises by exactly 10% too: money only changes prices, not real income. This is the neutrality of money (econ-aggregate-supply).',
          },
        ],
        exercises: [
          {
            task: 'For the baseline economy (c = 0.75, b = 25, k = 0.5, h = 50, A = 600, M = 800), compute income and the interest rate on the AD curve at P = 1.6, using Y = (h/D)A + (b/D)M/P and r = (k/D)A − ((1 − c)/D)M/P. Print `P = 1.60: Y = 1700.0, r = 7.00`.',
            starter: `c, b, k, h = 0.75, 25, 0.5, 50
A, M, P = 600.0, 800.0, 1.6
D = (1 - c) * h + b * k

Y = 0.0
r = 0.0
print(f'P = {P:.2f}: Y = {Y:.1f}, r = {r:.2f}')`,
            hint: 'D = 25, so h/D = 2, b/D = 1, k/D = 0.02 and (1 − c)/D = 0.01. Real balances are M/P = 500.',
            solution: `c, b, k, h = 0.75, 25, 0.5, 50
A, M, P = 600.0, 800.0, 1.6
D = (1 - c) * h + b * k

Y = h / D * A + b / D * M / P
r = k / D * A - (1 - c) / D * M / P
print(f'P = {P:.2f}: Y = {Y:.1f}, r = {r:.2f}')`,
            output: `P = 1.60: Y = 1700.0, r = 7.00`,
          },
          {
            task: 'After a fiscal expansion to G = 420 (so A = 620), find the price level at which AD gives income of exactly 2000, then the interest rate and investment I = 350 − 25r there. Print `P = 1.0526, r = 4.80, I = 230.0`.',
            starter: `c, b, k, h = 0.75, 25, 0.5, 50
A, M = 620.0, 800.0
D = (1 - c) * h + b * k
Y_target = 2000.0

P = 1.0      # solve h/D*A + b/D*M/P = Y_target for P
r = 0.0
I = 0.0
print(f'P = {P:.4f}, r = {r:.2f}, I = {I:.1f}')`,
            hint: 'Rearrange: (b/D)·M/P = Y_target − (h/D)·A, so P = (b/D)·M/(Y_target − (h/D)·A). Then use the formula for r along AD.',
            solution: `c, b, k, h = 0.75, 25, 0.5, 50
A, M = 620.0, 800.0
D = (1 - c) * h + b * k
Y_target = 2000.0

P = b / D * M / (Y_target - h / D * A)
r = k / D * A - (1 - c) / D * M / P
I = 350 - b * r
print(f'P = {P:.4f}, r = {r:.2f}, I = {I:.1f}')`,
            output: `P = 1.0526, r = 4.80, I = 230.0`,
          },
          {
            task: 'The price elasticity of aggregate demand is (dY/dP)·(P/Y). For the baseline AD curve Y = 1200 + 800/P, compute it at P = 0.8, 1.0 and 1.25 using dY/dP = −800/P², and print one line each in the form `P = 0.80: elasticity = -0.455`.',
            starter: `for P in [0.8, 1.0, 1.25]:
    Y = 1200 + 800 / P
    e = 0.0     # the elasticity
    print(f'P = {P:.2f}: elasticity = {e:.3f}')`,
            hint: 'Multiply the slope −800/P² by P/Y.',
            solution: `for P in [0.8, 1.0, 1.25]:
    Y = 1200 + 800 / P
    e = (-800 / P**2) * P / Y
    print(f'P = {P:.2f}: elasticity = {e:.3f}')`,
            output: `P = 0.80: elasticity = -0.455
P = 1.00: elasticity = -0.400
P = 1.25: elasticity = -0.348`,
          },
        ],
      },
      {
        id: 'econ-aggregate-supply',
        title: 'Aggregate supply and adjustment over time',
        summary: 'Derive short-run aggregate supply from sticky prices, explain why long-run supply is vertical, solve AD-AS equilibrium, and follow the economy over time after demand and supply shocks.',
        blocks: [
          {
            t: 'p',
            text: 'The aggregate demand curve from econ-aggregate-demand tells us how much output people want to buy at each price level. It cannot tell us which price level occurs. For that we need the other blade of the scissors: **aggregate supply** (AS), how much firms produce at each price level. The key idea of this lesson is that the answer depends on the time horizon. In the long run, output is set by real resources (workers, machines, technology) and prices are just a unit of account. In the short run, some prices and wages are fixed in advance, and then a surprise in the price level changes output.',
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Natural output and long-run aggregate supply',
            text: [
              '**Natural output** Yₙ (also called **potential output**) is the output the economy produces when all prices and wages have adjusted and expectations are correct. It depends on the labour force, the capital stock and technology, not on the price level.',
              'The **long-run aggregate supply** (LRAS) curve is the vertical line Y = Yₙ in the (Y, P) diagram.',
              'In our baseline economy Yₙ = 2000 (£ billion per year, illustrative), so the starting point E = (2000, 1) is a long-run equilibrium.',
            ],
          },
          {
            t: 'p',
            text: '**Why LRAS is vertical.** Double every price and every wage. Real wages, relative prices and real balances are unchanged, so firms have no reason to hire more or fewer workers or to produce more or less. Output depends only on real things. Economists call this **long-run monetary neutrality**: the price level is a scale, like changing from metres to centimetres.',
          },
          {
            t: 'p',
            text: '**Why the short run is different: sticky prices.** Many firms set their prices in advance, in catalogues, menus, contracts and price lists, and change them only every few months. Suppose a fraction s of firms set their price ahead of time equal to the price level they **expect**, Pᵉ. The other firms set their price flexibly: they want to charge more when the economy is booming, because their costs rise as they stretch capacity, so they set p = P + a(Y − Yₙ). The price level is the average of the two groups:',
          },
          {
            t: 'box',
            kind: 'model',
            title: 'Short-run aggregate supply (sticky-price model)',
            text: [
              '`P = s·Pᵉ + (1 − s)·[P + a(Y − Yₙ)]`. Subtract (1 − s)P from both sides and divide by s:',
              '`P = Pᵉ + λ(Y − Yₙ)`, with `λ = (1 − s)a/s`.',
              'Equivalently `Y = Yₙ + α(P − Pᵉ)` with α = 1/λ. This is the **short-run aggregate supply** (SRAS) curve: output is above natural output only when the price level is above what was expected.',
              'Baseline (illustrative): s = 0.5 and a = 0.001, so λ = 0.001 and α = 1000. A price level 1% above expectations (0.01) goes with output £10 billion above Yₙ.',
            ],
          },
          {
            t: 'p',
            text: 'Two features matter. First, SRAS slopes upwards, with a slope λ that is small (a flat SRAS) when many firms have sticky prices (s close to 1) and large (steep) when most prices are flexible. As s → 0, λ → ∞ and SRAS becomes the vertical LRAS. Second, **SRAS passes through the point (Yₙ, Pᵉ)**: if the price level turns out as expected, output is at its natural level. A change in Pᵉ therefore shifts the whole SRAS curve up or down. Sticky wages give the same form: if wages are set in advance using Pᵉ and prices turn out higher, the real wage W/P is lower than planned, firms hire more (they hire until the marginal product of labour equals W/P, the profit-maximising rule from econ-firm and econ-production), and output rises.',
          },
          {
            t: 'p',
            text: '**Short-run equilibrium.** Combine AD, Y = 1200 + 800/P (from econ-aggregate-demand), with SRAS, Y = 2000 + 1000(P − Pᵉ). Substituting gives 2000 + 1000P − 1000Pᵉ = 1200 + 800/P. Multiply by P and collect terms: `1000P² + (800 − 1000Pᵉ)P − 800 = 0`, a quadratic in P with exactly one positive root. With Pᵉ = 1 it is 1000P² − 200P − 800 = 0, that is 5P² − P − 4 = 0, which factorises as (5P + 4)(P − 1) = 0, so P = 1 and Y = 2000: E is on AD, SRAS and LRAS at once.',
          },
          {
            t: 'example',
            title: 'A demand shock in the short run',
            question: 'Starting at E, government spending rises by £20 billion a year. With Pᵉ still equal to 1, find the short-run equilibrium and compare it with the fixed-price IS-LM answer.',
            steps: [
              'AD shifts right by (h/D)ΔG = 40: AD′ is Y = 1240 + 800/P.',
              'SRAS with Pᵉ = 1: Y = 2000 + 1000(P − 1) = 1000 + 1000P.',
              'Equate: 1000 + 1000P = 1240 + 800/P. Multiply by P: 1000P² − 240P − 800 = 0.',
              'Quadratic formula: P = [240 + √(240² + 4 × 1000 × 800)]/2000 = (240 + √3 257 600)/2000 = (240 + 1804.9)/2000 ≈ 1.0224.',
              'Then Y = 1000 + 1000 × 1.0224 ≈ 2022.4. On AD′: 1240 + 800/1.0224 ≈ 2022.4, which agrees.',
              'Compared with IS-LM at a fixed P = 1, where Y rose by 40, the rise is only about 22: the 2.2% rise in prices cut real balances, raised r and crowded out more investment.',
            ],
            answer: 'In the short run P ≈ 1.0224 and Y ≈ 2022.4. Part of the demand stimulus raises output and part raises prices; the steeper SRAS is, the more goes into prices.',
          },
          {
            t: 'code',
            title: 'Solve AD-AS in the short run',
            code: `import math

alpha, Yn = 1000.0, 2000.0          # SRAS: Y = Yn + alpha (P - Pe)

def short_run(Abar, Mb, Pe):
    """AD: Y = Abar + Mb/P. Solve alpha P^2 + bq P - Mb = 0."""
    bq = Yn - alpha * Pe - Abar
    P = (-bq + math.sqrt(bq * bq + 4 * alpha * Mb)) / (2 * alpha)
    return P, Abar + Mb / P

for label, Abar, Mb in [('start', 1200, 800), ('G + 20', 1240, 800),
                        ('M + 80', 1200, 880)]:
    P, Y = short_run(Abar, Mb, Pe=1.0)
    PL = Mb / (Yn - Abar)                # long run: Y = Yn on AD
    print(f'{label:7}: short run P = {P:.4f}, Y = {Y:.1f};'
          f' long run P = {PL:.4f}')`,
            output: `start  : short run P = 1.0000, Y = 2000.0; long run P = 1.0000
G + 20 : short run P = 1.0224, Y = 2022.4; long run P = 1.0526
M + 80 : short run P = 1.0434, Y = 2043.4; long run P = 1.1000`,
            explain: [
              'AD is written as Y = Ā + M̃/P with Ā = (h/D)A and M̃ = (b/D)M, so Ā = 1200 and M̃ = 800 in the baseline. A fiscal shock raises Ā; a monetary shock raises M̃.',
              '`short_run` multiplies the AD = SRAS condition by P and solves the quadratic, taking the positive root (the product of the roots is −M̃/α < 0, so exactly one root is positive).',
              'The long-run price level comes from putting Y = Yₙ into AD: P = M̃/(Yₙ − Ā). After M + 80 (a 10% rise) it is exactly 1.1.',
            ],
          },
          {
            t: 'p',
            text: "**From the short run to the long run.** The short-run equilibrium after the shock has P ≈ 1.0224 while firms expected 1. That cannot last: when firms next set their prices they will use the new information. The simplest assumption is that each period's expectation is last period's price level, `Pᵉ_t = P_(t−1)`. Each period SRAS shifts up, prices rise further, real balances fall, the interest rate rises, and output falls back towards Yₙ. The process stops only when P = Pᵉ, which by SRAS means Y = Yₙ: the economy is back on LRAS.",
          },
          {
            t: 'chart',
            chart: {
              title: 'AD-AS: a demand shock and the return to natural output',
              xlabel: 'output Y (£ billion)',
              ylabel: 'price level P',
              series: [
                {
                  kind: 'line',
                  x: [1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, 2030, 2040, 2050, 2060, 2070, 2080, 2090, 2100, 2110, 2120, 2130, 2140, 2150],
                  y: [1.143, 1.127, 1.111, 1.096, 1.081, 1.067, 1.053, 1.039, 1.026, 1.013, 1, 0.9877, 0.9756, 0.9639, 0.9524, 0.9412, 0.9302, 0.9195, 0.9091, 0.8989, 0.8889, 0.8791, 0.8696, 0.8602, 0.8511, 0.8421],
                  label: 'AD',
                },
                {
                  kind: 'line',
                  x: [1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, 2030, 2040, 2050, 2060, 2070, 2080, 2090, 2100, 2110, 2120, 2130, 2140, 2150],
                  y: [1.212, 1.194, 1.176, 1.159, 1.143, 1.127, 1.111, 1.096, 1.081, 1.067, 1.053, 1.039, 1.026, 1.013, 1, 0.9877, 0.9756, 0.9639, 0.9524, 0.9412, 0.9302, 0.9195, 0.9091, 0.8989, 0.8889, 0.8791],
                  label: 'AD′ (G + 20)',
                  dashed: true,
                },
                { kind: 'line', x: [1900, 2150], y: [0.9, 1.15], label: 'SRAS, Pᵉ = 1' },
                {
                  kind: 'line',
                  x: [1900, 2150],
                  y: [0.9526, 1.203],
                  label: 'SRAS, Pᵉ = 1.0526',
                  dashed: true,
                },
                { kind: 'line', x: [2000, 2000], y: [0.85, 1.2], label: 'LRAS' },
              ],
              marks: [
                { x: 2000, y: 1, label: 'E' },
                { x: 2022, y: 1.022, label: 'S: short run' },
                { x: 2000, y: 1.053, label: 'L: long run' },
              ],
            },
          },
          {
            t: 'code',
            title: 'Adjustment over time',
            code: `import math
from bedrock import plot, show

alpha, Yn = 1000.0, 2000.0

def short_run(Abar, Mb, Pe):
    bq = Yn - alpha * Pe - Abar
    P = (-bq + math.sqrt(bq * bq + 4 * alpha * Mb)) / (2 * alpha)
    return P, Abar + Mb / P

Pe, Ys, Ps = 1.0, [], []
print(' t      Pe       P        Y       r')
for t in range(1, 11):
    P, Y = short_run(1240, 800, Pe)       # G + 20 from t = 1 on
    r = 0.02 * 620 - 0.01 * 800 / P       # interest rate along AD
    if t <= 6 or t == 10:
        print(f'{t:2d} {Pe:7.4f} {P:7.4f} {Y:8.1f} {r:7.3f}')
    Ys.append(Y)
    Ps.append(P)
    Pe = P                                # expectations catch up
plot(range(1, 11), Ys, label='output Y')
show(title='Output returns to natural output', xlabel='period',
     ylabel='Y (£ billion)')`,
            output: ` t      Pe       P        Y       r
 1  1.0000  1.0224   2022.4   4.576
 2  1.0224  1.0352   2012.8   4.672
 3  1.0352  1.0426   2007.3   4.727
 4  1.0426  1.0468   2004.2   4.758
 5  1.0468  1.0492   2002.5   4.775
 6  1.0492  1.0507   2001.4   4.786
10  1.0522  1.0524   2000.2   4.798`,
            explain: [
              "Each pass through the loop is one period: firms expect last period's price level, AD and SRAS determine this period's P and Y, and then `Pe = P` updates the expectation.",
              'Output jumps to 2022.4 and then falls back towards 2000, while P climbs from 1.0224 towards 800/760 ≈ 1.0526. The interest rate climbs from 4 towards 4.8.',
              'The economy is not at rest until Y = Yₙ; then the whole of the fiscal expansion has gone into prices and the interest rate.',
            ],
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The long run: neutrality and full crowding out',
            text: [
              'In long-run equilibrium Y = Yₙ, whatever G and M are. Then:',
              '**Money is neutral.** From AD, Yₙ = Ā + M̃/P, so M/P is pinned down. A rise in M raises P in the same proportion and leaves Y, r and real balances unchanged.',
              '**Fiscal expansion is fully crowded out.** IS at Y = Yₙ reads (1 − c)Yₙ + b·r = A. So Δr = ΔG/b and ΔI = −b·Δr = −ΔG: every pound of extra government spending displaces a pound of investment.',
            ],
          },
          {
            t: 'example',
            title: 'The long run after a fiscal and a monetary expansion',
            question: 'Find the long-run equilibrium (P, r, I) after (a) G + 20, (b) M + 80, starting from the baseline.',
            steps: [
              '(a) In the long run Y = 2000. AD′: 2000 = 1240 + 800/P, so P = 800/760 ≈ 1.0526: prices are 5.26% higher.',
              'From IS with Y = 2000 and A = 620: 0.25 × 2000 + 25r = 620, so r = 120/25 = 4.8, and I = 350 − 25 × 4.8 = 230.',
              'Investment has fallen from 250 to 230, by exactly the £20 billion rise in G: full crowding out. Real balances are 800/1.0526 = 760, down 40, which is why r rose.',
              '(b) AD after M + 80: 2000 = 1200 + 880/P, so P = 880/800 = 1.1.',
              'Real balances 880/1.1 = 800, unchanged; LM and IS are back where they started, so r = 4 and I = 250.',
            ],
            answer: '(a) P ≈ 1.0526, r = 4.8, I = 230: the composition of output shifts from private investment to government spending. (b) P = 1.1, r = 4, I = 250: a 10% rise in money ends as a 10% rise in prices and nothing else.',
          },
          {
            t: 'p',
            text: '**How fast is the adjustment?** Near the long-run point L, replace AD by its tangent line, Y ≈ Yₙ − β(P − P_L), where β = 800/P_L² ≈ 722 is minus the slope of AD′ at L. SRAS says Y = Yₙ + α(P_t − P_(t−1)). Equating, α(P_t − P_(t−1)) = −β(P_t − P_L), which rearranges to `P_t − P_L = [α/(α + β)]·(P_(t−1) − P_L)`. The gap shrinks by the same factor ρ = α/(α + β) ≈ 1000/1722 ≈ 0.58 each period: a first-order linear difference equation whose solution is a geometric sequence. Such equations are the subject of econ-difference-equations.',
          },
          {
            t: 'check',
            q: 'Why must every short-run equilibrium with P ≠ Pᵉ be temporary, under the assumption Pᵉ_t = P_(t−1)?',
            a: 'Because next period Pᵉ is updated to the price that actually occurred, which shifts SRAS. The economy can only stay put when the expectation is already correct, P = Pᵉ, and SRAS then says Y = Yₙ. So the only resting point is on LRAS.',
          },
          {
            t: 'p',
            text: "**Supply shocks.** Not every disturbance comes from demand. A sharp rise in world energy prices raises firms' costs at every level of output, so they raise prices: SRAS shifts **up**. Model it as a cost-push term z: `P = Pᵉ + λ(Y − Yₙ) + z`. With AD unchanged, the economy moves up and to the left along AD: prices rise **and** output falls. This combination is called **stagflation**, as in the oil shocks of the 1970s. It poses a dilemma that demand shocks do not: if the central bank expands AD to protect output, prices rise even further; if it holds AD steady, output recovers only slowly as prices drift back down. A permanent fall in productivity is different again: it lowers Yₙ, moving LRAS to the left, so prices end up permanently higher and output permanently lower.",
          },
          {
            t: 'code',
            title: 'A temporary supply shock and stagflation',
            code: `import math

alpha, Yn = 1000.0, 2000.0

def short_run(Abar, Mb, Pe, z=0.0):
    """SRAS with cost push: Y = Yn + alpha (P - Pe - z)."""
    bq = Yn - alpha * (Pe + z) - Abar
    P = (-bq + math.sqrt(bq * bq + 4 * alpha * Mb)) / (2 * alpha)
    return P, Abar + Mb / P

Pe = 1.0
for t in range(1, 7):
    z = 0.03 if t == 1 else 0.0           # a one-period 3% cost shock
    P, Y = short_run(1200, 800, Pe, z)
    infl = 100 * (P / Pe - 1)             # % above the expected level
    print(f't = {t}: P = {P:.4f} ({infl:+.2f}%), Y = {Y:.1f}')
    Pe = P

# A permanent 2% fall in natural output: the new long run
Yn2 = 0.98 * Yn
print(f'permanent shock: long run P = {800 / (Yn2 - 1200):.4f}, Y = {Yn2:.0f}')`,
            output: `t = 1: P = 1.0168 (+1.68%), Y = 1986.8
t = 2: P = 1.0094 (-0.73%), Y = 1992.6
t = 3: P = 1.0052 (-0.41%), Y = 1995.8
t = 4: P = 1.0029 (-0.23%), Y = 1997.7
t = 5: P = 1.0016 (-0.13%), Y = 1998.7
t = 6: P = 1.0009 (-0.07%), Y = 1999.3
permanent shock: long run P = 1.0526, Y = 1960`,
            explain: [
              'In period 1 the cost push moves SRAS up by 0.03: the price level rises 1.68% while output falls to about 1986.8. That is stagflation in one line.',
              "Afterwards prices are a little below last period's level each time, so SRAS drifts back down and output recovers towards 2000. The shock is temporary, but its effects linger because expectations adjust slowly.",
              'A permanent 2% fall in natural output to 1960 needs P = 800/(1960 − 1200) ≈ 1.0526 to keep demand equal to the new, lower supply.',
            ],
          },
          {
            t: 'chart',
            chart: {
              title: 'Output after a demand shock and after a supply shock',
              xlabel: 'period',
              ylabel: 'output Y (£ billion)',
              series: [
                {
                  kind: 'line',
                  x: [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
                  y: [2000, 2000, 2022, 2013, 2007, 2004, 2002, 2001, 2001, 2000, 2000, 2000, 2000, 2000, 2000],
                  label: 'G + 20 from period 1',
                },
                {
                  kind: 'line',
                  x: [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
                  y: [2000, 2000, 1987, 1993, 1996, 1998, 1999, 1999, 2000, 2000, 2000, 2000, 2000, 2000, 2000],
                  label: 'one-period cost push in period 1',
                },
                { kind: 'line', x: [-1, 13], y: [2000, 2000], label: 'natural output Yₙ', dashed: true },
              ],
            },
          },
          {
            t: 'note',
            text: 'Short run: SRAS slopes up because some prices are set in advance using Pᵉ, so demand shocks change output and prices. Long run: Pᵉ catches up, the economy returns to LRAS at Yₙ, money is neutral and fiscal expansion is fully crowded out.',
          },
          {
            t: 'p',
            text: '**Pitfalls.** (1) LRAS is vertical because of what determines output in the long run, not because firms do not care about prices. (2) Do not shift SRAS when only P changes: a higher P is a movement along SRAS; a higher Pᵉ (or a cost shock) shifts it. (3) The adaptive rule Pᵉ_t = P_(t−1) is a simplification. If people understand the model, they may expect the long-run price level straight away and the adjustment is faster; econ-rational-expectations develops this. (4) The model here describes the level of prices. Real economies have ongoing inflation, so the next lesson, econ-phillips-curve, rewrites the same ideas in terms of inflation and unemployment.',
          },
        ],
        practice: [
          {
            q: 'In the sticky-price model, 40% of firms set their prices in advance (s = 0.4) and the flexible firms use a = 0.002 per £ billion. Derive the SRAS curve with Yₙ = 2000 and Pᵉ = 1, and find P when Y = 2030. How does SRAS change if s rises to 0.8?',
            a: 'λ = (1 − s)a/s = 0.6 × 0.002/0.4 = 0.003, so SRAS is P = 1 + 0.003(Y − 2000), or Y = 2000 + 333.3(P − 1). At Y = 2030, P = 1 + 0.003 × 30 = 1.09. With s = 0.8, λ = 0.2 × 0.002/0.8 = 0.0005, so SRAS becomes much flatter: P = 1 + 0.0005(Y − 2000), and Y = 2030 needs only P = 1.015. The more prices are sticky, the more a demand shock changes output rather than prices.',
          },
          {
            q: 'Using the baseline AD curve Y = 1200 + 800/P and LRAS Y = 2000, find the long-run price level, interest rate and investment after G rises by 40. Show that investment falls by exactly 40.',
            a: 'AD becomes Y = 2 × 640 + 800/P = 1280 + 800/P. In the long run 2000 = 1280 + 800/P, so P = 800/720 ≈ 1.1111. From IS at Y = 2000: 0.25 × 2000 + 25r = 640, so r = 140/25 = 5.6. Investment I = 350 − 25 × 5.6 = 210, down from 250: a fall of 40, equal to ΔG. Full crowding out.',
          },
          {
            q: 'Show that, near the long-run equilibrium, the price level follows P_t − P_L = ρ(P_(t−1) − P_L) with ρ = α/(α + β), where β is minus the slope of AD at P_L. Evaluate ρ for the G + 20 shock in the baseline, and estimate how many periods it takes for the price gap to fall below 1% of its initial size.',
            a: 'SRAS: Y_t = Yₙ + α(P_t − P_(t−1)). Linear AD near L: Y_t = Yₙ − β(P_t − P_L). Equate: α(P_t − P_(t−1)) = −β(P_t − P_L), so (α + β)(P_t − P_L) = α(P_(t−1) − P_L), giving the result. For AD′, Y = 1240 + 800/P, the slope at P_L = 800/760 is −800/P_L² ≈ −722, so β ≈ 722 and ρ ≈ 1000/1722 ≈ 0.581. The gap is ρⁿ times its starting size, and 0.581ⁿ < 0.01 when n > ln 0.01/ln 0.581 ≈ 8.5, so about 9 periods.',
          },
        ],
        exercises: [
          {
            task: 'After the money supply rises by 10% (M = 880), AD is Y = 1200 + 880/P and SRAS (with Pᵉ = 1) is Y = 2000 + 1000(P − 1). Solve the quadratic 1000P² + (2000 − 1000 − 1200)P − 880 = 0 for its positive root and print the short-run equilibrium as `P = 1.0434, Y = 2043.4`.',
            starter: `import math

a = 1000.0
bq = 2000 - 1000 * 1.0 - 1200
cq = -880.0

P = 1.0      # use the quadratic formula (the + root)
Y = 1200 + 880 / P
print(f'P = {P:.4f}, Y = {Y:.1f}')`,
            hint: 'P = (−bq + √(bq² − 4·a·cq))/(2a). Use `math.sqrt`.',
            solution: `import math

a = 1000.0
bq = 2000 - 1000 * 1.0 - 1200
cq = -880.0

P = (-bq + math.sqrt(bq * bq - 4 * a * cq)) / (2 * a)
Y = 1200 + 880 / P
print(f'P = {P:.4f}, Y = {Y:.1f}')`,
            output: `P = 1.0434, Y = 2043.4`,
          },
          {
            task: 'In the baseline economy G rises by 40, so A = 640 and AD is Y = 2A + 800/P. In the long run Y = 2000. Find the long-run price level, then the interest rate from IS, r = (A − 0.25 × 2000)/25, and investment I = 350 − 25r. Print `P = 1.1111, r = 5.60, I = 210.0`.',
            starter: `A, Yn = 640.0, 2000.0

P = 1.0     # solve Yn = 2*A + 800/P
r = 0.0
I = 0.0
print(f'P = {P:.4f}, r = {r:.2f}, I = {I:.1f}')`,
            hint: 'From Yₙ = 2A + 800/P, P = 800/(Yₙ − 2A).',
            solution: `A, Yn = 640.0, 2000.0

P = 800 / (Yn - 2 * A)
r = (A - 0.25 * Yn) / 25
I = 350 - 25 * r
print(f'P = {P:.4f}, r = {r:.2f}, I = {I:.1f}')`,
            output: `P = 1.1111, r = 5.60, I = 210.0`,
          },
          {
            task: "Simulate the adjustment after G + 20 (AD: Y = 1240 + 800/P; SRAS: Y = 2000 + 1000(P − Pᵉ); Pᵉ = 1 in period 1, and Pᵉ = last period's P afterwards). Use the `short_run` function in the starter and print periods 1 to 5 as `t = 1: P = 1.0224, Y = 2022.4`.",
            starter: `import math

def short_run(Abar, Mb, Pe, alpha=1000.0, Yn=2000.0):
    bq = Yn - alpha * Pe - Abar
    P = (-bq + math.sqrt(bq * bq + 4 * alpha * Mb)) / (2 * alpha)
    return P, Abar + Mb / P

Pe = 1.0
for t in range(1, 6):
    P, Y = short_run(1240, 800, Pe)
    print(f't = {t}: P = {P:.4f}, Y = {Y:.1f}')
    # update the expectation here`,
            hint: "After printing, set `Pe = P` so that next period's firms expect this period's price level.",
            solution: `import math

def short_run(Abar, Mb, Pe, alpha=1000.0, Yn=2000.0):
    bq = Yn - alpha * Pe - Abar
    P = (-bq + math.sqrt(bq * bq + 4 * alpha * Mb)) / (2 * alpha)
    return P, Abar + Mb / P

Pe = 1.0
for t in range(1, 6):
    P, Y = short_run(1240, 800, Pe)
    print(f't = {t}: P = {P:.4f}, Y = {Y:.1f}')
    Pe = P`,
            output: `t = 1: P = 1.0224, Y = 2022.4
t = 2: P = 1.0352, Y = 2012.8
t = 3: P = 1.0426, Y = 2007.3
t = 4: P = 1.0468, Y = 2004.2
t = 5: P = 1.0492, Y = 2002.5`,
          },
        ],
      },
      {
        id: 'econ-phillips-curve',
        title: 'The Phillips curve, the NAIRU and disinflation',
        summary: 'Derive the expectations-augmented Phillips curve from aggregate supply and Okun’s law, explain the NAIRU and why there is no long-run trade-off, and calculate the unemployment cost of bringing inflation down.',
        blocks: [
          {
            t: 'p',
            text: 'The AD-AS model of econ-aggregate-supply is about the **level** of prices: a shock raises P, and the economy settles at a new, higher price level. Real economies are different. Prices rise almost every year, and what people, firms and the Bank of England care about is the **rate** of inflation, π, the percentage change in the price level. This lesson rewrites aggregate supply in terms of inflation and unemployment. The result, the Phillips curve, is one of the most famous and most argued-over relationships in economics, and it is the second of the three equations in the New Keynesian model (econ-new-keynesian).',
          },
          {
            t: 'p',
            text: '**A little history.** In 1958 the economist A. W. Phillips, working at the London School of Economics, plotted the rate of change of money wages against unemployment in the UK from 1861 to 1957 and found a remarkably stable downward-sloping curve: when unemployment was low, wages rose fast. In 1960 Paul Samuelson and Robert Solow recast it for price inflation and suggested it offered a **menu**: a government could choose lower unemployment if it accepted higher inflation. Within a decade Milton Friedman and Edmund Phelps argued that the menu was an illusion, and the 1970s, when inflation and unemployment rose together, seemed to prove them right. Their argument is the heart of this lesson.',
          },
          {
            t: 'p',
            text: "**From SRAS to the Phillips curve.** Start from SRAS in proportional form: the price level is above what was expected by an amount that rises with the output gap, `p_t − pᵉ_t = κ·(Y_t − Yₙ)/Yₙ`, where p = ln P, so that differences in p are percentage differences (see Exponentials and logarithms). Subtract last year's log price level p_(t−1) from both sides. On the left, p_t − p_(t−1) is the inflation rate π_t, and pᵉ_t − p_(t−1) is **expected inflation** πᵉ_t. So `π_t = πᵉ_t + κ·(output gap)`, where κ measures how strongly prices respond to demand. Inflation is above expected inflation when output is above its natural level.",
          },
          {
            t: 'box',
            kind: 'rule',
            title: "Okun's law",
            text: [
              'Unemployment moves opposite to output. In gap form: `(Y − Yₙ)/Yₙ = −ω·(u − uₙ)`, where u is the unemployment rate and uₙ is its natural rate.',
              'In growth form: `u_t − u_(t−1) = −β·(g_t − ḡ)`, where g_t is output growth and ḡ is normal growth: unemployment rises when the economy grows more slowly than normal.',
              'Arthur Okun found the relationship in US data in 1962. The coefficients differ across countries and decades; here we use ω = 2 and β = 0.5 (illustrative): 1 point of extra unemployment goes with output 2% below natural, and growth 1 point below normal raises unemployment by 0.5 points.',
            ],
          },
          {
            t: 'p',
            text: "Put Okun's law into the inflation equation: π_t = πᵉ_t − κω(u_t − uₙ). Write φ = κω. This is the modern Phillips curve. The slope φ is larger when prices are more flexible (κ large: fewer sticky prices in the model of econ-aggregate-supply) and when unemployment moves a lot with output (ω large).",
          },
          {
            t: 'box',
            kind: 'model',
            title: 'The expectations-augmented Phillips curve',
            text: [
              '`π_t = πᵉ_t − φ·(u_t − uₙ) + ε_t`, with φ > 0.',
              'π_t is inflation, πᵉ_t expected inflation, u_t unemployment, ε_t a supply shock (for example an energy price rise).',
              '**Short run**: for given expectations, lower unemployment means higher inflation: a downward-sloping curve through (uₙ, πᵉ).',
              '**Long run**: expectations are correct, πᵉ = π, so with no supply shock u = uₙ whatever the inflation rate. The long-run Phillips curve is **vertical** at uₙ: there is no lasting trade-off.',
              'Illustrative numbers used below: uₙ = 4.5% and φ = 0.5.',
            ],
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'The NAIRU',
            text: [
              'The **NAIRU** (non-accelerating inflation rate of unemployment) is the unemployment rate at which inflation is equal to expected inflation, so it has no tendency to rise or fall. In the model it is uₙ.',
              'It is not a constant of nature. It depends on how well jobs and workers are matched, on the bargaining power of workers and firms, and on taxes and benefits, and it can only be estimated, with wide margins of error.',
            ],
          },
          {
            t: 'chart',
            chart: {
              title: 'Short-run Phillips curves and the vertical long-run curve',
              xlabel: 'unemployment u (%)',
              ylabel: 'inflation π (%)',
              series: [
                { kind: 'line', x: [2, 9], y: [3.25, -0.25], label: 'short run, πᵉ = 2%' },
                { kind: 'line', x: [2, 9], y: [6.25, 2.75], label: 'short run, πᵉ = 5%', dashed: true },
                { kind: 'line', x: [2, 9], y: [9.25, 5.75], label: 'short run, πᵉ = 8%', dashed: true },
                { kind: 'line', x: [4.5, 4.5], y: [0, 10], label: 'long run: u = uₙ' },
              ],
              marks: [
                { x: 4.5, y: 2, label: 'π = πᵉ = 2' },
                { x: 3.5, y: 2.5, label: 'A' },
                { x: 4.5, y: 5, label: 'B' },
              ],
            },
          },
          {
            t: 'p',
            text: '**Adaptive expectations.** How do people form πᵉ? The simplest assumption, as in the last lesson, is that they expect this year to be like last year: `πᵉ_t = π_(t−1)`. The Phillips curve then becomes `π_t − π_(t−1) = −φ(u_t − uₙ)`: unemployment below the NAIRU makes inflation **rise**, year after year. This is the **accelerationist** Phillips curve. Follow it on the chart. Starting with inflation steady at 2%, the government pushes unemployment down to 3.5%. Inflation rises to 2.5% (point A). Next year people expect 2.5%, the short-run curve shifts up, and holding u at 3.5% now needs inflation of 3%. Keeping unemployment below the NAIRU needs ever-rising inflation; when the government gives up, unemployment returns to uₙ with inflation stuck at its new, higher level (point B if it went on for six years).',
          },
          {
            t: 'example',
            title: 'The cost of holding unemployment down',
            question: 'Inflation has been steady at 2%, with uₙ = 4.5% and φ = 0.5, and expectations are adaptive. The government holds unemployment at 3.5% for four years, then lets it return to 4.5%. Find inflation in each year.',
            steps: [
              'Each year Δπ = −φ(u − uₙ) = −0.5 × (3.5 − 4.5) = +0.5 points.',
              'Year 1: π = 2 + 0.5 = 2.5%. Year 2: 3%. Year 3: 3.5%. Year 4: 4%.',
              'Year 5: u = 4.5, so Δπ = 0 and π stays at 4%. It stays there for as long as u = uₙ.',
              'To get inflation back to 2% the government would now need unemployment above 4.5%: four point-years of extra unemployment if φ = 0.5 (for example 5.5% for four years).',
            ],
            answer: 'Four years of unemployment 1 point below the NAIRU permanently raise inflation from 2% to 4%. The trade-off is between the level of unemployment now and the change in inflation, not its level.',
          },
          {
            t: 'code',
            title: 'Short-run curves and the accelerationist trap',
            code: `from bedrock import plot, show

un, phi = 4.5, 0.5

def phillips(u, pi_expected):
    return pi_expected - phi * (u - un)

for pe in [2, 5, 8]:
    us = [2 + 0.5 * i for i in range(15)]
    plot(us, [phillips(u, pe) for u in us], label=f'expected {pe}%')
show(title='One short-run Phillips curve per expected inflation',
     xlabel='unemployment (%)', ylabel='inflation (%)')

pi = 2.0                      # steady inflation to begin with
for year in range(1, 9):
    u = 3.5 if year <= 6 else 4.5
    pi = phillips(u, pi)      # adaptive: expect last year's inflation
    print(f'year {year}: u = {u}%, inflation = {pi:.1f}%')`,
            output: `year 1: u = 3.5%, inflation = 2.5%
year 2: u = 3.5%, inflation = 3.0%
year 3: u = 3.5%, inflation = 3.5%
year 4: u = 3.5%, inflation = 4.0%
year 5: u = 3.5%, inflation = 4.5%
year 6: u = 3.5%, inflation = 5.0%
year 7: u = 4.5%, inflation = 5.0%
year 8: u = 4.5%, inflation = 5.0%`,
            explain: [
              '`phillips(u, pi_expected)` is π = πᵉ − φ(u − uₙ). Each short-run curve crosses the vertical line u = 4.5 at its own expected inflation.',
              "The loop feeds each year's inflation back in as next year's expectation. That one line, `pi = phillips(u, pi)`, is adaptive expectations.",
              'Six years at 3.5% raise inflation by 0.5 points a year, to 5%; when unemployment returns to 4.5%, inflation stays at 5%. That is point B on the chart.',
            ],
          },
          {
            t: 'check',
            q: "Under adaptive expectations, unemployment is at 5.5% and uₙ = 4.5%, φ = 0.5. Last year's inflation was 3%. What is inflation this year, and what would make it stop falling?",
            a: 'π = 3 − 0.5 × (5.5 − 4.5) = 2.5%. Inflation keeps falling by 0.5 points a year as long as unemployment stays 1 point above the NAIRU. It stops falling only when u returns to uₙ = 4.5%.',
          },
          {
            t: 'p',
            text: '**Disinflation.** Now run the trap backwards. Suppose inflation is stuck at 5% and the central bank wants it at its 2% target. Under adaptive expectations the only way is to hold unemployment above the NAIRU for a while. How much unemployment does it take? Add up the accelerationist equation over the years of the disinflation. The left-hand side **telescopes**: (π₁ − π₀) + (π₂ − π₁) + … + (π_T − π_(T−1)) = π_T − π₀. So the total is fixed by the start and end points, whatever the path.',
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'The sacrifice ratio under adaptive expectations',
            text: [
              'Summing π_t − π_(t−1) = −φ(u_t − uₙ) from t = 1 to T gives `Σ(u_t − uₙ) = (π₀ − π_T)/φ`.',
              'Cutting inflation by 1 point costs 1/φ **point-years** of unemployment above the NAIRU (one point-year is unemployment 1 point above uₙ for one year), however the disinflation is timed.',
              "By Okun's law each point-year costs ω% of a year's output, so the **sacrifice ratio** (lost output, in % of a year's output, per point of disinflation) is ω/φ. With ω = 2 and φ = 0.5 it is 4 (illustrative).",
            ],
          },
          {
            t: 'example',
            title: 'Cold turkey or gradual?',
            question: 'Inflation is 5% and the target is 2%, with uₙ = 4.5%, φ = 0.5 and ω = 2. Compare (a) cold turkey: unemployment at 6.5% for as long as needed; (b) gradualism: unemployment at 5% for as long as needed. Find the time taken, the total excess unemployment and the output lost in each case, for natural output of £2000 billion (illustrative).',
            steps: [
              '(a) Δπ = −0.5 × 2 = −1 point a year: inflation goes 4%, 3%, 2%, so 3 years. Excess unemployment: 2 × 3 = 6 point-years.',
              '(b) Δπ = −0.5 × 0.5 = −0.25 points a year: 3/0.25 = 12 years. Excess unemployment: 0.5 × 12 = 6 point-years.',
              'Both match the theorem: (π₀ − π_T)/φ = (5 − 2)/0.5 = 6 point-years.',
              "Output lost: by Okun's law, 6 point-years × ω = 2 gives 12% of a year's output, either way. At £2000 billion a year that is about £240 billion in total, a sacrifice ratio of 12/3 = 4.",
            ],
            answer: 'Both routes cost 6 point-years of unemployment and about £240 billion of lost output; cold turkey packs the pain into 3 years, gradualism spreads it over 12. With adaptive expectations, speed changes the timing of the cost, not its size.',
          },
          {
            t: 'code',
            title: 'Sacrifice ratios by simulation',
            code: `un, phi, omega, Yn = 4.5, 0.5, 2.0, 2000.0

def disinflate(u_level, pi0=5.0, target=2.0):
    """Hold u at u_level until inflation reaches the target."""
    pi, years, excess = pi0, 0, 0.0
    while pi > target + 1e-9:
        pi = pi - phi * (u_level - un)
        years += 1
        excess += u_level - un
    return years, excess

for name, u_level in [('cold turkey', 6.5), ('gradual', 5.0),
                      ('very gradual', 4.75)]:
    years, excess = disinflate(u_level)
    lost = omega * excess / 100 * Yn       # £ billion
    print(f'{name:12}: {years:2d} years, {excess:4.1f} point-years,'
          f' output lost £{lost:.0f}bn, ratio {omega * excess / 3:.1f}')`,
            output: `cold turkey :  3 years,  6.0 point-years, output lost £240bn, ratio 4.0
gradual     : 12 years,  6.0 point-years, output lost £240bn, ratio 4.0
very gradual: 24 years,  6.0 point-years, output lost £240bn, ratio 4.0`,
            explain: [
              '`disinflate` applies π_t = π_(t−1) − φ(u − uₙ) until inflation reaches 2%, counting years and adding up u − uₙ.',
              'Every policy needs 6 point-years: only the number of years changes, from 3 to 24. The tolerance `1e-9` stops rounding errors from adding an extra year.',
              'Lost output is ω × (point-years) per cent of Yₙ: 2 × 6 = 12% of £2000 billion = £240 billion. Dividing 12% by the 3 points of disinflation gives the sacrifice ratio 4.',
            ],
          },
          {
            t: 'p',
            text: "**Closing the model: demand, Okun and the Phillips curve together.** So far the central bank simply chose u. In reality it controls demand, and unemployment follows. A simple way to connect the pieces is to let real output growth be money growth minus inflation, g_t = g_m − π_t (if spending is proportional to real balances M/P, its growth rate is the growth of M minus the growth of P; compare the AD curve Y = Ā + M̃/P of econ-aggregate-demand). With Okun's law in growth form and the accelerationist Phillips curve, each year (u_t, π_t) solves two linear equations:",
          },
          {
            t: 'matrix',
            label: '[ J | right-hand side ] =',
            rows: [['1', '−β', 'u_(t−1) − β(g_m − ḡ)'], ['φ', '1', 'π_(t−1) + φ·uₙ']],
            aug: 2,
          },
          {
            t: 'p',
            text: "The first row is Okun's law with g_t = g_m − π_t substituted in; the second is the Phillips curve. In a steady state u = uₙ and π = g_m − ḡ: inflation equals money growth minus normal growth, a long-run version of the neutrality result. With β = φ = 0.5 the matrix is [[1, −0.5], [0.5, 1]] with determinant 1.25, so each year's system has a unique solution. Writing x_t = (u_t, π_t), the solution is x_t = J⁻¹x_(t−1) + constant, and J⁻¹ = [[0.8, 0.4], [−0.4, 0.8]]: a rotation combined with a shrink (see Matrices as transformations). Its eigenvalues are 0.8 ± 0.4i, complex, with modulus √0.8 ≈ 0.894, so the economy spirals in towards the steady state (Eigenvalues and eigenvectors; econ-multiplier-accelerator explains why complex roots mean cycles).",
          },
          {
            t: 'code',
            title: 'A disinflation in the full model',
            code: `import numpy as np
from bedrock import plot, show

beta, phi, un, gbar = 0.5, 0.5, 4.5, 2.0
J = np.array([[1.0, -beta], [phi, 1.0]])
assert abs(np.linalg.det(J)) > 1e-12

u, pi, gm = 4.5, 5.0, 4.0     # money growth cut from 7% to 4%
us, pis = [u], [pi]
for t in range(1, 26):
    rhs = np.array([u - beta * (gm - gbar), pi + phi * un])
    u, pi = (float(v) for v in np.linalg.solve(J, rhs))
    us.append(u)
    pis.append(pi)
    if t <= 6 or t in (10, 25):
        print(f'year {t:2d}: u = {u:5.2f}%, inflation = {pi:5.2f}%')

ev = sorted(np.linalg.eigvals(np.linalg.inv(J)), key=lambda z: z.imag)
z = ev[1]
print(f'eigenvalues {z.real:.3f} ± {z.imag:.3f}i, modulus {abs(z):.3f}')
plot(range(26), us, label='unemployment')
plot(range(26), pis, label='inflation')
show(title='Disinflation with adaptive expectations', xlabel='year',
     ylabel='%')`,
            output: `year  1: u =  5.70%, inflation =  4.40%
year  2: u =  6.42%, inflation =  3.44%
year  3: u =  6.61%, inflation =  2.38%
year  4: u =  6.34%, inflation =  1.46%
year  5: u =  5.76%, inflation =  0.83%
year  6: u =  5.04%, inflation =  0.56%
year 10: u =  3.52%, inflation =  1.93%
year 25: u =  4.35%, inflation =  2.10%
eigenvalues 0.800 ± 0.400i, modulus 0.894`,
            explain: [
              'Each year the code solves J·(u_t, π_t) = right-hand side, exactly the augmented matrix above. Steady inflation was 5% with money growth 7%; money growth is cut to 4% in year 1.',
              'Unemployment rises to a peak of 6.6% in year 3 while inflation falls, then **overshoots**: inflation falls to about 0.6% before rising back to 2%, and unemployment dips below the NAIRU on the way.',
              'The eigenvalues of J⁻¹ are sorted by imaginary part, because their order can differ between computers. Modulus 0.894 < 1 means the cycles die away: the economy is stable, but it takes about 13.6 years per cycle (2π divided by the angle 0.464 of the eigenvalue).',
            ],
          },
          {
            t: 'chart',
            chart: {
              title: 'Unemployment and inflation after money growth is cut from 7% to 4%',
              xlabel: 'year',
              ylabel: 'per cent',
              series: [
                {
                  kind: 'line',
                  x: [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
                  y: [4.5, 4.5, 5.7, 6.42, 6.612, 6.343, 5.76, 5.041, 4.357, 3.839, 3.557, 3.52, 3.686, 3.982, 4.322, 4.63, 4.85, 4.956, 4.95, 4.855, 4.708, 4.549, 4.412, 4.32, 4.282, 4.296, 4.347],
                  label: 'unemployment u',
                },
                {
                  kind: 'line',
                  x: [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
                  y: [5, 5, 4.4, 3.44, 2.384, 1.462, 0.8326, 0.5623, 0.6336, 0.9639, 1.435, 1.925, 2.332, 2.592, 2.681, 2.616, 2.441, 2.212, 1.987, 1.81, 1.706, 1.682, 1.726, 1.816, 1.925, 2.027, 2.103],
                  label: 'inflation π',
                },
                { kind: 'line', x: [-1, 25], y: [4.5, 4.5], label: 'NAIRU 4.5%', dashed: true },
                { kind: 'line', x: [-1, 25], y: [2, 2], label: 'target 2%', dashed: true },
              ],
            },
          },
          {
            t: 'note',
            text: 'With adaptive expectations, there is a short-run trade-off between unemployment and inflation but no long-run one. Unemployment below the NAIRU makes inflation accelerate; bringing inflation down costs (π₀ − π_T)/φ point-years of unemployment however it is timed.',
          },
          {
            t: 'p',
            text: '**Uses and limits.** The Phillips curve is how central banks think about the link between the labour market and inflation: if unemployment is well below estimates of the NAIRU, they expect inflationary pressure. Supply shocks (ε_t) shift the curve: when energy prices surged in 2022, UK CPI inflation reached 11.1% in October 2022 even though the rise did not start in the labour market. Two warnings. First, the adaptive-expectations result that disinflation must be costly depends on expectations being backward-looking. If people believe a credible central bank, expected inflation can fall quickly and the sacrifice ratio can be much smaller: this is the rational-expectations critique (econ-rational-expectations) and the reason modern central banks care so much about credibility. Second, in econ-estimation you will fit a Phillips curve to data by least squares and see how imprecise estimates of φ and uₙ can be.',
          },
        ],
        practice: [
          {
            q: "Prices are sticky so that π = πᵉ + 0.4 × (output gap in %), and Okun's law in gap form has ω = 2.5. Derive the Phillips curve in terms of unemployment and state φ. If πᵉ = 2%, uₙ = 5% and u = 4%, what is inflation?",
            a: 'The output gap in % is −ω(u − uₙ) = −2.5(u − uₙ). So π = πᵉ + 0.4 × (−2.5)(u − uₙ) = πᵉ − 1.0 × (u − uₙ), and φ = κω = 0.4 × 2.5 = 1. With πᵉ = 2, uₙ = 5 and u = 4: π = 2 − 1 × (4 − 5) = 3%.',
          },
          {
            q: 'Two years of data from an economy with adaptive expectations: in year A unemployment was 3.5% and inflation rose by 0.5 points; in year B unemployment was 6.5% and inflation fell by 1 point. Assuming Δπ = −φ(u − uₙ), find φ and the NAIRU.',
            a: 'Year A: 0.5 = −φ(3.5 − uₙ). Year B: −1 = −φ(6.5 − uₙ). Subtract the first from the second: −1.5 = −φ(6.5 − 3.5) = −3φ, so φ = 0.5. Then 0.5 = −0.5(3.5 − uₙ), so 3.5 − uₙ = −1 and uₙ = 4.5%. (With many years of data you would fit the line by least squares instead: econ-estimation.)',
          },
          {
            q: "Okun's law in growth form is u_t − u_(t−1) = −0.5(g_t − 2). Unemployment starts at the NAIRU, 4.5%, and inflation at 3%, with φ = 0.5 and adaptive expectations. Output grows by 0.5% in year 1 and 1% in year 2. Find unemployment and inflation in each year.",
            a: 'Year 1: Δu = −0.5 × (0.5 − 2) = +0.75, so u = 5.25%. Δπ = −0.5 × (5.25 − 4.5) = −0.375, so π = 2.625%. Year 2: Δu = −0.5 × (1 − 2) = +0.5, so u = 5.75%. Δπ = −0.5 × (5.75 − 4.5) = −0.625, so π = 2.0%. Slow growth has raised unemployment and, through the Phillips curve, brought inflation down to 2%.',
          },
          {
            q: 'Prove that under adaptive expectations the total excess unemployment needed to cut inflation from π₀ to π_T is (π₀ − π_T)/φ, whatever the path, and use it to find the cost of cutting inflation from 6% to 2% when φ = 0.8 and ω = 2.',
            a: "For each year π_t − π_(t−1) = −φ(u_t − uₙ). Add these from t = 1 to T. On the left every intermediate π cancels (π₁ appears once with + and once with −, and so on), leaving π_T − π₀. On the right we get −φΣ(u_t − uₙ). So Σ(u_t − uₙ) = (π₀ − π_T)/φ. For 6% → 2% with φ = 0.8: 4/0.8 = 5 point-years of unemployment, and by Okun's law 2 × 5 = 10% of a year's output. The sacrifice ratio is 10/4 = 2.5.",
          },
        ],
        exercises: [
          {
            task: 'Inflation starts at 2%, uₙ = 4.5%, φ = 0.5, and expectations are adaptive. Unemployment is held at 3% for five years. Print inflation in each year as `year 1: inflation = 2.75%`.',
            starter: `un, phi = 4.5, 0.5
pi = 2.0
u = 3.0

for year in range(1, 6):
    # update pi using the accelerationist Phillips curve
    print(f'year {year}: inflation = {pi:.2f}%')`,
            hint: 'Each year, before printing, set `pi = pi - phi * (u - un)`.',
            solution: `un, phi = 4.5, 0.5
pi = 2.0
u = 3.0

for year in range(1, 6):
    pi = pi - phi * (u - un)
    print(f'year {year}: inflation = {pi:.2f}%')`,
            output: `year 1: inflation = 2.75%
year 2: inflation = 3.50%
year 3: inflation = 4.25%
year 4: inflation = 5.00%
year 5: inflation = 5.75%`,
          },
          {
            task: "A central bank cuts inflation from 8% to 2% using the path of unemployment `[7.5, 7.5, 6.5, 6.5, 5.5, 5.5]` (one value per year), with uₙ = 4.5%, φ = 0.5 and ω = 2. Compute inflation at the end, the total excess unemployment and the output lost as a percentage of a year's output, and print `final inflation = 2.0%, excess = 12.0 point-years, output lost = 24.0%`.",
            starter: `un, phi, omega = 4.5, 0.5, 2.0
path = [7.5, 7.5, 6.5, 6.5, 5.5, 5.5]
pi = 8.0
excess = 0.0

for u in path:
    pass    # update pi and excess here

lost = 0.0
print(f'final inflation = {pi:.1f}%, excess = {excess:.1f} point-years,'
      f' output lost = {lost:.1f}%')`,
            hint: 'In the loop: `pi -= phi * (u - un)` and `excess += u - un`. Then lost output is ω × excess.',
            solution: `un, phi, omega = 4.5, 0.5, 2.0
path = [7.5, 7.5, 6.5, 6.5, 5.5, 5.5]
pi = 8.0
excess = 0.0

for u in path:
    pi -= phi * (u - un)
    excess += u - un

lost = omega * excess
print(f'final inflation = {pi:.1f}%, excess = {excess:.1f} point-years,'
      f' output lost = {lost:.1f}%')`,
            output: `final inflation = 2.0%, excess = 12.0 point-years, output lost = 24.0%`,
          },
          {
            task: 'In the full model, J = [[1, −β], [φ, 1]] with β = φ = 0.5, uₙ = 4.5, ḡ = 2. Start from u = 4.5 and π = 8 with money growth cut to g_m = 4. Solve J·(u₁, π₁) = (u₀ − β(g_m − ḡ), π₀ + φ·uₙ) with numpy for the first year and print `u = 6.90%, inflation = 6.80%`.',
            starter: `import numpy as np

beta, phi, un, gbar = 0.5, 0.5, 4.5, 2.0
u0, pi0, gm = 4.5, 8.0, 4.0

J = np.array([[1.0, 0.0], [0.0, 1.0]])    # put the model matrix here
rhs = np.array([0.0, 0.0])                # and the right-hand side here
u1, pi1 = np.linalg.solve(J, rhs)
print(f'u = {float(u1):.2f}%, inflation = {float(pi1):.2f}%')`,
            hint: 'J = [[1, −β], [φ, 1]] and the right-hand side is [u0 − β(gm − gbar), pi0 + φ·un].',
            solution: `import numpy as np

beta, phi, un, gbar = 0.5, 0.5, 4.5, 2.0
u0, pi0, gm = 4.5, 8.0, 4.0

J = np.array([[1.0, -beta], [phi, 1.0]])
rhs = np.array([u0 - beta * (gm - gbar), pi0 + phi * un])
u1, pi1 = np.linalg.solve(J, rhs)
print(f'u = {float(u1):.2f}%, inflation = {float(pi1):.2f}%')`,
            output: `u = 6.90%, inflation = 6.80%`,
          },
        ],
      },
    ],
  },
];
