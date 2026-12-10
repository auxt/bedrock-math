import type { ClassUnit, ClassLesson } from './types';

// Economic models: growth, modern macro models.

const SOLOW: ClassLesson = {
  id: 'econ-solow',
  title: 'The Solow growth model',
  summary: 'Build the Solow model from Cobb–Douglas production, find its steady state, and show why economies converge to it and what the saving rate does.',
  blocks: [
    { t: 'p', text: 'Every model so far in this class has been about the **short run**: a few quarters or years in which prices are sticky, demand moves output and policy can help. Over decades a different question takes over. Why is output per person in some countries ten times higher than in others, and why does output per worker keep rising? A difference of 1% a year in growth looks tiny, but over 70 years it compounds into a factor of 1.01⁷⁰ ≈ 2 (see Exponential growth). This unit answers the question with the model that Robert Solow and, independently, Trevor Swan published in 1956, and which still frames almost every discussion of growth.' },
    { t: 'p', text: 'The model has one good, made from capital K (machines, buildings, roads) and labour L with the Cobb–Douglas production function from the lesson on production: Y = K^α L^(1−α), with 0 < α < 1. Two properties matter. It has **constant returns to scale**: double both K and L and Y doubles. And it has **diminishing returns** to each input on its own: the marginal product of capital ∂Y/∂K = αK^(α−1)L^(1−α) falls as K rises with L held fixed (see Partial derivatives).' },
    { t: 'p', text: 'Constant returns let us measure everything **per worker**. Divide both sides by L: Y/L = K^α L^(1−α)/L = K^α/L^α = (K/L)^α. Write k = K/L for capital per worker and y = Y/L for output per worker, so y = f(k) = k^α. The whole economy is now described by one number, k. The graph of k^α rises steeply at first and then flattens: the first machine a worker gets adds a lot, the hundredth adds very little.' },
    { t: 'p', text: 'Where does capital come from? In a closed economy with no government, output is either consumed or invested: Y = C + I, the national accounts identity with G = NX = 0. Solow’s key simplification is that households save a fixed fraction s of output, so C = (1 − s)Y and investment equals saving: I = sY. Meanwhile machines wear out: a fraction δ of the capital stock is lost each year to **depreciation**. So next year’s capital is this year’s, plus investment, minus wear: Kₜ₊₁ = Kₜ + sYₜ − δKₜ. Hold the workforce L fixed for now (population growth arrives in the next lesson) and divide by L to get the same equation per worker.' },
    { t: 'box', kind: 'model', title: 'The Solow model (fixed workforce)', text: [
      'Production per worker: yₜ = kₜ^α, with 0 < α < 1.',
      'Saving and consumption: investment per worker is s yₜ, consumption per worker is cₜ = (1 − s) yₜ.',
      'Capital accumulation: kₜ₊₁ = kₜ + s kₜ^α − δ kₜ, so the change is Δk = s k^α − δ k.',
      's k^α is **actual investment** per worker; δ k is **break-even investment**, the amount needed just to replace worn-out machines.',
    ] },
    { t: 'p', text: 'The equation Δk = s k^α − δ k is a first-order **non-linear** difference equation, a cousin of the linear ones in the lesson on difference equations. Capital per worker rises when investment beats wear and falls when wear wins. A **steady state** is a value k* at which the two balance, so k stops changing: s k*^α = δ k*. Divide by k*^α to get s/δ = k*^(1−α), and take the power 1/(1 − α):' },
    { t: 'box', kind: 'theorem', title: 'The Solow steady state', text: [
      'k* = (s/δ)^(1/(1−α)),  y* = (k*)^α = (s/δ)^(α/(1−α)),  c* = (1 − s) y*.',
      'For any starting k₀ > 0 the economy converges to k*: capital per worker rises when k < k* and falls when k > k*.',
      'Near k* the gap k − k* shrinks by the factor 1 − (1 − α)δ each year.',
    ] },
    { t: 'example', title: 'Finding the steady state', question: 'Take α = 1/3, a saving rate s = 0.24 and depreciation δ = 0.06. Find k*, y* and c*, and check that investment equals break-even investment there.', steps: [
      'The ratio s/δ = 0.24/0.06 = 4.',
      'The power is 1/(1 − α) = 1/(2/3) = 1.5, so k* = 4^1.5 = 8.',
      'Output per worker is y* = 8^(1/3) = 2.',
      'Consumption per worker is c* = (1 − 0.24) × 2 = 1.52.',
      'Check: investment s y* = 0.24 × 2 = 0.48 and break-even investment δ k* = 0.06 × 8 = 0.48. They match, so k stays put.',
    ], answer: 'k* = 8, y* = 2 and c* = 1.52 (in units of output per worker); at k* investment and depreciation are both 0.48.' },
    { t: 'chart', chart: {
      title: 'The Solow diagram (α = 1/3, s = 0.24, δ = 0.06)',
      xlabel: 'capital per worker k',
      ylabel: 'per worker',
      series: [
        { kind: 'line', label: 'output y = k^α', x: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.25, 7.5, 7.75, 8, 8.25, 8.5, 8.75, 9, 9.25, 9.5, 9.75, 10, 10.25, 10.5, 10.75, 11, 11.25, 11.5, 11.75, 12, 12.25, 12.5, 12.75, 13, 13.25, 13.5, 13.75, 14], y: [0, 0.63, 0.7937, 0.9086, 1, 1.077, 1.145, 1.205, 1.26, 1.31, 1.357, 1.401, 1.442, 1.481, 1.518, 1.554, 1.587, 1.62, 1.651, 1.681, 1.71, 1.738, 1.765, 1.792, 1.817, 1.842, 1.866, 1.89, 1.913, 1.935, 1.957, 1.979, 2, 2.021, 2.041, 2.061, 2.08, 2.099, 2.118, 2.136, 2.154, 2.172, 2.19, 2.207, 2.224, 2.241, 2.257, 2.273, 2.289, 2.305, 2.321, 2.336, 2.351, 2.366, 2.381, 2.396, 2.41] },
        { kind: 'line', label: 'investment s k^α', x: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.25, 7.5, 7.75, 8, 8.25, 8.5, 8.75, 9, 9.25, 9.5, 9.75, 10, 10.25, 10.5, 10.75, 11, 11.25, 11.5, 11.75, 12, 12.25, 12.5, 12.75, 13, 13.25, 13.5, 13.75, 14], y: [0, 0.1512, 0.1905, 0.2181, 0.24, 0.2585, 0.2747, 0.2892, 0.3024, 0.3145, 0.3257, 0.3362, 0.3461, 0.3555, 0.3644, 0.3729, 0.381, 0.3888, 0.3962, 0.4034, 0.4104, 0.4171, 0.4236, 0.43, 0.4361, 0.4421, 0.4479, 0.4536, 0.4591, 0.4645, 0.4698, 0.4749, 0.48, 0.4849, 0.4898, 0.4946, 0.4992, 0.5038, 0.5083, 0.5127, 0.5171, 0.5213, 0.5255, 0.5297, 0.5338, 0.5378, 0.5417, 0.5456, 0.5495, 0.5533, 0.557, 0.5607, 0.5643, 0.5679, 0.5715, 0.575, 0.5784] },
        { kind: 'line', label: 'break-even δk', dashed: true, x: [0, 14], y: [0, 0.84] },
      ],
      marks: [{ x: 8, y: 0.48, label: 'E: k* = 8' }, { x: 8, y: 2, label: 'y* = 2' }],
    } },
    { t: 'p', text: 'Read the diagram from left to right. To the left of E the investment curve lies above the break-even line, so Δk > 0 and capital per worker grows. To the right of E the line is above the curve, so capital shrinks. Why must the curve cross the line exactly once? Divide both by k: investment per unit of capital is s k^(α−1), which falls steadily from very large (near k = 0) towards zero (for large k), while break-even needs a constant δ per unit. A falling function meets a constant once. This is diminishing returns at work: if each extra machine added as much as the last (α = 1), there would be no steady state and capital could grow for ever.' },
    {
      t: 'code',
      title: 'Steady state by formula and by simulation',
      code: `alpha, s, delta = 1/3, 0.24, 0.06

# the formula k* = (s/δ)^(1/(1−α))
k_star = (s / delta) ** (1 / (1 - alpha))
y_star = k_star ** alpha
c_star = (1 - s) * y_star
print(f'formula: k* = {k_star:.3f}, y* = {y_star:.3f}, c* = {c_star:.3f}')

# simulation: k(t+1) = k(t) + s k(t)^α − δ k(t), starting poor
k = 2.0
for t in range(1, 201):
    k = k + s * k ** alpha - delta * k
    if t in (10, 25, 50, 100, 200):
        print(f'year {t:3d}: k = {k:.4f}')`,
      output: `formula: k* = 8.000, y* = 2.000, c* = 1.520
year  10: k = 3.6929
year  25: k = 5.5225
year  50: k = 7.0706
year 100: k = 7.8770
year 200: k = 7.9979`,
      explain: [
        '`k_star` is the steady-state formula. The tiny rounding in `**` is hidden by printing 3 decimals.',
        'The loop is the accumulation equation itself: each pass adds investment `s * k ** alpha` and removes depreciation `delta * k`.',
        'Starting from k = 2, a quarter of the steady state, capital per worker climbs towards 8 and never overshoots: the convergence is monotonic.',
      ],
    },
    { t: 'p', text: 'Why is convergence monotonic, and how fast is it? Write the model as kₜ₊₁ = g(kₜ) with g(k) = (1 − δ)k + s k^α. Near the steady state, replace g by its tangent line (linear approximation): kₜ₊₁ − k* ≈ g′(k*)(kₜ − k*). This is a first-order linear difference equation in the gap, and from the lesson on difference equations it converges monotonically when 0 < g′(k*) < 1. Now g′(k) = 1 − δ + sα k^(α−1), and at the steady state s k*^(α−1) = δ, so g′(k*) = 1 − δ + αδ = 1 − (1 − α)δ.' },
    { t: 'p', text: 'With α = 1/3 and δ = 0.06 that is 1 − (2/3)(0.06) = 0.96: each year 4% of the remaining gap closes. The **half-life**, the time to close half the gap, solves 0.96ⁿ = 0.5, so n = ln 0.5/ln 0.96 ≈ 17 years. The speed (1 − α)δ is small because only a few per cent of capital wears out each year and because diminishing returns set in gradually; the larger α, the slower the convergence. Studies of regions and countries often find speeds nearer 2% a year, which fits a larger share for capital in a broad sense (including skills) than 1/3.' },
    {
      t: 'code',
      title: 'Measuring the speed of convergence',
      code: `import math

alpha, s, delta = 1/3, 0.24, 0.06
k_star = (s / delta) ** (1 / (1 - alpha))
theory = 1 - (1 - alpha) * delta

k = 2.0
for t in range(1, 61):
    k_next = k + s * k ** alpha - delta * k
    ratio = (k_next - k_star) / (k - k_star)
    if t in (1, 10, 30, 60):
        print(f'year {t:2d}: gap ratio = {ratio:.4f}')
    k = k_next

print(f'theory 1 − (1 − α)δ = {theory:.4f}')
half = math.log(0.5) / math.log(theory)
print(f'half-life = {half:.1f} years')`,
      output: `year  1: gap ratio = 0.9696
year 10: gap ratio = 0.9656
year 30: gap ratio = 0.9621
year 60: gap ratio = 0.9606
theory 1 − (1 − α)δ = 0.9600
half-life = 17.0 years`,
      explain: [
        '`ratio` is the gap next year divided by the gap this year. If the linear approximation holds, it should be close to g′(k*) = 0.96.',
        'Far below the steady state (year 1) the ratio is a little higher than 0.96, because g(k) is concave and lies below its tangent line; as k approaches k* the ratio settles on the theoretical value.',
        'The half-life uses logarithms: 0.96ⁿ = 0.5 gives n = ln 0.5/ln 0.96 (see Exponentials and logarithms).',
      ],
    },
    { t: 'p', text: 'The growth rate of capital per worker is Δk/k = s k^(α−1) − δ. Because k^(α−1) falls as k rises, an economy further below its steady state grows faster. This is **conditional convergence**: poor economies catch up with rich ones, but only if they share the same saving rate, depreciation and technology, and so the same steady state. Economies with different s converge to different steady states, which is why the model does not predict that every country ends up equally rich.' },
    { t: 'check', q: 'Two economies share α = 1/3, s = 0.24 and δ = 0.06. One has k = 2, the other k = 6. Which one’s capital per worker grows faster, and by roughly how much?', a: 'Δk/k = 0.24 k^(−2/3) − 0.06. At k = 2: 0.24 × 0.63 − 0.06 ≈ 0.091, about 9.1% a year. At k = 6: 0.24 × 0.303 − 0.06 ≈ 0.013, about 1.3%. The poorer economy grows about seven times faster, because its marginal product of capital is much higher.' },
    {
      t: 'code',
      title: 'Poorer economies grow faster',
      code: `from bedrock import plot, show

alpha, s, delta = 1/3, 0.24, 0.06
for k in [2, 4, 6, 8, 12]:
    growth = round(s * k ** (alpha - 1) - delta, 6) + 0.0
    print(f'k = {k:2d}: capital grows {100 * growth:5.2f}% a year')

for k0 in [2, 14]:
    k, path = k0, [k0]
    for t in range(80):
        k = k + s * k ** alpha - delta * k
        path.append(k)
    plot(range(81), path, label=f'start at k = {k0}')
plot([0, 80], [8, 8], label='steady state k* = 8')
show(title='Convergence from below and above', xlabel='year',
     ylabel='capital per worker')`,
      output: `k =  2: capital grows  9.12% a year
k =  4: capital grows  3.52% a year
k =  6: capital grows  1.27% a year
k =  8: capital grows  0.00% a year
k = 12: capital grows -1.42% a year`,
      explain: [
        'The growth rate s k^(α−1) − δ is positive below k* = 8, zero at it and negative above it. It is largest for the poorest economy. `round(…, 6) + 0.0` turns a tiny rounding error at k = 8 into a clean 0.00 rather than −0.00.',
        'The chart starts one economy below and one above the steady state. Both approach 8, quickly at first and then more slowly, because the gap shrinks by the same 4% of itself each year.',
      ],
    },
    { t: 'p', text: 'Now the policy question that made the model famous: what happens if a country saves more? The formula k* = (s/δ)^(1/(1−α)) says a higher s raises k* and y*. But it does not raise the long-run **growth rate**: in the steady state k and y are constant, whatever s is. A higher saving rate buys a higher **level** of output per worker, plus a burst of faster growth while the economy moves to its new steady state. Long-run growth in output per worker needs something the model has not yet got: technology that improves over time.' },
    { t: 'example', title: 'A rise in the saving rate', question: 'The economy is in the steady state of the first example (k = 8, y = 2) when the saving rate rises permanently from 0.24 to 0.30. Find the new steady state, consumption just after the change and in the new steady state, and the growth of output in the first year.', steps: [
      'New steady state: s/δ = 0.30/0.06 = 5, so k* = 5^1.5 ≈ 11.18 and y* = 5^0.5 ≈ 2.236.',
      'Long-run consumption: c* = (1 − 0.30) × 2.236 ≈ 1.565, up from 1.52.',
      'Just after the change capital is still 8 (it takes time to build machines), so output is still 2, but consumption drops to 0.70 × 2 = 1.40. Saving more means consuming less now.',
      'First-year capital: k₁ = 8 + 0.30 × 2 − 0.06 × 8 = 8 + 0.60 − 0.48 = 8.12, a rise of 1.5%.',
      'Output grows by (8.12/8)^(1/3) − 1 ≈ 0.5%. Growth then fades as k approaches 11.18.',
    ], answer: 'k* rises to about 11.18 and y* to about 2.236. Consumption first falls from 1.52 to 1.40, then climbs to about 1.565. Output grows about 0.5% in the first year, then less each year until growth stops at the new steady state.' },
    {
      t: 'code',
      title: 'More saving: always better?',
      code: `alpha, delta = 1/3, 0.06

print(' s     k*      y*     c*')
for s in [0.1, 0.2, 0.24, 0.3, 0.4, 0.5, 0.6]:
    k = (s / delta) ** (1 / (1 - alpha))
    y = k ** alpha
    c = (1 - s) * y
    print(f'{s:.2f} {k:6.2f}  {y:.3f}  {c:.3f}')`,
      output: ` s     k*      y*     c*
0.10   2.15  1.291  1.162
0.20   6.09  1.826  1.461
0.24   8.00  2.000  1.520
0.30  11.18  2.236  1.565
0.40  17.21  2.582  1.549
0.50  24.06  2.887  1.443
0.60  31.62  3.162  1.265`,
      explain: [
        'Each row is a different steady state. k* and y* rise with s without limit (up to s = 1).',
        'Steady-state consumption c* = (1 − s) y* rises at first, peaks, then falls: past some point, extra saving only feeds the depreciation of an ever larger capital stock. The next lesson finds the peak exactly.',
      ],
    },
    { t: 'note', text: 'Common slips. (1) A higher saving rate raises the **level** of output per worker, not its long-run growth rate. (2) The steady state is not a state of no activity: investment is positive, it just equals depreciation. (3) Diminishing returns (α < 1) are what make the steady state exist; with α = 1 the model becomes the “AK” model, in which saving does raise the growth rate for ever. (4) In the steady state total output Y = yL is constant only because L is fixed here; with a growing workforce Y grows too, as the next lesson shows.' },
    { t: 'p', text: 'The Solow model takes the saving rate as given. That leaves two questions, which the next two lessons answer: which saving rate is best for steady-state consumption (the **golden rule**), and what saving rate would households choose themselves if they weighed consumption today against consumption tomorrow (the **Ramsey–Cass–Koopmans** model). Adding technology growth will also give the model what it is missing: growth that never stops.' },
  ],
  practice: [
    { q: 'An economy has y = k^0.5, a saving rate of 0.2 and depreciation of 0.05. Find k*, y* and c*, and check that investment equals depreciation at the steady state.', a: 's/δ = 0.2/0.05 = 4 and 1/(1 − α) = 2, so k* = 4² = 16, y* = √16 = 4 and c* = 0.8 × 4 = 3.2. Investment is 0.2 × 4 = 0.8 and depreciation is 0.05 × 16 = 0.8, so they match.' },
    { q: 'For the economy in the first problem, show that g′(k*) = 1 − (1 − α)δ, where g(k) = (1 − δ)k + s k^α, and use it to find the share of the gap to the steady state that closes each year and the half-life.', a: 'g′(k) = 1 − δ + sα k^(α−1). At the steady state s k*^α = δ k*, so s k*^(α−1) = δ and g′(k*) = 1 − δ + αδ = 1 − (1 − α)δ. Here that is 1 − 0.5 × 0.05 = 0.975, so 2.5% of the gap closes each year. The half-life solves 0.975ⁿ = 0.5: n = ln 0.5/ln 0.975 ≈ 27.4 years.' },
    { q: 'Still with y = k^0.5, s = 0.2 and δ = 0.05, find the growth rate of capital per worker when k = 4 and when k = 9. What does the comparison illustrate?', a: 'Δk/k = s k^(−0.5) − δ. At k = 4: 0.2 × 0.5 − 0.05 = 0.05, so 5% a year. At k = 9: 0.2/3 − 0.05 ≈ 0.0167, about 1.7% a year. The economy further below its steady state (k* = 16) grows faster: conditional convergence, caused by diminishing returns to capital.' },
  ],
  exercises: [
    {
      task: 'An economy has α = 0.3, s = 0.25 and δ = 0.08. Compute its steady-state capital, output and consumption per worker and print them to 3 decimal places on one line, exactly as `k* = 5.092, y* = 1.630, c* = 1.222`.',
      starter: `alpha, s, delta = 0.3, 0.25, 0.08

k_star = 0.0   # use k* = (s/δ)^(1/(1−α))
y_star = 0.0
c_star = 0.0
print(f'k* = {k_star:.3f}, y* = {y_star:.3f}, c* = {c_star:.3f}')`,
      hint: 'In Python the power 1/(1 − α) is `** (1 / (1 - alpha))`. Then y* = k*^α and c* = (1 − s) y*.',
      solution: `alpha, s, delta = 0.3, 0.25, 0.08

k_star = (s / delta) ** (1 / (1 - alpha))
y_star = k_star ** alpha
c_star = (1 - s) * y_star
print(f'k* = {k_star:.3f}, y* = {y_star:.3f}, c* = {c_star:.3f}')`,
      output: `k* = 5.092, y* = 1.630, c* = 1.222`,
    },
    {
      task: 'With α = 1/3, s = 0.24 and δ = 0.06 (so k* = 8), start from k = 1 and step the Solow equation forward one year at a time. Find the first year in which k is above 90% of k* (above 7.2) and print it with the value of k to 3 decimal places, as `year 60: k = 7.225`.',
      starter: `alpha, s, delta = 1/3, 0.24, 0.06
k = 1.0
year = 0
# step k forward until it is above 7.2, counting the years

print(f'year {year}: k = {k:.3f}')`,
      hint: 'Use a `while k <= 7.2:` loop. Inside it, update k with k + s k^α − δ k and add 1 to `year`.',
      solution: `alpha, s, delta = 1/3, 0.24, 0.06
k = 1.0
year = 0
while k <= 0.9 * 8:
    k = k + s * k ** alpha - delta * k
    year += 1
print(f'year {year}: k = {k:.3f}')`,
      output: `year 60: k = 7.225`,
    },
  ],
};

