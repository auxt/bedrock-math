import type { ClassUnit } from './types';

// Economic models: national income and the Keynesian cross, IS-LM.
// Money amounts are in £ billion and interest rates in per cent unless stated;
// all model numbers are illustrative.
export const ECON_2: ClassUnit[] = [
  {
    id: 'econ-keynesian',
    title: "National income and the Keynesian cross",
    summary: "Measure GDP and its parts, then build the Keynesian cross: how spending decides output in the short run, why a change in spending is multiplied, and how taxes, transfers and imports shrink the multiplier.",
    lessons: [
      {
        id: 'econ-national-accounts',
        title: "GDP and the national accounts",
        summary: "Measure an economy’s output three ways, split it into Y = C + I + G + NX, separate real growth from inflation with the GDP deflator, and read the circular flow as a set of balancing identities.",
        blocks: [
          { t: 'p', text: "In econ-1 you studied single markets, which is **microeconomics**. Now we zoom out to the whole economy, which is **macroeconomics**: why total output grows in some years and shrinks in others, why unemployment rises in a recession, and what government spending, taxes and interest rates can do about it. First we need a measure of total output. You cannot add loaves to haircuts, but you can add their values in pounds, and that is what gross domestic product, **GDP**, does. In the UK the Office for National Statistics (ONS) publishes it every quarter, in tables called the **national accounts**." },
          { t: 'box', kind: 'definition', title: "Gross domestic product (GDP)", text: [
            "**GDP** is the market value of all **final** goods and services **produced** within a country in a period, usually a quarter or a year.",
            "**Final** means bought by the last user. Goods used up in making something else are **intermediate** and are not counted separately.",
            "**Produced** means made in this period: reselling a second-hand car adds nothing, although the dealer’s service does.",
            "GDP is a **flow** (pounds per year), not a **stock** such as the nation’s wealth."
          ] },
          { t: 'p', text: "There are three ways to measure GDP, and they must agree. The **output approach** adds up the **value added** by every producer: its sales minus its purchases of intermediate inputs. The **expenditure approach** adds up spending on final goods and services. The **income approach** adds up the incomes earned in production: wages, profits, rents and interest. They agree because every pound a final buyer spends is somebody’s sales, and every pound of value added is paid out as wages or kept as profit." },
          { t: 'example', title: "Following a loaf from field to table",
            question: "In one year a farm sells wheat to a mill for £300m, buying no inputs. The mill sells flour to a bakery for £500m, and the bakery sells bread to households for £900m. Wages are £180m at the farm, £120m at the mill and £250m at the bakery. Find GDP by all three approaches.",
            steps: [
              "Output: value added is 300 − 0 = 300 (farm), 500 − 300 = 200 (mill) and 900 − 500 = 400 (bakery), so 900 in total.",
              "Expenditure: only the bread reaches a final buyer, so final spending is £900m. Wheat and flour are intermediate.",
              "Income: profit = value added − wages, so 120, 80 and 150. Wages 550 plus profits 350 make £900m.",
              "Adding up all sales, 300 + 500 + 900 = £1700m, counts the wheat three times and the flour twice. This **double counting** is what the word final avoids.",
            ],
            answer: "GDP = £900m by every approach; the sum of all sales, £1700m, double counts." },
          {
            t: 'code',
            title: "Three ways to measure the same bread",
            code: `# A wheat-flour-bread chain in one year (£ million)
sales = {'farm': 300, 'mill': 500, 'bakery': 900}
inputs = {'farm': 0, 'mill': 300, 'bakery': 500}
wages = {'farm': 180, 'mill': 120, 'bakery': 250}

# 1. Output approach: value added = sales - bought-in inputs
value_added = {f: sales[f] - inputs[f] for f in sales}
gdp_output = sum(value_added.values())

# 2. Expenditure approach: only the bread reaches a final buyer
gdp_spending = sales['bakery']

# 3. Income approach: wages + profits (profit = value added - wages)
profit = {f: value_added[f] - wages[f] for f in sales}
gdp_income = sum(wages.values()) + sum(profit.values())

for f in sales:
    print(f'{f:7s} value added {value_added[f]:4d}, '
          f'wages {wages[f]:4d}, profit {profit[f]:4d}')
print(f'Output approach:      {gdp_output}')
print(f'Expenditure approach: {gdp_spending}')
print(f'Income approach:      {gdp_income}')
print(f'All sales added up:   {sum(sales.values())} (double counts)')`,
            output: `farm    value added  300, wages  180, profit  120
mill    value added  200, wages  120, profit   80
bakery  value added  400, wages  250, profit  150
Output approach:      900
Expenditure approach: 900
Income approach:      900
All sales added up:   1700 (double counts)`,
            explain: [
              "Each dictionary holds one number per firm, and `value_added` subtracts bought-in inputs from sales, firm by firm.",
              "Profit is defined as value added minus wages, so wages plus profits give back value added: the output and income approaches count the same pounds.",
              "The last line shows the trap: summing every sale gives 1700, nearly double the true 900.",
            ],
          },
          { t: 'p', text: "Macroeconomic models use the expenditure approach, because it sorts spending by **who** buys and so by **why** they buy. **Consumption** C is household spending: food, rent, energy, haircuts, holidays. **Investment** I is firms’ spending on new capital (machines, buildings, software), plus new homes, plus the change in **inventories** (stocks of unsold goods and materials). **Government purchases** G are goods and services bought by central and local government, such as the work of teachers and nurses. **Net exports** NX = X − M are exports X minus imports M." },
          { t: 'box', kind: 'model', title: "The expenditure identity", text: [
            "`Y ≡ C + I + G + NX`, with `NX = X − M`.",
            "Y is GDP, which is also the economy’s total income. The sign ≡ says this holds by definition, every period.",
            "Investment means new physical capital and inventories. Buying shares only changes who owns existing assets, so it is not investment here."
          ] },
          { t: 'p', text: "Three details matter later. **Transfers** such as the State Pension or Universal Credit buy no output, so they are not in G; they raise households’ incomes, and the next lessons treat them as negative taxes. Imports are subtracted because C, I, G and X all include foreign-made goods, and subtracting M keeps those out of UK production. Most importantly, goods that firms make but fail to sell still count: they are recorded as investment in inventories, as if the firms had bought their own output. That is why the identity always holds, and in the next lesson **unplanned** changes in inventories are what tell firms to produce more or less." },
          { t: 'p', text: "In the UK, household consumption is roughly three fifths of GDP, government purchases about a fifth and investment somewhat under a fifth. Net exports are small and have usually been negative in recent decades, even though exports and imports are each roughly a third of GDP. These are rounded shares; the ONS tables give exact figures." },
          { t: 'check', q: "A household buys a 10-year-old car from a neighbour for £4000. Does GDP change? What if they buy it from a dealer who paid £3400 for it?",
            a: "From the neighbour: no, the car was produced years ago and the sale only moves it between owners. From the dealer: the dealer’s margin of £600 pays for a service produced this year, so GDP rises by £600, not £4000." },
          { t: 'p', text: "GDP in pounds can rise because the economy produces more or because the same things cost more, and only the first makes people better off. **Nominal GDP** values each year’s output at that year’s prices. **Real GDP** values it at the prices of a fixed **base year**, so only quantities change. Their ratio is a price index for everything produced at home, the **GDP deflator**." },
          { t: 'box', kind: 'definition', title: "Nominal GDP, real GDP and the deflator", text: [
            "With price pᵢ,ₜ and quantity qᵢ,ₜ of good i in year t, and base year 0:",
            "nominal GDP `Yₜ = Σ pᵢ,ₜ qᵢ,ₜ` and real GDP `yₜ = Σ pᵢ,₀ qᵢ,ₜ`;",
            "GDP deflator `Dₜ = 100 × Yₜ ÷ yₜ` (100 in the base year), and inflation is its percentage change;",
            "growth factors multiply: `1 + g_nominal = (1 + g_real)(1 + π)`, so for small rates `g_nominal ≈ g_real + π`."
          ] },
          { t: 'p', text: "Matrices keep the book-keeping tidy. Put prices in a matrix P with one row per year and one column per good, and quantities in Q of the same shape. Real GDP at year-1 prices is the matrix–vector product `y = Q p₁`, with p₁ the first row of P, and nominal GDP is the row sums of the element-by-element product of P and Q." },
          { t: 'matrix', label: "P =", rows: [["1.20", "15.00"], ["1.32", "15.60"], ["1.40", "16.50"]] },
          { t: 'matrix', label: "Q =", rows: [["500", "40"], ["510", "41"], ["520", "43"]] },
          { t: 'example', title: "Bread and haircuts",
            question: "Using P and Q above (prices in £, quantities in millions of loaves and haircuts), find nominal and real GDP in years 1 and 2 at year-1 prices, the deflator, inflation and real growth.",
            steps: [
              "Nominal: year 1 is 1.20 × 500 + 15.00 × 40 = £1200m; year 2 is 1.32 × 510 + 15.60 × 41 = 673.2 + 639.6 = £1312.8m.",
              "Real: year 1 is £1200m (the base year); year 2 is 1.20 × 510 + 15.00 × 41 = 612 + 615 = £1227m.",
              "Deflator: 100 in year 1 and 100 × 1312.8 ÷ 1227 ≈ 106.99 in year 2.",
              "Nominal growth 1312.8 ÷ 1200 − 1 = 9.40%, real growth 1227 ÷ 1200 − 1 = 2.25%, inflation ≈ 6.99%.",
              "Check: 1.0225 × 1.0699 ≈ 1.0940 ✓. Most of the rise in nominal GDP was higher prices.",
            ],
            answer: "Nominal GDP £1312.8m, real GDP £1227m, deflator ≈ 106.99, inflation ≈ 6.99%, real growth 2.25%." },
          { t: 'p', text: "Why do growth factors multiply? Since Yₜ = Dₜ yₜ ÷ 100, dividing year t by year t − 1 gives `Yₜ/Yₜ₋₁ = (Dₜ/Dₜ₋₁)(yₜ/yₜ₋₁)`. Expanding, g_nominal = g_real + π + g_real × π, and the last term is tiny for rates of a few per cent. In logarithms the rule is exact: ln Y = ln D + ln y − ln 100, so **log growth rates add** (see Exponentials and logarithms). Because the base year’s prices act as weights, the ONS updates them every year, publishing **chained volume measures**." },
          {
            t: 'code',
            title: "Nominal GDP, real GDP and the deflator with numpy",
            code: `import numpy as np

# rows: years 1, 2, 3; columns: bread (£ per loaf), haircuts (£ each)
P = np.array([[1.20, 15.00],
              [1.32, 15.60],
              [1.40, 16.50]])
Q = np.array([[500, 40],
              [510, 41],
              [520, 43]])            # millions of loaves and haircuts

nominal = (P * Q).sum(axis=1)       # each year at its own prices
real = Q @ P[0]                     # each year at year-1 prices
deflator = 100 * nominal / real

for t in range(3):
    print(f'Year {t + 1}: nominal {nominal[t]:7.1f}, '
          f'real {real[t]:7.1f}, deflator {deflator[t]:6.2f}')
for t in range(1, 3):
    g_nom = 100 * (nominal[t] / nominal[t - 1] - 1)
    g_real = 100 * (real[t] / real[t - 1] - 1)
    infl = 100 * (deflator[t] / deflator[t - 1] - 1)
    print(f'Year {t + 1} growth: nominal {g_nom:.2f}%, '
          f'real {g_real:.2f}%, inflation {infl:.2f}%')`,
            output: `Year 1: nominal  1200.0, real  1200.0, deflator 100.00
Year 2: nominal  1312.8, real  1227.0, deflator 106.99
Year 3: nominal  1437.5, real  1269.0, deflator 113.28
Year 2 growth: nominal 9.40%, real 2.25%, inflation 6.99%
Year 3 growth: nominal 9.50%, real 3.42%, inflation 5.87%`,
            explain: [
              "`P * Q` multiplies element by element (price times quantity), and `.sum(axis=1)` adds across each row, giving nominal GDP year by year.",
              "`Q @ P[0]` is the product y = Q p₁: every year’s quantities valued at year-1 prices, in one line.",
              "The growth lines confirm the rule: 1.0225 × 1.0699 = 1.0940 in year 2, and 1.0342 × 1.0587 = 1.0950 in year 3.",
            ],
          },
          { t: 'chart', chart: {
            title: "Nominal and real GDP (illustrative)",
            xlabel: "year",
            ylabel: "£ billion",
            series: [
              { kind: 'line', x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], y: [1835, 1905, 1986, 2066, 2148, 2065, 2212, 2421, 2573, 2671, 2774], label: "nominal GDP" },
              { kind: 'line', x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], y: [2000, 2040, 2085, 2122, 2173, 2065, 2158, 2218, 2245, 2263, 2299], label: "real GDP (year-5 prices)", dashed: true },
            ],
            marks: [{ x: 5, y: 2065, label: "base year" }],
          } },
          { t: 'p', text: "In this illustrative economy nominal GDP lies below real GDP before the base year, when prices were lower, and above it afterwards. In year 5 real GDP falls by 5%, a deep recession. In years 7 and 8 nominal GDP races ahead, but mostly because of inflation of 6.5% and 5%; real growth is only 2.8% and 1.2%." },
          {
            t: 'code',
            title: "Plot nominal and real GDP",
            code: `import numpy as np
from bedrock import plot, show

g = np.array([2.0, 2.2, 1.8, 2.4, -5.0, 4.5, 2.8, 1.2, 0.8, 1.6])
infl = np.array([1.8, 2.0, 2.2, 1.5, 1.2, 2.5, 6.5, 5.0, 3.0, 2.2])

real = 2000 * np.concatenate([[1], np.cumprod(1 + g / 100)])
index = np.concatenate([[1], np.cumprod(1 + infl / 100)])
deflator = 100 * index / index[5]          # base year 5
nominal = real * deflator / 100

years = list(range(11))
plot(years, nominal, label='nominal GDP')
plot(years, real, label='real GDP (year-5 prices)')
show(title='Nominal and real GDP (illustrative)', xlabel='year',
     ylabel='£ billion')
for t in (0, 5, 10):
    print(f'year {t:2d}: real {real[t]:6.1f}, deflator '
          f'{deflator[t]:6.2f}, nominal {nominal[t]:6.1f}')`,
            output: `year  0: real 2000.0, deflator  91.74, nominal 1834.8
year  5: real 2064.7, deflator 100.00, nominal 2064.7
year 10: real 2298.8, deflator 120.66, nominal 2773.6`,
            explain: [
              "`np.cumprod` multiplies the growth factors together year after year, turning growth rates into levels.",
              "Dividing the price index by its year-5 value makes the deflator 100 in year 5, so the two lines meet there.",
              "Nominal GDP is real GDP times the deflator over 100: the definition of the deflator, rearranged.",
            ],
          },
          { t: 'p', text: "The **circular flow** shows the accounts as a loop. Firms pay households incomes that add up to Y. Households consume (C), pay taxes net of transfers (T) and save (S). Spending returns to firms as C, joined by investment I, government purchases G and exports X, while imports M flow out to producers abroad. Saving, taxes and imports drain spending from the loop; investment, government purchases and exports pump it back in." },
          { t: 'box', kind: 'model', title: "Leakages, injections and sectoral balances", text: [
            "Uses of income: `Y = C + S + T`. Spending on output: `Y = C + I + G + X − M`.",
            "Subtract, and C cancels: `S + T + M = I + G + X`. **Leakages** (saving, taxes, imports) equal **injections** (investment, government purchases, exports).",
            "Rearranged: `(S − I) + (T − G) = X − M`. The private surplus plus the government surplus equals the trade surplus. These are the **sectoral balances**."
          ] },
          { t: 'example', title: "An illustrative economy, component by component",
            question: "An economy has, in £bn per year, C = 1600, I = 450, G = 540, X = 800, M = 860 and net taxes T = 500. Find GDP, the shares of C, I and G, private saving and the three sectoral balances.",
            steps: [
              "NX = 800 − 860 = −60, and Y = 1600 + 450 + 540 − 60 = 2530.",
              "Shares: C ÷ Y ≈ 63.2%, I ÷ Y ≈ 17.8%, G ÷ Y ≈ 21.3%, NX ÷ Y ≈ −2.4%, broadly the UK’s shape.",
              "Saving: S = Y − C − T = 2530 − 1600 − 500 = 430.",
              "Balances: private S − I = −20, government T − G = −40, trade NX = −60.",
              "Check: −20 + (−40) = −60 ✓. The £60bn trade deficit is matched by borrowing from abroad.",
            ],
            answer: "Y = £2530bn; S = 430; the balances are −20, −40 and −60, and they add up as the identity requires." },
          { t: 'p', text: "An identity does not say which balance drives which. If the government cuts its deficit while net exports stay put, the private balance must fall by the same amount, but whether through lower incomes, less saving or more investment needs a model of behaviour. Building one is the job of the next lesson." },
          {
            t: 'code',
            title: "The sectoral balances always add up",
            code: `import numpy as np

def balances(C, I, G, X, M, T):
    Y = C + I + G + X - M
    S = Y - C - T                # what households keep and do not spend
    return Y, S - I, T - G, X - M

Y, priv, govt, nx = balances(1600, 450, 540, 800, 860, 500)
print(f'Y = {Y}, private {priv}, government {govt}, trade {nx}')
print(f'private + government = {priv + govt}')

# An identity holds for any numbers at all: try some random ones
rng = np.random.default_rng(1)
for trial in range(3):
    C, I, G, X, M, T = rng.uniform(100, 1000, size=6).round(1)
    Y, priv, govt, nx = balances(C, I, G, X, M, T)
    gap = round(priv + govt - nx, 9) + 0.0
    print(f'trial {trial + 1}: private + government - trade = {gap}')`,
            output: `Y = 2530, private -20, government -40, trade -60
private + government = -60
trial 1: private + government - trade = 0.0
trial 2: private + government - trade = 0.0
trial 3: private + government - trade = 0.0`,
            explain: [
              "`balances` builds Y from spending and S from the uses of income, then returns the private, government and trade balances.",
              "For the example economy the private and government balances, −20 and −40, add to the trade balance of −60.",
              "The random trials give zero for any numbers at all (after `round(..., 9) + 0.0` removes rounding dust): an identity is true by definition, not by luck.",
            ],
          },
          { t: 'p', text: "GDP measures production, not wellbeing: it leaves out unpaid caring work and says nothing about how income is shared. But production, and with it employment, is what macroeconomic policy tries to keep steady. From now on Y means real GDP, which is also real national income; prices stay fixed until AD-AS in econ-3." },
        ],
        practice: [
          { q: "A steel works sells £2bn of steel to a car maker and buys no inputs. The car maker also imports £0.5bn of engines, and sells cars worth £5bn: £4bn to UK households and £1bn abroad. Find the contribution to GDP by the output approach and by the expenditure approach.",
            a: "Output: value added is 2 for the steel works and 5 − 2 − 0.5 = 2.5 for the car maker, £4.5bn in total. Expenditure: C = 4, X = 1 and M = 0.5, so C + X − M = 4.5 ✓. The engines are part of the cars’ value but were produced abroad, so they are subtracted as imports." },
          { q: "Nominal GDP is £2400bn in year 1 and £2520bn in year 2, and the GDP deflator is 120 and 123. Find real GDP in each year, real growth and inflation, and check the growth rule.",
            a: "Real GDP = nominal × 100 ÷ D: 2400 ÷ 1.20 = 2000 and 2520 ÷ 1.23 ≈ 2048.8. Real growth ≈ 2048.8 ÷ 2000 − 1 ≈ 2.44%, inflation = 123 ÷ 120 − 1 = 2.5%, nominal growth = 2520 ÷ 2400 − 1 = 5%. Check: 1.0244 × 1.025 ≈ 1.0500 ✓. The sum 2.44 + 2.5 = 4.94 is close to, but not exactly, 5." },
          { q: "The government spends £80bn more than it collects in net taxes, and net exports are −£30bn. What is the private sector’s balance S − I? If the government closes its deficit while net exports stay the same, what must happen to S − I?",
            a: "From (S − I) + (T − G) = NX: S − I = NX − (T − G) = −30 − (−80) = +50, so the private sector saves £50bn more than it invests. If T − G becomes 0, then S − I = NX = −30: private saving must fall £30bn below investment. The identity says that something must give, but not what or how; incomes, saving or investment could all adjust, and only a model can say which." },
        ],
        exercises: [
          {
            task: "An economy has C = 1450, I = 380, G = 470, X = 640 and M = 700 (£bn). Compute net exports, GDP and the share of consumption in GDP as a percentage, and print three lines in the format `GDP = 1234.5`, `NX = -12.3` and `C share = 12.3%` (one decimal place each).",
            starter: `C, I, G, X, M = 1450.0, 380.0, 470.0, 640.0, 700.0

NX = 0.0       # change this
Y = 0.0        # change this
share = 0.0    # consumption as a percentage of Y

print(f'GDP = {Y:.1f}')
print(f'NX = {NX:.1f}')
print(f'C share = {share:.1f}%')`,
            hint: "Net exports are `X - M`; GDP is `C + I + G + NX`; the share is `100 * C / Y`.",
            solution: `C, I, G, X, M = 1450.0, 380.0, 470.0, 640.0, 700.0

NX = X - M
Y = C + I + G + NX
share = 100 * C / Y

print(f'GDP = {Y:.1f}')
print(f'NX = {NX:.1f}')
print(f'C share = {share:.1f}%')`,
            output: `GDP = 2240.0
NX = -60.0
C share = 64.7%`,
          },
          {
            task: "Nominal GDP is [2000, 2110, 2240, 2310] and real GDP at year-1 prices is [2000, 2040, 2075, 2080] for years 1 to 4. For years 2, 3 and 4 print the deflator, inflation (from the deflator) and real growth, one line per year in the format `Year 2: deflator = 101.23, inflation = 1.23%, real growth = 1.23%` (two decimal places).",
            starter: `nominal = [2000.0, 2110.0, 2240.0, 2310.0]
real = [2000.0, 2040.0, 2075.0, 2080.0]    # year-1 prices

for t in range(1, 4):
    deflator = 100.0      # change this
    inflation = 0.0       # change this (per cent)
    growth = 0.0          # change this (per cent)
    print(f'Year {t + 1}: deflator = {deflator:.2f}, '
          f'inflation = {inflation:.2f}%, real growth = {growth:.2f}%')`,
            hint: "The deflator is `100 * nominal[t] / real[t]`. Inflation compares this year’s deflator with last year’s, and real growth compares `real[t]` with `real[t - 1]`.",
            solution: `nominal = [2000.0, 2110.0, 2240.0, 2310.0]
real = [2000.0, 2040.0, 2075.0, 2080.0]    # year-1 prices

def defl(t):
    return 100 * nominal[t] / real[t]

for t in range(1, 4):
    deflator = defl(t)
    inflation = 100 * (defl(t) / defl(t - 1) - 1)
    growth = 100 * (real[t] / real[t - 1] - 1)
    print(f'Year {t + 1}: deflator = {deflator:.2f}, '
          f'inflation = {inflation:.2f}%, real growth = {growth:.2f}%')`,
            output: `Year 2: deflator = 103.43, inflation = 3.43%, real growth = 2.00%
Year 3: deflator = 107.95, inflation = 4.37%, real growth = 1.72%
Year 4: deflator = 111.06, inflation = 2.88%, real growth = 0.24%`,
          },
          {
            task: "The arrays P and Q hold prices and quantities of three goods over three years (one row per year). Compute real GDP in each year **at year-2 prices** with a matrix–vector product, and print `Year 1: real GDP = 1234.5` for each year, then the growth of real GDP from year 1 to year 3 as `Growth from year 1 to year 3 = 1.23%`.",
            starter: `import numpy as np

# rows: years 1, 2, 3; columns: bread, haircuts, bus journeys
P = np.array([[1.20, 15.0, 2.00],
              [1.30, 15.5, 2.10],
              [1.35, 16.5, 2.30]])
Q = np.array([[500, 40, 900],
              [505, 42, 920],
              [515, 43, 950]])

real = np.zeros(3)     # change this: real GDP at year-2 prices
for t in range(3):
    print(f'Year {t + 1}: real GDP = {real[t]:.1f}')`,
            hint: "Year-2 prices are the row `P[1]`. Then `Q @ P[1]` gives all three years at once.",
            solution: `import numpy as np

# rows: years 1, 2, 3; columns: bread, haircuts, bus journeys
P = np.array([[1.20, 15.0, 2.00],
              [1.30, 15.5, 2.10],
              [1.35, 16.5, 2.30]])
Q = np.array([[500, 40, 900],
              [505, 42, 920],
              [515, 43, 950]])

real = Q @ P[1]
for t in range(3):
    print(f'Year {t + 1}: real GDP = {real[t]:.1f}')
growth = 100 * (real[2] / real[0] - 1)
print(f'Growth from year 1 to year 3 = {growth:.2f}%')`,
            output: `Year 1: real GDP = 3160.0
Year 2: real GDP = 3239.5
Year 3: real GDP = 3331.0
Growth from year 1 to year 3 = 5.41%`,
          },
        ],
      },
      {
        id: 'econ-keynesian-cross',
        title: "The Keynesian cross and the multiplier",
        summary: "Model how planned spending decides output in the short run, solve for equilibrium income, and derive the multiplier 1 ÷ (1 − MPC) both by algebra and as a geometric series of spending rounds.",
        blocks: [
          { t: 'p', text: "The identity Y = C + I + G + NX holds every period, so on its own it explains nothing. To explain output we need **behaviour**: how much households choose to spend, and how firms respond. In the short run, say a year or two, prices and wages are slow to change, because they are fixed by contracts, price lists and habit. When demand falls, firms with spare machines and idle staff mostly cut production rather than prices. John Maynard Keynes built his General Theory (1936) on this idea: in a slump, output is limited by **demand**. This lesson turns it into the simplest macroeconomic model, the **Keynesian cross**." },
          { t: 'p', text: "The key is the gap between **planned** and **actual** spending. Planned expenditure PE = C + I + G is what households, firms and the government intend to buy (this lesson leaves out trade and taxes; they arrive next lesson). Actual expenditure always equals Y, because unsold output counts as investment in inventories. So if PE < Y, unwanted goods pile up in warehouses and firms cut production. If PE > Y, stocks run down and firms produce more. Output stops changing only when planned spending equals output: **Y = PE**." },
          { t: 'box', kind: 'definition', title: "The consumption function", text: [
            "`C = a + bY`, where a > 0 is **autonomous consumption** (spending even at zero income, financed by savings or borrowing) and Y is income.",
            "b = dC/dY is the **marginal propensity to consume** (MPC), with 0 < b < 1: of each extra pound of income, b is spent.",
            "Saving is what is not spent: `S = Y − C = −a + (1 − b)Y`, so the **marginal propensity to save** is 1 − b.",
            "The **average propensity to consume** C ÷ Y = a ÷ Y + b falls as income rises."
          ] },
          { t: 'example', title: "Reading a consumption function",
            question: "Households follow C = 50 + 0.8Y (£bn). Find consumption, saving and the average propensity to consume at Y = 1000 and Y = 2000.",
            steps: [
              "At Y = 1000: C = 50 + 800 = 850, S = 1000 − 850 = 150, C ÷ Y = 0.85.",
              "At Y = 2000: C = 50 + 1600 = 1650, S = 350, C ÷ Y = 0.825.",
              "The extra £1000bn of income raised consumption by 800 and saving by 200: MPC 0.8 and MPS 0.2, at every income level.",
              "The average propensity falls towards b as income grows, because a is spread over more pounds.",
            ],
            answer: "C = 850, S = 150, APC 0.85 at Y = 1000; C = 1650, S = 350, APC 0.825 at Y = 2000." },
          { t: 'box', kind: 'model', title: "The Keynesian cross", text: [
            "Planned expenditure: `PE = a + bY + I + G`, with I and G fixed.",
            "Equilibrium: `Y = PE`, so Y = a + bY + I + G, hence `Y* = (a + I + G) ÷ (1 − b) = A ÷ (1 − b)`.",
            "A = a + I + G is **autonomous spending**: the part of spending that does not depend on income.",
            "Assumptions: prices fixed, spare capacity, a closed economy, no taxes (for now G is financed by borrowing)."
          ] },
          { t: 'example', title: "Equilibrium income",
            question: "With C = 50 + 0.8Y, I = 150 and G = 200, find equilibrium income and describe what happens at Y = 1800 and at Y = 2200.",
            steps: [
              "Autonomous spending A = 50 + 150 + 200 = 400, and 1 − b = 0.2, so Y* = 400 ÷ 0.2 = 2000.",
              "Check: PE(2000) = 50 + 0.8 × 2000 + 350 = 2000 ✓.",
              "At Y = 1800: PE = 50 + 1440 + 350 = 1840 > 1800. Stocks fall by 40, so firms raise output.",
              "At Y = 2200: PE = 50 + 1760 + 350 = 2160 < 2200. Unwanted stocks of 40 pile up, so firms cut output.",
            ],
            answer: "Y* = £2000bn; below it stocks run down and output rises, above it stocks pile up and output falls." },
          { t: 'chart', chart: {
            title: "The Keynesian cross",
            xlabel: "income and output Y (£bn)",
            ylabel: "planned expenditure PE (£bn)",
            series: [
              { kind: 'line', x: [1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500], y: [1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500], label: "Y = PE (45° line)", dashed: true },
              { kind: 'line', x: [1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500], y: [1600, 1680, 1760, 1840, 1920, 2000, 2080, 2160, 2240, 2320, 2400], label: "PE = 400 + 0.8Y" },
              { kind: 'line', x: [1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500], y: [1620, 1700, 1780, 1860, 1940, 2020, 2100, 2180, 2260, 2340, 2420], label: "PE′ after ΔI = 20" },
            ],
            marks: [{ x: 2000, y: 2000, label: "E" }, { x: 2100, y: 2100, label: "E′" }],
          } },
          { t: 'p', text: "Every point on the dashed 45° line has PE = Y, so equilibrium is where the PE line crosses it. The PE line has slope b < 1, flatter than the 45° line, so they cross exactly once: to the left of E the PE line is above the 45° line (spending exceeds output), and to the right it is below. Raising investment by 20 lifts the PE line by 20, but equilibrium moves from E to E′, from 2000 to 2100: output rises by **five times** the rise in spending." },
          {
            t: 'code',
            title: "Find the equilibrium and test it",
            code: `a, b = 50, 0.8          # autonomous consumption, MPC
I, G = 150, 200         # planned investment, government purchases

def planned(Y):
    return a + b * Y + I + G

A = a + I + G
Y_star = A / (1 - b)
print(f'A = {A}, multiplier = {1 / (1 - b):.1f}, Y* = {Y_star:.1f}')
print('    Y      PE  unplanned stock change')
for Y in range(1600, 2401, 200):
    gap = Y - planned(Y)
    print(f'{Y:5d} {planned(Y):7.1f} {gap:+8.1f}')`,
            output: `A = 400, multiplier = 5.0, Y* = 2000.0
    Y      PE  unplanned stock change
 1600  1680.0    -80.0
 1800  1840.0    -40.0
 2000  2000.0     +0.0
 2200  2160.0    +40.0
 2400  2320.0    +80.0`,
            explain: [
              "`planned(Y)` is the PE line. The table compares it with output at five income levels.",
              "The last column is Y − PE, the unplanned change in stocks: negative (stocks running down) below 2000, positive above. Only at Y* = 2000 is it zero.",
              "The multiplier prints as 5.0: 1 ÷ (1 − 0.8) is 5, give or take the last binary digit of 0.8, which the f-string rounds away.",
            ],
          },
          { t: 'p', text: "How does the economy find E? Suppose firms set each period’s output equal to the previous period’s demand: `Yₜ₊₁ = A + bYₜ`. Subtract the equilibrium condition Y* = A + bY* and A cancels, leaving `Yₜ₊₁ − Y* = b(Yₜ − Y*)`. The gap from equilibrium is multiplied by b every period, so **Yₜ − Y* = bᵗ(Y₀ − Y*)**, and because 0 < b < 1 the gap shrinks to zero. This is a first-order linear difference equation, which you will study properly in econ-4 (Dynamic models)." },
          {
            t: 'code',
            title: "Firms chase demand: the road to equilibrium",
            code: `from bedrock import plot, show

a, b, I, G = 50, 0.8, 150, 200
Y_star = (a + I + G) / (1 - b)

Y = 1500.0                  # output starts below equilibrium
path = [Y]
for t in range(25):
    Y = a + b * Y + I + G   # next output = this period's demand
    path.append(Y)

for t in (0, 1, 2, 5, 10, 25):
    gap = path[t] - Y_star
    print(f't = {t:2d}: Y = {path[t]:7.2f}, gap = {gap:8.2f}')
ratio = (path[6] - Y_star) / (path[5] - Y_star)
print(f'gap shrinks by a factor {ratio:.3f} each period')
plot(range(26), path, label='output')
plot([0, 25], [Y_star, Y_star], label='equilibrium Y*')
show(title='Output converging to Y*', xlabel='period', ylabel='£bn')`,
            output: `t =  0: Y = 1500.00, gap =  -500.00
t =  1: Y = 1600.00, gap =  -400.00
t =  2: Y = 1680.00, gap =  -320.00
t =  5: Y = 1836.16, gap =  -163.84
t = 10: Y = 1946.31, gap =   -53.69
t = 25: Y = 1998.11, gap =    -1.89
gap shrinks by a factor 0.800 each period`,
            explain: [
              "Each pass through the loop sets output to the demand generated by last period’s income: Y = a + bY + I + G.",
              "The gap starts at −500 and is multiplied by 0.8 each period: −400, −320, and −500 × 0.8¹⁰ ≈ −53.69 after ten periods.",
              "The printed ratio of successive gaps is exactly b, as the difference equation predicts. With b closer to 1, convergence would be slower.",
            ],
          },
          { t: 'box', kind: 'theorem', title: "The spending multiplier", text: [
            "In the Keynesian cross, `dY*/dA = 1 ÷ (1 − b)`, which is greater than 1 because 0 < b < 1.",
            "A change ΔA in any autonomous spending (a, I or G) changes equilibrium income by `ΔY* = ΔA ÷ (1 − b)`."
          ] },
          { t: 'p', text: "The algebra is one line: Y* = A ÷ (1 − b) is linear in A with slope 1 ÷ (1 − b). The economics is a chain of spending. Suppose firms spend an extra £20bn on machines. That £20bn is income for the machine makers’ workers and owners, who spend b × 20 = 16 of it. The 16 is someone else’s income, of which they spend 0.8 × 16 = 12.8, and so on. The total rise in income is a **geometric series**." },
          { t: 'box', kind: 'rule', title: "Summing the rounds", text: [
            "Total after n rounds: `Sₙ = ΔA(1 + b + b² + … + bⁿ⁻¹)`.",
            "Multiply by b and subtract: Sₙ − bSₙ = ΔA(1 − bⁿ), so `Sₙ = ΔA(1 − bⁿ) ÷ (1 − b)`.",
            "As n → ∞, bⁿ → 0 because 0 < b < 1, so the total tends to `ΔA ÷ (1 − b)`: the multiplier again."
          ] },
          { t: 'example', title: "Twenty billion, round by round",
            question: "With b = 0.8, investment rises by £20bn. List the first three rounds of spending, find the total after 10 rounds, the eventual total, and how many rounds it takes to reach 90% of it.",
            steps: [
              "Rounds: 20, then 0.8 × 20 = 16, then 0.8 × 16 = 12.8.",
              "After 10 rounds: S₁₀ = 20(1 − 0.8¹⁰) ÷ 0.2 = 100(1 − 0.1074) ≈ 89.26.",
              "Eventual total: 20 ÷ 0.2 = 100.",
              "90% needs 1 − 0.8ⁿ ≥ 0.9, so 0.8ⁿ ≤ 0.1 and n ≥ ln 0.1 ÷ ln 0.8 ≈ 10.32. So 11 rounds.",
            ],
            answer: "20, 16, 12.8, …; about 89.26 after 10 rounds; 100 in total; 11 rounds to pass 90%." },
          {
            t: 'code',
            title: "The multiplier as rounds of spending",
            code: `b = 0.8
dI = 20.0                   # extra investment, £bn

total, spend = 0.0, dI
for n in range(1, 31):
    total += spend
    if n in (1, 2, 3, 5, 10, 11, 20, 30):
        print(f'round {n:2d}: spent {spend:6.3f}, '
              f'running total {total:7.3f}')
    spend *= b              # the recipients spend a fraction b
print(f'formula dI / (1 - b) = {dI / (1 - b):.3f}')
print(f'after 10 rounds: {dI * (1 - b**10) / (1 - b):.3f}')`,
            output: `round  1: spent 20.000, running total  20.000
round  2: spent 16.000, running total  36.000
round  3: spent 12.800, running total  48.800
round  5: spent  8.192, running total  67.232
round 10: spent  2.684, running total  89.263
round 11: spent  2.147, running total  91.410
round 20: spent  0.288, running total  98.847
round 30: spent  0.031, running total  99.876
formula dI / (1 - b) = 100.000
after 10 rounds: 89.263`,
            explain: [
              "`spend *= b` turns each round’s spending into the next round’s: the people who receive it spend a fraction b.",
              "The running total passes 90 between rounds 10 and 11 and reaches 99.876 after 30 rounds, matching Sₙ = 100(1 − 0.8ⁿ).",
              "The rounds are the adjustment process seen from the other side: Yₜ − Y* = bᵗ(Y₀ − Y*) says the same remaining gap shrinks by b each period.",
            ],
          },
          { t: 'check', q: "If the MPC is 0.6 and autonomous spending is 400, what are the multiplier and equilibrium income? What does a £40bn rise in G do?",
            a: "The multiplier is 1 ÷ (1 − 0.6) = 2.5, so Y* = 2.5 × 400 = 1000. A £40bn rise in G raises Y* by 2.5 × 40 = 100, to 1100." },
          { t: 'p', text: "The cross is also a **linear system**. Treat Y and C as two unknowns tied by two equations: the equilibrium condition Y − C = I + G and the consumption function −bY + C = a. In matrix form this is the augmented matrix below, with det = 1 × 1 − (−1)(−b) = 1 − b. Cramer’s rule (see la-cramer in Matrix algebra, and Simultaneous equations in the Learn tab) gives Y* = [(I + G) × 1 − (−1) × a] ÷ (1 − b) = (a + I + G) ÷ (1 − b), as before. This seems heavy for one equation, but the same method scales to the larger models ahead, starting with IS-LM later in this part." },
          { t: 'matrix', label: "[A | rhs] =", rows: [["1", "−1", "I + G"], ["−b", "1", "a"]], aug: 2 },
          {
            t: 'code',
            title: "Solve the cross as a linear system",
            code: `import numpy as np

a, b, I, G = 50, 0.8, 150, 200
# unknowns x = (Y, C):   Y - C = I + G   and   -b Y + C = a
A = np.array([[1.0, -1.0],
              [-b, 1.0]])
rhs = np.array([I + G, a])

det = np.linalg.det(A)
print(f'det A = {det:.2f}  (this is 1 - b)')
if abs(det) > 1e-12:
    Y, C = np.linalg.solve(A, rhs)
    print(f'Y* = {Y:.1f}, C* = {C:.1f}, S* = Y* - C* = {Y - C:.1f}')
    A_Y = A.copy()
    A_Y[:, 0] = rhs             # Cramer: replace column 1 by rhs
    print(f'Cramer: Y* = {np.linalg.det(A_Y) / det:.1f}')`,
            output: `det A = 0.20  (this is 1 - b)
Y* = 2000.0, C* = 1650.0, S* = Y* - C* = 350.0
Cramer: Y* = 2000.0`,
            explain: [
              "Row 1 of the matrix is Y − C = I + G and row 2 is −bY + C = a. `np.linalg.solve` finds Y and C together.",
              "Checking the determinant first matters: in-browser numpy returns nan for a singular matrix rather than raising an error. Here det = 1 − b = 0.2.",
              "Saving S* = Y* − C* = 350 equals I + G. With no taxes, households’ saving must finance both investment and the government’s borrowing, the sectoral balances of the last lesson.",
            ],
          },
          { t: 'p', text: "That last fact gives the **paradox of thrift**. Suppose households decide to save more at every income, so a falls from 50 to 40. Then Y* falls by 10 × 5 = 50, to 1950, and saving is −40 + 0.2 × 1950 = 350: exactly what it was. In equilibrium saving must equal I + G, which has not changed, so trying to save more only lowers incomes until saving is back where it started. What is prudent for one household can deepen a recession when everyone does it at once." },
          { t: 'note', text: "The multiplier of 5 is far too large for a real economy. It assumes idle workers and machines, prices that do not rise, and that every extra pound of income is either spent at home or saved. Taxes and imports leak spending away (next lesson), higher interest rates hold back investment (IS-LM, later in this part), and prices rise when capacity runs short (AD-AS, econ-3). Households also spend less of a one-off windfall than of a lasting pay rise, as Milton Friedman’s permanent income hypothesis predicts." },
        ],
        practice: [
          { q: "C = 120 + 0.6Y, I = 180 and G = 300. Find Y*, the multiplier, C* and S*, and the effect of a £40bn rise in G.",
            a: "A = 120 + 180 + 300 = 600 and 1 − b = 0.4, so Y* = 600 ÷ 0.4 = 1500 and the multiplier is 2.5. C* = 120 + 0.6 × 1500 = 1020, S* = 1500 − 1020 = 480, which equals I + G ✓. A £40bn rise in G raises Y* by 2.5 × 40 = 100, to 1600." },
          { q: "In the economy of problem 1, households cut autonomous consumption from 120 to 90 because they want to save more. Find the new Y* and saving, and explain the result.",
            a: "A falls to 570, so Y* = 570 ÷ 0.4 = 1425, a fall of 75 (2.5 × 30). Saving is S = −90 + 0.4 × 1425 = −90 + 570 = 480, unchanged. In equilibrium S = I + G = 480 whatever households intend, so the attempt to save more only lowers income: the paradox of thrift." },
          { q: "With b = 0.6, investment rises by £30bn. Find the first three rounds of spending, the total effect, and the number of rounds needed to reach 95% of the total.",
            a: "Rounds: 30, 18, 10.8. Total: 30 ÷ 0.4 = 75. After n rounds the total is 75(1 − 0.6ⁿ), so 95% needs 0.6ⁿ ≤ 0.05, n ≥ ln 0.05 ÷ ln 0.6 ≈ 5.86: 6 rounds." },
          { q: "Output adjusts by Yₜ₊₁ = A + bYₜ. Show that Yₜ − Y* = bᵗ(Y₀ − Y*), and find how many periods it takes to close at least half the initial gap when b = 0.8.",
            a: "Y* = A + bY*. Subtracting, Yₜ₊₁ − Y* = b(Yₜ − Y*), so each period multiplies the gap by b and after t periods it is bᵗ(Y₀ − Y*). Half the gap is closed when 0.8ᵗ ≤ 0.5, t ≥ ln 0.5 ÷ ln 0.8 ≈ 3.11, so after 4 periods (0.8³ = 0.512 is not quite enough)." },
        ],
        exercises: [
          {
            task: "Complete `equilibrium(a, b, I, G)` so it returns Y* = (a + I + G) ÷ (1 − b), and set `k` to the multiplier. For C = 80 + 0.75Y, I = 120 and G = 200, print `Y* = 1234.5, multiplier = 1.23` (Y* to 1 decimal place, the multiplier to 2), then the equilibrium after G rises by 25 as `new Y* = 1234.5`.",
            starter: `def equilibrium(a, b, I, G):
    return 0.0        # change this: Y* = (a + I + G) / (1 - b)

a, b, I, G = 80, 0.75, 120, 200
Y_star = equilibrium(a, b, I, G)
k = 0.0               # change this: the multiplier
print(f'Y* = {Y_star:.1f}, multiplier = {k:.2f}')
print(f'new Y* = {equilibrium(a, b, I, G + 25):.1f}')`,
            hint: "Return `(a + I + G) / (1 - b)` and set `k = 1 / (1 - b)`.",
            solution: `def equilibrium(a, b, I, G):
    return (a + I + G) / (1 - b)

a, b, I, G = 80, 0.75, 120, 200
Y_star = equilibrium(a, b, I, G)
k = 1 / (1 - b)
print(f'Y* = {Y_star:.1f}, multiplier = {k:.2f}')
print(f'new Y* = {equilibrium(a, b, I, G + 25):.1f}')`,
            output: `Y* = 1600.0, multiplier = 4.00
new Y* = 1700.0`,
          },
          {
            task: "With b = 0.75, the government spends an extra £25bn. Add up rounds of spending (25, then 0.75 × 25, and so on) for as long as the round’s spending is at least 0.01. Print the number of rounds added and the total as `12 rounds, total = 12.345`, then the formula’s total as `formula: 100.000` (the starter already prints this line).",
            starter: `b = 0.75
spend = 25.0      # first round: the extra government purchases
total = 0.0
rounds = 0
# add rounds here while spend >= 0.01

print(f'{rounds} rounds, total = {total:.3f}')
print(f'formula: {25 / (1 - b):.3f}')`,
            hint: "Use `while spend >= 0.01:` and inside it add `spend` to `total`, add 1 to `rounds`, then multiply `spend` by `b`.",
            solution: `b = 0.75
spend = 25.0      # first round: the extra government purchases
total = 0.0
rounds = 0
while spend >= 0.01:
    total += spend
    rounds += 1
    spend *= b

print(f'{rounds} rounds, total = {total:.3f}')
print(f'formula: {25 / (1 - b):.3f}')`,
            output: `28 rounds, total = 99.968
formula: 100.000`,
          },
          {
            task: "With a = 80, b = 0.75, I = 120 and G = 200, start from Y = 1200 and apply Yₜ₊₁ = a + bYₜ + I + G until output is within 1 of Y* (that is, |Y − Y*| < 1). Print the number of steps and the output then, as `t = 12, Y = 1234.56`.",
            starter: `a, b, I, G = 80, 0.75, 120, 200
Y_star = (a + I + G) / (1 - b)

Y, t = 1200.0, 0
# step Y forward with Y = a + b * Y + I + G until |Y - Y_star| < 1

print(f't = {t}, Y = {Y:.2f}')`,
            hint: "A `while abs(Y - Y_star) >= 1:` loop that updates `Y` and adds 1 to `t` does it.",
            solution: `a, b, I, G = 80, 0.75, 120, 200
Y_star = (a + I + G) / (1 - b)

Y, t = 1200.0, 0
while abs(Y - Y_star) >= 1:
    Y = a + b * Y + I + G
    t += 1

print(f't = {t}, Y = {Y:.2f}')`,
            output: `t = 21, Y = 1599.05`,
          },
        ],
      },
      {
        id: 'econ-fiscal-multipliers',
        title: "Taxes, government spending and fiscal multipliers",
        summary: "Add taxes, transfers and imports to the Keynesian cross, derive the spending, tax and balanced-budget multipliers, and see how a tax rate and imports act as automatic stabilisers that shrink the multiplier.",
        blocks: [
          { t: 'p', text: "The government touches the circular flow in three ways. It buys goods and services (G), it collects taxes such as income tax, National Insurance and VAT, and it pays **transfers** such as the State Pension and Universal Credit. For the model only the net amount matters, so let T be **net taxes**: taxes minus transfers. Households spend out of **disposable income** Y − T, so the consumption function of the last lesson becomes `C = a + b(Y − T)`. Start with the simplest case, where T is a fixed sum that does not depend on income, a **lump-sum** tax." },
          { t: 'box', kind: 'model', title: "The Keynesian cross with lump-sum taxes", text: [
            "`PE = a + b(Y − T) + I + G`, and equilibrium Y = PE gives",
            "`Y* = (a − bT + I + G) ÷ (1 − b)`.",
            "Spending multiplier `∂Y*/∂G = 1 ÷ (1 − b)`; tax multiplier `∂Y*/∂T = −b ÷ (1 − b)`; a transfer acts as a negative tax, with multiplier `b ÷ (1 − b)`.",
            "Balanced-budget multiplier: if G and T rise by the same amount, `ΔY* = ΔG`, a multiplier of exactly 1."
          ] },
          { t: 'p', text: "Why is the tax multiplier smaller than the spending multiplier? Look at the first round. When the government buys £20bn more, all £20bn is spent on output at once, and the rounds go 20, 16, 12.8, … adding to 20 ÷ (1 − 0.8) = 100. When it cuts taxes by £20bn, disposable income rises by 20 but households spend only b × 20 = 16 of it, so the rounds go 16, 12.8, … adding to 80. A tax change skips the first round of spending." },
          { t: 'p', text: "The balanced-budget result follows. Raise G and T by ΔG together: the spending effect is ΔG ÷ (1 − b) and the tax effect is −bΔG ÷ (1 − b), so the total is ΔG(1 − b) ÷ (1 − b) = ΔG. A rise in spending paid for in full by taxes still raises output, one for one, because the government spends every pound it takes while households would have saved some of it. This is sometimes called Haavelmo’s theorem, after the Norwegian economist Trygve Haavelmo, who published it in 1945." },
          { t: 'example', title: "Three fiscal experiments",
            question: "a = 100, b = 0.8, I = 200, G = 400 and T = 400 (a balanced budget). Find Y*, then Y* after (i) G rises by 20, (ii) T rises by 20, (iii) both rise by 20.",
            steps: [
              "Y* = (100 − 0.8 × 400 + 200 + 400) ÷ 0.2 = 380 ÷ 0.2 = 1900.",
              "(i) Spending multiplier 1 ÷ 0.2 = 5, so Y* rises by 100, to 2000.",
              "(ii) Tax multiplier −0.8 ÷ 0.2 = −4, so Y* falls by 80, to 1820.",
              "(iii) Both: +100 − 80 = +20, to 1920. The budget stays balanced and output rises by exactly ΔG.",
            ],
            answer: "Y* = 1900; then 2000, 1820 and 1920." },
          {
            t: 'code',
            title: "Fiscal multipliers by experiment",
            code: `a, b, I = 100, 0.8, 200

def Y_star(G, T):
    return (a - b * T + I + G) / (1 - b)

base = Y_star(400, 400)
print(f'Y* = {base:.1f}')
for label, G, T in [('G up 20', 420, 400), ('T up 20', 400, 420),
                    ('both up 20', 420, 420)]:
    dY = Y_star(G, T) - base
    print(f'{label:10s}: Y* = {Y_star(G, T):.1f}, change {dY:+.1f}, '
          f'per pound {dY / 20:+.2f}')
print(f'formulas: {1 / (1 - b):.2f}, {-b / (1 - b):.2f}, '
      f'{(1 - b) / (1 - b):.2f}')`,
            output: `Y* = 1900.0
G up 20   : Y* = 2000.0, change +100.0, per pound +5.00
T up 20   : Y* = 1820.0, change -80.0, per pound -4.00
both up 20: Y* = 1920.0, change +20.0, per pound +1.00
formulas: 5.00, -4.00, 1.00`,
            explain: [
              "`Y_star(G, T)` is the equilibrium formula. Each experiment changes one input by 20 and measures the change in Y*, a finite-difference estimate of the partial derivative.",
              "Because the model is linear, the finite differences are exact: +5.00, −4.00 and +1.00 per pound, matching the formulas.",
            ],
          },
          { t: 'check', q: "With an MPC of 0.75 and lump-sum taxes, what are the spending, tax and balanced-budget multipliers?",
            a: "Spending: 1 ÷ 0.25 = 4. Tax: −0.75 ÷ 0.25 = −3. Balanced budget: 4 − 3 = 1." },
          { t: 'p', text: "Real taxes are not lump sums: income tax, National Insurance and VAT all bring in more when incomes and spending are higher. The simplest model of this is a **proportional tax** T = tY, with tax rate t. Disposable income is then (1 − t)Y, so consumption is a + b(1 − t)Y and the PE line has slope b(1 − t) instead of b. The same steps as before give a new equilibrium and a smaller multiplier." },
          { t: 'box', kind: 'model', title: "The cross with a proportional tax", text: [
            "`PE = a + b(1 − t)Y + I + G`, so `Y* = (a + I + G) ÷ (1 − b(1 − t))`.",
            "Multiplier `1 ÷ (1 − b(1 − t))`: with b = 0.8 and t = 0.25 it is 1 ÷ 0.4 = 2.5, half the value of 5 with lump-sum taxes.",
            "Of each extra pound of income, t goes in tax, so only b(1 − t) is spent in the next round."
          ] },
          { t: 'example', title: "A slump in investment, with and without a tax rate",
            question: "a = 100, b = 0.8, I = 200, G = 400 and T = 0.25Y. Find Y* and the budget balance T − G. Investment then falls by 40. Find the new output and budget balance, and compare with a lump-sum tax that raises the same 437.5 at the start.",
            steps: [
              "Y* = (100 + 200 + 400) ÷ (1 − 0.8 × 0.75) = 700 ÷ 0.4 = 1750. T = 437.5, so T − G = +37.5, a surplus.",
              "After the fall: ΔY = 2.5 × (−40) = −100, so Y = 1650 and T = 0.25 × 1650 = 412.5. The surplus shrinks to 12.5 without any decision by the government.",
              "Lump-sum T = 437.5 gives Y* = (100 − 350 + 600) ÷ 0.2 = 1750 too, but the multiplier is 5, so the same fall cuts output by 200, to 1550.",
              "The tax rate halves the fall in output. As incomes fall, so do tax bills, which props up disposable income and spending.",
            ],
            answer: "Y* = 1750 with surplus 37.5; after the fall Y = 1650 and surplus 12.5. With a lump-sum tax output would fall to 1550." },
          { t: 'box', kind: 'definition', title: "Automatic stabilisers", text: [
            "**Automatic stabilisers** are parts of the tax and benefit system that raise net taxes when the economy booms and cut them in a slump, without any new decision.",
            "Examples: income tax and VAT receipts rise and fall with incomes and spending; benefits such as Universal Credit rise when people lose work.",
            "They flatten the PE line, which lowers the multiplier and so damps the effect of every shock to spending."
          ] },
          { t: 'chart', chart: {
            title: "The same investment cycle, three economies",
            xlabel: "quarter",
            ylabel: "output (£bn)",
            series: [
              { kind: 'line', x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32], y: [1750, 1827, 1891, 1935, 1950, 1935, 1891, 1827, 1750, 1673, 1609, 1565, 1550, 1565, 1609, 1673, 1750, 1827, 1891, 1935, 1950, 1935, 1891, 1827, 1750, 1673, 1609, 1565, 1550, 1565, 1609, 1673, 1750], label: "lump-sum tax, closed" },
              { kind: 'line', x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32], y: [1750, 1788, 1821, 1842, 1850, 1842, 1821, 1788, 1750, 1712, 1679, 1658, 1650, 1658, 1679, 1712, 1750, 1788, 1821, 1842, 1850, 1842, 1821, 1788, 1750, 1712, 1679, 1658, 1650, 1658, 1679, 1712, 1750], label: "tax rate 25%" },
              { kind: 'line', x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32], y: [1750, 1776, 1797, 1812, 1817, 1812, 1797, 1776, 1750, 1724, 1703, 1688, 1683, 1688, 1703, 1724, 1750, 1776, 1797, 1812, 1817, 1812, 1797, 1776, 1750, 1724, 1703, 1688, 1683, 1688, 1703, 1724, 1750], label: "tax rate 25%, imports 0.2" },
            ],
          } },
          { t: 'p', text: "The chart feeds the same cycle in investment, swinging 40 either side of 200, into three versions of the economy. With lump-sum taxes in a closed economy, output swings by ±200; with a 25% tax rate, by ±100; and once imports also leak spending away (below), by about ±67. The stronger the leakages, the steadier the economy. The flip side is that the budget balance swings with the cycle: deficits rise in every slump even if policy never changes. UK fiscal forecasts by the Office for Budget Responsibility therefore separate the **cyclical** part of borrowing from the **structural** part that would remain at normal output." },
          {
            t: 'code',
            title: "Automatic stabilisers at work",
            code: `import numpy as np
from bedrock import plot, show

q = np.arange(0, 33)                           # quarters
I = 200 + 40 * np.sin(2 * np.pi * q / 16)      # a confidence cycle

cases = {'lump-sum tax, closed': 1 / (1 - 0.8),
         'tax rate 25%': 1 / (1 - 0.8 * 0.75),
         'tax rate 25%, imports 0.2': 1 / (1 - 0.8 * 0.75 + 0.2)}
for name, k in cases.items():
    Y = 1750 + k * (I - 200)       # every case starts at Y* = 1750
    swing = Y.max() - Y.min()
    print(f'{name:26s} multiplier {k:.3f}, swing {swing:6.1f}')
    plot(q, Y, label=name)
show(title='The same investment cycle, three economies',
     xlabel='quarter', ylabel='output (£bn)')

T = 0.25 * (1750 + 2.5 * (I - 200))            # revenue with tax rate
print(f'tax revenue ranges from {T.min():.1f} to {T.max():.1f}')`,
            output: `lump-sum tax, closed       multiplier 5.000, swing  400.0
tax rate 25%               multiplier 2.500, swing  200.0
tax rate 25%, imports 0.2  multiplier 1.667, swing  133.3
tax revenue ranges from 412.5 to 462.5`,
            explain: [
              "The investment cycle is a sine wave with a period of 16 quarters. Since every model is linear, output is Y* plus the multiplier times the change in investment.",
              "The swing (highest minus lowest output) is 400, 200 and 133.3: the multiplier sets the size of the cycle.",
              "Tax revenue moves between 412.5 and 462.5 with the cycle. That swing is the stabiliser doing its work.",
            ],
          },
          { t: 'p', text: "Imports are the third leakage. Part of any extra income is spent on goods made abroad, which adds to output there, not here. Model imports as M = mY, where m is the **marginal propensity to import**, and treat exports X as set by incomes abroad. Planned expenditure becomes PE = a + b(1 − t)Y + I + G + X − mY." },
          { t: 'box', kind: 'model', title: "The open-economy Keynesian cross", text: [
            "`Y* = (a + I + G + X) ÷ (1 − b(1 − t) + m)`, with multiplier `k = 1 ÷ (1 − b(1 − t) + m)`.",
            "The denominator is the **leakage rate**: 1 − b(1 − t) + m = t + (1 − b)(1 − t) + m, the share of an extra pound of income lost to taxes, saving and imports.",
            "In equilibrium leakages equal injections, S + T + M = I + G + X, so a rise in an injection raises income until leakages rise by the same amount."
          ] },
          { t: 'example', title: "Where does extra government spending go?",
            question: "Take a = 100, b = 0.8, t = 0.25, m = 0.2, I = 200, G = 400 and X = 350. Find Y* and net exports, then the effect of raising G by 30 on Y, taxes, saving, imports and the budget balance.",
            steps: [
              "Leakage rate 1 − 0.6 + 0.2 = 0.6, so Y* = (100 + 200 + 400 + 350) ÷ 0.6 = 1050 ÷ 0.6 = 1750, with M = 350 and NX = 0.",
              "Multiplier 1 ÷ 0.6 ≈ 1.67, so ΔY = 30 ÷ 0.6 = 50.",
              "Leakages: ΔT = 0.25 × 50 = 12.5; disposable income rises 37.5, of which 30 is spent and ΔS = 7.5 saved; ΔM = 0.2 × 50 = 10.",
              "Total: 12.5 + 7.5 + 10 = 30 = ΔG ✓. Leakages have risen to match the extra injection.",
              "The deficit rises by 30 − 12.5 = 17.5, not 30: higher incomes pay back part of the spending in tax, but only part.",
            ],
            answer: "ΔY = 50; leakages ΔT = 12.5, ΔS = 7.5 and ΔM = 10 add up to 30; the deficit rises by 17.5." },
          { t: 'p', text: "With four unknowns, Y, C, T and M, the model is a 4 × 4 linear system: one row for equilibrium, one for each behavioural equation. Here is its augmented matrix. Its determinant works out to the leakage rate 1 − b(1 − t) + m, so the system has a unique solution whenever leakages are positive." },
          { t: 'matrix', label: "[A | rhs] =", rows: [["1", "−1", "0", "1", "I + G + X"], ["−b", "1", "b", "0", "a"], ["−t", "0", "1", "0", "0"], ["−m", "0", "0", "1", "0"]], aug: 4 },
          {
            t: 'code',
            title: "The whole model as a 4 × 4 system",
            code: `import numpy as np

a, b, t, m = 100, 0.8, 0.25, 0.2
I, G, X = 200, 400, 350

def solve(G):
    # unknowns (Y, C, T, M)
    A = np.array([[1.0, -1.0, 0.0, 1.0],    # Y - C + M = I + G + X
                  [-b, 1.0, b, 0.0],        # C = a + b(Y - T)
                  [-t, 0.0, 1.0, 0.0],      # T = tY
                  [-m, 0.0, 0.0, 1.0]])     # M = mY
    rhs = np.array([I + G + X, a, 0.0, 0.0])
    print(f'det = {np.linalg.det(A):.3f}')
    return np.linalg.solve(A, rhs)

Y, C, T, M = solve(400)
print(f'Y = {Y:.1f}, C = {C:.1f}, T = {T:.1f}, M = {M:.1f}')
Y2, C2, T2, M2 = solve(430)
dY, dT, dM = Y2 - Y, T2 - T, M2 - M
dS = (dY - dT) - (C2 - C)          # saving = disposable income - C
print(f'dY = {dY:.1f}: leakages dS {dS:.1f} + dT {dT:.1f} '
      f'+ dM {dM:.1f} = {dS + dT + dM:.1f}')
print(f'budget balance T - G changes by {dT - 30:.1f}')`,
            output: `det = 0.600
Y = 1750.0, C = 1150.0, T = 437.5, M = 350.0
det = 0.600
dY = 50.0: leakages dS 7.5 + dT 12.5 + dM 10.0 = 30.0
budget balance T - G changes by -17.5`,
            explain: [
              "Each row of A is one equation with everything unknown moved to the left. Row 2 is C = a + b(Y − T) rearranged as −bY + C + bT = a.",
              "The determinant is 0.600, the leakage rate, and `solve` returns Y = 1750, C = 1150, T = 437.5 and M = 350.",
              "Solving again with G = 430 and subtracting confirms the leakages: 7.5 + 12.5 + 10 = 30. Saving is disposable income minus consumption, so ΔS = (ΔY − ΔT) − ΔC.",
            ],
          },
          { t: 'note', text: "Measured fiscal multipliers in real economies are well below the textbook value of 5, and estimates differ a lot between studies and situations. Taxes and imports are part of the reason: an open economy like the UK’s leaks a good share of extra spending abroad. Two more reasons come next. Extra spending can push up interest rates and crowd out investment (IS-LM, the next unit), and when the economy is near capacity it raises prices rather than output (AD-AS, econ-3)." },
        ],
        practice: [
          { q: "With lump-sum taxes and b = 0.75, the government raises G by 15 and T by 15. Find the effect of each change separately and together.",
            a: "Spending multiplier 1 ÷ 0.25 = 4, so +60. Tax multiplier −0.75 ÷ 0.25 = −3, so −45. Together +15 = ΔG: the balanced-budget multiplier is 1." },
          { q: "a = 80, b = 0.75, t = 0.2, I = 220 and G = 300. Find Y* and the budget balance. Investment then falls by 20: find the new output and budget balance, and the fall in output if taxes had been lump-sum instead.",
            a: "Slope of PE: 0.75 × 0.8 = 0.6, so Y* = (80 + 220 + 300) ÷ 0.4 = 1500 and T = 300 = G, a balanced budget. With multiplier 2.5, ΔY = −50, so Y = 1450, T = 290 and the budget is in deficit by 10. With lump-sum taxes the multiplier would be 4 and output would fall by 80." },
          { q: "b = 0.9, t = 0.2 and m = 0.12. Find the multiplier, and split the leakage rate into tax, saving and imports per extra pound of income.",
            a: "1 − b(1 − t) + m = 1 − 0.72 + 0.12 = 0.4, so the multiplier is 2.5. Per extra pound: tax 0.20, saving (1 − b)(1 − t) = 0.1 × 0.8 = 0.08, imports 0.12. Total 0.40 ✓." },
          { q: "With lump-sum taxes and b = 0.8, compare raising transfers by £10bn with raising G by £10bn. Why do they differ?",
            a: "Transfers act as a tax cut: multiplier b ÷ (1 − b) = 4, so +40. G: multiplier 5, so +50. The transfer reaches households, who save 20% of it before the first round of spending; G is spent on output in full straight away." },
        ],
        exercises: [
          {
            task: "Complete `multiplier(b, t, m)` so that it returns 1 ÷ (1 − b(1 − t) + m). The starter prints three cases in the format `closed, lump-sum: 1.234` (3 decimal places); make them correct.",
            starter: `def multiplier(b, t, m):
    return 1.0        # change this

print(f'closed, lump-sum: {multiplier(0.8, 0.0, 0.0):.3f}')
print(f'tax rate 25%:     {multiplier(0.8, 0.25, 0.0):.3f}')
print(f'tax and imports:  {multiplier(0.8, 0.25, 0.2):.3f}')`,
            hint: "Return `1 / (1 - b * (1 - t) + m)`. With t = 0 and m = 0 you get back 1 ÷ (1 − b).",
            solution: `def multiplier(b, t, m):
    return 1 / (1 - b * (1 - t) + m)

print(f'closed, lump-sum: {multiplier(0.8, 0.0, 0.0):.3f}')
print(f'tax rate 25%:     {multiplier(0.8, 0.25, 0.0):.3f}')
print(f'tax and imports:  {multiplier(0.8, 0.25, 0.2):.3f}')`,
            output: `closed, lump-sum: 5.000
tax rate 25%:     2.500
tax and imports:  1.667`,
          },
          {
            task: "For a = 100, b = 0.75, t = 0.2, m = 0.15, I = 250, G = 400 and X = 350, fill in the 4 × 4 matrix and right-hand side for the unknowns (Y, C, T, M) and solve with numpy. Print `Y = 1234.5, C = 1234.5, T = 123.4, M = 123.4` (one decimal place each).",
            starter: `import numpy as np

a, b, t, m = 100, 0.75, 0.2, 0.15
I, G, X = 250, 400, 350

# unknowns (Y, C, T, M): fill in the four equations
A = np.eye(4)
rhs = np.zeros(4)

Y, C, T, M = np.linalg.solve(A, rhs)
print(f'Y = {Y:.1f}, C = {C:.1f}, T = {T:.1f}, M = {M:.1f}')`,
            hint: "The rows are Y − C + M = I + G + X, −bY + C + bT = a, −tY + T = 0 and −mY + M = 0. Each row of the matrix lists the coefficients of Y, C, T and M in that order.",
            solution: `import numpy as np

a, b, t, m = 100, 0.75, 0.2, 0.15
I, G, X = 250, 400, 350

# unknowns (Y, C, T, M)
A = np.array([[1.0, -1.0, 0.0, 1.0],
              [-b, 1.0, b, 0.0],
              [-t, 0.0, 1.0, 0.0],
              [-m, 0.0, 0.0, 1.0]])
rhs = np.array([I + G + X, a, 0.0, 0.0])

Y, C, T, M = np.linalg.solve(A, rhs)
print(f'Y = {Y:.1f}, C = {C:.1f}, T = {T:.1f}, M = {M:.1f}')`,
            output: `Y = 2000.0, C = 1300.0, T = 400.0, M = 300.0`,
          },
          {
            task: "In the economy of exercise 2 (b = 0.75, t = 0.2, m = 0.15), G rises by 40. Compute the change in output, the extra tax revenue and the change in the budget balance T − G, and print `dY = 12.34, dT = 1.23, change in T - G = -1.23` (two decimal places).",
            starter: `b, t, m = 0.75, 0.2, 0.15
dG = 40.0

k = 1.0          # change this: the multiplier
dY = k * dG
dT = 0.0         # change this: extra tax revenue
print(f'dY = {dY:.2f}, dT = {dT:.2f}, change in T - G = {dT - dG:.2f}')`,
            hint: "The multiplier is 1 ÷ (1 − b(1 − t) + m). Extra tax revenue is t × dY.",
            solution: `b, t, m = 0.75, 0.2, 0.15
dG = 40.0

k = 1 / (1 - b * (1 - t) + m)
dY = k * dG
dT = t * dY
print(f'dY = {dY:.2f}, dT = {dT:.2f}, change in T - G = {dT - dG:.2f}')`,
            output: `dY = 72.73, dT = 14.55, change in T - G = -25.45`,
          },
        ],
      },
    ],
  },
  {
    id: 'econ-is-lm',
    title: "IS-LM: goods and money",
    summary: "Link output to the interest rate through investment (the IS curve) and through the demand for money (the LM curve), then solve both markets together as a 2 × 2 linear system with matrices, Cramer’s rule and numpy.",
    lessons: [
      {
        id: 'econ-is-curve',
        title: "Investment, the interest rate and the IS curve",
        summary: "Value investment projects with present values, explain why investment falls as the interest rate rises, and derive the IS curve of goods-market equilibria, with its slope and shifts.",
        blocks: [
          { t: 'p', text: "In the Keynesian cross, investment was a fixed number. In reality it is the most volatile part of spending, and it responds to the **interest rate**. A firm thinking about a new machine either borrows to pay for it, or uses its own funds, which could instead earn interest. Either way the interest rate is the price of using money today, and a higher rate makes fewer projects worth doing. This lesson builds that link and uses it to draw the first half of the IS-LM model, the **IS curve**. The name comes from John Hicks, who introduced the model in 1937: IS stands for **investment equals saving**, a reminder that the goods market clears when leakages equal injections." },
          { t: 'p', text: "To compare money now with money later, use **present value**. If the interest rate is r, then £1 invested today grows to £(1 + r) in a year, so £1 received in a year is worth only 1 ÷ (1 + r) today. Money t years away is worth 1 ÷ (1 + r)ᵗ today. Discounting a project’s future returns this way puts them on the same footing as its cost." },
          { t: 'box', kind: 'definition', title: "Present value and net present value", text: [
            "A sum R received in t years has **present value** `R ÷ (1 + r)ᵗ`.",
            "A project costing C₀ now and returning R₁, R₂, …, Rₙ in years 1 to n has **net present value** `NPV(r) = −C₀ + Σ Rₜ ÷ (1 + r)ᵗ`.",
            "Rule: invest if NPV > 0. NPV falls as r rises, because every future return is discounted more heavily.",
            "The **internal rate of return** (IRR) is the rate at which NPV = 0. A project is worth doing exactly when its IRR exceeds the interest rate."
          ] },
          { t: 'example', title: "Is the machine worth buying?",
            question: "A machine costs £10m now and adds £3m a year to the firm’s earnings for 4 years, after which it is scrapped. Find its NPV at interest rates of 5% and 8%, and say roughly where the IRR lies.",
            steps: [
              "At 5%: the returns are worth 3 ÷ 1.05 + 3 ÷ 1.05² + 3 ÷ 1.05³ + 3 ÷ 1.05⁴ = 3 × 3.5460 ≈ 10.638, so NPV ≈ +0.638. Buy it.",
              "At 8%: the same returns are worth 3 × 3.3121 ≈ 9.936, so NPV ≈ −0.064. Do not buy it.",
              "NPV changes sign between 5% and 8%, so the IRR lies between them, much closer to 8% because NPV(8%) is near zero.",
              "Note that the firm gets back £12m in total either way: only the timing, and so the discounting, changes the answer.",
            ],
            answer: "NPV ≈ +£0.638m at 5% and −£0.064m at 8%; the IRR is just under 8% (the code below finds 7.71%)." },
          {
            t: 'code',
            title: "Net present value and the IRR",
            code: `def npv(r, cost=10.0, R=3.0, years=4):
    """Net present value (£m) of paying cost now for R a year."""
    return -cost + sum(R / (1 + r)**t for t in range(1, years + 1))

for pct in (2, 4, 5, 6, 8, 10):
    print(f'r = {pct:2d}%: NPV = {npv(pct / 100):+.3f}')

# IRR: the rate where NPV = 0, found by bisection
lo, hi = 0.0, 0.2             # NPV > 0 at lo, NPV < 0 at hi
for step in range(40):
    mid = (lo + hi) / 2
    if npv(mid) > 0:
        lo = mid
    else:
        hi = mid
print(f'IRR = {100 * lo:.2f}%')`,
            output: `r =  2%: NPV = +1.423
r =  4%: NPV = +0.890
r =  5%: NPV = +0.638
r =  6%: NPV = +0.395
r =  8%: NPV = -0.064
r = 10%: NPV = -0.490
IRR = 7.71%`,
            explain: [
              "`npv` adds the discounted returns R ÷ (1 + r)ᵗ for t = 1 to 4 and subtracts the cost. The table shows NPV falling steadily as r rises.",
              "NPV is a continuous, decreasing function of r, positive at 0 and negative at 20%, so by the intermediate value theorem it has a root in between. Bisection halves the bracket 40 times, as in calc-continuity.",
              "The result, IRR ≈ 7.71%, says: this project goes ahead whenever the interest rate is below 7.71%.",
            ],
          },
          { t: 'p', text: "An economy has thousands of possible projects, each with its own IRR. At interest rate r, every project with an IRR above r goes ahead, so total investment is the total cost of those projects. When r rises, the marginal projects drop out and investment falls. The same logic applies to new houses, where mortgage rates matter, and to firms’ decisions to build up stocks. A straight line is a good first approximation: **I = I₀ − d r**, where d > 0 measures how sensitive investment is to the interest rate." },
          { t: 'note', text: "Strictly, investment depends on the **real** interest rate, the nominal rate minus expected inflation, since a project’s returns rise with prices too. In this unit prices are fixed and expected inflation is zero, so the two are the same and we write r for both. Expectations return in econ-3 (the Phillips curve) and econ-5." },
          {
            t: 'code',
            title: "From projects to an investment schedule",
            code: `import numpy as np
from bedrock import plot, scatter, show

rng = np.random.default_rng(1)
irr = rng.uniform(0, 20, 400)       # each project's IRR, per cent
size = rng.uniform(0.5, 2.0, 400)   # each project's cost, £bn

rates = np.arange(1, 11)
I = np.array([size[irr > r].sum() for r in rates])
for r, inv in zip(rates[::3], I[::3]):
    print(f'r = {r:2d}%: investment = {inv:6.1f}')

slope, intercept = np.polyfit(rates, I, 1)     # least-squares line
print(f'fitted line: I = {intercept:.1f} - {-slope:.1f} r')
scatter(I, rates, label='projects worth doing')
plot(intercept + slope * rates, rates, label='fitted line')
show(title='The investment schedule', xlabel='investment (£bn)',
     ylabel='interest rate r (%)')`,
            output: `r =  1%: investment =  486.8
r =  4%: investment =  399.8
r =  7%: investment =  324.1
r = 10%: investment =  240.0
fitted line: I = 511.0 - 27.3 r`,
            explain: [
              "400 projects get random IRRs between 0% and 20% and random costs (seeded, so the run is the same every time). `size[irr > r].sum()` adds the cost of every project worth doing at rate r.",
              "Investment falls from about 487 at 1% to 240 at 10%. Each point of interest knocks out the projects with IRRs in that band.",
              "`np.polyfit(rates, I, 1)` fits a straight line by least squares (see Linear regression, and la-least-squares in Matrix algebra). The fitted line, I ≈ 511 − 27.3r, is close to the schedule I = 500 − 25r used in the rest of this unit.",
            ],
          },
          { t: 'box', kind: 'model', title: "The IS curve", text: [
            "Goods-market equilibrium with interest-sensitive investment: `Y = C(Y − T) + I(r) + G`.",
            "With C = a + b(Y − T) and I = I₀ − d r: `Y = (A − d r) ÷ (1 − b)`, where A = a − bT + I₀ + G.",
            "Equivalently `r = (A − (1 − b)Y) ÷ d`. Each point (Y, r) on this line is a combination at which planned spending equals output."
          ] },
          { t: 'example', title: "Deriving an IS curve",
            question: "C = 100 + 0.75(Y − T), T = 400, G = 450 and I = 500 − 25r, with r in per cent and money in £bn. Find the IS curve and the equilibrium output, consumption and investment at r = 5%.",
            steps: [
              "Autonomous spending A = 100 − 0.75 × 400 + 500 + 450 = 750.",
              "Y = (750 − 25r) ÷ 0.25, so the IS curve is Y = 3000 − 100r, or r = 30 − 0.01Y.",
              "At r = 5%: Y = 2500, I = 500 − 125 = 375 and C = 100 + 0.75 × 2100 = 1675.",
              "Check: C + I + G = 1675 + 375 + 450 = 2500 ✓.",
            ],
            answer: "IS: Y = 3000 − 100r. At r = 5%, Y = 2500 with C = 1675 and I = 375." },
          { t: 'chart', chart: {
            title: "Keynesian crosses at three interest rates",
            xlabel: "output Y (£bn)",
            ylabel: "planned expenditure (£bn)",
            series: [
              { kind: 'line', x: [2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000], y: [2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000], label: "Y = PE (45° line)", dashed: true },
              { kind: 'line', x: [2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000], y: [2200, 2275, 2350, 2425, 2500, 2575, 2650, 2725, 2800, 2875, 2950], label: "PE at r = 2%" },
              { kind: 'line', x: [2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000], y: [2125, 2200, 2275, 2350, 2425, 2500, 2575, 2650, 2725, 2800, 2875], label: "PE at r = 5%" },
              { kind: 'line', x: [2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000], y: [2050, 2125, 2200, 2275, 2350, 2425, 2500, 2575, 2650, 2725, 2800], label: "PE at r = 8%" },
            ],
            marks: [{ x: 2800, y: 2800, label: "r = 2%" }, { x: 2500, y: 2500, label: "r = 5%" }, { x: 2200, y: 2200, label: "r = 8%" }],
          } },
          { t: 'p', text: "The two charts derive the IS curve. In the first, each interest rate gives its own Keynesian cross: a higher r cuts investment by 25 per point, which lowers the PE line, and the multiplier of 4 turns that into 100 less output. The three equilibria, (2800, 2%), (2500, 5%) and (2200, 8%), are then plotted with r on the vertical axis in the second chart. Joining all such points gives the downward-sloping IS curve." },
          { t: 'chart', chart: {
            title: "The IS curve",
            xlabel: "output Y (£bn)",
            ylabel: "interest rate r (%)",
            series: [
              { kind: 'line', x: [2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 3100, 3200], y: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, -1, -2], label: "IS: Y = 3000 − 100r" },
              { kind: 'line', x: [2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 3100, 3200], y: [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0], label: "IS′ after G rises by 50", dashed: true },
            ],
            marks: [{ x: 2800, y: 2, label: "r = 2%" }, { x: 2500, y: 5, label: "r = 5%" }, { x: 2200, y: 8, label: "r = 8%" }, { x: 2700, y: 5, label: "G up" }],
          } },
          {
            t: 'code',
            title: "Derive the IS curve and shift it",
            code: `import numpy as np
from bedrock import plot, show

a, b, T, G = 100, 0.75, 400, 450
I0, d = 500, 25

def output(r, G=G):
    """Solve the Keynesian cross when the interest rate is r."""
    A = a - b * T + I0 - d * r + G
    return A / (1 - b)

for r in (2, 5, 8):
    Y = output(r)
    I = I0 - d * r
    print(f'r = {r}%: I = {I}, Y = {Y:.1f}')

r = np.linspace(0, 12, 25)
plot(output(r), r, label='IS (G = 450)')
plot(output(r, G=500), r, label='IS after G = 500')
show(title='The IS curve and a fiscal shift', xlabel='output Y (£bn)',
     ylabel='interest rate r (%)')
print(f'shift at r = 5%: {output(5, G=500) - output(5):.1f}')`,
            output: `r = 2%: I = 450, Y = 2800.0
r = 5%: I = 375, Y = 2500.0
r = 8%: I = 300, Y = 2200.0
shift at r = 5%: 200.0`,
            explain: [
              "`output(r)` solves the Keynesian cross with investment I₀ − d r. Calling it with a numpy array of rates solves 25 crosses at once.",
              "Plotting `output(r)` on the horizontal axis against r gives the IS curve. Raising G to 500 moves every point right by 50 × 4 = 200.",
              "The printed shift at r = 5% is 200.0: the Keynesian cross multiplier times ΔG, because r is held fixed along that horizontal line.",
            ],
          },
          { t: 'box', kind: 'rule', title: "Slope and shifts of the IS curve", text: [
            "Slope: `dr/dY = −(1 − b) ÷ d`, or `−(1 − b(1 − t)) ÷ d` with a tax rate t. The curve is flatter when investment is more sensitive to r (large d) or the multiplier is larger (small leakages).",
            "Horizontal shift: a change ΔA in autonomous spending moves the curve by `ΔA ÷ (1 − b)` at every r.",
            "Vertical shift: at a given Y it moves by `ΔA ÷ d`, the rise in r needed to cut investment by ΔA.",
            "ΔA comes from G (ΔA = ΔG), taxes (ΔA = −bΔT), autonomous consumption, or business confidence (I₀)."
          ] },
          { t: 'p', text: "Calculus gives the slope without solving for r. Write the IS curve as F(Y, r) = Y − C(Y − T) − I(r) − G = 0. By the implicit function theorem (calc-gradient-chain), `dr/dY = −F_Y ÷ F_r = −(1 − C′) ÷ (−I′(r)) = (1 − C′) ÷ I′(r)`. Since 0 < C′ < 1 and I′ < 0, the slope is negative for any smooth consumption and investment functions, not just straight lines; with C′ = b and I′ = −d it is −(1 − b) ÷ d. The full method, with Partial derivatives and the Jacobian, comes in econ-3 (comparative statics)." },
          { t: 'example', title: "Shifting the IS curve",
            question: "In the economy above (b = 0.75, d = 25), find the new IS curve if (i) G rises by 50, (ii) instead T rises by 40. Give the horizontal and vertical shifts.",
            steps: [
              "(i) ΔA = 50. Horizontal shift 50 ÷ 0.25 = 200, so IS′ is Y = 3200 − 100r; vertical shift 50 ÷ 25 = 2 points, r = 32 − 0.01Y.",
              "At r = 5% output rises from 2500 to 2700, the point marked G up in the chart.",
              "(ii) ΔA = −0.75 × 40 = −30. Horizontal shift −30 ÷ 0.25 = −120, so Y = 2880 − 100r; vertical shift −30 ÷ 25 = −1.2 points.",
              "Check (ii) at r = 5%: A = 720, so Y = (720 − 125) ÷ 0.25 = 2380 = 2500 − 120 ✓.",
            ],
            answer: "(i) Y = 3200 − 100r, 200 right or 2 points up; (ii) Y = 2880 − 100r, 120 left or 1.2 points down." },
          { t: 'check', q: "The economy is at Y = 2600 and r = 5%. Is the goods market in equilibrium? If not, which way will output move?",
            a: "At r = 5% the IS curve gives Y = 2500, so the point lies to the right of IS. Planned spending is 625 + 0.75 × 2600 = 2575 < 2600: excess supply of goods of 25, stocks pile up and output falls towards the curve." },
          { t: 'p', text: "The IS curve is one equation in two unknowns. It says which output goes with which interest rate if the goods market is to clear, but not which point the economy is at. It is also not a demand curve in the econ-1 sense: r is not the price of output, but the price of borrowing. To pin down Y and r together we need a second relation, from the market where the interest rate itself is set: the market for money. That is the LM curve, in the next lesson." },
        ],
        practice: [
          { q: "A project costs £5m now and returns £2m a year for 3 years. Find its NPV at 6% and at 10%, and estimate its IRR.",
            a: "At 6%: the discount factors add to 1 ÷ 1.06 + 1 ÷ 1.06² + 1 ÷ 1.06³ ≈ 2.6730, so NPV ≈ −5 + 5.346 = +0.346. At 10%: 2.4869, so NPV ≈ −5 + 4.974 = −0.026. The IRR lies just below 10% (about 9.7%), so the project goes ahead at any rate below that." },
          { q: "C = 60 + 0.8(1 − 0.25)Y, I = 300 − 20r and G = 340. Derive the IS curve and its slope dr/dY.",
            a: "Slope of the consumption line in Y: 0.8 × 0.75 = 0.6. Y = 60 + 0.6Y + 300 − 20r + 340, so 0.4Y = 700 − 20r and Y = 1750 − 50r. Rearranged, r = 35 − 0.02Y, so dr/dY = −0.4 ÷ 20 = −0.02: an extra £100bn of output needs r to be 2 points lower." },
          { q: "With b = 0.75 and d = 25 (lump-sum taxes), G rises by 40. How far does the IS curve move horizontally and vertically? Explain the vertical shift in words.",
            a: "Horizontally by 40 ÷ 0.25 = 160; vertically by 40 ÷ 25 = 1.6 points. At the old output, the goods market would clear only if investment fell by 40 to make room for the extra G, which needs r to be 40 ÷ 25 = 1.6 points higher." },
        ],
        exercises: [
          {
            task: "A project costs £8m and returns £2.5m a year for 4 years. Complete `npv`, then find the IRR by bisection on [0, 0.2] with 40 halvings. Print `NPV at 4% = 1.234`, `NPV at 9% = 1.234` (3 decimal places) and `IRR = 12.34%` (2 decimal places).",
            starter: `def npv(r, cost=8.0, R=2.5, years=4):
    return 0.0        # change this

print(f'NPV at 4% = {npv(0.04):.3f}')
print(f'NPV at 9% = {npv(0.09):.3f}')
lo, hi = 0.0, 0.2
# bisection for the IRR here
print(f'IRR = {100 * lo:.2f}%')`,
            hint: "NPV is `-cost + sum(R / (1 + r)**t for t in range(1, years + 1))`. In the bisection, if NPV at the midpoint is positive, the root lies above it, so move `lo` up.",
            solution: `def npv(r, cost=8.0, R=2.5, years=4):
    return -cost + sum(R / (1 + r)**t for t in range(1, years + 1))

print(f'NPV at 4% = {npv(0.04):.3f}')
print(f'NPV at 9% = {npv(0.09):.3f}')
lo, hi = 0.0, 0.2
for step in range(40):
    mid = (lo + hi) / 2
    if npv(mid) > 0:
        lo = mid
    else:
        hi = mid
print(f'IRR = {100 * lo:.2f}%')`,
            output: `NPV at 4% = 1.075
NPV at 9% = 0.099
IRR = 9.56%`,
          },
          {
            task: "With C = 100 + 0.75(Y − T), T = 400, G = 500 and I = 500 − 20r, complete `output(r)` so it returns the output on the IS curve, and print `r = 2%: Y = 1234.5` for r = 2, 4, 6 and 8.",
            starter: `a, b, T, G = 100, 0.75, 400, 500
I0, d = 500, 20

def output(r):
    return 0.0        # change this: equilibrium Y at interest rate r

for r in (2, 4, 6, 8):
    print(f'r = {r}%: Y = {output(r):.1f}')`,
            hint: "Autonomous spending at rate r is a − bT + I₀ − d r + G; divide by 1 − b.",
            solution: `a, b, T, G = 100, 0.75, 400, 500
I0, d = 500, 20

def output(r):
    return (a - b * T + I0 - d * r + G) / (1 - b)

for r in (2, 4, 6, 8):
    print(f'r = {r}%: Y = {output(r):.1f}')`,
            output: `r = 2%: Y = 3040.0
r = 4%: Y = 2880.0
r = 6%: Y = 2720.0
r = 8%: Y = 2560.0`,
          },
          {
            task: "With a tax rate, the IS curve has slope −(1 − b(1 − t)) ÷ d. For b = 0.8, t = 0.25 and d = 20, compute the slope and the horizontal and vertical shifts caused by a rise of 30 in G, and print `slope = -0.1234, horizontal shift = 12.3, vertical shift = 1.23`.",
            starter: `b, t, d = 0.8, 0.25, 20
dG = 30

slope = 0.0       # dr/dY along the IS curve
across = 0.0      # horizontal shift: change in Y at a given r
up = 0.0          # vertical shift: change in r at a given Y
print(f'slope = {slope:.4f}, horizontal shift = {across:.1f}, '
      f'vertical shift = {up:.2f}')`,
            hint: "The leakage rate is 1 − b(1 − t). The horizontal shift is ΔG divided by it, and the vertical shift is ΔG ÷ d.",
            solution: `b, t, d = 0.8, 0.25, 20
dG = 30

leak = 1 - b * (1 - t)
slope = -leak / d
across = dG / leak
up = dG / d
print(f'slope = {slope:.4f}, horizontal shift = {across:.1f}, '
      f'vertical shift = {up:.2f}')`,
            output: `slope = -0.0200, horizontal shift = 75.0, vertical shift = 1.50`,
          },
        ],
      },
      {
        id: 'econ-lm-curve',
        title: "Money, interest and the LM curve",
        summary: "Explain why people hold money and why that demand falls as interest rates rise, derive money demand from an optimising model, and build the LM curve of money-market equilibria with its slope and shifts.",
        blocks: [
          { t: 'p', text: "The IS curve links output and the interest rate, but one equation cannot fix two unknowns. The second equation comes from the market in which the interest rate is set, the market for **money**. Money is whatever is generally accepted in payment. It serves as a **medium of exchange** (you pay with it), a **unit of account** (prices are quoted in it) and a **store of value** (it keeps its worth from today to next week). In the UK, notes and coins are a small part of the money supply; most money is bank deposits, the balances in current and savings accounts. The Bank of England’s Monetary Policy Committee sets **Bank Rate**, the interest rate that anchors the others." },
          { t: 'p', text: "The model simplifies wealth to two assets. **Money** pays no interest but can be spent at once. **Bonds** pay interest but must be sold before the money can be spent. Holding money therefore has a cost: the interest you give up. The interest rate is the **opportunity cost of holding money**, and that is why money demand depends on it." },
          { t: 'box', kind: 'definition', title: "Bond prices and yields", text: [
            "A bond promises fixed payments (coupons) and often a final repayment. Its price is the present value of those payments at the market interest rate, or **yield**, i.",
            "A **perpetuity** paying c a year for ever has price `P = c ÷ i`.",
            "Proof: P = c ÷ (1 + i) + c ÷ (1 + i)² + …, a geometric series with first term c ÷ (1 + i) and ratio 1 ÷ (1 + i), so P = [c ÷ (1 + i)] ÷ [1 − 1 ÷ (1 + i)] = c ÷ i.",
            "Bond prices and yields move in **opposite directions**: when interest rates rise, existing bonds fall in price."
          ] },
          { t: 'example', title: "A perpetuity when rates move",
            question: "A perpetuity pays £5 a year for ever. Find its price at yields of 5%, 4% and 6.25%. What happens to someone who buys at 5% just before yields rise to 6.25%?",
            steps: [
              "At 5%: P = 5 ÷ 0.05 = £100.",
              "At 4%: P = 5 ÷ 0.04 = £125. At 6.25%: P = 5 ÷ 0.0625 = £80.",
              "The buyer at £100 sees the price fall to £80, a 20% loss, which wipes out four years of coupons.",
              "So if you expect rates to rise you would rather hold money now and buy bonds later: Keynes’s **speculative motive** for holding money.",
            ],
            answer: "£100, £125 and £80; the buyer loses 20% of the bond’s value when yields rise." },
          {
            t: 'code',
            title: "Bond prices fall when yields rise",
            code: `def perpetuity(c, i):
    """Price of a bond paying c a year for ever, at yield i."""
    return c / i

def bond(c, i, years, face=100):
    """Coupon c a year for some years, then the face value back."""
    coupons = sum(c / (1 + i)**t for t in range(1, years + 1))
    return coupons + face / (1 + i)**years

for pct in (4, 5, 6):
    i = pct / 100
    print(f'yield {pct}%: perpetuity {perpetuity(5, i):7.2f}, '
          f'10-year bond {bond(5, i, 10):7.2f}')

drop = 100 * (perpetuity(5, 0.06) / perpetuity(5, 0.05) - 1)
print(f'yield 5% -> 6%: perpetuity price changes by {drop:.1f}%')`,
            output: `yield 4%: perpetuity  125.00, 10-year bond  108.11
yield 5%: perpetuity  100.00, 10-year bond  100.00
yield 6%: perpetuity   83.33, 10-year bond   92.64
yield 5% -> 6%: perpetuity price changes by -16.7%`,
            explain: [
              "`perpetuity` is c ÷ i. `bond` discounts each coupon and the final £100 repayment, the same present-value sum as the NPV of the last lesson.",
              "At a 5% yield a 5% coupon bond is worth exactly its face value, 100 (printed as 100.00). Above or below that yield, both prices move the opposite way to the yield.",
              "The perpetuity moves more than the 10-year bond (−16.7% against about −7.4% when yields go from 5% to 6%), because more of its payments lie far in the future, where discounting bites hardest.",
            ],
          },
          { t: 'p', text: "Keynes called the demand for money **liquidity preference** and gave three motives. The **transactions** motive: people need money to pay for things between paydays, and more income means more spending to finance, so demand rises with Y. The **precautionary** motive: a buffer for the unexpected, which also grows with income. The **speculative** (or asset) motive: a higher interest rate makes holding money more costly, so people hold less. What matters is the **real** value of money, M ÷ P, what it can buy: if every price doubled, people would need twice as many pounds for the same purchases." },
          { t: 'p', text: "The transactions motive can be made precise with calculus, in a model due to William Baumol and James Tobin. A household spends Y pounds a year, evenly. Its income lands in a savings account paying interest i, and it moves money to a current account, which pays nothing, N times a year. Each transfer has a fixed cost F (a fee, or the time and bother). Each transfer is Y ÷ N, spent steadily down to zero, so the average current-account balance is **M = Y ÷ (2N)**." },
          { t: 'example', title: "How much money should a household hold?",
            question: "Minimise the total yearly cost TC(N) = i × Y ÷ (2N) + F × N over N, and find the money held. Evaluate for Y = £30 000, F = £2 and i = 4%.",
            steps: [
              "The first term is the interest lost on the average balance; the second is the cost of the transfers. More transfers mean less interest lost but more fees.",
              "dTC/dN = −iY ÷ (2N²) + F = 0 gives N² = iY ÷ (2F), so `N* = √(iY ÷ (2F))`. The second derivative iY ÷ N³ > 0, so this is a minimum.",
              "Money held: `M* = Y ÷ (2N*) = √(YF ÷ (2i))`.",
              "Numbers: N* = √(0.04 × 30 000 ÷ 4) = √300 ≈ 17.32 transfers a year, and M* = 30 000 ÷ 34.64 ≈ £866.",
              "At the optimum the two costs are equal: interest lost 0.04 × 866.03 ≈ 34.64 and transfer costs 2 × 17.32 ≈ 34.64.",
            ],
            answer: "N* = √(iY ÷ 2F) ≈ 17.3 transfers a year and M* = √(YF ÷ 2i) ≈ £866: money demand rises with income and falls with the interest rate." },
          { t: 'p', text: "The formula shows both effects at once. Money demand rises with spending, with elasticity ½ (double Y and M* rises by a factor √2), and falls with the interest rate, with elasticity −½. This is exactly the econ-1 idea of cost minimisation, applied to cash. The square-root shape is also why the model is usually linearised for IS-LM, as below." },
          {
            t: 'code',
            title: "The Baumol–Tobin model by brute force and by formula",
            code: `import math

Y, F = 30000.0, 2.0      # yearly spending (£), cost per transfer (£)

def total_cost(N, i):
    interest_lost = i * Y / (2 * N)  # average balance Y/(2N) earns nothing
    return interest_lost + F * N

for i in (0.04, 0.08):
    # search a fine grid of N for the lowest cost
    grid = [n / 100 for n in range(100, 6001)]
    N_best = min(grid, key=lambda N: total_cost(N, i))
    N_star = math.sqrt(i * Y / (2 * F))
    M_star = Y / (2 * N_star)
    print(f'i = {i:.0%}: grid N = {N_best:.2f}, formula N* = {N_star:.2f}, '
          f'money held M* = {M_star:.1f}')
    print(f'    interest lost {i * M_star:.2f} = transfer costs '
          f'{F * N_star:.2f}')`,
            output: `i = 4%: grid N = 17.32, formula N* = 17.32, money held M* = 866.0
    interest lost 34.64 = transfer costs 34.64
i = 8%: grid N = 24.49, formula N* = 24.49, money held M* = 612.4
    interest lost 48.99 = transfer costs 48.99`,
            explain: [
              "`total_cost` is TC(N). The grid search tries N = 1.00, 1.01, …, 60.00 and keeps the cheapest; it lands on the formula’s N* to two decimals.",
              "Doubling i from 4% to 8% raises N* by a factor √2 and cuts money held from 866.0 to 612.4, also by a factor √2: the elasticity of −½.",
              "The equal costs at the optimum are no accident: at N*, F × N* = iY ÷ (2N*), which is just the first-order condition multiplied by N*.",
            ],
          },
          { t: 'box', kind: 'model', title: "The money market", text: [
            "Real money demand: `L(Y, r) = kY − h r`, with k > 0 (transactions) and h > 0 (interest sensitivity).",
            "Real money supply: M ÷ P, where the central bank sets M and the price level P is fixed in the short run.",
            "Equilibrium: `M ÷ P = kY − h r`. For a given Y this fixes the interest rate."
          ] },
          { t: 'p', text: "How does the interest rate get there? Suppose r is above its equilibrium value. Then people want to hold less money than there is, so they try to swap money for bonds. The extra demand for bonds pushes bond prices up, which, as the perpetuity showed, means yields fall. The rate keeps falling until people are content to hold the money that exists. Below equilibrium the same story runs in reverse. Financial markets adjust in minutes, so we treat the money market as always in equilibrium." },
          { t: 'chart', chart: {
            title: "The money market",
            xlabel: "real money balances (£bn)",
            ylabel: "interest rate r (%)",
            series: [
              { kind: 'line', x: [800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200, 1250, 1300], y: [8, 7, 6, 5, 4, 3, 2, 1, 0, -1, -2], label: "demand at Y = 2400" },
              { kind: 'line', x: [800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200, 1250, 1300], y: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0, -1], label: "demand at Y = 2500" },
              { kind: 'line', x: [800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200, 1250, 1300], y: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0], label: "demand at Y = 2600" },
              { kind: 'line', x: [1000, 1000], y: [0, 10], label: "supply M/P = 1000", dashed: true },
            ],
            marks: [{ x: 1000, y: 4, label: "Y = 2400" }, { x: 1000, y: 5, label: "Y = 2500" }, { x: 1000, y: 6, label: "Y = 2600" }],
          } },
          { t: 'p', text: "The chart uses k = 0.5, h = 50 and M ÷ P = 1000. Money demand slopes down: a higher interest rate means less money held. Supply is vertical, because the central bank fixes it. When income rises from 2400 to 2600, people need more money for transactions, demand shifts right, and with supply fixed the interest rate must rise from 4% to 6% to persuade them to hold no more money than before. Each income level gives one interest rate. Plotting these pairs (Y, r) gives the **LM curve**: L for liquidity preference, M for money supply." },
          { t: 'example', title: "Deriving an LM curve",
            question: "With k = 0.5, h = 50, M = 1000 and P = 1, find the LM curve, its slope and the interest rate at Y = 2500. How does it move if M rises to 1100?",
            steps: [
              "Equilibrium: 1000 = 0.5Y − 50r, so r = (0.5Y − 1000) ÷ 50 = 0.01Y − 20.",
              "Slope dr/dY = k ÷ h = 0.5 ÷ 50 = 0.01: each extra £100bn of output raises r by 1 point.",
              "At Y = 2500: r = 25 − 20 = 5%. Check: demand 0.5 × 2500 − 50 × 5 = 1000 = supply ✓.",
              "With M = 1100: r = 0.01Y − 22. At every Y the rate is 2 points lower (vertical shift −100 ÷ 50); at every r, output is 200 higher (horizontal shift 100 ÷ 0.5).",
            ],
            answer: "LM: r = 0.01Y − 20, slope 0.01, r = 5% at Y = 2500; with M = 1100 it shifts down to r = 0.01Y − 22." },
          { t: 'chart', chart: {
            title: "The LM curve",
            xlabel: "output Y (£bn)",
            ylabel: "interest rate r (%)",
            series: [
              { kind: 'line', x: [2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000], y: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], label: "LM: M = 1000" },
              { kind: 'line', x: [2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000], y: [-2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8], label: "LM′: M = 1100", dashed: true },
            ],
            marks: [{ x: 2400, y: 4, label: "Y = 2400" }, { x: 2500, y: 5, label: "Y = 2500" }, { x: 2600, y: 6, label: "Y = 2600" }],
          } },
          {
            t: 'code',
            title: "Derive the LM curve and shift it",
            code: `import numpy as np
from bedrock import plot, show

k, h, P = 0.5, 50, 1.0

def lm_rate(Y, M):
    """Interest rate that clears the money market: M/P = kY - h r."""
    return (k * Y - M / P) / h

for Y in (2400, 2500, 2600):
    r = lm_rate(Y, 1000)
    demand = k * Y - h * r
    print(f'Y = {Y}: r = {r:.2f}%, money demand {demand:.1f}')

Y = np.linspace(2000, 3000, 11)
plot(Y, lm_rate(Y, 1000), label='LM, M = 1000')
plot(Y, lm_rate(Y, 1100), label='LM, M = 1100')
show(title='The LM curve', xlabel='output Y (£bn)',
     ylabel='interest rate r (%)')
print(f'shift at Y = 2500: {lm_rate(2500, 1100) - lm_rate(2500, 1000):.2f}')`,
            output: `Y = 2400: r = 4.00%, money demand 1000.0
Y = 2500: r = 5.00%, money demand 1000.0
Y = 2600: r = 6.00%, money demand 1000.0
shift at Y = 2500: -2.00`,
            explain: [
              "`lm_rate` solves M/P = kY − h r for r. The printed check shows money demand equal to 1000 at each point, so each (Y, r) is a money-market equilibrium.",
              "Plotting `lm_rate` across a range of output traces the LM curve. Raising M to 1100 lowers every point by 100 ÷ 50 = 2 points.",
            ],
          },
          { t: 'box', kind: 'rule', title: "Slope and shifts of the LM curve", text: [
            "Slope: `dr/dY = k ÷ h > 0`. LM is steep when money demand is insensitive to the interest rate (small h) and flat when it is very sensitive (large h).",
            "More money: a rise ΔM shifts LM down by `ΔM ÷ (P h)` at every Y (or right by ΔM ÷ (P k) at every r).",
            "A higher price level cuts real balances M ÷ P and shifts LM up, which becomes the key to aggregate demand in econ-3.",
            "A rise in money demand at every Y and r (say, from a scare about other assets) also shifts LM up."
          ] },
          { t: 'p', text: "Two extreme cases frame the debates of the next part. If h = 0, money demand ignores the interest rate and LM is **vertical** at Y = (M ÷ P) ÷ k. This is the **quantity theory** of money: M × V = P × Y, where velocity V = PY ÷ M is the number of times each pound is spent a year, here fixed at 1 ÷ k = 2. At the other extreme, when h is very large, LM is almost flat: people will hold any amount of extra money at the going rate, a **liquidity trap**. Which policies work in each case is the subject of econ-3. In our calibration velocity is 2500 ÷ 1000 = 2.5, above 1 ÷ k = 2 because a 5% interest rate makes people economise on money." },
          { t: 'check', q: "With k = 0.5 and h = 50 (P = 1), the money supply rises by 50. By how much does the LM curve shift down? If prices instead rise by 10% with M = 1000, which way does it move?",
            a: "Down by 50 ÷ 50 = 1 point at every Y. A 10% rise in prices cuts real balances to 1000 ÷ 1.1 ≈ 909.1, the same as a fall of about 90.9 in M, so LM shifts **up** by about 90.9 ÷ 50 ≈ 1.82 points." },
          { t: 'note', text: "Most central banks today, including the Bank of England, set an interest rate and supply whatever money is demanded at that rate, rather than fixing the quantity of money. In IS-LM terms, the LM curve becomes horizontal at the policy rate. The textbook LM curve, with M fixed, is still the clearest way to see how money, output and interest rates interact, and econ-3 compares the two ways of running policy." },
        ],
        practice: [
          { q: "A perpetuity pays £3 a year. Find its price at yields of 3% and 4%, and the percentage change in price.",
            a: "At 3%: 3 ÷ 0.03 = £100. At 4%: 3 ÷ 0.04 = £75. The price falls by 25% when the yield rises by one percentage point." },
          { q: "Real money demand is L = 0.25Y − 20r, M = 500 and P = 1. Find the LM curve and r at Y = 2400. By how much does r change at that output if M rises to 520?",
            a: "500 = 0.25Y − 20r gives r = (0.25Y − 500) ÷ 20 = 0.0125Y − 25. At Y = 2400, r = 30 − 25 = 5%. With M = 520, r = 0.0125Y − 26, so r falls by 1 point, to 4% (ΔM ÷ h = 20 ÷ 20)." },
          { q: "In the Baumol–Tobin model, Y = £24 000, F = £3 and i = 5%. Find N* and M*. What happens to M* if Y doubles?",
            a: "N* = √(0.05 × 24 000 ÷ 6) = √200 ≈ 14.14 transfers a year; M* = 24 000 ÷ (2 × 14.14) ≈ £848.5. Since M* = √(YF ÷ 2i), doubling Y multiplies M* by √2, to about £1200: money demand rises less than in proportion to spending." },
          { q: "Money demand is M ÷ P = 0.4Y (h = 0). Find velocity. If M rises by 10% with prices fixed, what happens to output? And if output is fixed?",
            a: "V = PY ÷ M = 1 ÷ 0.4 = 2.5. With h = 0, M ÷ P = 0.4Y, so with P fixed Y must rise by 10%; with Y fixed, P must rise by 10%. The vertical LM curve is the quantity theory: money changes nominal GDP one for one." },
        ],
        exercises: [
          {
            task: "Money demand is M ÷ P = 0.4Y − 40r with P = 1. Complete `lm_rate(Y, M)` so it returns the interest rate on the LM curve, and print, for Y = 2300, 2500 and 2700, `Y = 2300: r = 1.23%, after M rises: r = 1.23%`, with M = 800 and then M = 880.",
            starter: `k, h, P = 0.4, 40, 1.0

def lm_rate(Y, M):
    return 0.0        # change this

for Y in (2300, 2500, 2700):
    print(f'Y = {Y}: r = {lm_rate(Y, 800):.2f}%, '
          f'after M rises: r = {lm_rate(Y, 880):.2f}%')`,
            hint: "Rearrange M ÷ P = kY − h r to r = (kY − M ÷ P) ÷ h.",
            solution: `k, h, P = 0.4, 40, 1.0

def lm_rate(Y, M):
    return (k * Y - M / P) / h

for Y in (2300, 2500, 2700):
    print(f'Y = {Y}: r = {lm_rate(Y, 800):.2f}%, '
          f'after M rises: r = {lm_rate(Y, 880):.2f}%')`,
            output: `Y = 2300: r = 3.00%, after M rises: r = 1.00%
Y = 2500: r = 5.00%, after M rises: r = 3.00%
Y = 2700: r = 7.00%, after M rises: r = 5.00%`,
          },
          {
            task: "In the Baumol–Tobin model with Y = £30 000 and F = £2, compute N* = √(iY ÷ 2F) and M* = Y ÷ (2N*) for i = 2%, 4% and 8%, and print `i = 2%: N* = 12.34, M* = 1234.5` for each.",
            starter: `import math

Y, F = 30000.0, 2.0

for i in (0.02, 0.04, 0.08):
    N_star = 1.0      # change this
    M_star = 0.0      # change this
    print(f'i = {i:.0%}: N* = {N_star:.2f}, M* = {M_star:.1f}')`,
            hint: "Use `math.sqrt(i * Y / (2 * F))` for N*, then divide Y by twice N*.",
            solution: `import math

Y, F = 30000.0, 2.0

for i in (0.02, 0.04, 0.08):
    N_star = math.sqrt(i * Y / (2 * F))
    M_star = Y / (2 * N_star)
    print(f'i = {i:.0%}: N* = {N_star:.2f}, M* = {M_star:.1f}')`,
            output: `i = 2%: N* = 12.25, M* = 1224.7
i = 4%: N* = 17.32, M* = 866.0
i = 8%: N* = 24.49, M* = 612.4`,
          },
          {
            task: "A 5-year bond pays a £4 coupon at the end of each year and £100 at the end of year 5. Complete `bond(c, i, years)` to return its price, and print `yield 3%: price = 123.45` for yields of 3%, 4% and 5%.",
            starter: `def bond(c, i, years, face=100):
    return 0.0        # change this

for pct in (3, 4, 5):
    print(f'yield {pct}%: price = {bond(4, pct / 100, 5):.2f}')`,
            hint: "Add c ÷ (1 + i)ᵗ for t = 1 to years, then add face ÷ (1 + i)^years.",
            solution: `def bond(c, i, years, face=100):
    coupons = sum(c / (1 + i)**t for t in range(1, years + 1))
    return coupons + face / (1 + i)**years

for pct in (3, 4, 5):
    print(f'yield {pct}%: price = {bond(4, pct / 100, 5):.2f}')`,
            output: `yield 3%: price = 104.58
yield 4%: price = 100.00
yield 5%: price = 95.67`,
          },
        ],
      },
      {
        id: 'econ-is-lm-equilibrium',
        title: "Solving IS-LM: matrices, Cramer’s rule and the diagram",
        summary: "Write IS-LM as a 2 × 2 linear system, solve it with Cramer’s rule and numpy, read the inverse matrix as a table of policy multipliers, and calibrate the model to data.",
        blocks: [
          { t: 'p', text: "You now have two curves. The IS curve lists the pairs (Y, r) at which the goods market clears, and the LM curve lists the pairs at which the money market clears. The economy’s short-run equilibrium is the one pair on both: output and an interest rate such that planned spending equals output **and** people are content to hold the money supply. With money and goods markets both in equilibrium, the bond market must be too, because wealth not held as money is held as bonds (this is Walras’s law). Since both curves are straight lines, finding the equilibrium is a **2 × 2 linear system**, and everything from Matrix algebra applies." },
          { t: 'box', kind: 'model', title: "The linear IS-LM model", text: [
            "IS (goods market): `(1 − b)Y + d r = A`, where A = a − bT + I₀ + G is autonomous spending.",
            "LM (money market): `kY − h r = M ÷ P`.",
            "Unknowns: output Y and the interest rate r. Everything else (b, d, k, h, A, M, P) is a given parameter.",
            "In matrix form `J x = c`, with x = (Y, r), c = (A, M ÷ P) and J the coefficient matrix below."
          ] },
          { t: 'matrix', label: "[J | c] =", rows: [["1 − b", "d", "A"], ["k", "−h", "M ÷ P"]], aug: 2 },
          { t: 'p', text: "Will there always be exactly one solution? The determinant is det J = (1 − b)(−h) − d k = −[(1 − b)h + dk]. Write **D = (1 − b)h + dk**. Every parameter is positive and b < 1, so D > 0 and det J = −D is never zero: the system always has a unique solution. Geometrically, det J = 0 would mean the two lines are parallel. Here IS slopes down (slope −(1 − b) ÷ d) and LM slopes up (slope k ÷ h), so they always cross exactly once." },
          { t: 'box', kind: 'theorem', title: "The IS-LM solution (Cramer’s rule)", text: [
            "Replace the Y column of J by c and divide by det J: `Y* = (hA + d M/P) ÷ D`.",
            "Replace the r column of J by c: `r* = (kA − (1 − b) M/P) ÷ D`.",
            "Here D = (1 − b)h + dk. The two minus signs from det J = −D cancel against minus signs in the numerators."
          ] },
          { t: 'p', text: "Cramer’s rule (la-cramer in Matrix algebra) is slow for big systems, but for two equations in symbols it is ideal, because it gives the answer as a formula in the parameters, and the formula tells you how the answer depends on each one. Let us check the Y* formula once by hand. The Y numerator is det [[A, d], [M/P, −h]] = −hA − d M/P, and dividing by det J = −D gives (hA + d M/P) ÷ D. In the same way the r numerator is det [[1 − b, A], [k, M/P]] = (1 − b)M/P − kA, and dividing by −D gives r*." },
          { t: 'example', title: "Solving the calibrated model",
            question: "Use the IS curve of econ-is-curve (b = 0.75, d = 25, A = 750) and the LM curve of econ-lm-curve (k = 0.5, h = 50, M = 1000, P = 1). Find Y* and r* by Cramer’s rule, and check them.",
            steps: [
              "The system is 0.25Y + 25r = 750 and 0.5Y − 50r = 1000.",
              "D = 0.25 × 50 + 25 × 0.5 = 12.5 + 12.5 = 25, so det J = −25.",
              "Y* = (50 × 750 + 25 × 1000) ÷ 25 = (37 500 + 25 000) ÷ 25 = 2500.",
              "r* = (0.5 × 750 − 0.25 × 1000) ÷ 25 = (375 − 250) ÷ 25 = 5.",
              "Check: IS gives 3000 − 100 × 5 = 2500 ✓, and money demand 0.5 × 2500 − 50 × 5 = 1000 = M ✓. Then I = 500 − 125 = 375 and C = 1675.",
            ],
            answer: "Y* = £2500bn and r* = 5%." },
          {
            t: 'code',
            title: "Cramer’s rule from scratch, then numpy",
            code: `import numpy as np

b, d, k, h, P = 0.75, 25, 0.5, 50, 1.0
A, M = 750.0, 1000.0             # autonomous spending, money supply

J = np.array([[1 - b, d],        # IS: (1 - b)Y + d r = A
              [k, -h]])          # LM: kY - h r = M/P
rhs = np.array([A, M / P])

def det2(m):
    return m[0, 0] * m[1, 1] - m[0, 1] * m[1, 0]

D = det2(J)
print(f'det J = {D:.2f}')
if abs(D) > 1e-12:
    JY, Jr = J.copy(), J.copy()
    JY[:, 0] = rhs               # replace the Y column by rhs
    Jr[:, 1] = rhs               # replace the r column by rhs
    print(f'Cramer: Y* = {det2(JY) / D:.1f}, r* = {det2(Jr) / D:.2f}')
    Y, r = np.linalg.solve(J, rhs)
    print(f'numpy:  Y* = {Y:.1f}, r* = {r:.2f}')
    print(f'check: IS gives {(1 - b) * Y + d * r:.1f}, '
          f'LM gives {k * Y - h * r:.1f}')`,
            output: `det J = -25.00
Cramer: Y* = 2500.0, r* = 5.00
numpy:  Y* = 2500.0, r* = 5.00
check: IS gives 750.0, LM gives 1000.0`,
            explain: [
              "`det2` is the 2 × 2 determinant ad − bc. Copying J and overwriting one column with the right-hand side builds the two Cramer matrices.",
              "Testing the determinant before solving is a good habit: in-browser numpy returns nan for a singular matrix instead of raising an error.",
              "Both methods give Y* = 2500 and r* = 5, and putting them back into both equations reproduces A = 750 and M/P = 1000.",
            ],
          },
          { t: 'p', text: "Now ask what policy does. Because the model is linear, x = J⁻¹c, so any change Δc in the right-hand side changes the solution by **Δx = J⁻¹Δc**. The inverse matrix is a ready-made table of **multipliers**: its first column says how Y and r respond to autonomous spending, and its second column how they respond to real money balances. For a 2 × 2 matrix, J⁻¹ = (1 ÷ det J) × [[−h, −d], [−k, 1 − b]], which with det J = −D gives the matrix below." },
          { t: 'matrix', label: "J⁻¹ =", rows: [["h ÷ D", "d ÷ D"], ["k ÷ D", "−(1 − b) ÷ D"]] },
          { t: 'matrix', label: "J⁻¹ (calibrated) =", rows: [["2", "1"], ["0.02", "−0.01"]] },
          { t: 'box', kind: 'theorem', title: "IS-LM multipliers", text: [
            "Fiscal: `dY*/dG = h ÷ D = 1 ÷ [(1 − b) + dk ÷ h]` and `dr*/dG = k ÷ D > 0`.",
            "Monetary: `dY*/dM = d ÷ (P D)` and `dr*/dM = −(1 − b) ÷ (P D) < 0`.",
            "Since dk ÷ h > 0, the fiscal multiplier is **smaller** than the Keynesian cross multiplier 1 ÷ (1 − b): this is **crowding out**."
          ] },
          { t: 'example', title: "Fiscal expansion and crowding out",
            question: "In the calibrated model, G rises by 50. Find the changes in Y and r, and explain the gap between this and the Keynesian cross multiplier of 4.",
            steps: [
              "From the first column of J⁻¹: ΔY = 2 × 50 = 100 and Δr = 0.02 × 50 = 1 point, so the new equilibrium is (2600, 6%).",
              "In the Keynesian cross, with r fixed, output would rise by 4 × 50 = 200, to the point (2700, 5%) on the new IS curve.",
              "Higher output raises money demand by 0.5 × 100 = 50. With M fixed, r must rise until money demand is back to 1000: 50 ÷ 50 = 1 point.",
              "The higher rate cuts investment by d × Δr = 25 × 1 = 25, and the multiplier of 4 turns that into 100 less output: 200 − 100 = 100 ✓.",
            ],
            answer: "ΔY = 100 and Δr = +1: half of the cross’s 200 is crowded out by the fall of 25 in investment." },
          { t: 'chart', chart: {
            title: "IS-LM: a fiscal expansion",
            xlabel: "output Y (£bn)",
            ylabel: "interest rate r (%)",
            series: [
              { kind: 'line', x: [2200, 2250, 2300, 2350, 2400, 2450, 2500, 2550, 2600, 2650, 2700, 2750, 2800, 2850, 2900], y: [8, 7.5, 7, 6.5, 6, 5.5, 5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1], label: "IS" },
              { kind: 'line', x: [2200, 2250, 2300, 2350, 2400, 2450, 2500, 2550, 2600, 2650, 2700, 2750, 2800, 2850, 2900], y: [10, 9.5, 9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5, 4.5, 4, 3.5, 3], label: "IS′ (G up 50)", dashed: true },
              { kind: 'line', x: [2200, 2250, 2300, 2350, 2400, 2450, 2500, 2550, 2600, 2650, 2700, 2750, 2800, 2850, 2900], y: [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9], label: "LM" },
            ],
            marks: [{ x: 2500, y: 5, label: "E" }, { x: 2600, y: 6, label: "E′" }, { x: 2700, y: 5, label: "no crowding out" }],
          } },
          { t: 'p', text: "In the diagram the fiscal expansion moves IS right by 200, but the economy does not travel all the way along the horizontal line to the point with no crowding out. It slides up the LM curve to E′, where the higher interest rate has squeezed out part of the extra demand. The steeper LM is (small h), the larger that rise in r and the more crowding out." },
          {
            t: 'code',
            title: "The multiplier matrix and five policies",
            code: `import numpy as np

b, d, k, h, P = 0.75, 25, 0.5, 50, 1.0
J = np.array([[1 - b, d], [k, -h]])
if abs(np.linalg.det(J)) > 1e-12:
    K = np.linalg.inv(J)          # the multiplier matrix
    print('dY/dA = {:.2f}, dY/dm = {:.2f}'.format(*K[0]))
    print('dr/dA = {:.2f}, dr/dm = {:.2f}'.format(*K[1]))

    shocks = {'G up 50': (50, 0), 'M up 50': (0, 50),
              'T down 50': (b * 50, 0), 'I0 down 40': (-40, 0),
              'G up 50, M up 100': (50, 100)}
    for name, (dA, dM) in shocks.items():
        dY, dr = K @ np.array([dA, dM / P])
        dI = -d * dr
        print(f'{name:18s} dY = {dY:+7.1f}, dr = {round(dr, 6) + 0.0:+.2f}'
              f', dI from r = {round(dI, 6) + 0.0:+.2f}')`,
            output: `dY/dA = 2.00, dY/dm = 1.00
dr/dA = 0.02, dr/dm = -0.01
G up 50            dY =  +100.0, dr = +1.00, dI from r = -25.00
M up 50            dY =   +50.0, dr = -0.50, dI from r = +12.50
T down 50          dY =   +75.0, dr = +0.75, dI from r = -18.75
I0 down 40         dY =   -80.0, dr = -0.80, dI from r = +20.00
G up 50, M up 100  dY =  +200.0, dr = +0.00, dI from r = +0.00`,
            explain: [
              "`np.linalg.inv(J)` gives the multiplier matrix [[2, 1], [0.02, −0.01]]. Each policy becomes a change (ΔA, ΔM ÷ P), and `K @ ...` gives (ΔY, Δr).",
              "A tax cut of 50 raises A by only b × 50 = 37.5, so it raises Y by 75, less than the same rise in G. A fall of 40 in business confidence (I₀) cuts Y by 80 and, as money demand falls, lowers r by 0.8.",
              "The last line is a **policy mix**: G up 50 with M up 100 leaves r unchanged, so nothing is crowded out and Y rises by the full 200. The `round(..., 6) + 0.0` stops a tiny rounding error printing as −0.00.",
            ],
          },
          { t: 'p', text: "Monetary policy works through the interest rate. More money means that at the old rate people hold more money than they want, so they buy bonds, bond prices rise and the interest rate falls. The lower rate makes more investment projects worth doing, and the multiplier spreads the extra investment through the economy. In the calibration, ΔM = 50 shifts LM down by 1 point; the equilibrium moves along IS to (2550, 4.5%): r falls by 0.5, investment rises by 25 × 0.5 = 12.5, and output by 4 × 12.5 = 50." },
          { t: 'check', q: "What happens to the fiscal multiplier h ÷ D if money demand does not respond to the interest rate (h = 0)? And to the monetary multiplier if investment does not respond to it (d = 0)?",
            a: "If h = 0, then h ÷ D = 0: LM is vertical, the rise in r crowds out investment one for one, and fiscal policy cannot change output at all. If d = 0, then d ÷ (PD) = 0: IS is vertical, a lower interest rate does not raise investment, and monetary policy cannot change output (an **investment trap**, studied in econ-3)." },
          { t: 'p', text: "A model is only useful once its numbers fit an economy. **Calibration** chooses parameters so that the model reproduces observed data. Slopes such as b, d, k and h usually come from statistical estimates (econ-6 shows how). Levels such as a, I₀ and M are then chosen so that the model’s equilibrium is exactly the observed one. This turns the usual problem round: instead of solving for Y and r given the parameters, we solve for parameters given Y and r." },
          { t: 'example', title: "A worked calibration",
            question: "Observed data (illustrative): Y = 2500, r = 5%, C = 1675, I = 375, G = 450, T = 400, P = 1. Estimated slopes: b = 0.75, d = 25, k = 0.5, h = 50. Find a, I₀ and M so that the model fits the data exactly.",
            steps: [
              "Consumption: 1675 = a + 0.75 × (2500 − 400), so a = 1675 − 1575 = 100.",
              "Investment: 375 = I₀ − 25 × 5, so I₀ = 500.",
              "Money: M = P(kY − h r) = 0.5 × 2500 − 50 × 5 = 1000.",
              "Check the goods market: C + I + G = 1675 + 375 + 450 = 2500 = Y ✓. The data must satisfy the identity, or no choice of parameters can fit it.",
            ],
            answer: "a = 100, I₀ = 500, M = 1000: exactly the model used in this unit." },
          {
            t: 'code',
            title: "Calibrate, then run scenarios",
            code: `import numpy as np

# Targets (illustrative): the economy as observed this year
Y, r, C, I, G, T = 2500.0, 5.0, 1675.0, 375.0, 450.0, 400.0
b, d, k, h, P = 0.75, 25.0, 0.5, 50.0, 1.0   # from (illustrative) estimates

a = C - b * (Y - T)          # consumption function passes through data
I0 = I + d * r               # investment function passes through data
M = P * (k * Y - h * r)      # money market clears at the data
print(f'a = {a:.1f}, I0 = {I0:.1f}, M = {M:.1f}')

J = np.array([[1 - b, d], [k, -h]])
if abs(np.linalg.det(J)) > 1e-12:
    def run(G=G, T=T, M=M, I0=I0):
        A = a - b * T + I0 + G
        return np.linalg.solve(J, np.array([A, M / P]))
    Yb, rb = run()
    print(f'baseline: Y = {Yb:.1f}, r = {rb:.2f}')
    for name, kw in [('G + 50', {'G': G + 50}), ('T - 50', {'T': T - 50}),
                     ('M + 50', {'M': M + 50}), ('I0 - 40', {'I0': I0 - 40})]:
        Ys, rs = run(**kw)
        print(f'{name:8s}: Y = {Ys:.1f} ({Ys - Yb:+.1f}), '
              f'r = {rs:.2f} ({rs - rb:+.2f})')`,
            output: `a = 100.0, I0 = 500.0, M = 1000.0
baseline: Y = 2500.0, r = 5.00
G + 50  : Y = 2600.0 (+100.0), r = 6.00 (+1.00)
T - 50  : Y = 2575.0 (+75.0), r = 5.75 (+0.75)
M + 50  : Y = 2550.0 (+50.0), r = 4.50 (-0.50)
I0 - 40 : Y = 2420.0 (-80.0), r = 4.20 (-0.80)`,
            explain: [
              "Each level parameter is found by making one behavioural equation pass through the data point: three equations, three unknowns, each with a single unknown.",
              "`run` rebuilds A from the parameters and solves the system, so any parameter can be changed by name. The baseline reproduces Y = 2500 and r = 5% exactly, which is the test that the calibration worked.",
              "The scenarios repeat the multiplier results, but now as levels: a tax cut of 50 gives Y = 2575 and r = 5.75%.",
            ],
          },
          {
            t: 'code',
            title: "Draw the diagram from the model",
            code: `import numpy as np
from bedrock import plot, scatter, show

b, d, k, h, P = 0.75, 25, 0.5, 50, 1.0

def solve(A, M):
    J = np.array([[1 - b, d], [k, -h]])
    return np.linalg.solve(J, np.array([A, M / P]))

Y = np.linspace(2200, 2900, 15)
plot(Y, (750 - (1 - b) * Y) / d, label='IS')
plot(Y, (800 - (1 - b) * Y) / d, label='IS after G up 50')
plot(Y, (k * Y - 1000 / P) / h, label='LM')
for A in (750, 800):
    Ye, re = solve(A, 1000)
    scatter([Ye], [re], label=f'equilibrium, A = {A}')
    print(f'A = {A}: Y* = {Ye:.1f}, r* = {re:.2f}')
show(title='IS-LM: a fiscal expansion', xlabel='output Y (£bn)',
     ylabel='interest rate r (%)')`,
            output: `A = 750: Y* = 2500.0, r* = 5.00
A = 800: Y* = 2600.0, r* = 6.00`,
            explain: [
              "Each curve is plotted from its equation solved for r: IS as (A − (1 − b)Y) ÷ d and LM as (kY − M/P) ÷ h.",
              "`solve` finds each equilibrium with numpy, and `scatter` marks it, so the picture and the algebra are guaranteed to agree.",
            ],
          },
          { t: 'p', text: "Off the curves the markets are out of balance. To the right of IS there is an excess supply of goods, so output falls; to the left, output rises. Below LM people want more money than exists, so they sell bonds and r rises; above it, r falls. These pressures push the economy towards the intersection, and econ-4 turns them into differential equations and checks their stability with eigenvalues. The same 2 × 2 system is the starting point for the rest of the class: econ-3 uses it for fiscal and monetary policy, solves the non-linear version with the Jacobian, and frees the price level to derive aggregate demand." },
        ],
        practice: [
          { q: "Solve 0.2Y + 20r = 500 (IS) and 0.4Y − 40r = 600 (LM) by Cramer’s rule.",
            a: "det J = 0.2 × (−40) − 20 × 0.4 = −8 − 8 = −16. Y* = det [[500, 20], [600, −40]] ÷ (−16) = (−20 000 − 12 000) ÷ (−16) = 2000. r* = det [[0.2, 500], [0.4, 600]] ÷ (−16) = (120 − 200) ÷ (−16) = 5. Check: 0.2 × 2000 + 20 × 5 = 500 ✓ and 0.4 × 2000 − 40 × 5 = 600 ✓." },
          { q: "For the model in problem 1 (b = 0.8, d = 20, k = 0.4, h = 40, P = 1), find the four multipliers and compare the fiscal one with the Keynesian cross.",
            a: "D = 0.2 × 40 + 20 × 0.4 = 16. dY/dG = 40 ÷ 16 = 2.5 and dr/dG = 0.4 ÷ 16 = 0.025; dY/dM = 20 ÷ 16 = 1.25 and dr/dM = −0.2 ÷ 16 = −0.0125. The cross multiplier is 1 ÷ 0.2 = 5, so crowding out halves the fiscal effect." },
          { q: "Show that as h → ∞ the fiscal multiplier tends to the Keynesian cross multiplier and the monetary multiplier tends to zero. What does the LM curve look like then?",
            a: "dY/dG = h ÷ [(1 − b)h + dk] = 1 ÷ [(1 − b) + dk ÷ h] → 1 ÷ (1 − b) as h → ∞. dY/dM = d ÷ [(1 − b)h + dk] → 0. LM has slope k ÷ h → 0, so it is flat: the interest rate does not move, nothing is crowded out, and extra money is simply held (a liquidity trap)." },
          { q: "Calibrate the money market: observed Y = 2000, r = 4%, P = 1, with k = 0.3 and h = 25. What money supply makes the LM curve pass through the data? What is velocity?",
            a: "M = P(kY − h r) = 0.3 × 2000 − 25 × 4 = 600 − 100 = 500. Velocity V = PY ÷ M = 2000 ÷ 500 = 4." },
        ],
        exercises: [
          {
            task: "An IS-LM model has b = 0.6, d = 30, k = 0.25, h = 40, P = 1, A = 1080 and M = 440. Fill in the matrix J and the right-hand side, then print the determinant as `det = -12.34` and the solution as `Y* = 1234.5, r* = 1.23`.",
            starter: `import numpy as np

b, d, k, h, P = 0.6, 30, 0.25, 40, 1.0
A, M = 1080.0, 440.0

J = np.zeros((2, 2))      # change this: the IS-LM matrix
rhs = np.zeros(2)         # change this
D = np.linalg.det(J)
print(f'det = {D:.2f}')
if abs(D) > 1e-12:
    Y, r = np.linalg.solve(J, rhs)
    print(f'Y* = {Y:.1f}, r* = {r:.2f}')`,
            hint: "Row 1 is the IS curve [1 − b, d] with right-hand side A; row 2 is the LM curve [k, −h] with right-hand side M ÷ P.",
            solution: `import numpy as np

b, d, k, h, P = 0.6, 30, 0.25, 40, 1.0
A, M = 1080.0, 440.0

J = np.array([[1 - b, d], [k, -h]])
rhs = np.array([A, M / P])
D = np.linalg.det(J)
print(f'det = {D:.2f}')
if abs(D) > 1e-12:
    Y, r = np.linalg.solve(J, rhs)
    print(f'Y* = {Y:.1f}, r* = {r:.2f}')`,
            output: `det = -23.50
Y* = 2400.0, r* = 4.00`,
          },
          {
            task: "For b = 0.6, d = 30, k = 0.25 and h = 40 (P = 1), compute D = (1 − b)h + dk and the four multipliers h ÷ D, k ÷ D, d ÷ D and −(1 − b) ÷ D. Print `dY/dG = 1.2345, dr/dG = 0.1234` and `dY/dM = 1.2345, dr/dM = -0.1234` (four decimal places).",
            starter: `b, d, k, h = 0.6, 30, 0.25, 40

D = 1.0           # change this: (1 - b)h + dk
dY_dG = 0.0       # change these four multipliers
dr_dG = 0.0
dY_dM = 0.0
dr_dM = 0.0
print(f'dY/dG = {dY_dG:.4f}, dr/dG = {dr_dG:.4f}')
print(f'dY/dM = {dY_dM:.4f}, dr/dM = {dr_dM:.4f}')`,
            hint: "D is 0.4 × 40 + 30 × 0.25. Each multiplier is one entry of J⁻¹.",
            solution: `b, d, k, h = 0.6, 30, 0.25, 40

D = (1 - b) * h + d * k
dY_dG = h / D
dr_dG = k / D
dY_dM = d / D
dr_dM = -(1 - b) / D
print(f'dY/dG = {dY_dG:.4f}, dr/dG = {dr_dG:.4f}')
print(f'dY/dM = {dY_dM:.4f}, dr/dM = {dr_dM:.4f}')`,
            output: `dY/dG = 1.7021, dr/dG = 0.0106
dY/dM = 1.2766, dr/dM = -0.0170`,
          },
          {
            task: "In the calibrated model (b = 0.75, d = 25, k = 0.5, h = 50, P = 1), G rises by 40. Find the rise in M that keeps the interest rate unchanged, and the resulting rise in output. Print `dM = 12.3, dY = 123.4`.",
            starter: `b, d, k, h = 0.75, 25, 0.5, 50
D = (1 - b) * h + d * k
dG = 40.0

dM = 0.0          # change this: the rise in M that keeps r unchanged
dY = (h * dG + d * dM) / D
print(f'dM = {dM:.1f}, dY = {dY:.1f}')`,
            hint: "Set Δr = (kΔG − (1 − b)ΔM) ÷ D = 0 and solve for ΔM.",
            solution: `b, d, k, h = 0.75, 25, 0.5, 50
D = (1 - b) * h + d * k
dG = 40.0

# dr = (k dG - (1 - b) dM) / D = 0
dM = k * dG / (1 - b)
dY = (h * dG + d * dM) / D
print(f'dM = {dM:.1f}, dY = {dY:.1f}')`,
            output: `dM = 80.0, dY = 160.0`,
          },
        ],
      },
    ],
  },
];