const GOLDEN: ClassLesson = {
  id: 'econ-golden-rule',
  title: 'The golden rule, technology and growth accounting',
  summary: 'Find the saving rate that maximises steady-state consumption, add population and technology growth through effective workers, and measure the Solow residual.',
  blocks: [
    { t: 'p', text: 'The last lesson ended with a puzzle. In the Solow model with α = 1/3 and δ = 0.06, steady-state consumption per worker was 1.52 at a saving rate of 0.24, rose to 1.565 at 0.30, but fell to 1.443 at 0.50. Saving more raises output, yet past some point consumption falls. Consumption is what people actually enjoy, so which saving rate gives the most of it in the steady state? Edmund Phelps called the answer, in 1961, the **golden rule of accumulation**: each generation saves for the next as it would have wished the previous one to save for it.' },
    { t: 'p', text: 'The trick is to choose k* rather than s. In any steady state investment equals depreciation, s f(k*) = δk*, so consumption per worker is c* = f(k*) − s f(k*) = f(k*) − δk*. Each steady state is a point on the output curve minus the cost of keeping its capital intact. Maximise over k with ordinary calculus (see Differentiation): dc*/dk = f′(k) − δ = 0, and the second derivative f″(k) < 0 confirms a maximum. The golden-rule capital stock k_g satisfies f′(k_g) = δ: the last unit of capital adds exactly as much output as it costs to maintain.' },
    { t: 'box', kind: 'theorem', title: 'The golden rule', text: [
      'Steady-state consumption per worker c* = f(k*) − δk* is largest at the capital stock k_g where f′(k_g) = δ.',
      'With f(k) = k^α this gives α k_g^(α−1) = δ, so k_g = (α/δ)^(1/(1−α)).',
      'The saving rate that leads there is s_g = δk_g/f(k_g) = α: save exactly capital’s share of output.',
      'If s > s_g the economy is **dynamically inefficient**: saving less would raise consumption now and in every later year.',
    ] },
    { t: 'p', text: 'Why is the golden-rule saving rate equal to α? With Cobb–Douglas production the elasticity of output with respect to capital is constant: f′(k) × k/f(k) = αk^(α−1) × k/k^α = α. At the golden rule f′(k_g) = δ, so δk_g/f(k_g) = α. But δk_g/f(k_g) is the saving rate that holds k_g steady. A neat way to say it: at the golden rule, all capital income is reinvested and all labour income is consumed.' },
    { t: 'example', title: 'The golden rule for our economy', question: 'With α = 1/3 and δ = 0.06, find k_g, y_g, c_g and s_g. Compare c_g with the steady-state consumption 1.52 at s = 0.24.', steps: [
      'α/δ = (1/3)/0.06 ≈ 5.556, and 1/(1 − α) = 1.5.',
      'k_g = 5.556^1.5 ≈ 13.09.',
      'y_g = k_g^(1/3) = 5.556^0.5 ≈ 2.357.',
      'c_g = y_g − δk_g ≈ 2.357 − 0.06 × 13.09 ≈ 2.357 − 0.786 = 1.571.',
      'Check the saving rate: s_g = δk_g/y_g ≈ 0.786/2.357 ≈ 0.333 = α.',
    ], answer: 'k_g ≈ 13.09, y_g ≈ 2.357, c_g ≈ 1.571 and s_g = 1/3. At s = 0.24 the economy saves too little for the golden rule, and its steady-state consumption 1.52 is about 3% lower than it could be.' },
    { t: 'chart', chart: {
      title: 'Steady-state consumption and the saving rate (α = 1/3, δ = 0.06)',
      xlabel: 'saving rate s',
      ylabel: 'steady-state consumption per worker c*',
      series: [
        { kind: 'line', label: 'c*(s)', x: [0.02, 0.04, 0.06, 0.08, 0.1, 0.12, 0.14, 0.16, 0.18, 0.2, 0.22, 0.24, 0.26, 0.28, 0.3, 0.32, 0.34, 0.36, 0.38, 0.4, 0.42, 0.44, 0.46, 0.48, 0.5, 0.52, 0.54, 0.56, 0.58, 0.6, 0.62, 0.64, 0.66, 0.68, 0.7, 0.72, 0.74, 0.76, 0.78, 0.8, 0.82, 0.84, 0.86, 0.88, 0.9], y: [0.5658, 0.7838, 0.94, 1.062, 1.162, 1.245, 1.314, 1.372, 1.42, 1.461, 1.494, 1.52, 1.54, 1.555, 1.565, 1.57, 1.571, 1.568, 1.56, 1.549, 1.535, 1.516, 1.495, 1.471, 1.443, 1.413, 1.38, 1.344, 1.306, 1.265, 1.222, 1.176, 1.128, 1.077, 1.025, 0.9699, 0.9131, 0.8542, 0.7932, 0.7303, 0.6654, 0.5987, 0.53, 0.4596, 0.3873] },
      ],
      marks: [{ x: 0.3333, y: 1.571, label: 'G: s = α = 1/3' }, { x: 0.24, y: 1.52, label: 's = 0.24' }],
    } },
    {
      t: 'code',
      title: 'Searching for the golden rule',
      code: `alpha, delta = 1/3, 0.06

def c_star(s):
    k = (s / delta) ** (1 / (1 - alpha))
    return (1 - s) * k ** alpha

best_s, best_c = 0.0, 0.0
for i in range(1, 1000):
    s = i / 1000
    if c_star(s) > best_c:
        best_s, best_c = s, c_star(s)
print(f'grid search: s = {best_s:.3f}, c* = {best_c:.4f}')

k_g = (alpha / delta) ** (1 / (1 - alpha))
print(f'formula:     s = {alpha:.3f}, c* = {k_g ** alpha - delta * k_g:.4f}')
mpk = alpha * k_g ** (alpha - 1)
print(f'check f′(k_g) = {mpk:.4f} = δ')`,
      output: `grid search: s = 0.333, c* = 1.5713
formula:     s = 0.333, c* = 1.5713
check f′(k_g) = 0.0600 = δ`,
      explain: [
        '`c_star(s)` computes the steady state for a given saving rate and returns (1 − s) y*. The loop tries s = 0.001, 0.002, …, 0.999 and keeps the best.',
        'The search lands on s = 0.333, matching s_g = α, and the two values of c* agree to 4 decimals.',
        'The last line checks the defining condition: at k_g the marginal product of capital αk^(α−1) equals the depreciation rate.',
      ],
    },
    { t: 'p', text: 'Does that mean every economy should move to the golden rule? Not necessarily, and the reason is the **transition**. If an economy saves more than s_g, cutting saving is a free lunch: consumption jumps up at once, and as capital falls towards k_g consumption stays above its old level all the way. But if it saves less than s_g, as ours does, reaching the golden rule means consuming less now in exchange for more later. Whether that is worth it depends on how much people value the future against the present, which is exactly what the Ramsey model in the next lesson adds.' },
    {
      t: 'code',
      title: 'The cost of moving to the golden rule',
      code: `from bedrock import plot, show

alpha, delta = 1/3, 0.06
k, s = 8.0, 1/3          # start at the s = 0.24 steady state
years, cons = [], []
for t in range(121):
    y = k ** alpha
    years.append(t)
    cons.append((1 - s) * y)
    k = k + s * y - delta * k

print(f'before the change: c = {0.76 * 2:.3f}')
print(f'year 0:  c = {cons[0]:.3f}')
first = next(t for t in years if cons[t] > 1.52)
print(f'first year above 1.52: {first}')
print(f'year 120: c = {cons[120]:.3f}')
plot(years, cons, label='consumption per worker')
plot([0, 120], [1.52, 1.52], label='old steady state')
show(title='Raising saving from 0.24 to 1/3', xlabel='year',
     ylabel='consumption per worker')`,
      output: `before the change: c = 1.520
year 0:  c = 1.333
first year above 1.52: 37
year 120: c = 1.570`,
      explain: [
        'The economy starts at k = 8, the steady state for s = 0.24, and the saving rate jumps to 1/3 in year 0. Output is still 2, so consumption falls from 1.52 to (2/3) × 2 ≈ 1.333 at once.',
        '`next(...)` finds the first year in which consumption beats its old level. It takes decades: the generations alive during the transition bear the cost, and later ones enjoy the gain.',
        'In the long run consumption approaches c_g ≈ 1.571.',
      ],
    },
    { t: 'check', q: 'In an economy with α = 0.4, households save 50% of output. Is it saving too much or too little for the golden rule, and what would happen to consumption if it saved less?', a: 'The golden-rule saving rate is s_g = α = 0.4. Saving 0.5 > 0.4 means the economy is dynamically inefficient: it has more capital than the golden rule. Cutting saving raises consumption immediately and keeps it higher than before in every year as capital falls towards k_g.' },
    { t: 'p', text: 'So far output per worker stops growing in the steady state, yet in reality it has grown for two centuries. Solow’s answer is **technology**. Write production as Y = K^α (AL)^(1−α), where A is the efficiency of labour. A worker with twice the efficiency counts as two workers, so AL is the number of **effective workers**. Let A grow at rate g and the workforce L at rate n. The trick of the last lesson works again if we measure everything per effective worker: k̃ = K/(AL) and ỹ = Y/(AL) = k̃^α, by constant returns to scale.' },
    { t: 'p', text: 'How does k̃ change? The growth rate of a ratio is (approximately, and exactly in continuous time) the growth rate of the top minus the growth rates of the bottom factors. Capital grows at (sY − δK)/K, while A and L grow at g and n. So Δk̃/k̃ ≈ sY/K − δ − g − n. Multiply by k̃ and use Y/K × k̃ = Y/(AL) = ỹ: Δk̃ ≈ s k̃^α − (n + g + δ) k̃. This is the old Solow equation with break-even investment n + g + δ instead of δ: capital per effective worker must also be shared with new workers and with each worker’s rising efficiency.' },
    { t: 'box', kind: 'model', title: 'Solow with population and technology growth', text: [
      'Production: Y = K^α (AL)^(1−α); per effective worker ỹ = k̃^α.',
      'Accumulation: Δk̃ = s k̃^α − (n + g + δ) k̃ (an approximation that is accurate when the rates are a few per cent).',
      'Steady state: k̃* = (s/(n + g + δ))^(1/(1−α)), ỹ* = (k̃*)^α, and the capital–output ratio is K/Y = s/(n + g + δ).',
      '**Balanced growth**: in the steady state output per worker and capital per worker grow at g, total output and capital grow at n + g, and K/Y is constant.',
      'Golden rule: f′(k̃_g) = n + g + δ, and still s_g = α with Cobb–Douglas.',
    ] },
    { t: 'example', title: 'A balanced growth path', question: 'Take α = 1/3, s = 0.24, population growth n = 0.01, technology growth g = 0.02 and δ = 0.05. Find the steady state per effective worker, the capital–output ratio, and how fast output per worker and total output grow.', steps: [
      'Break-even investment rate: n + g + δ = 0.01 + 0.02 + 0.05 = 0.08.',
      's/(n + g + δ) = 0.24/0.08 = 3, so k̃* = 3^1.5 ≈ 5.196 and ỹ* = 3^0.5 ≈ 1.732.',
      'Capital–output ratio: K/Y = k̃*/ỹ* = 5.196/1.732 = 3, which equals s/(n + g + δ).',
      'Output per worker Y/L = A ỹ*. Since ỹ* is constant, Y/L grows at the rate of A: 2% a year. It doubles in about ln 2/ln 1.02 ≈ 35 years.',
      'Total output Y = AL ỹ* grows at about n + g = 3% a year.',
    ], answer: 'k̃* ≈ 5.196, ỹ* ≈ 1.732 and K/Y = 3. Output per worker grows at 2% a year (the rate of technical progress) and total output at about 3%. The saving rate sets the level of the path; technology sets its slope.' },
    {
      t: 'code',
      title: 'Watching balanced growth emerge',
      code: `alpha, s, n, g, delta = 1/3, 0.24, 0.01, 0.02, 0.05
A, L, K = 1.0, 100.0, 100.0          # start with little capital
for t in range(1, 301):
    Y = K ** alpha * (A * L) ** (1 - alpha)
    y_old = Y / L
    K = (1 - delta) * K + s * Y
    A, L = A * (1 + g), L * (1 + n)
    if t in (10, 50, 300):
        Y_new = K ** alpha * (A * L) ** (1 - alpha)
        growth = (Y_new / L) / y_old - 1
        print(f'year {t:3d}: K/Y = {K / Y_new:.3f}, '
              f'output per worker grows {100 * growth:.2f}%')
print(f'exact limit of K/Y = {s / ((1 + n) * (1 + g) - 1 + delta):.3f}')`,
      output: `year  10: K/Y = 1.814, output per worker grows 3.85%
year  50: K/Y = 2.852, output per worker grows 2.14%
year 300: K/Y = 2.993, output per worker grows 2.00%
exact limit of K/Y = 2.993`,
      explain: [
        'This simulates the levels K, A and L directly, with no approximation: capital follows Kₜ₊₁ = (1 − δ)Kₜ + sYₜ, and A and L grow by fixed percentages.',
        'Starting with little capital, output per worker first grows faster than 2% (convergence), then settles at exactly 2%, the rate of technical progress.',
        'K/Y settles near 3. The exact discrete-time limit is s/((1 + n)(1 + g) − 1 + δ) ≈ 2.993, because (1.01)(1.02) = 1.0302 rather than 1.03: the formula n + g + δ is a very good approximation.',
      ],
    },
    { t: 'p', text: 'The model now explains steady growth, but only by assuming it: g comes from outside the model. Explaining where g comes from (research, ideas, education) is the job of **endogenous growth theory**, beyond this class. What we can do is measure how much growth comes from technology. This is **growth accounting**, also due to Solow (1957).' },
    { t: 'p', text: 'Write production with total factor productivity A in front: Y = A K^α L^(1−α). Take logarithms: ln Y = ln A + α ln K + (1 − α) ln L. Differentiate with respect to time using the chain rule, d(ln X)/dt = (dX/dt)/X, the growth rate of X: g_Y = g_A + α g_K + (1 − α) g_L. Output growth splits into productivity growth plus the growth of each input weighted by its share. We observe g_Y, g_K and g_L, so the leftover g_A, the **Solow residual**, can be computed.' },
    { t: 'p', text: 'Where does α come from? If firms are competitive, they rent capital up to the point where its rental price equals its marginal product, ∂Y/∂K = αY/K (see the lesson on production). Then total payments to capital are K × αY/K = αY: capital’s share of national income is α, and labour’s is 1 − α. So α can be read off the national accounts. In many rich economies labour’s share has been roughly 0.6 to 0.7, which is why α ≈ 1/3 is a common choice. Solow’s own study of the United States from 1909 to 1949 attributed roughly seven-eighths of the growth in output per hour to the residual.' },
    { t: 'box', kind: 'method', title: 'Growth accounting', text: [
      '1. Measure the growth rates of output, capital and labour (hours), preferably as log differences: g_X = ln Xₜ − ln Xₜ₋₁.',
      '2. Take α from capital’s share of income.',
      '3. Compute the Solow residual: g_A = g_Y − α g_K − (1 − α) g_L.',
      '4. Per worker: g_y = g_A + α g_k, where y = Y/L and k = K/L.',
    ] },
    { t: 'example', title: 'Accounting for 2.5% growth', question: 'Illustrative figures: in one year output grows by 2.5%, the capital stock by 3% and hours worked by 1%. Capital’s share is α = 0.3. How much of the growth is the Solow residual?', steps: [
      'Contribution of capital: α g_K = 0.3 × 3% = 0.9 percentage points.',
      'Contribution of labour: (1 − α) g_L = 0.7 × 1% = 0.7 percentage points.',
      'Residual: g_A = 2.5 − 0.9 − 0.7 = 0.9 percentage points.',
      'Share of growth from productivity: 0.9/2.5 = 36%.',
      'Per worker: output per hour grows 2.5 − 1 = 1.5%, capital per hour 3 − 1 = 2%, and 1.5 = 0.9 + 0.3 × 2. The same residual.',
    ], answer: 'The Solow residual is 0.9 percentage points, 36% of output growth; capital contributes 0.9 points and labour 0.7.' },
    {
      t: 'code',
      title: 'Growth accounting with log differences',
      code: `import numpy as np

# illustrative data for six years (output, capital, hours)
Y = np.array([100.0, 102.5, 104.6, 107.4, 109.0, 112.0])
K = np.array([300.0, 309.0, 318.6, 328.0, 337.5, 347.2])
L = np.array([50.0, 50.5, 50.9, 51.5, 51.8, 52.3])
alpha = 0.3

gY, gK, gL = (np.diff(np.log(v)) for v in (Y, K, L))
gA = gY - alpha * gK - (1 - alpha) * gL
for t in range(len(gA)):
    print(f'year {t + 1}: g_Y = {100 * gY[t]:.2f}%, '
          f'residual = {100 * gA[t]:.2f}%')
share = gA.sum() / gY.sum()
print(f'share of growth from productivity: {100 * share:.0f}%')`,
      output: `year 1: g_Y = 2.47%, residual = 0.89%
year 2: g_Y = 2.03%, residual = 0.56%
year 3: g_Y = 2.64%, residual = 0.95%
year 4: g_Y = 1.48%, residual = 0.22%
year 5: g_Y = 2.72%, residual = 1.19%
share of growth from productivity: 34%`,
      explain: [
        '`np.diff(np.log(v))` gives the log differences ln Xₜ − ln Xₜ₋₁ for every year at once. For small changes they are almost equal to percentage changes, and they add up neatly over time.',
        '`gA` applies the growth-accounting formula to whole arrays, one year per entry.',
        'The residual jumps around from year to year. It also picks up anything the inputs miss: how intensively machines are used, measurement errors and the quality of workers. Abramovitz called it “a measure of our ignorance”.',
      ],
    },
    { t: 'note', text: 'Common slips. (1) In the Solow model with technology, “steady state” means constant **per effective worker**: output per worker still grows at g. (2) The golden rule maximises steady-state consumption; it says nothing about the cost of getting there. (3) The residual g_A in Y = A K^α L^(1−α) is total factor productivity growth; if technology is written as labour efficiency in Y = K^α (AL)^(1−α), TFP growth equals (1 − α) times the growth of A. (4) A negative residual in a recession does not mean the economy forgot how to make things; it usually means machines and workers were used less intensively.' },
    { t: 'p', text: 'One question is left hanging: how much should a society save? The golden rule ignores impatience, and the Solow saving rate is just assumed. In the next lesson households choose their saving themselves, weighing consumption now against consumption later, and the economy follows a **saddle path** to a steady state with less capital than the golden rule.' },
  ],
  practice: [
    { q: 'For y = k^0.25 and δ = 0.05, find the golden-rule capital stock, output, consumption and saving rate.', a: 'f′(k) = 0.25 k^(−0.75) = 0.05 gives k^0.75 = 5, so k_g = 5^(4/3) ≈ 8.55. Then y_g = k_g^0.25 = 5^(1/3) ≈ 1.710, c_g = 1.710 − 0.05 × 8.55 ≈ 1.282, and s_g = δk_g/y_g ≈ 0.4275/1.710 = 0.25 = α.' },
    { q: 'An economy has α = 0.5, s = 0.2, n = 0.01, g = 0.02 and δ = 0.07. Find k̃*, ỹ* and K/Y, and say how fast total output, output per worker and capital per worker grow on the balanced growth path.', a: 'n + g + δ = 0.1, so s/(n + g + δ) = 2 and k̃* = 2² = 4, ỹ* = 2 and K/Y = 2. On the balanced growth path total output grows at about n + g = 3% a year, and output per worker and capital per worker both grow at g = 2%.' },
    { q: 'Illustrative figures: output grows by 3%, capital by 4% and hours by 0.5% in a year, and α = 0.35. Find the Solow residual and its share of output growth.', a: 'Capital contributes 0.35 × 4 = 1.4 points and labour 0.65 × 0.5 = 0.325 points, so the residual is 3 − 1.4 − 0.325 = 1.275 percentage points, which is 1.275/3 = 42.5% of growth.' },
  ],
  exercises: [
    {
      task: 'With α = 0.3 and δ = 0.05, compute steady-state consumption c* = (1 − s)(s/δ)^(α/(1−α)) for s = 0.01, 0.02, …, 0.99, find the saving rate that gives the largest c*, and print it as `best s = 0.30, c* = 1.509` (s to 2 decimals, c* to 3).',
      starter: `alpha, delta = 0.3, 0.05

best_s, best_c = 0.0, 0.0
for i in range(1, 100):
    s = i / 100
    # compute c* for this s and keep the best

print(f'best s = {best_s:.2f}, c* = {best_c:.3f}')`,
      hint: 'Inside the loop compute `c = (1 - s) * (s / delta) ** (alpha / (1 - alpha))` and, if it beats `best_c`, store both s and c.',
      solution: `alpha, delta = 0.3, 0.05

best_s, best_c = 0.0, 0.0
for i in range(1, 100):
    s = i / 100
    c = (1 - s) * (s / delta) ** (alpha / (1 - alpha))
    if c > best_c:
        best_s, best_c = s, c
print(f'best s = {best_s:.2f}, c* = {best_c:.3f}')`,
      output: `best s = 0.30, c* = 1.509`,
    },
    {
      task: 'Illustrative data: output Y = [200, 205, 209, 216], capital K = [600, 618, 635, 655] and hours L = [80, 81, 81.5, 82.5], with α = 0.35. Using log differences, print the Solow residual for each of the three years in per cent to 2 decimals, one line each, as `year 1: 0.63%`.',
      starter: `import numpy as np

Y = np.array([200.0, 205.0, 209.0, 216.0])
K = np.array([600.0, 618.0, 635.0, 655.0])
L = np.array([80.0, 81.0, 81.5, 82.5])
alpha = 0.35
# compute the growth rates and the residual here
`,
      hint: 'Growth rates are `np.diff(np.log(Y))` and so on. The residual is gY − α gK − (1 − α) gL; multiply by 100 for per cent.',
      solution: `import numpy as np

Y = np.array([200.0, 205.0, 209.0, 216.0])
K = np.array([600.0, 618.0, 635.0, 655.0])
L = np.array([80.0, 81.0, 81.5, 82.5])
alpha = 0.35
gY, gK, gL = np.diff(np.log(Y)), np.diff(np.log(K)), np.diff(np.log(L))
gA = gY - alpha * gK - (1 - alpha) * gL
for t in range(3):
    print(f'year {t + 1}: {100 * gA[t]:.2f}%')`,
      output: `year 1: 0.63%
year 2: 0.58%
year 3: 1.42%`,
    },
    {
      task: 'For α = 0.4, s = 0.3, n = 0.01, g = 0.015 and δ = 0.05, compute capital and output per effective worker in the steady state and the capital–output ratio, using the approximation n + g + δ. Print them to 3 decimals as `k = 10.079, y = 2.520, K/Y = 4.000`.',
      starter: `alpha, s, n, g, delta = 0.4, 0.3, 0.01, 0.015, 0.05

k = 0.0
y = 0.0
print(f'k = {k:.3f}, y = {y:.3f}, K/Y = {k / max(y, 1e-9):.3f}')`,
      hint: 'k̃* = (s/(n + g + δ))^(1/(1 − α)) and ỹ* = k̃*^α. The ratio K/Y equals k̃*/ỹ*.',
      solution: `alpha, s, n, g, delta = 0.4, 0.3, 0.01, 0.015, 0.05

k = (s / (n + g + delta)) ** (1 / (1 - alpha))
y = k ** alpha
print(f'k = {k:.3f}, y = {y:.3f}, K/Y = {k / max(y, 1e-9):.3f}')`,
      output: `k = 10.079, y = 2.520, K/Y = 4.000`,
    },
  ],
};

const RAMSEY: ClassLesson = {
  id: 'econ-ramsey',
  title: 'The Ramsey–Cass–Koopmans model',
  summary: 'Let households choose saving by weighing today against tomorrow: derive the Euler equation, find the steady state, draw the phase diagram and find the saddle path by shooting.',
  blocks: [
    { t: 'p', text: 'The Solow model simply assumes a saving rate. But saving is a choice: every pound saved is a pound not spent today, in exchange for more later. In 1928 the Cambridge mathematician Frank Ramsey asked how much a nation ought to save, and in 1965 David Cass and Tjalling Koopmans put his answer into the growth model. The result, the **Ramsey–Cass–Koopmans model**, is the ancestor of almost every modern macro model, including the New Keynesian and DSGE models later in this unit. Its new ingredients are discounting, the **Euler equation** and the **saddle path**.' },
    { t: 'p', text: 'Imagine one representative household that stands in for everyone (or a planner acting on everyone’s behalf). It gets utility u(cₜ) from consuming cₜ per worker in year t, and it adds up utility over an infinite future, giving less weight to later years: U = u(c₀) + βu(c₁) + β²u(c₂) + … = Σ βᵗ u(cₜ). The **discount factor** β is between 0 and 1, and we write β = 1/(1 + ρ), where ρ is the **rate of time preference**. With ρ = 3% a year, β ≈ 0.971, and a unit of utility 30 years from now counts as only β³⁰ ≈ 0.41 units today.' },
    { t: 'p', text: 'We use u(c) = ln c. Its marginal utility u′(c) = 1/c falls as consumption rises, so the household dislikes feast-and-famine: moving a little consumption from a rich year to a poor year raises total utility. This is the urge to **smooth consumption**. Production and capital are exactly as in the Solow model with a fixed workforce, f(k) = k^α and depreciation δ. The only change is that consumption is chosen instead of being a fixed share (1 − s) of output.' },
    { t: 'box', kind: 'model', title: 'The Ramsey–Cass–Koopmans model (discrete time)', text: [
      'Choose c₀, c₁, c₂, … to maximise U = Σ βᵗ u(cₜ), with 0 < β = 1/(1 + ρ) < 1 and u(c) = ln c.',
      'Resource constraint: kₜ₊₁ = f(kₜ) + (1 − δ)kₜ − cₜ, with f(k) = k^α and k₀ given.',
      'In a competitive economy the real interest rate equals the marginal product of capital net of depreciation: rₜ = f′(kₜ) − δ.',
    ] },
    { t: 'p', text: 'How do we find the best plan when there are infinitely many choices? Use a small experiment. Suppose the household is on its best plan, and consider cutting consumption in year t by a tiny amount ε. That ε is saved, so next year’s capital is ε higher. In year t + 1 the extra capital produces an extra f′(kₜ₊₁)ε of output, and the ε itself is still there apart from the δε that wore out. Suppose the household eats all of that extra, (1 + f′(kₜ₊₁) − δ)ε, in year t + 1, so everything from year t + 2 onwards is unchanged.' },
    { t: 'p', text: 'The utility lost in year t is about u′(cₜ)ε (see linear approximation in Differentiation). The utility gained in year t + 1 is about u′(cₜ₊₁)(1 + rₜ₊₁)ε, which counts β times as much from today’s point of view. On the best plan this experiment cannot help or hurt, otherwise moving ε one way or the other would improve the plan. So the two must be equal. (The same equation comes out of a Lagrangian with one multiplier per year, as in Constrained optimisation.)' },
    { t: 'box', kind: 'theorem', title: 'The Euler equation', text: [
      'On an optimal path: u′(cₜ) = β(1 + rₜ₊₁) u′(cₜ₊₁), where rₜ₊₁ = f′(kₜ₊₁) − δ.',
      'With u(c) = ln c: cₜ₊₁/cₜ = β(1 + rₜ₊₁) = (1 + rₜ₊₁)/(1 + ρ). Consumption rises when r > ρ, is flat when r = ρ and falls when r < ρ.',
      'With u(c) = c^(1−θ)/(1 − θ) (constant relative risk aversion): (cₜ₊₁/cₜ)^θ = β(1 + rₜ₊₁). The larger θ, the more strongly the household wants smooth consumption; 1/θ is the **elasticity of intertemporal substitution**.',
    ] },
    { t: 'example', title: 'Reading the Euler equation', question: 'A household has ρ = 3% (β = 1/1.03). Find the growth rate of its consumption when the real interest rate is 5%, 3% and 1% with log utility, and again at 5% with θ = 2.', steps: [
      'Log utility, r = 5%: cₜ₊₁/cₜ = 1.05/1.03 ≈ 1.0194, so consumption grows by about 1.94% a year. The reward for waiting beats impatience, so the household saves now and consumes more later.',
      'r = 3%: 1.03/1.03 = 1, so consumption is flat.',
      'r = 1%: 1.01/1.03 ≈ 0.9806, so consumption falls by about 1.94% a year. Waiting is poorly rewarded, so the household consumes more now.',
      'θ = 2, r = 5%: (cₜ₊₁/cₜ)² = 1.0194, so cₜ₊₁/cₜ = √1.0194 ≈ 1.0097, growth of about 0.97%. A household that cares more about smoothness tilts its consumption path less.',
    ], answer: 'Growth of about 1.94%, 0% and −1.94% with log utility; about 0.97% with θ = 2 at r = 5%.' },
    { t: 'p', text: 'Now the **steady state**. Consumption is constant when β(1 + f′(k) − δ) = 1, that is when f′(k*) = 1/β − 1 + δ = ρ + δ. The interest rate equals the rate of time preference: there is no reason to tilt consumption either way. This is the **modified golden rule**. Compare it with the golden rule f′(k_g) = δ from the last lesson: because ρ > 0 and f′ is decreasing, k* < k_g. An impatient society stops short of the golden rule, because the extra consumption far in the future is not worth the sacrifice today. With Cobb–Douglas, k* = (α/(ρ + δ))^(1/(1−α)), and the saving rate that holds it steady is s* = δk*/f(k*) = αδ/(ρ + δ), which is less than α.' },
    { t: 'example', title: 'The steady state of our economy', question: 'Take α = 1/3, δ = 0.06 and ρ = 0.03. Find k*, y*, c* and the saving rate s*, and compare with the golden rule.', steps: [
      'f′(k*) = ρ + δ = 0.09, so (1/3)k^(−2/3) = 0.09 and k^(2/3) = (1/3)/0.09 ≈ 3.704.',
      'k* = 3.704^1.5 ≈ 7.128, and y* = 3.704^0.5 ≈ 1.925.',
      'c* = y* − δk* ≈ 1.925 − 0.06 × 7.128 ≈ 1.925 − 0.428 = 1.497.',
      's* = αδ/(ρ + δ) = (1/3)(0.06/0.09) ≈ 0.222.',
      'Golden rule (from the last lesson): k_g ≈ 13.09 and c_g ≈ 1.571 with s_g = 1/3.',
    ], answer: 'k* ≈ 7.128, y* ≈ 1.925, c* ≈ 1.497 and s* ≈ 0.222. The household chooses about half the golden-rule capital stock and slightly less steady-state consumption, because it discounts the future.' },
    {
      t: 'code',
      title: 'Steady state and the modified golden rule',
      code: `alpha, delta, rho = 1/3, 0.06, 0.03
beta = 1 / (1 + rho)

k_ss = (alpha / (rho + delta)) ** (1 / (1 - alpha))
y_ss = k_ss ** alpha
c_ss = y_ss - delta * k_ss
print(f'Ramsey:      k = {k_ss:.3f}, c = {c_ss:.4f}, '
      f's = {delta * k_ss / y_ss:.4f}')

k_g = (alpha / delta) ** (1 / (1 - alpha))
c_g = k_g ** alpha - delta * k_g
print(f'golden rule: k = {k_g:.3f}, c = {c_g:.4f}, s = {alpha:.4f}')

# the Euler equation holds at the steady state
r = alpha * k_ss ** (alpha - 1) - delta
print(f'r = {r:.4f}, beta * (1 + r) = {beta * (1 + r):.4f}')`,
      output: `Ramsey:      k = 7.128, c = 1.4968, s = 0.2222
golden rule: k = 13.095, c = 1.5713, s = 0.3333
r = 0.0300, beta * (1 + r) = 1.0000`,
      explain: [
        '`k_ss` solves f′(k) = ρ + δ, the modified golden rule; `k_g` solves f′(k) = δ, the golden rule.',
        'The saving rate δk/y comes out at 0.2222 = αδ/(ρ + δ), below the golden-rule 1/3.',
        'At the steady state the interest rate equals ρ = 3%, so β(1 + r) = 1 and consumption neither rises nor falls.',
      ],
    },
    { t: 'p', text: 'The model is now two difference equations in two unknowns: kₜ₊₁ = f(kₜ) + (1 − δ)kₜ − cₜ and cₜ₊₁ = β(1 + f′(kₜ₊₁) − δ)cₜ. Draw them in a **phase diagram** with k across and c up, just as with IS-LM dynamics. Capital is constant (Δk = 0) when c = f(k) − δk, a hump peaking at the golden rule: below the hump capital grows, above it capital shrinks. Consumption is constant (Δc = 0) when next year’s capital equals k*, that is c = f(k) + (1 − δ)k − k*, a steep curve through E: to its left capital stays below k*, the interest rate exceeds ρ and consumption rises; to its right consumption falls. (In continuous time this curve is exactly the vertical line k = k*.)' },
    { t: 'chart', chart: {
      title: 'Ramsey phase diagram (α = 1/3, δ = 0.06, ρ = 0.03)',
      xlabel: 'capital per worker k',
      ylabel: 'consumption per worker c',
      series: [
        { kind: 'line', label: 'Δk = 0', x: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.25, 7.5, 7.75, 8, 8.25, 8.5, 8.75, 9, 9.25, 9.5, 9.75, 10, 10.25, 10.5, 10.75, 11, 11.25, 11.5, 11.75, 12, 12.25, 12.5, 12.75, 13, 13.25, 13.5, 13.75, 14, 14.25, 14.5, 14.75, 15, 15.25, 15.5, 15.75, 16], y: [0, 0.615, 0.7637, 0.8636, 0.94, 1.002, 1.055, 1.1, 1.14, 1.175, 1.207, 1.236, 1.262, 1.286, 1.308, 1.329, 1.347, 1.365, 1.381, 1.396, 1.41, 1.423, 1.435, 1.447, 1.457, 1.467, 1.476, 1.485, 1.493, 1.5, 1.507, 1.514, 1.52, 1.526, 1.531, 1.536, 1.54, 1.544, 1.548, 1.551, 1.554, 1.557, 1.56, 1.562, 1.564, 1.566, 1.567, 1.568, 1.569, 1.57, 1.571, 1.571, 1.571, 1.571, 1.571, 1.571, 1.57, 1.569, 1.568, 1.567, 1.566, 1.565, 1.563, 1.562, 1.56] },
        { kind: 'line', label: 'Δc = 0', x: [5.7, 5.8, 5.9, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9], y: [0.01653, 0.1209, 0.2252, 0.3293, 0.4334, 0.5373, 0.6411, 0.7449, 0.8485, 0.952, 1.055, 1.159, 1.262, 1.365, 1.468, 1.571, 1.674, 1.777, 1.88, 1.982, 2.085, 2.187, 2.29] },
        { kind: 'line', label: 'saddle path', x: [0.5, 1.261, 2.062, 2.813, 3.483, 4.066, 4.567, 4.992, 5.35, 5.651, 5.902, 6.112, 6.286, 6.431, 6.551, 6.651, 6.734, 6.802, 6.859, 6.906, 6.944, 6.976, 7.003, 7.024, 7.042, 7.057, 7.07, 7.08, 7.088, 7.095, 7.101, 7.105, 7.109, 7.113, 7.115, 7.117, 7.119, 7.121, 7.122, 7.123, 7.132, 7.133, 7.134, 7.136, 7.138, 7.14, 7.142, 7.145, 7.149, 7.153, 7.159, 7.165, 7.173, 7.183, 7.195, 7.209, 7.226, 7.247, 7.272, 7.303, 7.34, 7.385, 7.439, 7.506, 7.586, 7.684, 7.803, 7.948, 8.124, 8.339, 8.601, 8.922, 9.313, 9.793, 10.38, 11.11, 12, 12], y: [0.3983, 0.6014, 0.7648, 0.8969, 1.004, 1.092, 1.164, 1.223, 1.271, 1.311, 1.343, 1.37, 1.393, 1.411, 1.426, 1.438, 1.449, 1.457, 1.464, 1.47, 1.474, 1.478, 1.482, 1.484, 1.486, 1.488, 1.49, 1.491, 1.492, 1.493, 1.494, 1.494, 1.495, 1.495, 1.495, 1.496, 1.496, 1.496, 1.496, 1.496, 1.497, 1.498, 1.498, 1.498, 1.498, 1.498, 1.499, 1.499, 1.499, 1.5, 1.501, 1.501, 1.502, 1.504, 1.505, 1.507, 1.509, 1.511, 1.514, 1.518, 1.522, 1.528, 1.534, 1.542, 1.552, 1.564, 1.578, 1.595, 1.615, 1.64, 1.67, 1.707, 1.751, 1.804, 1.868, 1.946, 2.039, 2.039] },
        { kind: 'line', label: 'c₀ 4% too high', dashed: true, x: [2, 2.357, 2.688, 2.991, 3.262, 3.5, 3.703, 3.87, 4, 4.089, 4.135, 4.135, 4.082, 3.971, 3.79, 3.526, 3.157, 2.65, 1.944], y: [0.7833, 0.858, 0.9266, 0.9901, 1.049, 1.105, 1.158, 1.209, 1.258, 1.307, 1.357, 1.409, 1.465, 1.526, 1.596, 1.679, 1.785, 1.931, 2.163] },
        { kind: 'line', label: 'c₀ 4% too low', dashed: true, x: [2, 2.417, 2.824, 3.22, 3.603, 3.974, 4.334, 4.685, 5.03, 5.369, 5.707, 6.045, 6.387, 6.734, 7.089, 7.456, 7.836, 8.232, 8.646, 9.08, 9.536, 10.02, 10.52, 11.05, 11.61, 12.2, 12.81, 13.45, 14.12, 14.82, 15.55], y: [0.723, 0.7897, 0.8487, 0.9005, 0.9458, 0.9852, 1.019, 1.048, 1.072, 1.091, 1.106, 1.118, 1.125, 1.129, 1.129, 1.126, 1.12, 1.111, 1.1, 1.085, 1.069, 1.05, 1.029, 1.006, 0.9814, 0.9556, 0.9286, 0.9006, 0.8718, 0.8423, 0.8125] },
      ],
      marks: [{ x: 7.128, y: 1.497, label: 'E' }, { x: 13.09, y: 1.571, label: 'golden rule' }],
    } },
    { t: 'p', text: 'Start from k₀ = 2, well below E. Capital is given by history, but the household chooses c₀. Pick c₀ too high (the upper dashed path) and capital grows too slowly, the path crosses the Δk = 0 hump, capital starts to shrink while consumption keeps rising, and within a couple of decades capital runs out: the plan is not feasible. Pick c₀ too low (the lower dashed path) and capital overshoots k*; past the Δc = 0 curve the interest rate falls below ρ and consumption shrinks year after year while capital piles up. That plan wastes resources: the household could eat more in every year. Exactly one c₀ in between puts the economy on the **saddle path**, which leads to E.' },
    { t: 'p', text: 'This is the key idea of forward-looking models. Capital is a **state variable** (predetermined): it cannot jump. Consumption is a **jump variable**: it is chosen by looking forward, and it jumps to whatever value puts the economy on the saddle path. Formally, the paths that over-accumulate break a **transversality condition** (the present value of capital left over in the far future must go to zero), so the saddle path is the unique optimal plan.' },
    { t: 'p', text: 'Why is E a saddle? Linearise the two equations around (k*, c*), as in the lesson on IS-LM dynamics (see also Eigenvalues and eigenvectors), but now for a difference equation: the gaps (kₜ − k*, cₜ − c*) are multiplied each year by the Jacobian J of the map. Working out the partial derivatives and using f′(k*) − δ = ρ gives J = [[1/β, −1], [c*f″(k*), 1 − βc*f″(k*)]]. Two facts follow. Its determinant is (1/β)(1 − βc*f″) + c*f″ = 1/β. And its characteristic polynomial p(λ) = λ² − (tr J)λ + det J has p(1) = 1 − tr J + 1/β = βc*f″(k*) < 0, because f″ < 0. Since p(λ) is positive for large λ and p(0) = 1/β > 0, one root lies between 0 and 1 and the other above 1.' },
    { t: 'matrix', label: 'J ≈', rows: [['1.03', '−1'], ['−0.0126', '1.0122']] },
    { t: 'p', text: 'The stable root λ₁ < 1 shrinks gaps along its eigenvector; the unstable root λ₂ > 1 blows them up along the other. Only starting points on the stable eigenvector’s line (near E, the saddle path is that line) avoid the explosion. Compare the multiplier–accelerator lesson, where stability needed both roots inside the unit circle: here one root outside is not a failure but a feature, because the jump variable c can always be chosen to cancel it. The DSGE lesson turns this into the **Blanchard–Kahn condition**.' },
    {
      t: 'code',
      title: 'The Jacobian, its eigenvalues and the saddle-path slope',
      code: `import numpy as np

alpha, delta, rho = 1/3, 0.06, 0.03
beta = 1 / (1 + rho)
k = (alpha / (rho + delta)) ** (1 / (1 - alpha))
c = k ** alpha - delta * k
f2 = alpha * (alpha - 1) * k ** (alpha - 2)     # f″(k*)

J = np.array([[1 / beta, -1.0],
              [c * f2, 1 - beta * c * f2]])
print(f'det J = {np.linalg.det(J):.4f}, 1/β = {1 / beta:.4f}')
lam = np.sort(np.linalg.eigvals(J).real)
print(f'eigenvalues: {lam[0]:.4f} (stable), {lam[1]:.4f} (unstable)')

# stable eigenvector: (1/β − λ) v_k − v_c = 0
slope = 1 / beta - lam[0]
print(f'saddle path near E: c − c* ≈ {slope:.4f} (k − k*)')
c0_lin = c + slope * (2 - k)
print(f'linear guess for c0 when k0 = 2: {c0_lin:.4f}')`,
      output: `det J = 1.0300, 1/β = 1.0300
eigenvalues: 0.9085 (stable), 1.1337 (unstable)
saddle path near E: c − c* ≈ 0.1215 (k − k*)
linear guess for c0 when k0 = 2: 0.8739`,
      explain: [
        '`J` is the Jacobian worked out above. Its determinant equals 1/β = 1.03, as the algebra promised.',
        'The eigenvalues are sorted so the order is the same on every computer. One is below 1 and one above: E is a saddle point.',
        'The first row of (J − λI)v = 0 gives the direction of the stable eigenvector, so near E the saddle path is the straight line c − c* = (1/β − λ₁)(k − k*). Far from E this line is only a rough guide, as the next code shows.',
      ],
    },
    { t: 'box', kind: 'method', title: 'The shooting method', text: [
      '1. Fix k₀. Bracket c₀ between a value that is surely too low (0) and one that is surely too high (all of f(k₀) + (1 − δ)k₀).',
      '2. Try the midpoint c₀ and run the two equations forward.',
      '3. If capital starts to fall before reaching k*, c₀ was too high: it becomes the new upper end. If capital overshoots k*, c₀ was too low: it becomes the new lower end.',
      '4. Repeat (bisection, as in the lesson on continuity) until the bracket is tiny. The midpoint is the saddle-path consumption for k₀.',
    ] },
    {
      t: 'code',
      title: 'Finding the saddle path by shooting',
      code: `from bedrock import plot, show

alpha, delta, rho = 1/3, 0.06, 0.03
beta = 1 / (1 + rho)
k_ss = (alpha / (rho + delta)) ** (1 / (1 - alpha))

def simulate(k, c, years):
    ks, cs = [k], [c]
    for t in range(years):
        k_next = k ** alpha + (1 - delta) * k - c
        if k_next < k or k_next > k_ss:
            return ks, cs, ('high' if k_next < k else 'low')
        c = beta * (1 + alpha * k_next ** (alpha - 1) - delta) * c
        k = k_next
        ks.append(k)
        cs.append(c)
    return ks, cs, 'on track'

k0, lo, hi = 2.0, 0.0, 2.0 ** alpha + (1 - delta) * 2.0
for i in range(60):
    c0 = (lo + hi) / 2
    verdict = simulate(k0, c0, 300)[2]
    if verdict == 'high':
        hi = c0
    else:
        lo = c0
print(f'saddle-path c0 = {c0:.4f}, saving rate = {1 - c0 / k0 ** alpha:.3f}')
ks, cs, v = simulate(k0, c0, 60)
for t in (1, 10, 30, 60):
    print(f'year {t:2d}: k = {ks[t]:.3f}, c = {cs[t]:.4f}')
plot(range(61), ks, label='capital k')
plot(range(61), [10 * c for c in cs], label='consumption c (× 10)')
show(title='The saddle path from k0 = 2', xlabel='year')`,
      output: `saddle-path c0 = 0.7531, saving rate = 0.402
year  1: k = 2.387, c = 0.8238
year 10: k = 4.961, c = 1.2184
year 30: k = 6.797, c = 1.4564
year 60: k = 7.109, c = 1.4946`,
      explain: [
        '`simulate` steps the two equations forward and stops as soon as the path gives itself away: capital falling means c₀ was too high; capital passing k* means c₀ was too low.',
        'Sixty bisection steps shrink the bracket by a factor of 2⁶⁰, far below the size of rounding errors. The answer, about 0.753, is well below the straight-line guess 0.874: the saddle path is curved.',
        'Along the path the household saves about 40% of output at first, because capital is scarce and the interest rate is high (about 12.7%), so by the Euler equation consumption grows quickly. As k approaches k* the interest rate falls to ρ and the saving rate falls to 22%. A constant Solow saving rate is only an approximation to this.',
      ],
    },
    { t: 'check', q: 'Households become more patient: ρ falls from 3% to 2%, with α = 1/3 and δ = 0.06. What happens to k* and to the steady-state saving rate? Does the economy reach the golden rule?', a: 'f′(k*) = ρ + δ falls from 0.09 to 0.08, so k* = ((1/3)/0.08)^1.5 ≈ 8.51 rises (from 7.13), and s* = αδ/(ρ + δ) = (1/3)(0.06/0.08) = 0.25 rises (from 0.222). It moves towards the golden rule (k_g ≈ 13.09) but only reaches it in the limit ρ → 0.' },
    { t: 'note', text: 'Common slips. (1) The Euler equation links consumption in two neighbouring years; it does not by itself pin down the level of consumption. The level comes from the resource constraint and the requirement to land on the saddle path. (2) Saddle-path “stability” does not mean every path converges; almost every path diverges, and the economy converges only because the household chooses the one that does. (3) In discrete time the Euler equation uses next year’s interest rate rₜ₊₁, which depends on kₜ₊₁, so cₜ must be decided before cₜ₊₁ can be computed. (4) ρ (impatience) and r (the market return) are different things; they are equal only in the steady state.' },
    { t: 'p', text: 'The Euler equation is the backbone of modern macroeconomics. In the New Keynesian lesson it becomes the **dynamic IS curve**, with the real interest rate set by the central bank; in the DSGE lesson random productivity shocks are added to this very model, and the saddle-path eigenvalue argument becomes the Blanchard–Kahn condition.' },
  ],
  practice: [
    { q: 'A household with log utility has β = 0.96 and faces a real interest rate of 6%. By how much does its consumption grow each year? What if instead its utility has θ = 2?', a: 'With log utility cₜ₊₁/cₜ = β(1 + r) = 0.96 × 1.06 = 1.0176, so consumption grows by 1.76% a year. With θ = 2, (cₜ₊₁/cₜ)² = 1.0176, so cₜ₊₁/cₜ = √1.0176 ≈ 1.0088: growth of about 0.88%.' },
    { q: 'For f(k) = k^0.3, δ = 0.1 and ρ = 0.05, find the Ramsey steady state k*, y*, c* and the saving rate, and the golden-rule capital stock.', a: 'f′(k*) = ρ + δ = 0.15, so 0.3k^(−0.7) = 0.15, k^0.7 = 2 and k* = 2^(1/0.7) ≈ 2.692. Then y* = 2.692^0.3 ≈ 1.346, c* = 1.346 − 0.1 × 2.692 ≈ 1.077 and s* = αδ/(ρ + δ) = 0.3 × 0.1/0.15 = 0.2. Golden rule: 0.3k^(−0.7) = 0.1 gives k_g = 3^(1/0.7) ≈ 4.804, larger than k*.' },
    { q: 'A linearised Ramsey model has Jacobian J = [[1.05, −1], [−0.02, 1.019048]] (so β = 1/1.05). Show that det J = 1/β, that p(1) < 0, and find the two eigenvalues. Is the steady state a saddle?', a: 'det J = 1.05 × 1.019048 − (−1)(−0.02) = 1.07 − 0.02 = 1.05 = 1/β. tr J ≈ 2.069048, so p(1) = 1 − 2.069048 + 1.05 ≈ −0.019 < 0. The eigenvalues solve λ² − 2.069048λ + 1.05 = 0: λ = (2.069048 ± √(4.280958 − 4.2))/2 = (2.069048 ± 0.284531)/2, so λ ≈ 0.8923 and λ ≈ 1.1768. One is inside and one outside the unit circle, so the steady state is a saddle.' },
  ],
  exercises: [
    {
      task: 'For α = 0.3, δ = 0.08 and ρ = 0.04, compute the Ramsey steady state and print capital, consumption and the saving rate to 3 decimals on one line, exactly as `k = 3.702, c = 1.185, s = 0.200`.',
      starter: `alpha, delta, rho = 0.3, 0.08, 0.04

k = 0.0     # solve f′(k) = ρ + δ
c = 0.0
s = 0.0
print(f'k = {k:.3f}, c = {c:.3f}, s = {s:.3f}')`,
      hint: 'αk^(α−1) = ρ + δ gives k = (α/(ρ + δ))^(1/(1−α)). Then c = k^α − δk and s = δk/k^α.',
      solution: `alpha, delta, rho = 0.3, 0.08, 0.04

k = (alpha / (rho + delta)) ** (1 / (1 - alpha))
c = k ** alpha - delta * k
s = delta * k / k ** alpha
print(f'k = {k:.3f}, c = {c:.3f}, s = {s:.3f}')`,
      output: `k = 3.702, c = 1.185, s = 0.200`,
    },
    {
      task: 'Use the shooting method for the lesson’s economy (α = 1/3, δ = 0.06, ρ = 0.03) but starting from k₀ = 4. Run 60 bisection steps on c₀ between 0 and k₀^α + (1 − δ)k₀ and print the saddle-path consumption to 4 decimals as `c0 = 1.0822`.',
      starter: `alpha, delta, rho = 1/3, 0.06, 0.03
beta = 1 / (1 + rho)
k_ss = (alpha / (rho + delta)) ** (1 / (1 - alpha))

def too_high(k, c):
    """True if this c0 makes capital fall before it reaches k_ss."""
    for t in range(300):
        k_next = k ** alpha + (1 - delta) * k - c
        # decide here, then update c and k
        k = k_next
    return False

k0 = 4.0
lo, hi = 0.0, k0 ** alpha + (1 - delta) * k0
c0 = (lo + hi) / 2
print(f'c0 = {c0:.4f}')`,
      hint: 'Inside the loop: if k_next < k return True; if k_next > k_ss return False; otherwise update c with the Euler equation c = β(1 + αk_next^(α−1) − δ)c. Then bisect: if too_high(k0, c0) set hi = c0, else lo = c0.',
      solution: `alpha, delta, rho = 1/3, 0.06, 0.03
beta = 1 / (1 + rho)
k_ss = (alpha / (rho + delta)) ** (1 / (1 - alpha))

def too_high(k, c):
    """True if this c0 makes capital fall before it reaches k_ss."""
    for t in range(300):
        k_next = k ** alpha + (1 - delta) * k - c
        if k_next < k:
            return True
        if k_next > k_ss:
            return False
        c = beta * (1 + alpha * k_next ** (alpha - 1) - delta) * c
        k = k_next
    return False

k0 = 4.0
lo, hi = 0.0, k0 ** alpha + (1 - delta) * k0
for i in range(60):
    c0 = (lo + hi) / 2
    if too_high(k0, c0):
        hi = c0
    else:
        lo = c0
print(f'c0 = {c0:.4f}')`,
      output: `c0 = 1.0822`,
    },
  ],
};

const RATEX: ClassLesson = {
  id: 'econ-rational-expectations',
  title: 'Rational expectations and forward-looking models',
  summary: 'Contrast adaptive and rational expectations, solve forward-looking equations forwards, price assets as discounted dividends, recognise bubbles and solve the Cagan model of money and prices.',
  blocks: [
    { t: 'p', text: 'The Ramsey household looked forward: its consumption today depended on interest rates tomorrow. Any model in which people look forward needs a theory of what they expect. In the lesson on the Phillips curve we used **adaptive expectations**: this year’s forecast of inflation is last year’s forecast, corrected by a fraction λ of last year’s error, πᵉₜ = πᵉₜ₋₁ + λ(πₜ₋₁ − πᵉₜ₋₁). The rule is simple and backward-looking. Its weakness shows up as soon as inflation trends. If inflation rises by a quarter of a point every year, an adaptive forecaster is too low every single year, by the same amount on average, and never learns. Anyone looking at the record of errors could do better.' },
    { t: 'p', text: 'In 1961 John Muth proposed that people’s forecasts should be consistent with the model itself, and in the 1970s Robert Lucas, Thomas Sargent and others built the idea into macroeconomics. Under **rational expectations** the forecast of xₜ₊₁ made at time t is the mathematical expectation Eₜxₜ₊₁, given everything known at t, including how the economy works. This does not mean people know the future (that would be **perfect foresight**). It means their mistakes are not systematic: forecast errors average zero and cannot be predicted from anything known when the forecast was made.' },
    { t: 'box', kind: 'definition', title: 'Two ways to form expectations', text: [
      '**Adaptive**: πᵉₜ = πᵉₜ₋₁ + λ(πₜ₋₁ − πᵉₜ₋₁) with 0 < λ ≤ 1. Forecasts are weighted averages of past values, with weights λ, λ(1 − λ), λ(1 − λ)², …',
      '**Rational**: the forecast is Eₜxₜ₊₁, the expected value implied by the model given information at t. The error xₜ₊₁ − Eₜxₜ₊₁ has mean zero and is uncorrelated with anything known at t.',
      '**Law of iterated expectations**: Eₜ[Eₜ₊₁xₜ₊₂] = Eₜxₜ₊₂. Today’s best guess of tomorrow’s best guess is today’s best guess.',
    ] },
    {
      t: 'code',
      title: 'Systematic errors under adaptive expectations',
      code: `import numpy as np
from bedrock import plot, show

rng = np.random.default_rng(1)
T, drift, lam = 2000, 0.25, 0.5
pi = np.zeros(T)
for t in range(1, T):            # inflation drifts up, with noise
    pi[t] = pi[t - 1] + drift + 0.5 * rng.standard_normal()

adaptive = np.zeros(T)
for t in range(1, T):
    adaptive[t] = adaptive[t - 1] + lam * (pi[t - 1] - adaptive[t - 1])
rational = np.concatenate(([0.0], pi[:-1] + drift))

for name, f in (('adaptive', adaptive), ('rational', rational)):
    e = (pi - f)[50:]
    mean = round(float(e.mean()), 2) + 0.0
    ac = round(float(np.corrcoef(e[1:], e[:-1])[0, 1]), 2) + 0.0
    print(f'{name}: mean error {mean:.2f}, autocorrelation {ac:.2f}')
plot(range(40), pi[:40], label='inflation')
plot(range(40), adaptive[:40], label='adaptive forecast')
show(title='Adaptive forecasts lag behind', xlabel='year')`,
      output: `adaptive: mean error 0.49, autocorrelation 0.50
rational: mean error -0.01, autocorrelation 0.00`,
      explain: [
        'Inflation follows πₜ = πₜ₋₁ + 0.25 + noise. Someone who knows this rule forecasts πₜ₋₁ + 0.25, so their error is just the noise: mean about zero, no autocorrelation.',
        'The adaptive forecaster’s error eₜ obeys eₜ = 0.25 + noise + (1 − λ)eₜ₋₁, so it settles around 0.25/λ = 0.5 with autocorrelation about 1 − λ = 0.5: too low on average, and one year’s error predicts the next.',
        'The first 50 years are dropped so that both forecasts start from a settled position. `np.corrcoef` measures how strongly each error is linked to the one before; `round(…, 2) + 0.0` avoids printing −0.00.',
      ],
    },
    { t: 'p', text: 'Rational expectations change how models are solved. Many forward-looking models contain an equation of the form xₜ = a Eₜxₜ₊₁ + b zₜ: today’s value of x depends on what x is expected to be tomorrow and on some driving variable z. Solve it by substituting the equation into itself. Shift it one period on, xₜ₊₁ = a Eₜ₊₁xₜ₊₂ + b zₜ₊₁, take expectations at t (using the law of iterated expectations), and plug in: xₜ = b zₜ + ab Eₜzₜ₊₁ + a² Eₜxₜ₊₂. Keep going for n steps.' },
    { t: 'box', kind: 'theorem', title: 'The forward solution', text: [
      'Repeated substitution gives xₜ = b(zₜ + a Eₜzₜ₊₁ + a² Eₜzₜ₊₂ + … + aⁿ⁻¹ Eₜzₜ₊ₙ₋₁) + aⁿ Eₜxₜ₊ₙ.',
      'If |a| < 1 and expected x does not explode, the last term vanishes as n → ∞, leaving the **fundamental solution** xₜ = b Σⱼ aʲ Eₜzₜ₊ⱼ (sum over j = 0, 1, 2, …).',
      'If z follows an AR(1) process zₜ = φzₜ₋₁ + εₜ with |φ| < 1, then Eₜzₜ₊ⱼ = φʲzₜ and the sum is a geometric series: xₜ = b zₜ/(1 − aφ).',
    ] },
    { t: 'p', text: 'There is a quicker route to the AR(1) answer that we will use again and again: the **method of undetermined coefficients**. Guess that x is proportional to z, xₜ = c zₜ, with c unknown. Then Eₜxₜ₊₁ = c Eₜzₜ₊₁ = cφzₜ. Substitute into the equation: c zₜ = acφzₜ + b zₜ. This must hold for every value of zₜ, so c = acφ + b, giving c = b/(1 − aφ), the same as the geometric series. The New Keynesian lesson solves a whole model this way.' },
    { t: 'p', text: 'The first great application is **asset prices**. An asset (a share, say) pays a dividend dₜ each year, and investors are content to hold it if its expected return equals the interest rate r. The return over a year is the dividend plus the change in price, so (Eₜdₜ₊₁ + Eₜpₜ₊₁ − pₜ)/pₜ = r. Rearranged: pₜ = (Eₜdₜ₊₁ + Eₜpₜ₊₁)/(1 + r). This is the forward-looking equation with a = 1/(1 + r) < 1, so the fundamental price is the **present value of expected dividends**: pₜ = Eₜdₜ₊₁/(1 + r) + Eₜdₜ₊₂/(1 + r)² + … If the dividend is a constant d, the geometric series gives p = d/r. If dividends are expected to grow at rate g < r, starting from dₜ₊₁, the price is pₜ = dₜ₊₁/(r − g), the **Gordon growth formula**.' },
    { t: 'example', title: 'Pricing a share', question: 'A share is expected to pay a dividend of £5 next year. Find its fundamental price when (a) the dividend stays at £5 for ever and r = 5%; (b) the dividend grows 2% a year and r = 5%; (c) as in (b) but r falls to 4%.', steps: [
      '(a) Constant dividend: p = d/r = 5/0.05 = £100. Check with the arbitrage equation: (5 + 100)/1.05 = 100.',
      '(b) Growing dividend: p = 5/(0.05 − 0.02) = 5/0.03 ≈ £166.67.',
      '(c) With r = 4%: p = 5/(0.04 − 0.02) = 5/0.02 = £250.',
      'A fall of one percentage point in the interest rate raises the price by 50%: the denominator r − g halves from 3% to 2%.',
    ], answer: '£100, about £166.67, and £250. When dividends grow, asset prices are very sensitive to interest rates, because the price depends on the small gap r − g.' },
    {
      t: 'code',
      title: 'Present value by brute force and by formula',
      code: `r, g, d1 = 0.05, 0.02, 5.0

# add up 3000 discounted dividends d(t+j) / (1 + r)^j
pv = 0.0
for j in range(1, 3001):
    pv += d1 * (1 + g) ** (j - 1) / (1 + r) ** j
print(f'sum of 3000 terms: £{pv:.2f}')
print(f'Gordon formula:    £{d1 / (r - g):.2f}')

# check the arbitrage condition p(t) = (d(t+1) + p(t+1)) / (1 + r)
p0 = d1 / (r - g)
p1 = d1 * (1 + g) / (r - g)          # next year's price
print(f'(d1 + p1) / (1 + r) = £{(d1 + p1) / (1 + r):.2f}')`,
      output: `sum of 3000 terms: £166.67
Gordon formula:    £166.67
(d1 + p1) / (1 + r) = £166.67`,
      explain: [
        'The loop adds the present value of 3000 years of dividends; the terms shrink like (1.02/1.05)ʲ, so the tail beyond that is negligible.',
        'Next year the share is worth d₂/(r − g) = 5 × 1.02/0.03 = £170. Dividend plus new price, discounted one year, gives back today’s £166.67: the forward solution satisfies the one-period arbitrage equation, as it must.',
      ],
    },
    { t: 'p', text: 'Is the fundamental price the only solution? No. Take any sequence Bₜ with EₜBₜ₊₁ = (1 + r)Bₜ and set pₜ = p*ₜ + Bₜ, where p*ₜ is the fundamental price. Then (Eₜdₜ₊₁ + Eₜp*ₜ₊₁ + EₜBₜ₊₁)/(1 + r) = p*ₜ + Bₜ, so the arbitrage equation still holds. Bₜ is a **rational bubble**: the asset costs more than its dividends justify only because buyers expect its price to keep rising, at exactly the rate r, for ever. The forward solution ruled bubbles out by assuming that aⁿ Eₜxₜ₊ₙ vanishes. A bubble cannot be negative (the price would eventually be negative), and in many models one cannot grow faster than the economy for ever, which is why economists usually take the fundamental solution. Real episodes of soaring prices are often called bubbles, but proving that a price exceeds its fundamental value is hard, because expected dividends cannot be observed.' },
    {
      t: 'code',
      title: 'A bubble satisfies the same equation',
      code: `r, d = 0.05, 5.0
fundamental = d / r                  # £100 for ever
B = 2.0                              # bubble component at t = 0
for t in range(0, 61, 10):
    p_now = fundamental + B * (1 + r) ** t
    p_next = fundamental + B * (1 + r) ** (t + 1)
    rhs = (d + p_next) / (1 + r)
    print(f't = {t:2d}: price £{p_now:7.2f}, '
          f'(d + p next)/(1 + r) = £{rhs:7.2f}')`,
      output: `t =  0: price £ 102.00, (d + p next)/(1 + r) = £ 102.00
t = 10: price £ 103.26, (d + p next)/(1 + r) = £ 103.26
t = 20: price £ 105.31, (d + p next)/(1 + r) = £ 105.31
t = 30: price £ 108.64, (d + p next)/(1 + r) = £ 108.64
t = 40: price £ 114.08, (d + p next)/(1 + r) = £ 114.08
t = 50: price £ 122.93, (d + p next)/(1 + r) = £ 122.93
t = 60: price £ 137.36, (d + p next)/(1 + r) = £ 137.36`,
      explain: [
        'Each row checks the arbitrage equation for the price fundamental + B(1 + r)ᵗ: the two columns agree, so investors are earning exactly r by holding the asset.',
        'The bubble part starts at only £2 but compounds at 5%: after 60 years it is about £37, a third of the fundamental value, and it keeps growing.',
      ],
    },
    { t: 'p', text: 'The second great application is the **Cagan model** of money and prices, built by Phillip Cagan in 1956 to study hyperinflations, when prices rise many-fold in a year. Work in logarithms: m is the log of the money supply and p the log of the price level, so m − p is the log of real money balances (as in the LM curve lesson, people care about what money can buy). When people expect prices to rise fast, holding money is costly, so they hold less of it in real terms.' },
    { t: 'box', kind: 'model', title: 'The Cagan model', text: [
      'Money demand: mₜ − pₜ = −η(Eₜpₜ₊₁ − pₜ), with η > 0. Expected inflation Eₜpₜ₊₁ − pₜ reduces real balances.',
      'Solving for pₜ: pₜ = mₜ/(1 + η) + (η/(1 + η)) Eₜpₜ₊₁, the forward-looking form with a = η/(1 + η) < 1 and b = 1/(1 + η).',
      'Forward solution: pₜ = (1/(1 + η)) Σⱼ (η/(1 + η))ʲ Eₜmₜ₊ⱼ. Today’s price level is a weighted average of today’s and all expected future money supplies, with weights that add up to 1.',
    ] },
    { t: 'example', title: 'Steady money growth', question: 'Money grows at a constant rate μ per period, mₜ = m₀ + μt, and everyone knows it. Use undetermined coefficients to find the price level. With η = 4 and μ = 0.02, how much lower are real balances than with no inflation?', steps: [
      'Guess pₜ = mₜ + κ for some constant κ. Then Eₜpₜ₊₁ − pₜ = mₜ₊₁ − mₜ = μ: inflation equals money growth.',
      'Substitute into money demand: mₜ − (mₜ + κ) = −ημ, so −κ = −ημ and κ = ημ.',
      'So pₜ = mₜ + ημ, and log real balances are mₜ − pₜ = −ημ.',
      'With η = 4 and μ = 0.02: −ημ = −0.08, so real balances are about 8% lower than with stable prices.',
    ], answer: 'pₜ = mₜ + ημ: inflation equals μ, and real balances are lower by ημ = 0.08 in logs, about 8%.' },
    { t: 'example', title: 'An announced rise in the money supply', question: 'With η = 4, the money supply is constant at m = 0 (in logs) until the central bank announces at t = 0 that from t = 10 onwards it will be 0.1 higher (about 10%). Find the price level from t = 0 onwards.', steps: [
      'a = η/(1 + η) = 0.8 and b = 1/(1 + η) = 0.2.',
      'For t ≥ 10 money is constant at 0.1, so pₜ = 0.1 (the weights add to 1).',
      'For t ≤ 10 the only non-zero terms in the sum are mₜ₊ⱼ = 0.1 for j ≥ 10 − t, so pₜ = 0.2 × 0.1 × (a^(10−t) + a^(11−t) + …) = 0.2 × 0.1 × a^(10−t)/(1 − a) = 0.1 × 0.8^(10−t).',
      'At the announcement p₀ = 0.1 × 0.8¹⁰ ≈ 0.0107; then p₉ = 0.08 and p₁₀ = 0.1.',
    ], answer: 'pₜ = 0.1 × 0.8^(10−t) for 0 ≤ t ≤ 10 and 0.1 afterwards. The price level jumps by about 1.1% on the day of the announcement and rises steadily before any extra money exists.' },
    { t: 'chart', chart: {
      title: 'Cagan model: prices move on the announcement (η = 4)',
      xlabel: 'period (announcement at t = 0)',
      ylabel: 'log level',
      series: [
        { kind: 'line', label: 'money supply m', dashed: true, x: [-3, 10, 10, 20], y: [0, 0, 0.1, 0.1] },
        { kind: 'line', label: 'price level p', x: [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], y: [0, 0, 0, 0.01074, 0.01342, 0.01678, 0.02097, 0.02621, 0.03277, 0.04096, 0.0512, 0.064, 0.08, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1] },
      ],
      marks: [{ x: 0, y: 0.01074, label: 'announcement' }, { x: 10, y: 0.1, label: 'money rises' }],
    } },
    { t: 'p', text: 'Why do prices move before the money? Because people know that prices will be 10% higher from t = 10, expected inflation is positive in the meantime, so they want to hold less money in real terms. With the money supply unchanged, the only way real balances can fall is for prices to rise. Expectations about the future feed straight into the present, a lesson that matters greatly for central banks: what they say about future policy moves prices today. Under adaptive expectations, by contrast, nothing would happen until the money actually arrived.' },
    {
      t: 'code',
      title: 'Cagan prices by the forward sum',
      code: `eta = 4.0
a, b = eta / (1 + eta), 1 / (1 + eta)

def money(t):
    return 0.1 if t >= 10 else 0.0

def price(t, horizon=400):
    return b * sum(a ** j * money(t + j) for j in range(horizon))

for t in (0, 5, 9, 10, 15):
    exact = 0.1 * a ** max(10 - t, 0)
    print(f't = {t:2d}: forward sum {price(t):.5f}, formula {exact:.5f}')

# check the money demand equation at t = 5 (perfect foresight)
lhs = money(5) - price(5)
rhs = -eta * (price(6) - price(5))
print(f'm − p = {lhs:.5f}, −η(p next − p) = {rhs:.5f}')`,
      output: `t =  0: forward sum 0.01074, formula 0.01074
t =  5: forward sum 0.03277, formula 0.03277
t =  9: forward sum 0.08000, formula 0.08000
t = 10: forward sum 0.10000, formula 0.10000
t = 15: forward sum 0.10000, formula 0.10000
m − p = -0.03277, −η(p next − p) = -0.03277`,
      explain: [
        '`price(t)` adds the first 400 terms of b Σ aʲ mₜ₊ⱼ; with a = 0.8 the neglected terms are smaller than 10⁻³⁸.',
        'The forward sum matches the formula 0.1 × 0.8^(10−t) before t = 10 and 0.1 afterwards.',
        'The last line checks the original money demand equation: real balances fall below zero exactly as much as −η times expected inflation.',
      ],
    },
    { t: 'check', q: 'In the Cagan model with η = 4, the central bank announces that money will grow by 3% every period for ever, starting now. What happens to inflation and to log real balances?', a: 'Using pₜ = mₜ + ημ, inflation equals money growth, 3% a period, and log real balances fall to −ημ = −0.12, about 12% below their level with stable money. The price level jumps by 0.12 straight away, on top of the money growth, because people immediately want to hold less money.' },
    { t: 'note', text: 'Common slips. (1) Rational expectations is not perfect foresight: forecasts can be wrong, just not predictably wrong. (2) The forward solution needs |a| < 1. If |a| > 1 the sum explodes, the equation must be solved backwards, and then many paths can satisfy it: the model is **indeterminate**. The Taylor principle in the next lesson is exactly the condition that avoids this. (3) Eₜ of a non-linear function is not the function of Eₜ: E[1/x] ≠ 1/E[x]. That is why the models are usually linearised before taking expectations. (4) A bubble must grow at the rate r in expectation; a price that grows faster than r cannot be a rational bubble.' },
  ],
  practice: [
    { q: 'A share is expected to pay £2 next year, with dividends growing 3% a year after that, and the interest rate is 7%. Find its fundamental price. What happens to the price if expected dividend growth rises to 4%?', a: 'Gordon formula: p = 2/(0.07 − 0.03) = 2/0.04 = £50. With 4% growth, p = 2/(0.07 − 0.04) = 2/0.03 ≈ £66.67, a rise of about 33% from a one-point change in expected growth.' },
    { q: 'Solve xₜ = 0.9 Eₜxₜ₊₁ + zₜ when zₜ = 0.5zₜ₋₁ + εₜ, by the method of undetermined coefficients. Check your answer against the geometric series.', a: 'Guess xₜ = c zₜ, so Eₜxₜ₊₁ = 0.5c zₜ. Then c = 0.9 × 0.5c + 1, so 0.55c = 1 and c = 1/0.55 ≈ 1.818. The series gives Σ (0.9 × 0.5)ʲ = 1/(1 − 0.45) = 1.818 as well.' },
    { q: 'In the Cagan model with η = 3, money is constant at 0 until an announcement at t = 0 that it will be 0.2 higher from t = 5 onwards. Find p₀, p₄ and p₅.', a: 'a = 3/4 = 0.75 and b = 0.25, and b/(1 − a) = 1, so pₜ = 0.2 × 0.75^(5−t) for t ≤ 5. p₀ = 0.2 × 0.75⁵ ≈ 0.0475, p₄ = 0.2 × 0.75 = 0.15 and p₅ = 0.2.' },
    { q: 'Inflation rises by 0.3 points every year, and a forecaster uses adaptive expectations with λ = 0.6. Show that the forecast error eₜ = πₜ − πᵉₜ satisfies eₜ = 0.3 + 0.4eₜ₋₁ (ignoring noise) and find the level it settles at.', a: 'eₜ = πₜ − πᵉₜ₋₁ − 0.6(πₜ₋₁ − πᵉₜ₋₁) = (πₜ − πₜ₋₁) + (πₜ₋₁ − πᵉₜ₋₁) − 0.6eₜ₋₁ = 0.3 + 0.4eₜ₋₁. Its steady state solves e = 0.3 + 0.4e, so e = 0.3/0.6 = 0.5: the forecaster is half a point too low every year.' },
  ],
  exercises: [
    {
      task: 'A share pays £3 next year, and dividends grow 1% a year after that; the interest rate is 4%. Add up the first 2000 discounted dividends and print the total, then the Gordon formula value, both to 2 decimals, on two lines exactly as `sum: £100.00` and `formula: £100.00`.',
      starter: `r, g, d1 = 0.04, 0.01, 3.0

pv = 0.0
# add the discounted dividends for j = 1, 2, ..., 2000 here

print(f'sum: £{pv:.2f}')
print(f'formula: £{0.0:.2f}')`,
      hint: 'The dividend in year j is d1 × (1 + g)^(j − 1) and it is discounted by (1 + r)^j. The formula is d1/(r − g).',
      solution: `r, g, d1 = 0.04, 0.01, 3.0

pv = 0.0
for j in range(1, 2001):
    pv += d1 * (1 + g) ** (j - 1) / (1 + r) ** j

print(f'sum: £{pv:.2f}')
print(f'formula: £{d1 / (r - g):.2f}')`,
      output: `sum: £100.00
formula: £100.00`,
    },
    {
      task: 'In the Cagan model with η = 3, money is 0 until t = 5 and 0.2 from t = 5 onwards (announced at t = 0). Using the forward sum pₜ = b Σ aʲ mₜ₊ⱼ with 300 terms, print pₜ for t = 0 to 6 to 4 decimals, one per line, as `t = 0: p = 0.0475`.',
      starter: `eta = 3.0
a, b = eta / (1 + eta), 1 / (1 + eta)

def money(t):
    return 0.0      # change this: 0.2 from t = 5 onwards

for t in range(7):
    p = 0.0         # forward sum here
    print(f't = {t}: p = {p:.4f}')`,
      hint: '`money(t)` should return 0.2 when t >= 5. The price is `b * sum(a ** j * money(t + j) for j in range(300))`.',
      solution: `eta = 3.0
a, b = eta / (1 + eta), 1 / (1 + eta)

def money(t):
    return 0.2 if t >= 5 else 0.0

for t in range(7):
    p = b * sum(a ** j * money(t + j) for j in range(300))
    print(f't = {t}: p = {p:.4f}')`,
      output: `t = 0: p = 0.0475
t = 1: p = 0.0633
t = 2: p = 0.0844
t = 3: p = 0.1125
t = 4: p = 0.1500
t = 5: p = 0.2000
t = 6: p = 0.2000`,
    },
    {
      task: 'For xₜ = a Eₜxₜ₊₁ + b zₜ with a = 0.95, b = 0.5 and zₜ an AR(1) with φ = 0.8, compute the coefficient c in xₜ = c zₜ in two ways: by undetermined coefficients, and by summing b(aφ)ʲ for j = 0 to 499. Print both to 4 decimals as `formula: 2.0833, sum: 2.0833`.',
      starter: `a, b, phi = 0.95, 0.5, 0.8

c_formula = 0.0
c_sum = 0.0
print(f'formula: {c_formula:.4f}, sum: {c_sum:.4f}')`,
      hint: 'Undetermined coefficients give c = b/(1 − aφ). The sum is `sum(b * (a * phi) ** j for j in range(500))`.',
      solution: `a, b, phi = 0.95, 0.5, 0.8

c_formula = b / (1 - a * phi)
c_sum = sum(b * (a * phi) ** j for j in range(500))
print(f'formula: {c_formula:.4f}, sum: {c_sum:.4f}')`,
      output: `formula: 2.0833, sum: 2.0833`,
    },
  ],
};

const NK: ClassLesson = {
  id: 'econ-new-keynesian',
  title: 'The New Keynesian three-equation model',
  summary: 'Build the three-equation New Keynesian model (dynamic IS curve, New Keynesian Phillips curve, Taylor rule), check the Taylor principle with eigenvalues, and trace impulse responses by undetermined coefficients.',
  blocks: [
    { t: 'p', text: 'IS-LM and AD-AS treated expectations crudely: either ignored or adaptive. The **New Keynesian model**, the workhorse of central banks since the late 1990s, rebuilds the same ideas (demand drives output in the short run, sticky prices, a central bank setting the interest rate) on forward-looking foundations. It has just three equations, one for each of the output gap, inflation and the interest rate, and each comes from a lesson you have already done: the Ramsey Euler equation, the Phillips curve and the monetary policy lessons on IS-LM.' },
    { t: 'p', text: 'Time is measured in quarters. Let xₜ be the **output gap** (output minus its natural, flexible-price level, in per cent), πₜ inflation (per cent per quarter) and iₜ the central bank’s nominal interest rate (per cent per quarter; multiply by 4 for the familiar annual rate). The **real interest rate** is the nominal rate minus expected inflation, iₜ − Eₜπₜ₊₁ (the Fisher relation from the lesson on monetary policy). The natural real rate rⁿ is the real rate at which output equals its natural level.' },
    { t: 'p', text: '**Demand: the dynamic IS curve.** Take the Ramsey Euler equation with constant relative risk aversion, (cₜ₊₁/cₜ)^σ = β(1 + rₜ), where σ plays the role of θ in the Ramsey lesson. Take logs and use ln(1 + r) ≈ r and ln β ≈ −ρ: σ(ln cₜ₊₁ − ln cₜ) ≈ rₜ − ρ. In a closed economy with no investment, output is consumption, so subtracting natural output turns this into xₜ = Eₜxₜ₊₁ − (1/σ)(iₜ − Eₜπₜ₊₁ − rⁿ). A real rate above the natural rate makes people postpone spending, so output today falls below what it is expected to be tomorrow. Unlike the old IS curve, today’s demand depends on expected future demand too.' },
    { t: 'p', text: '**Supply: the New Keynesian Phillips curve.** Suppose each quarter only a fraction 1 − ω of firms may reset their prices (the **Calvo** model); the rest are stuck. A firm that resets knows its price may last a while, so it looks ahead at the costs it expects to face. Averaging over all firms gives πₜ = βEₜπₜ₊₁ + κxₜ: inflation is high when the gap is positive (costs are high) or when future inflation is expected to be high. The slope κ grows with price flexibility; for example the Calvo part of κ is (1 − ω)(1 − βω)/ω, which is about 0.086 when ω = 0.75 (prices last four quarters on average) and β = 0.99.' },
    { t: 'p', text: 'Solve the Phillips curve forward, exactly as in the last lesson (a = β, b = κ): πₜ = κ(xₜ + βEₜxₜ₊₁ + β²Eₜxₜ₊₂ + …). Inflation today is the discounted sum of all expected future output gaps. This is the big difference from the expectations-augmented Phillips curve with adaptive expectations: there, inflation has momentum from the past; here, it moves with beliefs about the future.' },
    { t: 'p', text: '**Policy: the Taylor rule.** The central bank sets the nominal rate, rising with inflation and the output gap: iₜ = rⁿ + π̄ + φ_π(πₜ − π̄) + φ_x xₜ + vₜ, where π̄ is the inflation target (2% a year for the Bank of England) and vₜ is a **monetary policy shock**, a surprise move in the rate, which follows vₜ = ρ_v vₜ₋₁ + εₜ. Measure inflation and the interest rate as gaps from their steady-state values and the three equations take their standard form.' },
    { t: 'box', kind: 'model', title: 'The three-equation New Keynesian model', text: [
      'Dynamic IS: xₜ = Eₜxₜ₊₁ − (1/σ)(iₜ − Eₜπₜ₊₁).',
      'New Keynesian Phillips curve: πₜ = βEₜπₜ₊₁ + κxₜ.',
      'Taylor rule: iₜ = φ_π πₜ + φ_x xₜ + vₜ, with vₜ = ρ_v vₜ₋₁ + εₜ.',
      'Here πₜ and iₜ are gaps from target inflation and from the steady-state interest rate rⁿ + π̄. Steady state: x = π = i = 0.',
      'Illustrative quarterly calibration: β = 0.99, σ = 1, κ = 0.1, φ_π = 1.5, φ_x = 0.125, ρ_v = 0.5.',
    ] },
    { t: 'example', title: 'The steady state and the Taylor rule in levels', question: 'Take an illustrative natural real rate of 1% a year and an inflation target of 2%. Find the steady-state nominal rate. If inflation rises to 3% with a zero output gap, what nominal rate does the rule set with φ_π = 1.5, and with φ_π = 0.8? What happens to the real rate in each case (use current inflation as the guide to expected inflation)?', steps: [
      'Steady state: x = 0 and inflation is on target, so i = rⁿ + π̄ = 1% + 2% = 3%. The real rate is 3% − 2% = 1% = rⁿ, so output stays at its natural level.',
      'φ_π = 1.5: i = 3% + 1.5 × (3% − 2%) = 4.5%. The real rate is about 4.5% − 3% = 1.5%, above rⁿ: policy is tighter, demand falls and inflation is pushed back down.',
      'φ_π = 0.8: i = 3% + 0.8 × 1% = 3.8%. The real rate is about 3.8% − 3% = 0.8%, below rⁿ. Even though the nominal rate went up, policy has become looser, which raises demand and inflation further.',
    ], answer: 'The steady-state rate is 3%. With φ_π = 1.5 the rate rises to 4.5% and the real rate rises; with φ_π = 0.8 it rises only to 3.8% and the real rate falls. Only a more than one-for-one response actually leans against inflation.' },
    { t: 'p', text: 'That example is the **Taylor principle**, and in the New Keynesian model it decides whether the model even has a unique answer. Without shocks, put the Taylor rule into the IS curve and rearrange both equations to give next period’s expectations in terms of today: from the Phillips curve, Eₜπₜ₊₁ = (πₜ − κxₜ)/β; then the IS curve gives Eₜxₜ₊₁ = xₜ + (1/σ)(φ_π πₜ + φ_x xₜ − Eₜπₜ₊₁). In matrix form Eₜzₜ₊₁ = A zₜ with zₜ = (xₜ, πₜ).' },
    { t: 'matrix', label: 'A =', rows: [['1 + (φ_x + κ/β)/σ', '(φ_π − 1/β)/σ'], ['−κ/β', '1/β']] },
    { t: 'p', text: 'Neither x nor π is tied down by the past: both are jump variables, free to take any value today. If an eigenvalue of A had modulus below 1, then a path starting with a small deviation along its eigenvector would die away of its own accord, so it would be just as valid as staying at zero: there would be infinitely many solutions, and inflation could move on self-fulfilling beliefs alone. The model is **determinate** (has a unique bounded solution) only when both eigenvalues lie outside the unit circle. This is the Ramsey saddle-path logic turned around: there, one predetermined variable needed one stable root; here, two jump variables need zero stable roots.' },
    { t: 'box', kind: 'theorem', title: 'The Taylor principle', text: [
      'With φ_π, φ_x ≥ 0, both eigenvalues of A lie outside the unit circle, and the model has a unique bounded solution, exactly when κ(φ_π − 1) + (1 − β)φ_x > 0.',
      'Since (1 − β) is tiny, this says roughly φ_π > 1: the nominal rate must rise by more than inflation, so that the real rate rises.',
    ] },
    {
      t: 'code',
      title: 'Checking the Taylor principle with eigenvalues',
      code: `import numpy as np

beta, sigma, kappa, phi_x = 0.99, 1.0, 0.1, 0.125

def A(phi_pi):
    return np.array([
        [1 + (phi_x + kappa / beta) / sigma, (phi_pi - 1 / beta) / sigma],
        [-kappa / beta, 1 / beta]])

for phi_pi in [0.5, 0.9, 0.98, 0.99, 1.5, 2.0]:
    mods = np.sort(np.abs(np.linalg.eigvals(A(phi_pi))))
    verdict = 'determinate' if mods[0] > 1 else 'indeterminate'
    print(f'phi_pi = {phi_pi:4.2f}: |λ| = {mods[0]:.4f}, '
          f'{mods[1]:.4f}  {verdict}')
print(f'threshold: {1 - (1 - beta) * phi_x / kappa:.4f}')`,
      output: `phi_pi = 0.50: |λ| = 0.8667, 1.3694  indeterminate
phi_pi = 0.90: |λ| = 0.9671, 1.2690  indeterminate
phi_pi = 0.98: |λ| = 0.9968, 1.2393  indeterminate
phi_pi = 0.99: |λ| = 1.0011, 1.2350  determinate
phi_pi = 1.50: |λ| = 1.1348, 1.1348  determinate
phi_pi = 2.00: |λ| = 1.1569, 1.1569  determinate
threshold: 0.9875`,
      explain: [
        '`np.abs` gives the modulus, which also works when the eigenvalues are complex (see Complex numbers; for φ_π = 1.5 both eigenvalues are complex with modulus 1.1348). Sorting makes the printout the same on every computer.',
        'The smaller modulus crosses 1 between φ_π = 0.98 and 0.99, exactly where the formula puts the threshold: 1 − (1 − β)φ_x/κ = 0.9875.',
        'Responding to the output gap helps a little: with φ_x = 0.125 a coefficient of 0.99 is (just) enough.',
      ],
    },
    { t: 'p', text: 'With the Taylor principle satisfied, the unique solution can be found by the method of **undetermined coefficients**. The only thing driving the model is the shock vₜ, so guess that the output gap and inflation are proportional to it: xₜ = ψ_x vₜ and πₜ = ψ_π vₜ. Because vₜ₊₁ = ρ_v vₜ + εₜ₊₁ with Eₜεₜ₊₁ = 0, the expectations are Eₜxₜ₊₁ = ψ_x ρ_v vₜ and Eₜπₜ₊₁ = ψ_π ρ_v vₜ. Substitute everything into the Phillips curve and into the IS curve (with the Taylor rule inserted), and cancel the common factor vₜ.' },
    { t: 'example', title: 'Solving for the response to a policy shock', question: 'With the calibration in the box, find ψ_x and ψ_π. Then find the output gap, inflation and the nominal and real interest rates on impact when the central bank surprises with v₀ = 0.25 (a quarter-point per quarter, one point at an annual rate).', steps: [
      'Phillips curve: ψ_π = βρ_v ψ_π + κψ_x, so (1 − βρ_v)ψ_π − κψ_x = 0, that is 0.505ψ_π − 0.1ψ_x = 0.',
      'IS curve: σψ_x = σρ_v ψ_x − (φ_π ψ_π + φ_x ψ_x + 1 − ρ_v ψ_π), so [σ(1 − ρ_v) + φ_x]ψ_x + (φ_π − ρ_v)ψ_π = −1, that is 0.625ψ_x + 1.0ψ_π = −1.',
      'Two linear equations: the coefficient matrix [[0.625, 1], [−0.1, 0.505]] has determinant 0.625 × 0.505 + 0.1 = 0.415625. By Cramer’s rule ψ_x = −0.505/0.415625 ≈ −1.215 and ψ_π = −0.1/0.415625 ≈ −0.2406.',
      'Impact with v₀ = 0.25: x₀ ≈ −1.215 × 0.25 ≈ −0.304% and π₀ ≈ −0.2406 × 0.25 ≈ −0.060% per quarter (−0.24% at an annual rate).',
      'Nominal rate: i₀ = 1.5 × (−0.0602) + 0.125 × (−0.304) + 0.25 ≈ 0.122 per quarter (0.49 points annual). Real rate: i₀ − ρ_v π₀ ≈ 0.122 + 0.030 = 0.152 per quarter (0.61 points annual).',
    ], answer: 'ψ_x ≈ −1.215 and ψ_π ≈ −0.241. A one-point (annualised) policy surprise lowers the output gap by about 0.30% and annual inflation by about 0.24 points on impact. The nominal rate rises by only about half a point, because the rule partly offsets the shock as inflation and output fall, but the real rate rises by about 0.6 points.' },
    {
      t: 'code',
      title: 'Undetermined coefficients with numpy',
      code: `import numpy as np

beta, sigma, kappa = 0.99, 1.0, 0.1
phi_pi, phi_x, rho = 1.5, 0.125, 0.5

M = np.array([[sigma * (1 - rho) + phi_x, phi_pi - rho],
              [-kappa, 1 - beta * rho]])
rhs = np.array([-1.0, 0.0])
d = np.linalg.det(M)
print(f'det M = {d:.6f}')
if abs(d) > 1e-12:
    psi_x, psi_pi = np.linalg.solve(M, rhs)
    print(f'psi_x = {psi_x:.4f}, psi_pi = {psi_pi:.4f}')

Lam = 1 / ((1 - beta * rho) * (sigma * (1 - rho) + phi_x)
           + kappa * (phi_pi - rho))
print(f'closed form: {-(1 - beta * rho) * Lam:.4f}, {-kappa * Lam:.4f}')`,
      output: `det M = 0.415625
psi_x = -1.2150, psi_pi = -0.2406
closed form: -1.2150, -0.2406`,
      explain: [
        'Each row of `M` is one of the two equations for (ψ_x, ψ_π) from the worked example; `rhs` holds the right-hand sides −1 and 0.',
        'The determinant is checked before solving, because in the browser a singular matrix gives `nan` rather than an error.',
        'Solving the two equations by hand gives the closed form ψ_x = −(1 − βρ_v)Λ and ψ_π = −κΛ with Λ = 1/[(1 − βρ_v)(σ(1 − ρ_v) + φ_x) + κ(φ_π − ρ_v)], and numpy agrees.',
      ],
    },
    { t: 'p', text: 'An **impulse response** shows how each variable moves, period by period, after a single shock with no further shocks. Here it is easy: the shock dies away as vₜ = 0.25 × 0.5ᵗ, and xₜ, πₜ and iₜ are fixed multiples of it, so every response halves each quarter. The chart shows them at annual rates.' },
    { t: 'chart', chart: {
      title: 'Impulse responses to a one-point policy surprise',
      xlabel: 'quarters after the shock',
      ylabel: 'percentage points (annual rates for π and i)',
      series: [
        { kind: 'line', label: 'policy shock v (×4)', dashed: true, x: [0, 1, 2, 3, 4, 5, 6, 7, 8], y: [1, 0.5, 0.25, 0.125, 0.0625, 0.03125, 0.01562, 0.007812, 0.003906] },
        { kind: 'line', label: 'nominal rate i (×4)', x: [0, 1, 2, 3, 4, 5, 6, 7, 8], y: [0.4872, 0.2436, 0.1218, 0.0609, 0.03045, 0.01523, 0.007613, 0.003806, 0.001903] },
        { kind: 'line', label: 'output gap x', x: [0, 1, 2, 3, 4, 5, 6, 7, 8], y: [-0.3038, -0.1519, -0.07594, -0.03797, -0.01898, -0.009492, -0.004746, -0.002373, -0.001187] },
        { kind: 'line', label: 'inflation π (×4)', x: [0, 1, 2, 3, 4, 5, 6, 7, 8], y: [-0.2406, -0.1203, -0.06015, -0.03008, -0.01504, -0.007519, -0.003759, -0.00188, -0.0009398] },
      ],
    } },
    {
      t: 'code',
      title: 'Impulse responses, checked against the model',
      code: `beta, sigma, kappa = 0.99, 1.0, 0.1
phi_pi, phi_x, rho = 1.5, 0.125, 0.5
psi_x, psi_pi = -1.215038, -0.240602     # from the last code

v = [0.25 * rho ** t for t in range(9)]
x = [psi_x * s for s in v]
pi = [psi_pi * s for s in v]
i = [phi_pi * p + phi_x * g + s for p, g, s in zip(pi, x, v)]
for t in (0, 1, 2, 4):
    print(f'q{t}: x = {x[t]:7.4f}, pi = {4 * pi[t]:7.4f}, '
          f'i = {4 * i[t]:6.4f}  (annual rates for pi and i)')

# residuals of the two equations at t = 0, using perfect-foresight values
is_res = x[0] - (x[1] - (i[0] - pi[1]) / sigma)
pc_res = pi[0] - (beta * pi[1] + kappa * x[0])
print(f'IS residual {abs(is_res):.1e}, PC residual {abs(pc_res):.1e}')`,
      output: `q0: x = -0.3038, pi = -0.2406, i = 0.4872  (annual rates for pi and i)
q1: x = -0.1519, pi = -0.1203, i = 0.2436  (annual rates for pi and i)
q2: x = -0.0759, pi = -0.0602, i = 0.1218  (annual rates for pi and i)
q4: x = -0.0190, pi = -0.0150, i = 0.0305  (annual rates for pi and i)
IS residual 1.9e-07, PC residual 5.3e-08`,
      explain: [
        'Every series is a multiple of vₜ = 0.25 × 0.5ᵗ, so all of them return to zero together, halving each quarter.',
        'Inflation and the interest rate are multiplied by 4 to turn quarterly rates into the annual rates the news reports.',
        'With no new shocks, the expectation of next quarter equals what actually happens, so plugging the paths into the IS and Phillips curves should leave (almost) nothing. The residuals are tiny, limited only by the 6 decimals typed into `psi_x` and `psi_pi`.',
      ],
    },
    { t: 'check', q: 'After the policy surprise, the nominal interest rate rises by only about half a point at an annual rate, although the shock itself was a full point. Why?', a: 'The Taylor rule reacts to the fall in inflation and the output gap that the shock causes: it cuts the rate by φ_π times the fall in inflation plus φ_x times the fall in the gap. In equilibrium these partly offset the shock, so the observed nominal rate rises by less than v. The real rate still rises (by about 0.6 points), because expected inflation falls.' },
    { t: 'note', text: 'Common slips. (1) In this model π and i are measured as gaps from their steady-state values; add back π̄ and rⁿ + π̄ before quoting levels. (2) Check the Taylor principle before solving: if it fails, the guess xₜ = ψ_x vₜ still produces numbers, but they are only one of infinitely many solutions. (3) Keep track of quarterly versus annual rates: a quarterly 0.25 is an annual 1 point. (4) The model is linear, so responses scale with the shock: a shock twice as big gives responses twice as big, and two shocks add up.' },
    { t: 'p', text: 'The New Keynesian model raises an obvious question: which values of φ_π and φ_x should a central bank choose, and what should it do when a shock pushes inflation and output in opposite directions? The next lesson answers it with a loss function and optimal policy, and the DSGE lesson shows how models of this kind are simulated with random shocks.' },
  ],
  practice: [
    { q: 'With β = 0.99 and κ = 0.1, suppose the output gap is expected to be +1% for the next four quarters (this one included) and zero afterwards. Use the forward solution of the New Keynesian Phillips curve to find inflation this quarter.', a: 'πₜ = κ(xₜ + βxₜ₊₁ + β²xₜ₊₂ + β³xₜ₊₃) = 0.1 × (1 + 0.99 + 0.9801 + 0.970299) = 0.1 × 3.940399 ≈ 0.394% per quarter, about 1.58% at an annual rate.' },
    { q: 'With β = 0.99 and κ = 0.1, a central bank responds weakly to inflation (φ_π = 0.95) but strongly to the output gap (φ_x = 1). Use the condition κ(φ_π − 1) + (1 − β)φ_x > 0 to decide whether the model is determinate.', a: 'κ(φ_π − 1) = 0.1 × (−0.05) = −0.005 and (1 − β)φ_x = 0.01 × 1 = 0.01, so the sum is 0.005 > 0: determinate. A strong enough response to the output gap can compensate for a coefficient on inflation slightly below 1, because a lasting rise in inflation comes with a lasting positive gap.' },
    { q: 'Simplify the model to φ_x = 0, ρ_v = 0 (a one-quarter shock), σ = 1, β = 0.99, κ = 0.1 and φ_π = 1.5. Use undetermined coefficients to find ψ_x and ψ_π.', a: 'With ρ_v = 0 all expectations of next quarter are zero. Phillips curve: ψ_π = κψ_x = 0.1ψ_x. IS: ψ_x = −(φ_π ψ_π + 1) = −(0.15ψ_x + 1), so 1.15ψ_x = −1, ψ_x ≈ −0.870 and ψ_π ≈ −0.087. (Check with the closed form: Λ = 1/(1 × 1 + 0.1 × 1.5) = 1/1.15, ψ_x = −Λ, ψ_π = −0.1Λ.)' },
  ],
  exercises: [
    {
      task: 'Repeat the undetermined-coefficients solution with a more persistent policy shock, ρ_v = 0.8 (other parameters as in the lesson: β = 0.99, σ = 1, κ = 0.1, φ_π = 1.5, φ_x = 0.125). Print ψ_x and ψ_π to 4 decimals as `psi_x = -1.5116, psi_pi = -0.7267`.',
      starter: `import numpy as np

beta, sigma, kappa = 0.99, 1.0, 0.1
phi_pi, phi_x, rho = 1.5, 0.125, 0.8

M = np.array([[1.0, 0.0],
              [0.0, 1.0]])      # replace with the two equations
rhs = np.array([-1.0, 0.0])
psi_x, psi_pi = np.linalg.solve(M, rhs)
print(f'psi_x = {psi_x:.4f}, psi_pi = {psi_pi:.4f}')`,
      hint: 'Row 1 is [σ(1 − ρ_v) + φ_x, φ_π − ρ_v] and row 2 is [−κ, 1 − βρ_v], with right-hand sides −1 and 0.',
      solution: `import numpy as np

beta, sigma, kappa = 0.99, 1.0, 0.1
phi_pi, phi_x, rho = 1.5, 0.125, 0.8

M = np.array([[sigma * (1 - rho) + phi_x, phi_pi - rho],
              [-kappa, 1 - beta * rho]])
rhs = np.array([-1.0, 0.0])
psi_x, psi_pi = np.linalg.solve(M, rhs)
print(f'psi_x = {psi_x:.4f}, psi_pi = {psi_pi:.4f}')`,
      output: `psi_x = -1.5116, psi_pi = -0.7267`,
    },
    {
      task: 'A **cost-push shock** uₜ (for example a jump in energy costs) enters the Phillips curve: πₜ = βEₜπₜ₊₁ + κxₜ + uₜ, with uₜ = 0.5uₜ₋₁ + εₜ. Guessing xₜ = ψ_x uₜ and πₜ = ψ_π uₜ gives the same matrix as for the policy shock but with right-hand sides 0 (IS) and 1 (Phillips curve). With the lesson’s parameters (ρ = 0.5), print ψ_x and ψ_π to 4 decimals as `psi_x = -2.4060, psi_pi = 1.5038`.',
      starter: `import numpy as np

beta, sigma, kappa = 0.99, 1.0, 0.1
phi_pi, phi_x, rho = 1.5, 0.125, 0.5

M = np.array([[sigma * (1 - rho) + phi_x, phi_pi - rho],
              [-kappa, 1 - beta * rho]])
rhs = np.array([0.0, 0.0])      # change the right-hand sides
psi_x, psi_pi = 0.0, 0.0
print(f'psi_x = {psi_x:.4f}, psi_pi = {psi_pi:.4f}')`,
      hint: 'Set `rhs = np.array([0.0, 1.0])` and solve with `np.linalg.solve(M, rhs)`.',
      solution: `import numpy as np

beta, sigma, kappa = 0.99, 1.0, 0.1
phi_pi, phi_x, rho = 1.5, 0.125, 0.5

M = np.array([[sigma * (1 - rho) + phi_x, phi_pi - rho],
              [-kappa, 1 - beta * rho]])
rhs = np.array([0.0, 1.0])
psi_x, psi_pi = np.linalg.solve(M, rhs)
print(f'psi_x = {psi_x:.4f}, psi_pi = {psi_pi:.4f}')`,
      output: `psi_x = -2.4060, psi_pi = 1.5038`,
    },
  ],
};

const RULES: ClassLesson = {
  id: 'econ-monetary-rules',
  title: 'Monetary policy rules and optimal policy',
  summary: 'Use Taylor rules, write a central bank’s loss function, derive the monetary rule of the IS-PC-MR model, and see how optimal policy responds to inflation, demand and supply shocks.',
  blocks: [
    { t: 'p', text: 'The United Kingdom has had an inflation target since 1992, and since 1997 the Bank of England’s Monetary Policy Committee has set Bank Rate independently to meet it. How should such a committee decide? There are two broad answers. One is a **simple rule**, like the Taylor rule of the last lesson: a formula that is easy to explain, check and predict. The other is **optimal policy**: write down what society dislikes (a loss function) and a model of the economy, and choose the interest rate that minimises the loss. This lesson does both, and shows that the optimal policy in a simple model is itself a Taylor-type rule.' },
    { t: 'p', text: 'In 1993 John Taylor proposed a rule with an inflation target of 2% and an equilibrium real rate of 2% (both annual): i = 2 + π + 0.5(π − 2) + 0.5x, where π is inflation over the past year and x the output gap, all in per cent. He showed that it described the US Federal Reserve’s decisions from 1987 to 1992 remarkably well. Written as i = 2 + 2 + 1.5(π − 2) + 0.5x, the coefficient on inflation is 1.5: the rule obeys the Taylor principle. When inflation is on target and the gap is zero, the rate is 4%, the **neutral rate**.' },
    { t: 'box', kind: 'rule', title: 'The Taylor rule', text: [
      'iₜ = r* + π* + φ_π(πₜ − π*) + φ_x xₜ.',
      'Taylor (1993): r* = 2, π* = 2, φ_π = 1.5, φ_x = 0.5 (annual percentages).',
      'φ_π > 1 (the Taylor principle) makes the real rate rise when inflation rises.',
      'The nominal rate cannot go far below zero (the **effective lower bound**): when the rule asks for a negative rate, the central bank needs other tools.',
    ] },
    { t: 'example', title: 'Using the Taylor rule', question: 'Use Taylor’s 1993 rule to find the interest rate when (a) inflation is 3% and the output gap −1%; (b) inflation is 1% and the gap −3%; (c) inflation is 0.5% and the gap −6%.', steps: [
      '(a) i = 2 + 3 + 0.5 × (3 − 2) + 0.5 × (−1) = 2 + 3 + 0.5 − 0.5 = 5%.',
      '(b) i = 2 + 1 + 0.5 × (1 − 2) + 0.5 × (−3) = 2 + 1 − 0.5 − 1.5 = 1%.',
      '(c) i = 2 + 0.5 + 0.5 × (0.5 − 2) + 0.5 × (−6) = 2 + 0.5 − 0.75 − 3 = −1.25%.',
      'Case (c) is a deep recession with very low inflation. The rule asks for a negative rate, which is not really possible; Bank Rate was cut to 0.5% in 2009 and to 0.1% in 2020, and the Bank also bought bonds (quantitative easing) to push longer-term rates down.',
    ], answer: '5%, 1% and −1.25%. The third is below the effective lower bound, so the rule cannot be followed exactly.' },
    {
      t: 'code',
      title: 'A Taylor rule with a lower bound',
      code: `def taylor(pi, gap, r_star=2.0, pi_star=2.0, lower=0.1):
    rule = r_star + pi + 0.5 * (pi - pi_star) + 0.5 * gap
    return rule, max(rule, lower)

cases = [(2.0, 0.0), (3.0, -1.0), (4.0, 1.0), (1.0, -3.0), (0.5, -6.0)]
for pi, gap in cases:
    rule, rate = taylor(pi, gap)
    note = '  (at the lower bound)' if rate > rule else ''
    print(f'inflation {pi:3.1f}%, gap {gap:4.1f}%: '
          f'rule {rule:5.2f}%, set {rate:4.2f}%{note}')`,
      output: `inflation 2.0%, gap  0.0%: rule  4.00%, set 4.00%
inflation 3.0%, gap -1.0%: rule  5.00%, set 5.00%
inflation 4.0%, gap  1.0%: rule  7.50%, set 7.50%
inflation 1.0%, gap -3.0%: rule  1.00%, set 1.00%
inflation 0.5%, gap -6.0%: rule -1.25%, set 0.10%  (at the lower bound)`,
      explain: [
        '`taylor` returns both what the formula asks for and what can actually be set, using `max` to impose a lower bound of 0.1%.',
        'Inflation on target with no gap gives the neutral rate of 4%. Each extra point of inflation adds 1.5 points to the rate; each point of output gap adds half a point.',
      ],
    },
    { t: 'p', text: 'A simple rule fixes the coefficients in advance. Optimal policy derives them. Start with what the central bank is trying to avoid. A standard **loss function** is L = (y − y_e)² + χ(π − π^T)², where y − y_e is the output gap, π^T the inflation target and χ > 0 the weight on inflation. Squaring makes misses in either direction bad, and big misses much worse than small ones. A central bank with χ > 1 is **inflation-averse**: it cares more about a point of inflation than a point of output.' },
    { t: 'p', text: 'For the economy, use the **IS-PC-MR model** of Wendy Carlin and David Soskice, built from pieces you know. The IS curve says the real interest rate set this period affects output next period: yₜ − y_e = −a(rₜ₋₁ − r_s), where r_s is the **stabilising** real rate that keeps output at equilibrium. The Phillips curve is the inertial one from the Phillips curve lesson: πₜ = πₜ₋₁ + κ(yₜ − y_e). Because of the lag, the central bank looks one period ahead: when it sets rₜ it is really choosing yₜ₊₁, and through the Phillips curve that also decides πₜ₊₁.' },
    { t: 'box', kind: 'model', title: 'The IS-PC-MR model', text: [
      'IS: yₜ − y_e = −a(rₜ₋₁ − r_s).',
      'PC: πₜ = πₜ₋₁ + κ(yₜ − y_e).',
      'Loss: Lₜ₊₁ = (yₜ₊₁ − y_e)² + χ(πₜ₊₁ − π^T)².',
      'Each period the central bank sees πₜ and chooses rₜ (and so yₜ₊₁) to minimise Lₜ₊₁, taking the Phillips curve into account.',
    ] },
    { t: 'p', text: 'Now minimise. Substitute the Phillips curve into the loss: Lₜ₊₁ = (yₜ₊₁ − y_e)² + χ(πₜ + κ(yₜ₊₁ − y_e) − π^T)². Differentiate with respect to yₜ₊₁ and set the result to zero: 2(yₜ₊₁ − y_e) + 2χκ(πₜ₊₁ − π^T) = 0. This is the **monetary rule** (MR): yₜ₊₁ − y_e = −κχ(πₜ₊₁ − π^T). If inflation is going to be above target, the central bank wants output below equilibrium, and by more when inflation matters more to it (bigger χ) or when output is more effective at reducing inflation (bigger κ). Geometrically, MR is where the Phillips curve line just touches the smallest possible loss ellipse, the same tangency idea as utility maximisation on a budget line.' },
    { t: 'p', text: 'Combine MR with the Phillips curve to see what happens over time. Write gₜ = πₜ − π^T for the inflation gap. Then gₜ₊₁ = gₜ + κ(yₜ₊₁ − y_e) = gₜ − κ²χgₜ₊₁, so gₜ₊₁ = gₜ/(1 + κ²χ): the inflation gap shrinks by the same factor every period, a first-order difference equation like those in the dynamics unit. The IS curve then tells the central bank what rate to set.' },
    { t: 'box', kind: 'theorem', title: 'Optimal policy in the IS-PC-MR model', text: [
      'Monetary rule: yₜ₊₁ − y_e = −κχ(πₜ₊₁ − π^T).',
      'Inflation gap: πₜ₊₁ − π^T = (πₜ − π^T)/(1 + κ²χ).',
      'Output gap aimed for: yₜ₊₁ − y_e = −(κχ/(1 + κ²χ))(πₜ − π^T).',
      'Interest-rate rule: rₜ − r_s = (κχ/(a(1 + κ²χ)))(πₜ − π^T). Optimal policy is a Taylor-type rule whose coefficient comes from the model and the preferences.',
    ] },
    { t: 'example', title: 'Responding to an inflation shock', question: 'With κ = a = χ = 1, target 2% and stabilising rate r_s = 2%, an inflation shock pushes inflation to 4% in period 0. Find the rate set in period 0, the output gap and inflation in period 1, and the next step.', steps: [
      'The factor is 1/(1 + κ²χ) = 1/2, so the central bank aims for an inflation gap of 2 × 1/2 = 1 in period 1, inflation of 3%.',
      'MR: y₁ − y_e = −κχ × 1 = −1. Output must be 1% below equilibrium.',
      'IS: −1 = −a(r₀ − r_s), so r₀ = r_s + 1 = 3%. Check the Phillips curve: π₁ = 4 + 1 × (−1) = 3%.',
      'Period 1: the gap of 1 halves to 0.5, so π₂ = 2.5%, y₂ − y_e = −0.5 and r₁ = 2.5%. And so on, halving each period.',
    ], answer: 'r₀ = 3%, y₁ − y_e = −1% and π₁ = 3%; then r₁ = 2.5%, y₂ − y_e = −0.5% and π₂ = 2.5%. Inflation and the output gap both halve each period as the economy returns to target.' },
    { t: 'chart', chart: {
      title: 'Optimal response to an inflation shock (κ = a = 1)',
      xlabel: 'period',
      ylabel: 'per cent',
      series: [
        { kind: 'line', label: 'inflation, χ = 1', x: [0, 1, 2, 3, 4, 5, 6, 7, 8], y: [4, 3, 2.5, 2.25, 2.125, 2.062, 2.031, 2.016, 2.008] },
        { kind: 'line', label: 'inflation, χ = 2', x: [0, 1, 2, 3, 4, 5, 6, 7, 8], y: [4, 2.667, 2.222, 2.074, 2.025, 2.008, 2.003, 2.001, 2] },
        { kind: 'line', label: 'output gap, χ = 1', dashed: true, x: [0, 1, 2, 3, 4, 5, 6, 7, 8], y: [0, -1, -0.5, -0.25, -0.125, -0.0625, -0.03125, -0.01562, -0.007812] },
        { kind: 'line', label: 'output gap, χ = 2', dashed: true, x: [0, 1, 2, 3, 4, 5, 6, 7, 8], y: [0, -1.333, -0.4444, -0.1481, -0.04938, -0.01646, -0.005487, -0.001829, -0.0006097] },
      ],
    } },
    { t: 'p', text: 'The more inflation-averse central bank (χ = 2) causes a deeper recession at first (output 1.33% below equilibrium rather than 1%) but gets inflation back faster. Remarkably, the **total** output lost is the same. Add up the output gaps: Σ(yₜ − y_e) = Σ(gₜ − gₜ₋₁)/κ, which telescopes to (final gap − initial gap)/κ = −2/κ. The Phillips curve fixes the total cost of removing two points of inflation (the **sacrifice ratio** is 1/κ); preferences only decide whether to pay it quickly or slowly. Because the loss is quadratic, spreading the cost out lowers the output part of the loss, which is why a central bank that cares about output disinflates gradually.' },
    {
      t: 'code',
      title: 'Simulating the IS-PC-MR model',
      code: `def respond(pi0, chi, kappa=1.0, a=1.0, target=2.0, r_s=2.0, T=8):
    q = 1 / (1 + kappa ** 2 * chi)
    pi, total_gap, rows = pi0, 0.0, []
    for t in range(T):
        gap_next = -kappa * chi * q * (pi - target)   # the MR choice
        r = r_s - gap_next / a                        # IS gives the rate
        pi = pi + kappa * gap_next                    # PC next period
        total_gap += gap_next
        rows.append((t, r, gap_next, pi))
    return rows, total_gap

for chi in (1.0, 2.0):
    rows, total = respond(4.0, chi)
    print(f'chi = {chi}:')
    for t, r, gap, pi in rows[:3]:
        print(f'  set r{t} = {r:.3f}% -> gap {gap:6.3f}%, '
              f'inflation {pi:.3f}%')
    print(f'  total output gap over 8 periods: {total:.3f}%')`,
      output: `chi = 1.0:
  set r0 = 3.000% -> gap -1.000%, inflation 3.000%
  set r1 = 2.500% -> gap -0.500%, inflation 2.500%
  set r2 = 2.250% -> gap -0.250%, inflation 2.250%
  total output gap over 8 periods: -1.992%
chi = 2.0:
  set r0 = 3.333% -> gap -1.333%, inflation 2.667%
  set r1 = 2.444% -> gap -0.444%, inflation 2.222%
  set r2 = 2.148% -> gap -0.148%, inflation 2.074%
  total output gap over 8 periods: -2.000%`,
      explain: [
        'Each pass is one decision: MR gives the output gap the central bank wants next period, the IS curve turns it into an interest rate, and the Phillips curve gives the inflation that follows.',
        'With χ = 2 the first rate rise is bigger (to about 3.33% rather than 3%) and inflation falls faster.',
        'The total output gap is almost exactly −2 in both cases (it reaches −2 as the horizon grows): the sacrifice ratio 1/κ does not depend on χ.',
      ],
    },
    { t: 'check', q: 'With κ = 0.5 and χ = 2, inflation is 5% against a target of 2%. What inflation and output gap does the central bank aim for next period?', a: 'The factor is 1/(1 + κ²χ) = 1/(1 + 0.25 × 2) = 2/3, so the inflation gap goes from 3 to 2: inflation of 4%. MR gives the output gap −κχ × 2 = −1 × 2 = −2%. Check with the Phillips curve: 5 + 0.5 × (−2) = 4%.' },
    { t: 'p', text: 'Different shocks call for different responses. An **inflation (cost-push) shock**, like a jump in energy costs, raises inflation without first raising output: the central bank faces a genuine trade-off and must create a temporary negative output gap, as above. A **temporary demand shock** pushes output above equilibrium for a period, which raises inflation through the Phillips curve; from then on the response is the same. A **permanent demand shock** (the IS curve shifts out for good, say because of higher government spending) also raises the stabilising rate r_s, so the interest rate must end up permanently higher. A **supply shock** that permanently lowers y_e means output itself must fall for good, and the central bank must avoid trying to hold output at its old level, which would push inflation ever upwards.' },
    {
      t: 'code',
      title: 'Inflation shock versus permanent demand shock',
      code: `def run(pi0, demand, kappa=1.0, a=1.0, chi=1.0, target=2.0, r_s=2.0):
    q = 1 / (1 + kappa ** 2 * chi)
    pi = pi0 + kappa * demand          # period 0: demand also lifts pi
    for t in range(5):
        gap_next = -kappa * chi * q * (pi - target)
        # IS: gap = -a (r - r_s) + demand, so r = r_s + (demand - gap)/a
        r = r_s + (demand - gap_next) / a
        pi = pi + kappa * gap_next
        print(f'  r{t} = {r:.3f}%, next inflation {pi:.3f}%')

print('inflation shock: pi0 = 4%, no demand shock')
run(4.0, 0.0)
print('permanent demand shock of +1% from period 0')
run(2.0, 1.0)`,
      output: `inflation shock: pi0 = 4%, no demand shock
  r0 = 3.000%, next inflation 3.000%
  r1 = 2.500%, next inflation 2.500%
  r2 = 2.250%, next inflation 2.250%
  r3 = 2.125%, next inflation 2.125%
  r4 = 2.062%, next inflation 2.062%
permanent demand shock of +1% from period 0
  r0 = 3.500%, next inflation 2.500%
  r1 = 3.250%, next inflation 2.250%
  r2 = 3.125%, next inflation 2.125%
  r3 = 3.062%, next inflation 2.062%
  r4 = 3.031%, next inflation 2.031%`,
      explain: [
        'A permanent demand shock `demand` adds 1 to the IS curve in every period. In period 0 it raises output 1% above equilibrium and so lifts inflation from 2% to 3%.',
        'After the inflation shock the rate drifts back down to r_s = 2%. After the demand shock it settles at 3%, because the new stabilising rate is r_s + 1/a: the central bank must lean against the extra demand for good.',
      ],
    },
    { t: 'p', text: 'The same structure appears in the New Keynesian model. If the central bank minimises x² + χπ² each period, taking expectations as given (**discretion**), and faces a Phillips curve πₜ = βEₜπₜ₊₁ + κxₜ + uₜ, the first-order condition is xₜ = −κχπₜ: a monetary rule of exactly the same shape. Demand shocks, which move the natural rate, can be offset completely by moving the interest rate one-for-one, closing the output gap and holding inflation on target at the same time (sometimes called the **divine coincidence**). Cost-push shocks cannot, which is why they are the hard case for central banks.' },
    { t: 'note', text: 'Common slips. (1) The IS curve uses the **real** rate; the central bank sets the nominal rate, so it must add expected inflation: i = r + πᵉ. (2) MR is a relationship between the output gap and inflation in the **same** future period, not a rule for today’s rate; the rate comes from the IS curve. (3) A higher χ changes the timing of the output loss but not, in this linear model, its total. (4) Optimal coefficients depend on the model; simple rules are popular because they perform reasonably across many models, which matters when nobody knows the true one.' },
  ],
  practice: [
    { q: 'Use Taylor’s 1993 rule, i = 2 + π + 0.5(π − 2) + 0.5x, to find the interest rate when inflation is 4% and the output gap +1%, and when inflation is 0% and the output gap −2%.', a: 'i = 2 + 4 + 0.5 × 2 + 0.5 × 1 = 7.5%. And i = 2 + 0 + 0.5 × (−2) + 0.5 × (−2) = 2 − 1 − 1 = 0%.' },
    { q: 'In the IS-PC-MR model with κ = 0.5 and χ = 2, derive the MR line and the factor by which the inflation gap shrinks each period.', a: 'Minimising (y − y_e)² + 2(π − π^T)² subject to π = πₜ + 0.5(y − y_e) gives 2(y − y_e) + 2 × 2 × 0.5(π − π^T) = 0, so MR is y − y_e = −(π − π^T). The gap shrinks by 1/(1 + κ²χ) = 1/(1 + 0.5) = 2/3 each period.' },
    { q: 'Continue the last problem with a = 0.5 and an inflation gap of 3 points today. What output gap does the central bank aim for next period, and how far above r_s must it set the real interest rate?', a: 'The inflation gap next period is 3 × 2/3 = 2, so MR gives y − y_e = −2%. The IS curve −2 = −0.5(r − r_s) gives r − r_s = 4 points: with a flat IS curve (small a), large rate moves are needed.' },
    { q: 'Show that in the IS-PC-MR model the total output gap needed to cut the inflation gap from g₀ to zero is −g₀/κ, whatever χ is.', a: 'The Phillips curve gives κ(yₜ − y_e) = gₜ − gₜ₋₁. Summing over t = 1, 2, …, N, the right-hand side telescopes: κΣ(yₜ − y_e) = g_N − g₀. As N grows g_N → 0, so Σ(yₜ − y_e) = −g₀/κ. χ affects only how the total is spread over time.' },
  ],
  exercises: [
    {
      task: 'Write a function for Taylor’s 1993 rule with a lower bound of 0.1%: `rate(pi, gap)` returns max(2 + π + 0.5(π − 2) + 0.5 × gap, 0.1). Print the rate for (π, gap) = (2.5, 0.5), (1.5, −2.0) and (0.0, −4.0), one per line to 2 decimals, as `pi = 2.5, gap = 0.5: 5.00%`.',
      starter: `def rate(pi, gap):
    return 0.0      # Taylor (1993) with a floor of 0.1

for pi, gap in [(2.5, 0.5), (1.5, -2.0), (0.0, -4.0)]:
    print(f'pi = {pi}, gap = {gap}: {rate(pi, gap):.2f}%')`,
      hint: 'Compute `rule = 2 + pi + 0.5 * (pi - 2) + 0.5 * gap` and return `max(rule, 0.1)`.',
      solution: `def rate(pi, gap):
    rule = 2 + pi + 0.5 * (pi - 2) + 0.5 * gap
    return max(rule, 0.1)

for pi, gap in [(2.5, 0.5), (1.5, -2.0), (0.0, -4.0)]:
    print(f'pi = {pi}, gap = {gap}: {rate(pi, gap):.2f}%')`,
      output: `pi = 2.5, gap = 0.5: 5.00%
pi = 1.5, gap = -2.0: 2.25%
pi = 0.0, gap = -4.0: 0.10%`,
    },
    {
      task: 'In the IS-PC-MR model with κ = 0.5, χ = 1 and a target of 2%, inflation starts at 6%. Each period the central bank chooses the output gap −κχ/(1 + κ²χ) × (π − 2), and inflation then moves by κ times that gap. Count the periods until inflation is within 0.1 of the target, adding up the output gaps on the way, and print `periods = 17, inflation = 2.090, total gap = -7.820`.',
      starter: `kappa, chi, target = 0.5, 1.0, 2.0
pi, periods, total = 6.0, 0, 0.0
# loop while inflation is 0.1 or more away from the target

print(f'periods = {periods}, inflation = {pi:.3f}, total gap = {total:.3f}')`,
      hint: 'Use `while abs(pi - target) >= 0.1:`. Inside: `gap = -kappa * chi / (1 + kappa ** 2 * chi) * (pi - target)`, then add gap to total, update pi by kappa × gap and add 1 to periods.',
      solution: `kappa, chi, target = 0.5, 1.0, 2.0
pi, periods, total = 6.0, 0, 0.0
while abs(pi - target) >= 0.1:
    gap = -kappa * chi / (1 + kappa ** 2 * chi) * (pi - target)
    total += gap
    pi += kappa * gap
    periods += 1
print(f'periods = {periods}, inflation = {pi:.3f}, total gap = {total:.3f}')`,
      output: `periods = 17, inflation = 2.090, total gap = -7.820`,
    },
  ],
};

const DSGE: ClassLesson = {
  id: 'econ-dsge',
  title: 'A small DSGE model: real business cycles',
  summary: 'Build a small real business cycle model with AR(1) productivity shocks, log-linearise it, write it in state-space form, check the Blanchard–Kahn condition with eigenvalues, and simulate its impulse responses and moments.',
  blocks: [
    { t: 'p', text: '**DSGE** stands for dynamic stochastic general equilibrium. **Dynamic**: households and firms plan over time and form expectations, like the Ramsey household. **Stochastic**: the economy is hit by random shocks. **General equilibrium**: every market and every budget is consistent at once. In 1982 Finn Kydland and Edward Prescott showed that a Ramsey model hit by random productivity shocks could produce fluctuations that look roughly like business cycles; this **real business cycle** (RBC) model earned them a Nobel prize in 2004. Today’s central-bank DSGE models add sticky prices (as in the New Keynesian lesson) and many other features, but the core is the model of this lesson: Ramsey plus shocks.' },
    { t: 'p', text: 'The shock is to productivity: output is yₜ = zₜkₜ^α, where zₜ is total factor productivity (the Solow residual of the growth accounting lesson). Its logarithm follows an **AR(1)** (first-order autoregressive) process, ln zₜ = ρ ln zₜ₋₁ + εₜ, where the εₜ are independent normal shocks (see Normal distribution) with mean 0 and standard deviation σ_ε. This is the stochastic version of a first-order difference equation: each quarter productivity keeps a fraction ρ of last quarter’s deviation and gets a fresh random push.' },
    { t: 'box', kind: 'definition', title: 'Properties of an AR(1) process with 0 < ρ < 1', text: [
      'Mean 0. Variance: Var(z) = ρ² Var(z) + σ_ε², so Var(z) = σ_ε²/(1 − ρ²).',
      'Autocorrelation at lag j: ρʲ. Impulse response to a single shock ε₀ = 1: 1, ρ, ρ², …',
      'Half-life of a shock: n = ln 0.5/ln ρ periods.',
    ] },
    { t: 'example', title: 'A standard productivity process', question: 'A common quarterly calibration in the RBC literature is ρ = 0.95 and σ_ε = 0.007. Find the standard deviation of ln z, the half-life of a shock and the autocorrelation one year (four quarters) apart.', steps: [
      'Variance: 0.007²/(1 − 0.95²) = 0.000049/0.0975 ≈ 0.000503.',
      'Standard deviation: √0.000503 ≈ 0.0224, so productivity is typically about 2.2% away from its trend.',
      'Half-life: ln 0.5/ln 0.95 ≈ −0.693/−0.0513 ≈ 13.5 quarters, more than three years.',
      'Autocorrelation at lag 4: 0.95⁴ ≈ 0.815.',
    ], answer: 'About 2.24%, 13.5 quarters and 0.815. Shocks are small each quarter (0.7%) but very persistent, so they build up into sizeable, long-lasting swings.' },
    {
      t: 'code',
      title: 'An AR(1) process: simulation against theory',
      code: `import math
import numpy as np

rho, sd, T = 0.95, 0.007, 20000
rng = np.random.default_rng(1)
eps = sd * rng.standard_normal(T)
z = np.zeros(T)
for t in range(1, T):
    z[t] = rho * z[t - 1] + eps[t]

print(f'std:  sample {100 * z.std():.2f}%, '
      f'theory {100 * sd / math.sqrt(1 - rho ** 2):.2f}%')
for lag in (1, 4, 12):
    ac = np.corrcoef(z[lag:], z[:-lag])[0, 1]
    print(f'lag {lag:2d}: sample {ac:.3f}, theory {rho ** lag:.3f}')
print(f'half-life = {math.log(0.5) / math.log(rho):.1f} quarters')`,
      output: `std:  sample 2.19%, theory 2.24%
lag  1: sample 0.948, theory 0.950
lag  4: sample 0.812, theory 0.815
lag 12: sample 0.540, theory 0.540
half-life = 13.5 quarters`,
      explain: [
        'The loop is the AR(1) equation itself. Seeding the generator with `default_rng(1)` makes every run produce the same shocks.',
        'With 20 000 quarters the sample standard deviation and autocorrelations come close to σ_ε/√(1 − ρ²) and ρʲ. A short sample can be far off, because a persistent process wanders for a long time before it has shown its full range.',
      ],
    },
    { t: 'p', text: 'Now the economy. Time is in quarters and the workforce is fixed at 1. A representative household with log utility maximises Eₜ Σ βʲ ln cₜ₊ⱼ subject to the resource constraint; as in the Ramsey lesson, the optimum satisfies an Euler equation, now with an expectation because next quarter’s productivity is unknown. We use an illustrative quarterly calibration: α = 1/3, β = 0.99 (about 4% a year of impatience) and δ = 0.025 (10% of capital wears out each year).' },
    { t: 'box', kind: 'model', title: 'The real business cycle model', text: [
      'Resource constraint: kₜ₊₁ = zₜkₜ^α + (1 − δ)kₜ − cₜ.',
      'Euler equation: 1/cₜ = βEₜ[(αzₜ₊₁kₜ₊₁^(α−1) + 1 − δ)/cₜ₊₁].',
      'Productivity: ln zₜ = ρ ln zₜ₋₁ + εₜ.',
      'Steady state (z = 1): αk^(α−1) = 1/β − 1 + δ, y = k^α, investment i = δk, c = y − δk.',
    ] },
    { t: 'p', text: 'With these numbers αk^(α−1) = 1/0.99 − 1 + 0.025 ≈ 0.0351, so k ≈ 29.26 (about 9.5 quarters, or 2.4 years, of output), y ≈ 3.082, i ≈ 0.732 and c ≈ 2.350: investment is about 23.7% of output. The model is non-linear, and taking expectations of non-linear expressions is hard, so we replace it by a linear approximation around the steady state. Write x̂ₜ = ln(xₜ/x̄) for the **log deviation** of a variable from its steady state x̄; for small deviations, x̂ is the percentage gap, since xₜ = x̄e^(x̂ₜ) ≈ x̄(1 + x̂ₜ) by the Taylor series of eˣ (see Taylor series).' },
    { t: 'box', kind: 'method', title: 'Log-linearisation', text: [
      '1. Replace each variable xₜ by x̄(1 + x̂ₜ), using the steady-state values x̄.',
      '2. For products and powers use the log rules: the log deviation of xy is x̂ + ŷ, of x^a is a x̂, and of x/y is x̂ − ŷ.',
      '3. Expand, keep only terms that are linear in hats (products of hats are second-order small), and cancel the steady-state terms, which balance by definition.',
      '4. Divide through by a convenient steady-state value to get coefficients that are ratios such as c/k and y/k.',
    ] },
    { t: 'example', title: 'Log-linearising the resource constraint', question: 'Log-linearise kₜ₊₁ = zₜkₜ^α + (1 − δ)kₜ − cₜ and evaluate the coefficients for our calibration.', steps: [
      'Output: yₜ = zₜkₜ^α has log deviation ŷₜ = ẑₜ + αk̂ₜ, so yₜ ≈ y(1 + ẑₜ + αk̂ₜ).',
      'Substitute: k(1 + k̂ₜ₊₁) ≈ y(1 + ẑₜ + αk̂ₜ) + (1 − δ)k(1 + k̂ₜ) − c(1 + ĉₜ).',
      'The steady-state parts cancel (k = y + (1 − δ)k − c), leaving k k̂ₜ₊₁ = y ẑₜ + (αy + (1 − δ)k) k̂ₜ − c ĉₜ.',
      'Divide by k. In the steady state αy/k = f′(k) = 1/β − 1 + δ, so αy/k + 1 − δ = 1/β, and k̂ₜ₊₁ = (1/β)k̂ₜ + (y/k)ẑₜ − (c/k)ĉₜ.',
      'Numbers: 1/β ≈ 1.0101, y/k ≈ 3.082/29.26 ≈ 0.1053 and c/k ≈ 2.350/29.26 ≈ 0.0803.',
    ], answer: 'k̂ₜ₊₁ ≈ 1.0101k̂ₜ + 0.1053ẑₜ − 0.0803ĉₜ. A 1% rise in productivity adds about 0.105% to next quarter’s capital if consumption does not change; a 1% rise in consumption takes away about 0.08%.' },
    { t: 'p', text: 'The Euler equation is treated the same way. Write Rₜ₊₁ = αzₜ₊₁kₜ₊₁^(α−1) + 1 − δ for the gross return on capital, with steady state 1/β. Its log deviation is R̂ₜ₊₁ = γ(ẑₜ₊₁ − (1 − α)k̂ₜ₊₁), where γ = βf′(k) = 1 − β(1 − δ) ≈ 0.0348. The Euler equation becomes −ĉₜ = Eₜ[R̂ₜ₊₁ − ĉₜ₊₁], and with Eₜẑₜ₊₁ = ρẑₜ: Eₜĉₜ₊₁ = ĉₜ + γ(ρẑₜ − (1 − α)k̂ₜ₊₁). Consumption is expected to grow when the expected return on capital is high: high productivity next quarter, or capital still scarce.' },
    { t: 'p', text: 'Now stack the two equations, substituting the resource constraint for k̂ₜ₊₁ in the Euler equation. The result is the **state-space form** Eₜ(k̂ₜ₊₁, ĉₜ₊₁) = A(k̂ₜ, ĉₜ) + Bẑₜ, with the 2×2 matrix A below. It has exactly the structure of the Ramsey Jacobian: its determinant is again 1/β, and the same argument with p(1) shows one eigenvalue below 1 and one above. Capital k̂ is a **predetermined** (state) variable, fixed by past decisions; consumption ĉ is a **jump** variable.' },
    { t: 'matrix', label: 'A ≈', rows: [['1.0101', '−0.0803'], ['−0.0234', '1.0019']] },
    { t: 'box', kind: 'theorem', title: 'The Blanchard–Kahn condition', text: [
      'Write a linear rational expectations model as Eₜ(sₜ₊₁, jₜ₊₁) = A(sₜ, jₜ) + (shock terms), with n_s predetermined variables s and n_j jump variables j.',
      'It has a unique stable solution exactly when the number of eigenvalues of A outside the unit circle equals n_j (Blanchard and Kahn, 1980; ignoring the borderline case of an eigenvalue of modulus exactly 1).',
      'Too few eigenvalues outside: infinitely many stable solutions (**indeterminacy**). Too many: no stable solution at all.',
      'RBC model: one jump variable (c) and one eigenvalue outside, so it is determinate. New Keynesian model: two jump variables (x, π), so both eigenvalues must lie outside, which is the Taylor principle.',
    ] },
    {
      t: 'code',
      title: 'Steady state, state-space matrix and the Blanchard–Kahn count',
      code: `import numpy as np

alpha, beta, delta, rho = 1/3, 0.99, 0.025, 0.95
k = (alpha / (1 / beta - 1 + delta)) ** (1 / (1 - alpha))
y = k ** alpha
c, i = y - delta * k, delta * k
print(f'k = {k:.2f}, y = {y:.3f}, c = {c:.3f}, i/y = {i / y:.3f}')

g = 1 - beta * (1 - delta)                  # γ
A = np.array([[1 / beta, -c / k],
              [-g * (1 - alpha) / beta, 1 + g * (1 - alpha) * c / k]])
lam = np.sort(np.abs(np.linalg.eigvals(A)))
print(f'det A = {np.linalg.det(A):.4f}, eigenvalue moduli: '
      f'{lam[0]:.4f}, {lam[1]:.4f}')
outside = int(np.sum(lam > 1))
n_jump = 1                                  # consumption
print(f'{outside} outside the unit circle, {n_jump} jump variable:',
      'unique stable solution' if outside == n_jump else 'no')`,
      output: `k = 29.26, y = 3.082, c = 2.350, i/y = 0.237
det A = 1.0101, eigenvalue moduli: 0.9624, 1.0495
1 outside the unit circle, 1 jump variable: unique stable solution`,
      explain: [
        'The steady state uses the modified golden rule from the Ramsey lesson, now with quarterly numbers.',
        'Row 1 of A is the log-linear resource constraint; row 2 is the Euler equation after k̂ₜ₊₁ has been substituted in. The determinant is 1/β ≈ 1.0101, as for the Ramsey Jacobian.',
        'One eigenvalue (0.9624) is inside the unit circle and one (1.0495) outside, matching the single jump variable: the Blanchard–Kahn condition holds.',
      ],
    },
    { t: 'p', text: 'To solve the model, look for **policy functions**: ĉₜ = η_ck k̂ₜ + η_cz ẑₜ and k̂ₜ₊₁ = η_kk k̂ₜ + η_kz ẑₜ. Without shocks, the economy must move along the stable eigenvector, exactly like the Ramsey saddle path, so ĉ/k̂ is the slope of that eigenvector: from the first row of (A − λ₁I)v = 0, η_ck = (1/β − λ₁)(k/c), and then η_kk = 1/β − (c/k)η_ck = λ₁. The productivity coefficients follow by undetermined coefficients: substitute the guesses into the Euler equation and match the terms in ẑₜ, which gives one linear equation for η_cz; then η_kz = y/k − (c/k)η_cz. The result is a complete **state-space model**: the state sₜ = (k̂ₜ, ẑₜ) moves by sₜ₊₁ = M sₜ + (0, εₜ₊₁) with M = [[η_kk, η_kz], [0, ρ]], and every other variable is a fixed combination of the state, such as ŷₜ = ẑₜ + αk̂ₜ.' },
    {
      t: 'code',
      title: 'Policy functions and impulse responses',
      code: `import numpy as np
from bedrock import plot, show

alpha, beta, delta, rho = 1/3, 0.99, 0.025, 0.95
k = (alpha / (1 / beta - 1 + delta)) ** (1 / (1 - alpha))
y = k ** alpha
c, i = y - delta * k, delta * k
g = 1 - beta * (1 - delta)
A = np.array([[1 / beta, -c / k],
              [-g * (1 - alpha) / beta, 1 + g * (1 - alpha) * c / k]])
lam1 = np.sort(np.linalg.eigvals(A).real)[0]       # stable root
e_ck = (1 / beta - lam1) * k / c
e_kk = 1 / beta - (c / k) * e_ck
h = e_ck + g * (1 - alpha)
e_cz = (h * y / k - g * rho) / (1 - rho + (c / k) * h)
e_kz = y / k - (c / k) * e_cz
print(f'c = {e_ck:.4f} k + {e_cz:.4f} z;  k next = {e_kk:.4f} k '
      f'+ {e_kz:.4f} z')

kh, zh, rows = 0.0, 0.01, []                       # 1% productivity shock
for t in range(41):
    ch = e_ck * kh + e_cz * zh
    yh = zh + alpha * kh
    ih = (y * yh - c * ch) / i
    rows.append((100 * yh, 100 * ch, 100 * ih))
    kh, zh = e_kk * kh + e_kz * zh, rho * zh
for t in (0, 4, 20, 40):
    print(f'q{t:2d}: y {rows[t][0]:.3f}%, c {rows[t][1]:.3f}%, '
          f'i {rows[t][2]:.3f}%')
for j, name in enumerate(['output', 'consumption', 'investment']):
    plot(range(41), [r[j] for r in rows], label=name)
show(title='Response to a 1% productivity shock', xlabel='quarter',
     ylabel='% deviation from steady state')`,
      output: `c = 0.5936 k + 0.3208 z;  k next = 0.9624 k + 0.0795 z
q 0: y 1.000%, c 0.321%, i 3.182%
q 4: y 0.907%, c 0.426%, i 2.452%
q20: y 0.586%, c 0.519%, i 0.798%
q40: y 0.315%, c 0.374%, i 0.127%`,
      explain: [
        '`e_ck` is the slope of the stable eigenvector, so `e_kk` equals the stable eigenvalue 0.9624: capital’s deviation shrinks by about 3.8% a quarter.',
        '`e_cz` comes from matching the ẑ terms in the Euler equation; `h` is just shorthand for η_ck + γ(1 − α), which appears twice.',
        'The loop steps the state forward from k̂ = 0 and ẑ = 1%, and reads off output, consumption and investment, using î = (yŷ − cĉ)/i, the log-linear form of i = y − c.',
      ],
    },
    { t: 'chart', chart: {
      title: 'Impulse responses to a 1% productivity shock',
      xlabel: 'quarters after the shock',
      ylabel: '% deviation from steady state',
      series: [
        { kind: 'line', label: 'productivity z', dashed: true, x: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40], y: [1, 0.9025, 0.8145, 0.7351, 0.6634, 0.5987, 0.5404, 0.4877, 0.4401, 0.3972, 0.3585, 0.3235, 0.292, 0.2635, 0.2378, 0.2146, 0.1937, 0.1748, 0.1578, 0.1424, 0.1285] },
        { kind: 'line', label: 'output y', x: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40], y: [1, 0.9532, 0.9072, 0.8623, 0.8185, 0.776, 0.7349, 0.6953, 0.6572, 0.6206, 0.5855, 0.552, 0.52, 0.4896, 0.4606, 0.433, 0.4069, 0.3821, 0.3586, 0.3364, 0.3155] },
        { kind: 'line', label: 'consumption c', x: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40], y: [0.3208, 0.3798, 0.4264, 0.4623, 0.489, 0.5078, 0.5199, 0.5262, 0.5277, 0.5252, 0.5193, 0.5107, 0.4998, 0.4871, 0.4729, 0.4577, 0.4417, 0.4252, 0.4083, 0.3912, 0.3742] },
        { kind: 'line', label: 'investment i', x: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40], y: [3.182, 2.795, 2.452, 2.147, 1.877, 1.638, 1.426, 1.239, 1.073, 0.927, 0.7982, 0.6849, 0.5852, 0.4976, 0.4208, 0.3536, 0.2949, 0.2437, 0.1992, 0.1605, 0.127] },
        { kind: 'line', label: 'capital k', x: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40], y: [0, 0.1521, 0.2782, 0.3816, 0.4653, 0.5319, 0.5837, 0.6229, 0.6512, 0.6701, 0.6811, 0.6855, 0.6841, 0.6781, 0.6682, 0.6551, 0.6395, 0.6218, 0.6026, 0.5822, 0.5609] },
      ],
    } },
    { t: 'p', text: 'Read the responses as the household’s plan. Productivity rises 1%, and with capital fixed for the moment output rises 1% too. The household knows the good times will fade, so, wanting smooth consumption, it raises consumption by only about 0.32% and puts most of the windfall into investment, which jumps by about 3.2%: capital is especially productive while z is high. Capital then builds up for over five years (peaking at about 0.69% after 22 quarters), which keeps output above trend long after productivity has fallen back, and consumption follows a hump. This is **propagation**: the model turns a short-lived push into a long, smooth cycle.' },
    {
      t: 'code',
      title: 'Simulating the economy and its business-cycle moments',
      code: `import numpy as np

e_ck, e_cz, e_kk, e_kz = 0.593562, 0.320832, 0.962436, 0.079539
alpha, y_ss, c_ss, i_ss = 1/3, 3.081623, 2.350015, 0.731608
rho, sd, T = 0.95, 0.007, 5000

rng = np.random.default_rng(1)
eps = sd * rng.standard_normal(T)
z, k = np.zeros(T), np.zeros(T)
for t in range(1, T):
    z[t] = rho * z[t - 1] + eps[t]
    k[t] = e_kk * k[t - 1] + e_kz * z[t - 1]
c = e_ck * k + e_cz * z
y = z + alpha * k
inv = (y_ss * y - c_ss * c) / i_ss

sy = y.std()
print(f'std of output: {100 * sy:.2f}%')
for name, v in (('consumption', c), ('investment', inv)):
    rel = v.std() / sy
    corr = np.corrcoef(v, y)[0, 1]
    print(f'{name}: relative std {rel:.2f}, correlation with y {corr:.2f}')
print(f'autocorrelation of output: {np.corrcoef(y[1:], y[:-1])[0, 1]:.3f}')`,
      output: `std of output: 3.03%
consumption: relative std 0.79, correlation with y 0.93
investment: relative std 2.05, correlation with y 0.90
autocorrelation of output: 0.973`,
      explain: [
        'The policy coefficients and steady-state values are copied (to 6 decimals) from the previous code, so this block runs on its own.',
        'Each quarter the state (k̂, ẑ) moves forward; consumption, output and investment are read off it.',
        'These are the classic RBC statistics: consumption is smoother than output, investment about twice as volatile, and both move strongly with output. (Published business-cycle statistics first remove trends from the data, so their values are smaller; compare the pattern, not the levels.)',
      ],
    },
    { t: 'check', q: 'On impact of a 1% productivity shock, output rises 1% but consumption only about 0.32%. Use the Ramsey ideas to explain why, and say where the rest of the extra output goes.', a: 'The household wants to smooth consumption (diminishing marginal utility, the Euler equation). The shock is temporary, so the extra output is like a one-off windfall: consuming it all now would make consumption jump and then fall. Instead most of it is invested, which is also attractive because capital is unusually productive while z is high. Investment, which is about a quarter of output, rises by about 3.2%.' },
    { t: 'note', text: 'Common slips. (1) Hatted variables are log (percentage) deviations from the steady state, not levels; multiply by 100 for per cent. (2) The linear approximation is accurate for small shocks; for large ones (a deep financial crisis, the lower bound on interest rates) non-linear methods are needed. (3) Timing matters: k̂ₜ₊₁ is decided at t, so it is a state variable in t + 1. Putting a variable in the wrong period changes the Blanchard–Kahn count. (4) Simulated moments depend on the sample and the random seed; with long samples they settle down to the theoretical values. (5) Matching some moments does not prove the model is right: the basic RBC model needs large, frequent productivity shocks and has no unemployment or money, which is why later models added them.' },
    { t: 'p', text: 'This completes the toolkit of modern macroeconomics in miniature: the Euler equation from Ramsey, expectations solved forwards, the New Keynesian Phillips curve and policy rules, and now shocks, log-linearisation, state-space form and the Blanchard–Kahn condition. The capstone unit puts it to work: calibrating a model to stylised facts, estimating relationships by least squares, and running a policy lab in which you compare rules by their losses.' },
  ],
  practice: [
    { q: 'Productivity follows ln zₜ = 0.9 ln zₜ₋₁ + εₜ with σ_ε = 0.01. Find the standard deviation of ln z, the half-life of a shock and the autocorrelation at lag 4.', a: 'Variance = 0.01²/(1 − 0.81) = 0.0001/0.19 ≈ 0.000526, so the standard deviation is about 0.0229 (2.29%). Half-life = ln 0.5/ln 0.9 ≈ 6.58 quarters. Autocorrelation at lag 4 = 0.9⁴ = 0.6561.' },
    { q: 'Log-linearise y = zk^α and i = y − c, and evaluate the coefficients of the second for the lesson’s steady state (y ≈ 3.082, c ≈ 2.350, i ≈ 0.732).', a: 'ŷ = ẑ + αk̂ (log of a product is a sum, and a power multiplies). For i = y − c: i(1 + î) = y(1 + ŷ) − c(1 + ĉ), so î = (y/i)ŷ − (c/i)ĉ ≈ 4.21ŷ − 3.21ĉ. Investment moves about four times as much as output when consumption is steady, which is why it is so volatile.' },
    { q: 'Show that in the RBC steady state the investment share is i/y = αδ/(1/β − 1 + δ), and evaluate it for α = 1/3, β = 0.99, δ = 0.025.', a: 'i/y = δk/y, and the steady-state condition αy/k = 1/β − 1 + δ gives k/y = α/(1/β − 1 + δ). So i/y = αδ/(1/β − 1 + δ) = (1/3)(0.025)/0.03510 ≈ 0.237.' },
    { q: 'A model has one predetermined and one jump variable. Its matrix A has eigenvalues (a) 0.95 and 1.08; (b) 0.9 and 0.8; (c) 1.1 and 1.3. Use the Blanchard–Kahn condition to classify each.', a: '(a) One eigenvalue outside the unit circle, one jump variable: a unique stable solution (a saddle, like Ramsey). (b) None outside: too few, so many stable solutions (indeterminate). (c) Two outside: too many, so no stable solution exists (every path except the steady state itself explodes, and the predetermined variable cannot jump to remove it).' },
  ],
  exercises: [
    {
      task: 'For an AR(1) with ρ = 0.9 and σ_ε = 0.01, print the theoretical standard deviation in per cent (3 decimals), the half-life in periods (2 decimals) and the autocorrelation at lag 4 (4 decimals), on one line exactly as `std = 2.294%, half-life = 6.58, autocorrelation(4) = 0.6561`.',
      starter: `import math

rho, sd = 0.9, 0.01
std = 0.0
half = 0.0
ac4 = 0.0
print(f'std = {100 * std:.3f}%, half-life = {half:.2f}, '
      f'autocorrelation(4) = {ac4:.4f}')`,
      hint: 'std = σ_ε/√(1 − ρ²), half-life = ln 0.5/ln ρ (use `math.log`) and the lag-4 autocorrelation is ρ⁴.',
      solution: `import math

rho, sd = 0.9, 0.01
std = sd / math.sqrt(1 - rho ** 2)
half = math.log(0.5) / math.log(rho)
ac4 = rho ** 4
print(f'std = {100 * std:.3f}%, half-life = {half:.2f}, '
      f'autocorrelation(4) = {ac4:.4f}')`,
      output: `std = 2.294%, half-life = 6.58, autocorrelation(4) = 0.6561`,
    },
    {
      task: 'Write `bk(A, n_jump)` that counts the eigenvalues of A with modulus above 1 and returns `\'unique\'` if the count equals n_jump, `\'indeterminate\'` if it is smaller and `\'explosive\'` if it is larger. Apply it to the New Keynesian matrix A = [[1 + (φ_x + κ/β)/σ, (φ_π − 1/β)/σ], [−κ/β, 1/β]] (β = 0.99, σ = 1, κ = 0.1, φ_x = 0.125, two jump variables) for φ_π = 0.8 and 1.5, printing `phi_pi = 0.8: indeterminate` and `phi_pi = 1.5: unique`.',
      starter: `import numpy as np

def bk(A, n_jump):
    outside = 0     # count eigenvalues with modulus above 1
    return 'unique'

beta, sigma, kappa, phi_x = 0.99, 1.0, 0.1, 0.125
for phi_pi in (0.8, 1.5):
    A = np.array([[1 + (phi_x + kappa / beta) / sigma,
                   (phi_pi - 1 / beta) / sigma],
                  [-kappa / beta, 1 / beta]])
    print(f'phi_pi = {phi_pi}: {bk(A, 2)}')`,
      hint: '`np.abs(np.linalg.eigvals(A))` gives the moduli; `int(np.sum(moduli > 1))` counts those above 1. Compare the count with n_jump.',
      solution: `import numpy as np

def bk(A, n_jump):
    outside = int(np.sum(np.abs(np.linalg.eigvals(A)) > 1))
    if outside == n_jump:
        return 'unique'
    return 'indeterminate' if outside < n_jump else 'explosive'

beta, sigma, kappa, phi_x = 0.99, 1.0, 0.1, 0.125
for phi_pi in (0.8, 1.5):
    A = np.array([[1 + (phi_x + kappa / beta) / sigma,
                   (phi_pi - 1 / beta) / sigma],
                  [-kappa / beta, 1 / beta]])
    print(f'phi_pi = {phi_pi}: {bk(A, 2)}')`,
      output: `phi_pi = 0.8: indeterminate
phi_pi = 1.5: unique`,
    },
    {
      task: 'For an RBC calibration with α = 0.36, β = 0.99 and δ = 0.02, compute the steady-state capital–output ratio k/y = α/(1/β − 1 + δ), the investment share i/y = δk/y and the consumption share c/y = 1 − i/y. Print them to 3 decimals as `k/y = 11.960, i/y = 0.239, c/y = 0.761`.',
      starter: `alpha, beta, delta = 0.36, 0.99, 0.02

ky = 0.0
iy = 0.0
cy = 0.0
print(f'k/y = {ky:.3f}, i/y = {iy:.3f}, c/y = {cy:.3f}')`,
      hint: 'In the steady state αy/k = 1/β − 1 + δ, so k/y = α/(1/β − 1 + δ). Then i/y = δ × k/y.',
      solution: `alpha, beta, delta = 0.36, 0.99, 0.02

ky = alpha / (1 / beta - 1 + delta)
iy = delta * ky
cy = 1 - iy
print(f'k/y = {ky:.3f}, i/y = {iy:.3f}, c/y = {cy:.3f}')`,
      output: `k/y = 11.960, i/y = 0.239, c/y = 0.761`,
    },
  ],
};

export const ECON_5: ClassUnit[] = [
  {
    id: 'econ-growth',
    title: 'Growth',
    summary: 'Explain long-run growth with the Solow and Ramsey models: steady states, convergence, the golden rule, technology and the saddle path.',
    lessons: [SOLOW, GOLDEN, RAMSEY],
  },
  {
    id: 'econ-modern',
    title: 'Modern macro models',
    summary: 'Solve forward-looking models with rational expectations, build the three-equation New Keynesian model, design monetary policy rules and simulate a small DSGE model.',
    lessons: [RATEX, NK, RULES, DSGE],
  },
];
