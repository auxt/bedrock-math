import type { ClassUnit } from './types';

// Economic models: the open economy, dynamic models.
export const ECON_4: ClassUnit[] = [
  {
    id: "econ-open",
    title: "The open economy",
    summary: "Exchange rates, interest parity and net exports, then IS-LM-BP as a three-equation matrix model and the Mundell–Fleming verdicts on policy under fixed and floating rates.",
    lessons: [
      {
        id: "econ-exchange-rates",
        title: "Exchange rates, interest parity and net exports",
        summary: "Work with nominal and real exchange rates, use purchasing power parity and uncovered interest parity, and decide with the Marshall–Lerner condition whether a weaker pound improves net exports.",
        blocks: [
          {
            t: "p",
            text: "Every model so far in this class has been a **closed economy**, or nearly so: in **Fiscal multipliers** imports appeared only as a leakage that shrinks the multiplier. The UK is nothing like closed. It sells services, cars and medicines abroad, buys food, energy and electronics from abroad, and London is one of the world’s biggest centres for trading currencies and financial assets. To model such an economy we need one new price, the **exchange rate**, and three new relationships: how prices compare across countries, how interest rates compare, and how trade responds to the exchange rate. This lesson builds all three; the next two put them into IS-LM."
          },
          {
            t: "p",
            text: "The **nominal exchange rate** is the price of one currency in terms of another. In this class we quote it the way UK newspapers do: **E = units of foreign currency per £1**. If £1 buys $1.25, then E = 1.25 dollars per pound. When E rises, each pound buys more foreign currency: the pound has **appreciated**. When E falls, the pound has **depreciated**. Be warned that many textbooks and trading screens use the opposite quote, the price of foreign currency in pounds (here 1 ÷ 1.25 = £0.80 per dollar), and then a rise means a depreciation. Always check which way round a rate is written before reading anything into a rise or a fall."
          },
          {
            t: "box",
            kind: "definition",
            title: "Exchange rates",
            text: [
              "**Nominal exchange rate** E: units of foreign currency that £1 buys (for example 1.25 dollars per pound). E up = the pound **appreciates**; E down = the pound **depreciates**.",
              "**Real exchange rate** ε = E × P ÷ P*, where P is the UK price level in pounds and P* the foreign price level in foreign currency. It is the price of UK goods in terms of foreign goods: how many foreign baskets one UK basket buys.",
              "ε up = a **real appreciation** (UK goods become dearer relative to foreign goods); ε down = a **real depreciation**.",
              "All numbers in this lesson are illustrative unless stated otherwise."
            ]
          },
          {
            t: "example",
            title: "A fall in the pound, seen from both sides",
            question: "The pound moves from $1.25 to $1.20. By what percentage has the pound depreciated against the dollar, and by what percentage has the dollar appreciated against the pound?",
            steps: [
              "The pound’s price in dollars falls from 1.25 to 1.20: (1.20 − 1.25) ÷ 1.25 = −0.04, so the pound depreciates by **4%**.",
              "The dollar’s price in pounds is the reciprocal: it goes from 1 ÷ 1.25 = £0.8000 to 1 ÷ 1.20 = £0.8333.",
              "Percentage change: (0.8333 − 0.8000) ÷ 0.8000 = 0.0417, so the dollar appreciates by about **4.17%**.",
              "The two percentages differ because they are measured from different bases (see **Percentage change**). For small moves they are nearly equal, which is why a 4% fall in one currency is loosely called a 4% rise in the other."
            ],
            answer: "The pound depreciates by 4%; the dollar appreciates by about 4.17%."
          },
          {
            t: "p",
            text: "A pound that buys fewer dollars is not automatically \"cheaper\" in any useful sense. What matters for trade is how much **goods** cost in each country. That is the job of the **real exchange rate**. Take a basket of goods that costs P pounds in the UK and P* dollars in the US. Converted at rate E, the UK basket costs E × P dollars, so one UK basket buys (E × P) ÷ P* US baskets. That ratio is ε. If ε = 1, the same basket costs the same in both countries once converted; if ε < 1, UK goods are cheaper than American ones; if ε > 1, they are dearer."
          },
          {
            t: "example",
            title: "Comparing baskets",
            question: "A basket costs £80 in the UK and $110 in the US, and E = 1.25 dollars per pound. Find the real exchange rate and say which country is cheaper.",
            steps: [
              "Convert the UK basket into dollars: E × P = 1.25 × 80 = $100.",
              "Compare with the US basket: ε = (E × P) ÷ P* = 100 ÷ 110 = 0.909.",
              "One UK basket buys only 0.909 US baskets, so UK goods are about 9.1% cheaper than US goods at this exchange rate.",
              "If UK prices now rise 5% with E and P* unchanged, ε becomes 1.25 × 84 ÷ 110 = 0.955: a **real appreciation** caused by inflation, not by any move in the nominal rate."
            ],
            answer: "ε ≈ 0.909: UK goods are about 9% cheaper than US goods."
          },
          {
            t: "p",
            text: "Taking natural logarithms turns the product into a sum: ln ε = ln E + ln P − ln P*. Changes in logs are approximately percentage changes (see **Exponentials and logarithms**), so `%Δε ≈ %ΔE + π − π*`, where π and π* are the two inflation rates. A real appreciation can come from a stronger pound or from UK inflation running ahead of foreign inflation."
          },
          {
            t: "box",
            kind: "theorem",
            title: "Purchasing power parity (PPP)",
            text: [
              "**Absolute PPP**: arbitrage in goods pushes ε towards 1, so E = P* ÷ P. The exchange rate equals the ratio of price levels.",
              "**Relative PPP**: ε stays constant, so %ΔE ≈ π* − π. The currency of the country with higher inflation depreciates at roughly the inflation gap.",
              "Exact form of relative PPP: Eₜ₊₁ = Eₜ × (1 + π*) ÷ (1 + π)."
            ]
          },
          {
            t: "p",
            text: "The argument for PPP is arbitrage: if a basket were much cheaper in the UK, traders would buy it here and sell it abroad until prices lined up. The argument is strong for goods such as gold or wheat that are easy to ship, and weak for haircuts, rents and restaurant meals, which cannot be shipped at all. Transport costs, tariffs and slow-moving prices all add friction. So in the data real exchange rates swing a lot from year to year, and deviations from PPP die away only slowly: studies typically find they take several years to halve. Treat PPP as a **long-run anchor**, not a short-run forecast."
          },
          {
            t: "code",
            title: "Real exchange rates and relative PPP",
            code: `P_uk, P_us, E = 80.0, 110.0, 1.25
eps = E * P_uk / P_us
print(f"real exchange rate eps = {eps:.3f}")
print(f"absolute PPP rate P*/P = {P_us / P_uk:.4f} dollars per pound")

# relative PPP: UK inflation 4%, US inflation 2%
pi_uk, pi_us = 0.04, 0.02
print("year  exact PPP E  approx E")
for t in [1, 5, 10]:
    exact = E * ((1 + pi_us) / (1 + pi_uk)) ** t
    approx = E * (1 - (pi_uk - pi_us)) ** t
    print(f"{t:4d}  {exact:11.4f}  {approx:8.4f}")

# check: eps stays constant along the exact PPP path
P1, Ps1 = P_uk * 1.04 ** 10, P_us * 1.02 ** 10
E10 = E * (1.02 / 1.04) ** 10
print(f"eps after 10 years = {E10 * P1 / Ps1:.3f}")`,
            output: `real exchange rate eps = 0.909
absolute PPP rate P*/P = 1.3750 dollars per pound
year  exact PPP E  approx E
   1       1.2260    1.2250
   5       1.1343    1.1299
  10       1.0294    1.0213
eps after 10 years = 0.909`,
            explain: [
              "`eps = E * P_uk / P_us` is the definition ε = E × P ÷ P*: 1.25 × 80 ÷ 110 = 0.909.",
              "The absolute PPP rate P* ÷ P = 1.375 is the rate that would make the baskets cost the same; the actual 1.25 is below it, which is another way of saying UK goods are cheap.",
              "The table compares the exact rule Eₜ = E₀ × ((1 + π*) ÷ (1 + π))ᵗ with the approximation that knocks 2% off each year. They differ in the third decimal place after a few years: the approximation is good for small inflation gaps only.",
              "The last line confirms what relative PPP means: along that path the real exchange rate does not move."
            ]
          },
          {
            t: "p",
            text: "Now the second relationship: **interest parity**. Suppose you have £1 to save for a year. Put it in a UK deposit at interest rate i and you have £(1 + i). Or change it into dollars at today’s rate Eₜ, getting $Eₜ; save that at the US rate i* to get $Eₜ(1 + i*); then change back at next year’s rate. You do not know next year’s rate today, so you use the rate you expect, Eᵉₜ₊₁, and expect £Eₜ(1 + i*) ÷ Eᵉₜ₊₁. If savers care only about expected returns and capital moves freely, money floods into whichever option pays more until the two are equal."
          },
          {
            t: "box",
            kind: "rule",
            title: "Uncovered interest parity (UIP)",
            text: [
              "Exact: 1 + i = (1 + i*) × Eₜ ÷ Eᵉₜ₊₁.",
              "Approximate (take logs, use ln(1 + x) ≈ x): `i − i* ≈ −(Eᵉₜ₊₁ − Eₜ) ÷ Eₜ`, the expected percentage depreciation of the pound.",
              "Rearranged for today’s rate: `Eₜ = Eᵉₜ₊₁ × (1 + i) ÷ (1 + i*)`. With expectations fixed, a higher UK interest rate means a stronger pound today."
            ]
          },
          {
            t: "example",
            title: "What a 2-point interest gap implies",
            question: "The UK interest rate is 5%, the US rate 3%, and today £1 = $1.25. If UIP holds, what exchange rate do markets expect in a year?",
            steps: [
              "Rearrange the exact condition: Eᵉₜ₊₁ = Eₜ × (1 + i*) ÷ (1 + i).",
              "Substitute: Eᵉₜ₊₁ = 1.25 × 1.03 ÷ 1.05 = 1.2262 dollars per pound.",
              "Expected change: (1.2262 − 1.25) ÷ 1.25 = −1.90%, close to the approximation i − i* = 2%.",
              "Interpretation: savers accept the lower US rate only because they expect the dollar to gain about 2% against the pound, which tops up the return on dollar deposits to match the UK one."
            ],
            answer: "Markets expect about $1.226 per pound: a depreciation of the pound of about 1.9%."
          },
          {
            t: "p",
            text: "Read the rearranged form Eₜ = Eᵉₜ₊₁(1 + i) ÷ (1 + i*) as a theory of today’s exchange rate. Hold expectations of next year’s rate fixed. If the Bank of England raises Bank Rate, UK deposits pay more, money flows in, and the pound must rise today until the expected fall over the coming year exactly offsets the extra interest. This channel, from interest rates to the exchange rate, drives the Mundell–Fleming model in two lessons’ time and the overshooting model at the end of the next unit. A caution: over months, UIP fits the data poorly (high-interest currencies have often not depreciated as UIP predicts, a well-known puzzle). It remains the standard benchmark. Its cousin **covered** interest parity, which uses a forward rate agreed today instead of an expectation, holds closely when capital moves freely."
          },
          {
            t: "code",
            title: "UIP: the pound today depends on the interest gap",
            code: `from bedrock import plot, show

def today_rate(E_expected, i, i_star):
    """Today's E (dollars per pound) that makes UIP hold."""
    return E_expected * (1 + i) / (1 + i_star)

E_exp, i_star = 1.25, 0.03
print(f"expected next year: {1.25 * 1.03 / 1.05:.4f}")
print(" UK rate  pound today")
rates = [0.01 + 0.0025 * k for k in range(25)]
for i in [0.02, 0.03, 0.04, 0.05, 0.06]:
    print(f"{100 * i:7.1f}%  {today_rate(E_exp, i, i_star):10.4f}")
plot([100 * i for i in rates],
     [today_rate(E_exp, i, i_star) for i in rates], label="E today")
show(title="UIP with expectations fixed at 1.25",
     xlabel="UK interest rate (%)", ylabel="dollars per pound")`,
            output: `expected next year: 1.2262
 UK rate  pound today
    2.0%      1.2379
    3.0%      1.2500
    4.0%      1.2621
    5.0%      1.2743
    6.0%      1.2864`,
            explain: [
              "The first line repeats the worked example: with i = 5% and i* = 3%, an expected rate of 1.2262 makes UIP hold with today’s 1.25.",
              "`today_rate` is the rearranged UIP condition. With the expected rate held at 1.25, each extra percentage point of UK interest raises today’s rate by roughly 1%.",
              "When i = i* = 3%, today’s rate equals the expected rate: with no interest gap, no change is expected.",
              "The chart is almost a straight line because (1 + i) ÷ (1 + i*) is linear in i."
            ]
          },
          {
            t: "check",
            q: "The Bank of England raises Bank Rate by 0.5 points unexpectedly, foreign rates do not move, and expectations of next year’s exchange rate do not change. What does UIP say happens to the pound today?",
            a: "It appreciates by about 0.5%. From Eₜ = Eᵉₜ₊₁(1 + i) ÷ (1 + i*), a higher i with the same Eᵉₜ₊₁ means a higher Eₜ. The pound rises now so that it can be expected to fall back by 0.5% over the year, which cancels the extra interest."
          },
          {
            t: "p",
            text: "The third relationship is trade. Let X be UK exports, measured in UK goods, and Q be UK imports, measured in foreign goods. A real appreciation makes UK goods dearer abroad, so X falls; it makes foreign goods cheaper here, so Q rises. To subtract imports from exports we must value both in the same units. One foreign good is worth P* ÷ (E × P) = 1 ÷ ε UK goods, so **net exports in UK goods are NX = X(ε) − Q(ε) ÷ ε**."
          },
          {
            t: "p",
            text: "Does a real depreciation raise NX? Volumes move the right way: exports up, imports down. But each unit of imports now costs more UK goods (the 1 ÷ ε factor rises). This **valuation effect** works against the volume effects. Which wins? Differentiate NX with the quotient rule: dNX/dε = X′(ε) − Q′(ε) ÷ ε + Q ÷ ε². Write the export elasticity ηx = −εX′ ÷ X and the import elasticity ηm = εQ′ ÷ Q, both positive (see **Differentiation** and the elasticity lesson in this class). Then X′ = −ηx X ÷ ε and Q′ = ηm Q ÷ ε, and starting from balanced trade (X = Q ÷ ε) everything collapses to dNX/dε = (Q ÷ ε²)(1 − ηx − ηm)."
          },
          {
            t: "box",
            kind: "theorem",
            title: "The Marshall–Lerner condition",
            text: [
              "Starting from balanced trade, a real depreciation raises net exports if and only if **ηx + ηm > 1**: the export and import elasticities together exceed one.",
              "If ηx + ηm < 1, the valuation effect wins and a weaker currency worsens the trade balance.",
              "In the linear models of the next two lessons we write NX = x₀ − mY − nε with n > 0, which assumes the condition holds; m is the marginal propensity to import from **Fiscal multipliers**."
            ]
          },
          {
            t: "example",
            title: "Low and high elasticities",
            question: "Exports are X = 100ε^(−ηx) and imports Q = 100ε^(ηm) (£bn, illustrative), so trade is balanced at ε = 1. The pound falls in real terms by 10%, to ε = 0.9. Find NX when ηx = ηm = 0.3 and when ηx = ηm = 0.8.",
            steps: [
              "Low elasticities: X = 100 × 0.9^(−0.3) = 103.21 and Q = 100 × 0.9^0.3 = 96.89 foreign goods.",
              "Value the imports in UK goods: Q ÷ ε = 96.89 ÷ 0.9 = 107.65. So NX = 103.21 − 107.65 = −4.44: the trade balance **worsens**. Here ηx + ηm = 0.6 < 1.",
              "High elasticities: X = 100 × 0.9^(−0.8) = 108.79, Q = 100 × 0.9^0.8 = 91.92, Q ÷ ε = 102.13.",
              "So NX = 108.79 − 102.13 = +6.66: the trade balance **improves**. Here ηx + ηm = 1.6 > 1."
            ],
            answer: "NX ≈ −£4.4bn with low elasticities, +£6.7bn with high ones, exactly as Marshall–Lerner predicts."
          },
          {
            t: "chart",
            chart: {
              title: "Net exports and the real exchange rate (balanced trade at ε = 1)",
              xlabel: "real exchange rate ε (UK goods relative to foreign goods)",
              ylabel: "net exports, £bn of UK goods (illustrative)",
              series: [
                {
                  kind: "line",
                  x: [0.8, 0.81, 0.82, 0.83, 0.84, 0.85, 0.86, 0.87, 0.88, 0.89, 0.9, 0.91, 0.92, 0.93, 0.94, 0.95, 0.96, 0.97, 0.98, 0.99, 1, 1.01, 1.02, 1.03, 1.04, 1.05, 1.06, 1.07, 1.08, 1.09, 1.1, 1.11, 1.12, 1.13, 1.14, 1.15, 1.16, 1.17, 1.18, 1.19, 1.2],
                  y: [-9.983, -9.368, -8.768, -8.183, -7.611, -7.052, -6.506, -5.973, -5.451, -4.941, -4.443, -3.955, -3.477, -3.01, -2.553, -2.105, -1.667, -1.237, -0.8163, -0.404, 0.0, 0.396, 0.7843, 1.165, 1.538, 1.905, 2.264, 2.616, 2.962, 3.302, 3.635, 3.962, 4.284, 4.599, 4.909, 5.214, 5.513, 5.807, 6.096, 6.38, 6.659],
                  label: "ηx = ηm = 0.3 (sum below 1)"
                },
                {
                  kind: "line",
                  x: [0.8, 0.81, 0.82, 0.83, 0.84, 0.85, 0.86, 0.87, 0.88, 0.89, 0.9, 0.91, 0.92, 0.93, 0.94, 0.95, 0.96, 0.97, 0.98, 0.99, 1, 1.01, 1.02, 1.03, 1.04, 1.05, 1.06, 1.07, 1.08, 1.09, 1.1, 1.11, 1.12, 1.13, 1.14, 1.15, 1.16, 1.17, 1.18, 1.19, 1.2],
                  y: [14.98, 14.06, 13.16, 12.28, 11.42, 10.58, 9.762, 8.961, 8.178, 7.413, 6.665, 5.933, 5.216, 4.515, 3.829, 3.158, 2.5, 1.856, 1.224, 0.6061, 0.0, -0.5941, -1.176, -1.748, -2.308, -2.857, -3.396, -3.925, -4.444, -4.953, -5.453, -5.944, -6.426, -6.9, -7.365, -7.822, -8.271, -8.712, -9.146, -9.572, -9.991],
                  label: "ηx = ηm = 0.8 (sum above 1)"
                },
                {
                  kind: "line",
                  x: [0.8, 1.2],
                  y: [0.0, 0.0],
                  label: "balanced trade",
                  dashed: true
                }
              ],
              marks: [
                {
                  x: 1,
                  y: 0.0,
                  label: "balanced"
                },
                {
                  x: 0.9,
                  y: -4.443,
                  label: "worse after 10% fall"
                },
                {
                  x: 0.9,
                  y: 6.665,
                  label: "better after 10% fall"
                }
              ]
            }
          },
          {
            t: "code",
            title: "Marshall–Lerner: derivative versus formula",
            code: `from bedrock import plot, show

def net_exports(eps, ex, em):
    X = 100 * eps ** (-ex)
    Q = 100 * eps ** em
    return X - Q / eps

h = 1e-6
for ex, em in [(0.3, 0.3), (0.8, 0.8), (0.5, 0.5)]:
    slope = (net_exports(1 + h, ex, em)
             - net_exports(1 - h, ex, em)) / (2 * h)
    slope = round(slope, 2) + 0.0
    formula = round(100 * (1 - ex - em), 2) + 0.0
    print(f"ex + em = {ex + em:.1f}: dNX/deps = {slope:7.2f},"
          f" formula {formula:7.2f}")

grid = [0.8 + 0.01 * k for k in range(41)]
for ex, em in [(0.3, 0.3), (0.8, 0.8)]:
    plot(grid, [net_exports(e, ex, em) for e in grid],
         label=f"elasticities {ex} and {em}")
show(title="NX against the real exchange rate",
     xlabel="real exchange rate", ylabel="net exports")`,
            output: `ex + em = 0.6: dNX/deps =   40.00, formula   40.00
ex + em = 1.6: dNX/deps =  -60.00, formula  -60.00
ex + em = 1.0: dNX/deps =    0.00, formula    0.00`,
            explain: [
              "`net_exports` is NX = X − Q ÷ ε with constant-elasticity exports and imports, balanced at ε = 1.",
              "The central difference (NX(1 + h) − NX(1 − h)) ÷ 2h estimates dNX/dε; it matches the formula (Q ÷ ε²)(1 − ηx − ηm) = 100(1 − ηx − ηm) to two decimals.",
              "A positive slope means that a fall in ε (a depreciation) lowers NX. The sign flips exactly when ηx + ηm passes 1; at a sum of exactly 1 the first-order effect is zero."
            ]
          },
          {
            t: "p",
            text: "Elasticities are not fixed numbers: they grow with time. Straight after a depreciation, export and import orders already signed go ahead at the old volumes, so only the valuation effect operates and the trade balance worsens. Over the following quarters buyers switch suppliers and volumes respond. The trade balance therefore dips and then recovers above where it started: the **J-curve**."
          },
          {
            t: "code",
            title: "A J-curve from slowly rising elasticities",
            code: `def net_exports(eps, ex, em):
    return 100 * eps ** (-ex) - 100 * eps ** em / eps

eps = 0.9                       # a 10% real depreciation
first_positive = None
print("quarter  elasticity sum  NX")
for t in range(13):
    eta = 0.9 - 0.7 * 0.6 ** t  # each elasticity: 0.2 rising to 0.9
    nx = net_exports(eps, eta, eta)
    if nx > 0 and first_positive is None:
        first_positive = t
    if t % 2 == 0:
        print(f"{t:7d}  {2 * eta:14.2f}  {nx:6.2f}")
print(f"NX first positive in quarter {first_positive}")`,
            output: `quarter  elasticity sum  NX
      0            0.40   -6.66
      2            1.30    3.29
      4            1.62    6.87
      6            1.73    8.16
      8            1.78    8.63
     10            1.79    8.79
     12            1.80    8.85
NX first positive in quarter 2`,
            explain: [
              "Each elasticity starts at 0.2 and approaches 0.9 as 0.6ᵗ dies away, a simple way to say that trade volumes adjust over a few quarters.",
              "While the sum of elasticities is below 1, Marshall–Lerner fails and NX is negative; the quarter in which NX turns positive is the first one in which the sum exceeds 1.",
              "The printed path traces the J: down on impact, then up and above the starting point of zero."
            ]
          },
          {
            t: "chart",
            chart: {
              title: "A J-curve: net exports after a 10% real depreciation",
              xlabel: "quarters after the depreciation",
              ylabel: "net exports, £bn of UK goods (illustrative)",
              series: [
                {
                  kind: "line",
                  x: [-2, -1, 0.0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                  y: [0.0, 0.0, -6.665, -0.4442, 3.288, 5.527, 6.871, 7.677, 8.161, 8.452, 8.626, 8.731, 8.793, 8.831, 8.854],
                  label: "net exports"
                },
                {
                  kind: "line",
                  x: [-2, 12],
                  y: [0.0, 0.0],
                  label: "balanced trade",
                  dashed: true
                }
              ],
              marks: [
                {
                  x: 0.0,
                  y: -6.665,
                  label: "impact: worse"
                },
                {
                  x: 12,
                  y: 8.854,
                  label: "later: better"
                }
              ]
            }
          },
          {
            t: "note",
            text: "Pitfalls. (1) Check the quote: here E is foreign currency per pound, so a rise is an appreciation. (2) Competitiveness depends on the **real** rate ε, not on E alone: a weaker pound with faster UK inflation may leave ε unchanged. (3) UIP links interest rates to **expected** exchange-rate changes, not to levels. (4) Marshall–Lerner is about the **value** of net exports, not volumes: volumes always move the right way, the value may not."
          },
          {
            t: "p",
            text: "You now have the three building blocks of the open economy. In **IS-LM-BP** we add NX = x₀ − mY − nε to the IS curve and a capital-flow version of interest parity to get a third equation, the balance of payments. Then **Mundell–Fleming** lets capital move perfectly freely, so UIP pins the UK interest rate to the world rate, and asks which policies still work."
          }
        ],
        practice: [
          {
            q: "The euro–sterling rate moves from €1.18 per pound to €1.12 per pound. By what percentage has the pound depreciated against the euro, and by what percentage has the euro appreciated against the pound?",
            a: "Pound: (1.12 − 1.18) ÷ 1.18 = −0.0508, a depreciation of about 5.08%. Euro in pounds: 1 ÷ 1.18 = 0.8475 and 1 ÷ 1.12 = 0.8929, so (0.8929 − 0.8475) ÷ 0.8475 = 0.0536, an appreciation of about 5.36%."
          },
          {
            q: "A basket costs £120 in the UK and €150 in the euro area, and E = €1.15 per pound. (a) Find the real exchange rate. (b) What nominal rate would absolute PPP predict? (c) UK inflation is 3% a year and euro-area inflation 2%. Using exact relative PPP from today’s rate, where would E be in 5 years?",
            a: "(a) ε = 1.15 × 120 ÷ 150 = 0.92: UK goods are 8% cheaper. (b) E = P* ÷ P = 150 ÷ 120 = 1.25 euros per pound. (c) E₅ = 1.15 × (1.02 ÷ 1.03)⁵ = 1.15 × 0.95239 = 1.0952 euros per pound, close to the approximation 1.15 × 0.99⁵ = 1.0937."
          },
          {
            q: "The UK interest rate is 4.5%, the euro-area rate 2.5%, and E = €1.16 per pound. (a) What exchange rate in a year makes UIP hold? (b) If the euro-area rate rises to 3.5% and expectations of next year’s rate stay where you found them in (a), what must today’s rate become?",
            a: "(a) Eᵉ = 1.16 × 1.025 ÷ 1.045 = 1.1378 euros per pound, an expected depreciation of the pound of about 1.9%. (b) Eₜ = Eᵉ × (1 + i) ÷ (1 + i*) = 1.1378 × 1.045 ÷ 1.035 = 1.1488: the pound depreciates today by about 1%, matching the 1-point rise in the foreign rate."
          },
          {
            q: "Exports are X = 50 − 20ε and imports Q = 10 + 20ε (both in units of goods, illustrative). (a) Show that trade is balanced at ε = 1. (b) Find dNX/dε at ε = 1 for NX = X − Q ÷ ε. (c) Find the two elasticities at ε = 1 and check the Marshall–Lerner condition against your answer to (b).",
            a: "(a) X(1) = 30 and Q(1) = 30, so NX = 30 − 30 ÷ 1 = 0. (b) NX = 50 − 20ε − (10 + 20ε) ÷ ε = 30 − 20ε − 10 ÷ ε, so dNX/dε = −20 + 10 ÷ ε² = −10 at ε = 1. (c) ηx = −εX′ ÷ X = 20 ÷ 30 ≈ 0.667 and ηm = εQ′ ÷ Q = 20 ÷ 30 ≈ 0.667. The sum 1.33 exceeds 1, so a depreciation (ε falling) should raise NX, which is what dNX/dε < 0 says. The formula (Q ÷ ε²)(1 − ηx − ηm) = 30 × (1 − 1.333) = −10 agrees."
          }
        ],
        exercises: [
          {
            task: "A basket costs £120 in the UK and $165 in the US, and E = 1.25 dollars per pound. UK inflation is 3% a year and US inflation 1%. Compute the real exchange rate and the exchange rate that exact relative PPP predicts after 5 years, starting from E = 1.25. Print exactly two lines: `eps = 0.909` and `E_5 = 1.1333` (3 and 4 decimals).",
            starter: `P_uk, P_us, E = 120.0, 165.0, 1.25
pi_uk, pi_us = 0.03, 0.01

eps = 0.0   # replace with the real exchange rate
E_5 = E     # replace with the relative PPP prediction
print(f"eps = {eps:.3f}")
print(f"E_5 = {E_5:.4f}")`,
            hint: "ε = E × P ÷ P*. Each year relative PPP multiplies E by (1 + π*) ÷ (1 + π).",
            solution: `P_uk, P_us, E = 120.0, 165.0, 1.25
pi_uk, pi_us = 0.03, 0.01

eps = E * P_uk / P_us
E_5 = E * ((1 + pi_us) / (1 + pi_uk)) ** 5
print(f"eps = {eps:.3f}")
print(f"E_5 = {E_5:.4f}")`,
            output: `eps = 0.909
E_5 = 1.1333`
          },
          {
            task: "Write a function `expected_rate(E, i, i_star)` that returns the exchange rate expected in a year under exact uncovered interest parity, Eᵉ = E(1 + i*) ÷ (1 + i). Today E = 1.16 euros per pound and the euro-area rate is 2.5%. For UK rates 2.5%, 3.5% and 4.5% print one line each in the form `i = 3.5%: expected E = 1.1488, change = -0.97%` (rate to 1 decimal, E to 4 decimals, percentage change to 2 decimals).",
            starter: `def expected_rate(E, i, i_star):
    return E   # fix this line

E, i_star = 1.16, 0.025
for i in [0.025, 0.035, 0.045]:
    Ee = expected_rate(E, i, i_star)
    change = 0.0
    print(f"i = {100 * i:.1f}%: expected E = {Ee:.4f}, change = {change:.2f}%")`,
            hint: "The expected change in percent is 100 × (Eᵉ − E) ÷ E. A higher UK rate needs a larger expected fall in the pound.",
            solution: `def expected_rate(E, i, i_star):
    return E * (1 + i_star) / (1 + i)

E, i_star = 1.16, 0.025
for i in [0.025, 0.035, 0.045]:
    Ee = expected_rate(E, i, i_star)
    change = 100 * (Ee - E) / E + 0.0
    print(f"i = {100 * i:.1f}%: expected E = {Ee:.4f}, change = {change:.2f}%")`,
            output: `i = 2.5%: expected E = 1.1600, change = 0.00%
i = 3.5%: expected E = 1.1488, change = -0.97%
i = 4.5%: expected E = 1.1378, change = -1.91%`
          },
          {
            task: "With X = 100ε^(−ηx) and Q = 100ε^(ηm) and NX = X − Q ÷ ε, a real depreciation takes ε from 1 to 0.9. For each pair (ηx, ηm) in [(0.2, 0.5), (0.6, 0.6), (0.9, 0.4)] print NX at ε = 0.9 and whether the trade balance improves or worsens, in the form `0.2 + 0.5: NX = -3.28, worsens` (elasticities as given, NX to 2 decimals).",
            starter: `def net_exports(eps, ex, em):
    return 0.0   # replace with X - Q / eps

for ex, em in [(0.2, 0.5), (0.6, 0.6), (0.9, 0.4)]:
    nx = net_exports(0.9, ex, em)
    print(f"{ex} + {em}: NX = {nx:.2f}")`,
            hint: "Trade is balanced (NX = 0) at ε = 1, so the trade balance improves exactly when NX at 0.9 is positive.",
            solution: `def net_exports(eps, ex, em):
    X = 100 * eps ** (-ex)
    Q = 100 * eps ** em
    return X - Q / eps

for ex, em in [(0.2, 0.5), (0.6, 0.6), (0.9, 0.4)]:
    nx = net_exports(0.9, ex, em)
    verdict = "improves" if nx > 0 else "worsens"
    print(f"{ex} + {em}: NX = {nx:.2f}, {verdict}")`,
            output: `0.2 + 0.5: NX = -3.28, worsens
0.6 + 0.6: NX = 2.22, improves
0.9 + 0.4: NX = 3.42, improves`
          }
        ]
      },
      {
        id: "econ-is-lm-bp",
        title: "The BP curve and IS-LM-BP",
        summary: "Derive the balance-of-payments curve, add it to IS-LM as a third equation, solve the 3×3 system with matrices for floating and fixed exchange rates, and see how capital mobility decides what fiscal and monetary policy can do.",
        blocks: [
          {
            t: "p",
            text: "IS-LM describes two markets: goods (IS) and money (LM). An open economy has a third: the market for **foreign exchange**, where pounds are swapped for other currencies. Pounds are demanded by foreigners buying UK exports and by foreigners buying UK assets such as government bonds; pounds are supplied by UK residents buying imports and foreign assets. This lesson turns that market into one more linear equation, the **BP curve**, and solves IS, LM and BP together as a 3 × 3 system, exactly as you solved IS-LM as a 2 × 2 system with matrices and Cramer’s rule in **IS-LM equilibrium**."
          },
          {
            t: "p",
            text: "The bookkeeping is the **balance of payments**. The **current account** records trade in goods and services (plus some income flows, which we ignore), so here it is just net exports NX. The **financial account** records purchases of assets; write CF for net capital inflows, foreigners’ purchases of UK assets minus UK residents’ purchases of foreign ones. If the pound floats and the Bank of England does not intervene, every pound sold must be bought by someone, so **NX + CF = 0**: a trade deficit must be financed by an equal net inflow of capital. The UK has run current-account deficits in most years since the 1980s, financed in just this way. Under a **fixed** exchange rate the central bank stands ready to buy or sell pounds at the fixed price, and any gap NX + CF shows up as a change in its foreign-currency reserves."
          },
          {
            t: "p",
            text: "How do capital flows respond? Savers compare the UK interest rate r with the world rate r*. In this model they expect no change in the exchange rate (so in UIP terms the expected depreciation is zero), but they do not move everything at the slightest gap: UK and foreign bonds are imperfect substitutes because of risk, costs and rules. So net inflows rise in proportion to the gap: `CF = f(r − r*)`. The number f ≥ 0 measures **capital mobility**: f = 0 means capital cannot move at all; a very large f means a tiny gap triggers huge flows, which is the perfect mobility of the next lesson."
          },
          {
            t: "box",
            kind: "model",
            title: "IS-LM-BP (prices fixed, P = P* = 1, so ε moves with E)",
            text: [
              "Goods (IS): Y = C + I + G + NX, with C = c₀ + c(Y − T), I = i₀ − b·r and NX = x₀ − m·Y − n·ε.",
              "Money (LM): M/P = k·Y − h·r.",
              "Balance of payments (BP): NX + CF = 0, that is x₀ − m·Y − n·ε + f(r − r*) = 0.",
              "Floating rate: the unknowns are Y, r and ε; the central bank chooses M. Fixed rate: the unknowns are Y, r and M; the central bank chooses ε and lets the money supply adjust.",
              "Calibration used in this lesson (illustrative, £bn and % points): c₀ = 150, c = 0.75, T = 400, i₀ = 440, b = 30, G = 400, x₀ = 660, m = 0.2, n = 300, k = 0.4, h = 40, M/P = 600, f = 40, r* = 4."
            ]
          },
          {
            t: "p",
            text: "Solve the BP condition for r and you get the **BP curve**: r = r* + (m·Y + n·ε − x₀) ÷ f. It slopes **upwards** in the (Y, r) diagram with slope m ÷ f. The reason: more output means more imports, so net exports fall, and the deficit must be financed by more capital inflow, which needs a higher interest rate. The lower the capital mobility, the bigger the rise in r needed, so the steeper the curve. A real appreciation (ε up) cuts NX at every Y, so the whole curve shifts **up**; so does a rise in the world rate r*."
          },
          {
            t: "example",
            title: "The BP curve of the calibrated economy",
            question: "With the calibration above and ε = 1, find the BP curve, its slope, and whether the point Y = 2000, r = 6 is in surplus or deficit. Where is BP when f = 0, and when f is huge?",
            steps: [
              "BP: r = 4 + (0.2Y + 300 × 1 − 660) ÷ 40 = 4 + 0.005Y − 9 = **0.005Y − 5**. Slope m ÷ f = 0.2 ÷ 40 = 0.005 points of interest per £1bn of output.",
              "At Y = 2000 the curve gives r = 5. Check: NX = 660 − 400 − 300 = −40 and CF = 40 × (5 − 4) = 40, so NX + CF = 0 ✓.",
              "At (2000, 6): NX is still −40 but CF = 40 × 2 = 80, so NX + CF = +40, a **surplus**. Points above BP are surpluses (interest too high, too much inflow); points below are deficits. Under a float a surplus means more demand for pounds than supply, so the pound appreciates.",
              "If f = 0, capital cannot move, so NX alone must be zero: 0.2Y = 360, a **vertical** BP at Y = 1800. If f → ∞, the slope m ÷ f → 0 and BP becomes **horizontal** at r = r*."
            ],
            answer: "BP: r = 0.005Y − 5 at ε = 1. (2000, 6) is a surplus. f = 0 gives a vertical BP at Y = 1800; perfect mobility gives a horizontal BP at r = 4."
          },
          {
            t: "p",
            text: "Now put the three equations together. Move all the unknowns to the left and everything the policy-makers or the rest of the world choose to the right. With a floating rate the unknowns are (Y, r, ε). The IS equation, Y = c₀ + c(Y − T) + i₀ − br + G + x₀ − mY − nε, rearranges to (1 − c + m)Y + br + nε = c₀ − cT + i₀ + G + x₀. LM is kY − hr = M/P. BP rearranges to −mY + fr − nε = fr* − x₀. The coefficient 1 − c + m is the open-economy leakage per pound of income: saving plus imports."
          },
          {
            t: "matrix",
            label: "Floating rate, unknowns (Y, r, ε):",
            rows: [["1 − c + m", "b", "n", "c₀ − cT + i₀ + G + x₀"], ["k", "−h", "0", "M/P"], ["−m", "f", "−n", "fr* − x₀"]],
            aug: 3
          },
          {
            t: "matrix",
            label: "With the calibration:",
            rows: [["0.45", "30", "300", "1350"], ["0.4", "−40", "0", "600"], ["−0.2", "40", "−300", "−500"]],
            aug: 3
          },
          {
            t: "code",
            title: "Solve IS-LM-BP with numpy",
            code: `import numpy as np

c0, c, T, i0, b, G = 150, 0.75, 400, 440, 30, 400
x0, m, n, k, h, MP, f, r_w = 660, 0.2, 300, 0.4, 40, 600, 40, 4

A = np.array([[1 - c + m, b, n],
              [k, -h, 0],
              [-m, f, -n]])
d = np.array([c0 - c * T + i0 + G + x0, MP, f * r_w - x0])
det = np.linalg.det(A)
print(f"det A = {det:.1f}, formula {n * (h * (1 - c) + k * (b + f)):.1f}")
Y, r, eps = np.linalg.solve(A, d)
print(f"Y = {Y:.1f}, r = {r:.2f}, eps = {eps:.3f}")
NX = x0 - m * Y - n * eps
CF = f * (r - r_w)
print(f"NX = {NX:.1f}, CF = {CF:.1f}, NX + CF = {round(NX + CF, 6) + 0.0}")
print("residuals:", [round(float(v), 9) + 0.0 for v in A @ [Y, r, eps] - d])`,
            output: `det A = 11400.0, formula 11400.0
Y = 2000.0, r = 5.00, eps = 1.000
NX = -40.0, CF = 40.0, NX + CF = 0.0
residuals: [0.0, 0.0, 0.0]`,
            explain: [
              "`A` holds the coefficients and `d` the right-hand sides, row by row in the order IS, LM, BP. `r_w` is r*, the world interest rate.",
              "The determinant must be non-zero for a unique solution (see the lesson on inverses in the Matrix algebra class). Expanding along the second row gives det A = n[h(1 − c) + k(b + f)], which is positive whenever all the parameters are: here 300 × (10 + 28) = 11 400.",
              "The solution is Y = 2000, r = 5, ε = 1: a trade deficit of £40bn financed by a £40bn capital inflow.",
              "Multiplying back, A @ x − d, gives residuals of zero (to rounding), the honest check that the solver did its job."
            ]
          },
          {
            t: "p",
            text: "What does a fiscal expansion do? Differentiate the system with respect to G, holding M, r* and x₀ fixed (the method of **Comparative statics**): A × (dY, dr, dε) = (dG, 0, 0). Cramer’s rule gives dY/dG as a ratio of determinants. Replacing the first column of A by (1, 0, 0) leaves a determinant of h·n, so dY/dG = hn ÷ n[h(1 − c) + k(b + f)], which simplifies to the formula in the box below."
          },
          {
            t: "box",
            kind: "theorem",
            title: "Policy multipliers in IS-LM-BP",
            text: [
              "Floating rate, fiscal: **dY/dG = 1 ÷ [(1 − c) + k(b + f) ÷ h]**.",
              "Floating rate, monetary: **dY/d(M/P) = 1 ÷ [k + h(1 − c) ÷ (b + f)]**.",
              "Fixed rate, fiscal (M adjusts): **dY/dG = 1 ÷ [(1 − c + m) + b·m ÷ f]**.",
              "Under a float m cancels out: since NX + CF = 0 always, any fall in net exports equals the rise in capital inflow, f·dr. The exchange rate does the crowding out alongside investment, with strength f."
            ]
          },
          {
            t: "example",
            title: "A fiscal expansion under a floating pound",
            question: "The government raises G by £19bn. Using the floating-rate formulas and the calibration, find the changes in Y, r and ε, and split the change in Y into its parts.",
            steps: [
              "dY = 19 ÷ [0.25 + 0.4 × (30 + 40) ÷ 40] = 19 ÷ 0.95 = **20**.",
              "From LM (M fixed): k·dY − h·dr = 0, so dr = (k ÷ h)·dY = 0.01 × 20 = **0.2** points.",
              "From BP: −m·dY + f·dr − n·dε = 0, so dε = (−0.2 × 20 + 40 × 0.2) ÷ 300 = 4 ÷ 300 = **0.0133**, a real appreciation of 1.33%. The higher interest rate pulls in more capital (+8) than the extra imports need (+4), so the pound is bid up.",
              "The parts: dC = 0.75 × 20 = 15, dI = −30 × 0.2 = −6, dG = 19, dNX = −0.2 × 20 − 300 × 0.0133 = −8 (equal to −f·dr, as the box says). Total 15 − 6 + 19 − 8 = 20 ✓."
            ],
            answer: "Y rises by £20bn, r by 0.2 points and the pound appreciates by 1.33%; investment and net exports together crowd out £14bn."
          },
          {
            t: "chart",
            chart: {
              title: "IS-LM-BP at ε = 1, and after a £19bn fiscal expansion (floating rate)",
              xlabel: "output Y (£bn)",
              ylabel: "interest rate r (%)",
              series: [
                {
                  kind: "line",
                  x: [1900, 1905, 1910, 1915, 1920, 1925, 1930, 1935, 1940, 1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060, 2065, 2070, 2075, 2080, 2085, 2090, 2095, 2100],
                  y: [6.5, 6.425, 6.35, 6.275, 6.2, 6.125, 6.05, 5.975, 5.9, 5.825, 5.75, 5.675, 5.6, 5.525, 5.45, 5.375, 5.3, 5.225, 5.15, 5.075, 5, 4.925, 4.85, 4.775, 4.7, 4.625, 4.55, 4.475, 4.4, 4.325, 4.25, 4.175, 4.1, 4.025, 3.95, 3.875, 3.8, 3.725, 3.65, 3.575, 3.5],
                  label: "IS"
                },
                {
                  kind: "line",
                  x: [1900, 1905, 1910, 1915, 1920, 1925, 1930, 1935, 1940, 1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060, 2065, 2070, 2075, 2080, 2085, 2090, 2095, 2100],
                  y: [4, 4.05, 4.1, 4.15, 4.2, 4.25, 4.3, 4.35, 4.4, 4.45, 4.5, 4.55, 4.6, 4.65, 4.7, 4.75, 4.8, 4.85, 4.9, 4.95, 5, 5.05, 5.1, 5.15, 5.2, 5.25, 5.3, 5.35, 5.4, 5.45, 5.5, 5.55, 5.6, 5.65, 5.7, 5.75, 5.8, 5.85, 5.9, 5.95, 6],
                  label: "LM"
                },
                {
                  kind: "line",
                  x: [1900, 1905, 1910, 1915, 1920, 1925, 1930, 1935, 1940, 1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060, 2065, 2070, 2075, 2080, 2085, 2090, 2095, 2100],
                  y: [4.5, 4.525, 4.55, 4.575, 4.6, 4.625, 4.65, 4.675, 4.7, 4.725, 4.75, 4.775, 4.8, 4.825, 4.85, 4.875, 4.9, 4.925, 4.95, 4.975, 5, 5.025, 5.05, 5.075, 5.1, 5.125, 5.15, 5.175, 5.2, 5.225, 5.25, 5.275, 5.3, 5.325, 5.35, 5.375, 5.4, 5.425, 5.45, 5.475, 5.5],
                  label: "BP"
                },
                {
                  kind: "line",
                  x: [1900, 1905, 1910, 1915, 1920, 1925, 1930, 1935, 1940, 1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060, 2065, 2070, 2075, 2080, 2085, 2090, 2095, 2100],
                  y: [7, 6.925, 6.85, 6.775, 6.7, 6.625, 6.55, 6.475, 6.4, 6.325, 6.25, 6.175, 6.1, 6.025, 5.95, 5.875, 5.8, 5.725, 5.65, 5.575, 5.5, 5.425, 5.35, 5.275, 5.2, 5.125, 5.05, 4.975, 4.9, 4.825, 4.75, 4.675, 4.6, 4.525, 4.45, 4.375, 4.3, 4.225, 4.15, 4.075, 4],
                  label: "IS after G up and the pound up",
                  dashed: true
                },
                {
                  kind: "line",
                  x: [1900, 1905, 1910, 1915, 1920, 1925, 1930, 1935, 1940, 1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060, 2065, 2070, 2075, 2080, 2085, 2090, 2095, 2100],
                  y: [4.6, 4.625, 4.65, 4.675, 4.7, 4.725, 4.75, 4.775, 4.8, 4.825, 4.85, 4.875, 4.9, 4.925, 4.95, 4.975, 5, 5.025, 5.05, 5.075, 5.1, 5.125, 5.15, 5.175, 5.2, 5.225, 5.25, 5.275, 5.3, 5.325, 5.35, 5.375, 5.4, 5.425, 5.45, 5.475, 5.5, 5.525, 5.55, 5.575, 5.6],
                  label: "BP after the pound up",
                  dashed: true
                }
              ],
              marks: [
                {
                  x: 2000,
                  y: 5,
                  label: "E"
                },
                {
                  x: 2020,
                  y: 5.2,
                  label: "E′"
                }
              ]
            }
          },
          {
            t: "p",
            text: "The chart shows the story. G shifts IS right, the economy moves up along LM, and at the higher interest rate the economy sits above the old BP curve, in surplus. The pound appreciates, which cuts net exports: IS shifts partly back, and BP shifts up, until all three curves meet again at E′. If the pound did not move and the money supply stayed put, the multiplier would be 1 ÷ (0.45 + 30 × 0.01) = 1.33; the appreciation pulls it down to 1.05."
          },
          {
            t: "code",
            title: "Multipliers by solving, not by formula",
            code: `import numpy as np

c, b, m, n, k, h = 0.75, 30, 0.2, 300, 0.4, 40

def float_matrix(f):
    return np.array([[1 - c + m, b, n], [k, -h, 0], [-m, f, -n]])

print("   f   dY/dG  formula  dY/dM  d eps/dG")
for f in [0, 10, 20, 40, 100, 1000]:
    A = float_matrix(f)
    if abs(np.linalg.det(A)) < 1e-9:
        print("no unique solution")
        continue
    dG = np.linalg.solve(A, [1, 0, 0])
    dM = np.linalg.solve(A, [0, 1, 0])
    formula = 1 / ((1 - c) + k * (b + f) / h)
    de = round(100 * dG[2], 3) + 0.0
    print(f"{f:4d}  {dG[0]:6.3f}  {formula:7.3f}  {dM[0]:5.3f}"
          f"  {de:6.3f}%")`,
            output: `   f   dY/dG  formula  dY/dM  d eps/dG
   0   1.818    1.818  1.364  -0.121%
  10   1.538    1.538  1.538  -0.051%
  20   1.333    1.333  1.667   0.000%
  40   1.053    1.053  1.842   0.070%
 100   0.645    0.645  2.097   0.172%
1000   0.095    0.095  2.441   0.310%`,
            explain: [
              "Each column of A⁻¹ is the response of (Y, r, ε) to a unit change in one right-hand side. Solving with (1, 0, 0) gives the fiscal effects and (0, 1, 0) the monetary effects.",
              "The `formula` column reproduces the boxed result, a check on both the algebra and the code.",
              "Read down the table: as f grows, the fiscal multiplier falls from 1.82 (no capital mobility: NX cannot change, so the economy behaves as if closed) towards zero, while the monetary multiplier rises towards 1 ÷ k = 2.5.",
              "The sign of dε/dG flips at f = 20, where BP has the same slope as LM (m ÷ f = k ÷ h = 0.01). With less mobility a fiscal expansion causes a deficit and a depreciation; with more, a surplus and an appreciation."
            ]
          },
          {
            t: "check",
            q: "In this calibration, what happens to the pound after a fiscal expansion when f = 20, and why?",
            a: "Nothing: dε = 0. The economy moves up along LM with slope k ÷ h = 0.01, and BP has the same slope m ÷ f = 0.2 ÷ 20 = 0.01, so the new IS-LM point lies exactly on the old BP curve. Extra imports (m·dY) are exactly financed by extra inflows (f·dr), so there is no pressure on the pound."
          },
          {
            t: "chart",
            chart: {
              title: "How capital mobility changes the multipliers",
              xlabel: "capital mobility f (£bn of inflow per point of r − r*)",
              ylabel: "effect on Y per £1bn",
              series: [
                {
                  kind: "line",
                  x: [0.0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108, 110, 112, 114, 116, 118, 120, 122, 124, 126, 128, 130, 132, 134, 136, 138, 140, 142, 144, 146, 148, 150, 152, 154, 156, 158, 160, 162, 164, 166, 168, 170, 172, 174, 176, 178, 180, 182, 184, 186, 188, 190, 192, 194, 196, 198, 200],
                  y: [1.818, 1.754, 1.695, 1.639, 1.587, 1.538, 1.493, 1.449, 1.408, 1.37, 1.333, 1.299, 1.266, 1.235, 1.205, 1.176, 1.149, 1.124, 1.099, 1.075, 1.053, 1.031, 1.01, 0.9901, 0.9709, 0.9524, 0.9346, 0.9174, 0.9009, 0.885, 0.8696, 0.8547, 0.8403, 0.8264, 0.813, 0.8, 0.7874, 0.7752, 0.7634, 0.7519, 0.7407, 0.7299, 0.7194, 0.7092, 0.6993, 0.6897, 0.6803, 0.6711, 0.6623, 0.6536, 0.6452, 0.6369, 0.6289, 0.6211, 0.6135, 0.6061, 0.5988, 0.5917, 0.5848, 0.578, 0.5714, 0.565, 0.5587, 0.5525, 0.5464, 0.5405, 0.5348, 0.5291, 0.5236, 0.5181, 0.5128, 0.5076, 0.5025, 0.4975, 0.4926, 0.4878, 0.4831, 0.4785, 0.4739, 0.4695, 0.4651, 0.4608, 0.4566, 0.4525, 0.4484, 0.4444, 0.4405, 0.4367, 0.4329, 0.4292, 0.4255, 0.4219, 0.4184, 0.4149, 0.4115, 0.4082, 0.4049, 0.4016, 0.3984, 0.3953, 0.3922],
                  label: "fiscal, floating rate"
                },
                {
                  kind: "line",
                  x: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108, 110, 112, 114, 116, 118, 120, 122, 124, 126, 128, 130, 132, 134, 136, 138, 140, 142, 144, 146, 148, 150, 152, 154, 156, 158, 160, 162, 164, 166, 168, 170, 172, 174, 176, 178, 180, 182, 184, 186, 188, 190, 192, 194, 196, 198, 200],
                  y: [0.2899, 0.5128, 0.6897, 0.8333, 0.9524, 1.053, 1.138, 1.212, 1.277, 1.333, 1.384, 1.429, 1.469, 1.505, 1.538, 1.569, 1.596, 1.622, 1.645, 1.667, 1.687, 1.705, 1.723, 1.739, 1.754, 1.769, 1.782, 1.795, 1.807, 1.818, 1.829, 1.839, 1.849, 1.858, 1.867, 1.875, 1.883, 1.891, 1.898, 1.905, 1.911, 1.918, 1.924, 1.93, 1.935, 1.941, 1.946, 1.951, 1.956, 1.961, 1.965, 1.97, 1.974, 1.978, 1.982, 1.986, 1.99, 1.993, 1.997, 2, 2.003, 2.006, 2.01, 2.013, 2.016, 2.018, 2.021, 2.024, 2.026, 2.029, 2.031, 2.034, 2.036, 2.039, 2.041, 2.043, 2.045, 2.047, 2.049, 2.051, 2.053, 2.055, 2.057, 2.059, 2.061, 2.062, 2.064, 2.066, 2.067, 2.069, 2.071, 2.072, 2.074, 2.075, 2.077, 2.078, 2.079, 2.081, 2.082, 2.083],
                  label: "fiscal, fixed rate"
                },
                {
                  kind: "line",
                  x: [0.0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108, 110, 112, 114, 116, 118, 120, 122, 124, 126, 128, 130, 132, 134, 136, 138, 140, 142, 144, 146, 148, 150, 152, 154, 156, 158, 160, 162, 164, 166, 168, 170, 172, 174, 176, 178, 180, 182, 184, 186, 188, 190, 192, 194, 196, 198, 200],
                  y: [1.364, 1.404, 1.441, 1.475, 1.508, 1.538, 1.567, 1.594, 1.62, 1.644, 1.667, 1.688, 1.709, 1.728, 1.747, 1.765, 1.782, 1.798, 1.813, 1.828, 1.842, 1.856, 1.869, 1.881, 1.893, 1.905, 1.916, 1.927, 1.937, 1.947, 1.957, 1.966, 1.975, 1.983, 1.992, 2, 2.008, 2.016, 2.023, 2.03, 2.037, 2.044, 2.05, 2.057, 2.063, 2.069, 2.075, 2.081, 2.086, 2.092, 2.097, 2.102, 2.107, 2.112, 2.117, 2.121, 2.126, 2.13, 2.135, 2.139, 2.143, 2.147, 2.151, 2.155, 2.158, 2.162, 2.166, 2.169, 2.173, 2.176, 2.179, 2.183, 2.186, 2.189, 2.192, 2.195, 2.198, 2.201, 2.204, 2.207, 2.209, 2.212, 2.215, 2.217, 2.22, 2.222, 2.225, 2.227, 2.229, 2.232, 2.234, 2.236, 2.238, 2.241, 2.243, 2.245, 2.247, 2.249, 2.251, 2.253, 2.255],
                  label: "monetary, floating rate"
                }
              ],
              marks: [
                {
                  x: 20,
                  y: 1.333,
                  label: "BP as steep as LM"
                },
                {
                  x: 40,
                  y: 1.053,
                  label: "f = 40"
                }
              ]
            }
          },
          {
            t: "p",
            text: "Now fix the exchange rate. The central bank promises to buy or sell pounds at ε̄. Then ε is no longer an unknown, but the money supply is: if there is a surplus, the bank buys foreign currency with newly created pounds, so M rises; if there is a deficit, it sells reserves and takes pounds out of circulation, so M falls. In equilibrium, with no ongoing reserve flows, the economy must sit on BP, and M is whatever LM requires there. The same machinery works with a different list of unknowns: (Y, r, M/P)."
          },
          {
            t: "matrix",
            label: "Fixed rate, unknowns (Y, r, M/P):",
            rows: [["1 − c + m", "b", "0", "c₀ − cT + i₀ + G + x₀ − nε̄"], ["k", "−h", "−1", "0"], ["−m", "f", "0", "fr* − x₀ + nε̄"]],
            aug: 3
          },
          {
            t: "example",
            title: "The same fiscal expansion with a fixed pound",
            question: "With ε fixed at 1 and f = 40, G rises by £19bn. Find dY, dr and the change in the money supply.",
            steps: [
              "IS: 0.45·dY + 30·dr = 19. BP: −0.2·dY + 40·dr = 0, so dr = 0.005·dY (the economy moves along BP).",
              "Substitute: 0.45·dY + 0.15·dY = 19, so dY = 19 ÷ 0.6 = **31.67** and dr = **0.158** points. This is the boxed formula 1 ÷ (0.45 + 30 × 0.2 ÷ 40) = 1.667 times 19.",
              "LM: d(M/P) = k·dY − h·dr = 0.4 × 31.67 − 40 × 0.158 = 12.67 − 6.33 = **6.33**.",
              "Interpretation: the expansion pushes r up and pulls capital in. To stop the pound rising, the central bank buys foreign currency with £6.33bn of new money, and that monetary expansion supports output. Fiscal policy is stronger with a fixed rate than with a float (1.67 against 1.05)."
            ],
            answer: "Y rises by £31.7bn, r by 0.16 points, and the money supply must rise by £6.3bn to hold the pound fixed."
          },
          {
            t: "code",
            title: "Fixed rate: the money supply becomes an unknown",
            code: `import numpy as np

c0, c, T, i0, b, G = 150, 0.75, 400, 440, 30, 400
x0, m, n, k, h, f, r_w, eps = 660, 0.2, 300, 0.4, 40, 40, 4, 1.0

A = np.array([[1 - c + m, b, 0],
              [k, -h, -1],
              [-m, f, 0]])

def solve_fixed(G):
    d = [c0 - c * T + i0 + G + x0 - n * eps, 0,
         f * r_w - x0 + n * eps]
    return np.linalg.solve(A, d)

print(f"det A = {np.linalg.det(A):.1f}")
Y0, r0, M0 = solve_fixed(400)
Y1, r1, M1 = solve_fixed(419)
print(f"before: Y = {Y0:.2f}, r = {r0:.3f}, M/P = {M0:.2f}")
print(f"after:  Y = {Y1:.2f}, r = {r1:.3f}, M/P = {M1:.2f}")
print(f"dY/dG = {(Y1 - Y0) / 19:.3f}")`,
            output: `det A = 24.0
before: Y = 2000.00, r = 5.000, M/P = 600.00
after:  Y = 2031.67, r = 5.158, M/P = 606.33
dY/dG = 1.667`,
            explain: [
              "The third column of A now multiplies M/P: it appears only in LM, with coefficient −1 after moving it to the left.",
              "Expanding down the third column, whose only non-zero entry is the −1, gives det A = (1 − c + m)f + bm = 18 + 6 = 24: non-zero, so the fixed-rate equilibrium is unique. k and h have dropped out: LM now only decides M/P.",
              "Before the expansion the money supply that keeps ε = 1 is exactly 600, the value used under the float, so both regimes start from the same point.",
              "After it, M/P has risen to 606.33: the central bank has had to expand the money supply to defend the peg, which is why the multiplier is larger."
            ]
          },
          {
            t: "p",
            text: "Two lessons stand out. First, under a float the strength of fiscal policy depends on capital mobility through the race between BP and LM slopes, and m drops out entirely. Second, under a fixed rate the money supply is not a free policy choice: it is pinned down by the need to sit on BP. Push f towards infinity and both effects become stark, which is the **Mundell–Fleming** model of the next lesson."
          },
          {
            t: "note",
            text: "Pitfalls. (1) Under a float the BP curve **moves** with ε; do not hold BP fixed and look for a new intersection with IS and LM. (2) Above BP means surplus, below means deficit, whatever the slope. (3) The interest rates here are compared directly because expected depreciation is set to zero; with UIP and changing expectations (lesson 1, and Dornbusch at the end of the next unit) that extra term matters. (4) In the fixed-rate matrix M/P is an unknown, so it moves to the left with coefficient −1."
          }
        ],
        practice: [
          {
            q: "An economy has m = 0.25, n = 200, x₀ = 500, f = 50 and r* = 3. (a) Write the BP curve at ε = 1. (b) Is (Y, r) = (1200, 4) in surplus or deficit? (c) Compare the slope of BP with the slope of LM if k = 0.5 and h = 50.",
            a: "(a) r = 3 + (0.25Y + 200 − 500) ÷ 50 = 0.005Y − 3. (b) On BP at Y = 1200, r = 3. At r = 4: NX = 500 − 300 − 200 = 0 and CF = 50 × (4 − 3) = 50, so NX + CF = 50 > 0, a surplus (the point is above BP). (c) BP slope 0.25 ÷ 50 = 0.005; LM slope k ÷ h = 0.01. BP is flatter, so a fiscal expansion under a float leads to a surplus and an appreciation."
          },
          {
            q: "With c = 0.8, b = 20, k = 0.5, h = 25 and f = 30, find the floating-rate fiscal multiplier and the floating-rate monetary multiplier. What would each be with f = 0?",
            a: "Fiscal: 1 ÷ [0.2 + 0.5 × (20 + 30) ÷ 25] = 1 ÷ (0.2 + 1) = 0.833. Monetary: 1 ÷ [0.5 + 25 × 0.2 ÷ 50] = 1 ÷ 0.6 = 1.667. With f = 0: fiscal 1 ÷ (0.2 + 0.5 × 20 ÷ 25) = 1 ÷ 0.6 = 1.667; monetary 1 ÷ (0.5 + 25 × 0.2 ÷ 20) = 1 ÷ 0.75 = 1.333. Capital mobility halves the fiscal multiplier and raises the monetary one."
          },
          {
            q: "Using the lesson’s calibration, show that the determinant of the floating-rate matrix [[1 − c + m, b, n], [k, −h, 0], [−m, f, −n]] equals n[h(1 − c) + k(b + f)], and use Cramer’s rule to find dY/dG.",
            a: "Expand along the second row: det = −k × det[[b, n], [f, −n]] + (−h) × det[[1 − c + m, n], [−m, −n]] = −k(−bn − fn) − h(−(1 − c + m)n + mn) = kn(b + f) + hn(1 − c). So det = n[h(1 − c) + k(b + f)]. For dY/dG replace column 1 by (1, 0, 0): det[[1, b, n], [0, −h, 0], [0, f, −n]] = 1 × (hn − 0) = hn. So dY/dG = hn ÷ n[h(1 − c) + k(b + f)] = 1 ÷ [(1 − c) + k(b + f) ÷ h]. With the numbers: 40 × 300 ÷ 11 400 = 1.053."
          }
        ],
        exercises: [
          {
            task: "Solve IS-LM-BP under a floating rate for c₀ = 100, c = 0.8, T = 250, i₀ = 300, b = 25, G = 300, x₀ = 450, m = 0.15, n = 250, k = 0.5, h = 50, M/P = 650, f = 30, r* = 3. Print one line in the form `Y = …, r = …, eps = …` with Y to 1 decimal, r to 2 decimals and ε to 3 decimals.",
            starter: `import numpy as np

c0, c, T, i0, b, G = 100, 0.8, 250, 300, 25, 300
x0, m, n, k, h, MP, f, r_w = 450, 0.15, 250, 0.5, 50, 650, 30, 3

# build the 3x3 matrix A and the right-hand side d (rows: IS, LM, BP)
A = np.eye(3)
d = np.zeros(3)
Y, r, eps = np.linalg.solve(A, d)
print(f"Y = {Y:.1f}, r = {r:.2f}, eps = {eps:.3f}")`,
            hint: "Rows: IS (1 − c + m, b, n | c₀ − cT + i₀ + G + x₀), LM (k, −h, 0 | M/P), BP (−m, f, −n | f·r* − x₀).",
            solution: `import numpy as np

c0, c, T, i0, b, G = 100, 0.8, 250, 300, 25, 300
x0, m, n, k, h, MP, f, r_w = 450, 0.15, 250, 0.5, 50, 650, 30, 3

A = np.array([[1 - c + m, b, n], [k, -h, 0], [-m, f, -n]])
d = np.array([c0 - c * T + i0 + G + x0, MP, f * r_w - x0])
Y, r, eps = np.linalg.solve(A, d)
print(f"Y = {Y:.1f}, r = {r:.2f}, eps = {eps:.3f}")`,
            output: `Y = 1740.0, r = 4.40, eps = 0.924`
          },
          {
            task: "With c = 0.75, b = 30, m = 0.2, k = 0.4, h = 40, compute the floating-rate fiscal multiplier 1 ÷ [(1 − c) + k(b + f) ÷ h] and the fixed-rate fiscal multiplier 1 ÷ [(1 − c + m) + bm ÷ f] for f = 10, 40 and 160. Print one line per f in the form `f = 10: floating 1.538, fixed 0.952` (3 decimals).",
            starter: `c, b, m, k, h = 0.75, 30, 0.2, 0.4, 40

for f in [10, 40, 160]:
    floating = 0.0   # replace
    fixed = 0.0      # replace
    print(f"f = {f}: floating {floating:.3f}, fixed {fixed:.3f}")`,
            hint: "Code each formula exactly as written; brackets matter. More capital mobility weakens fiscal policy under a float and strengthens it under a fixed rate.",
            solution: `c, b, m, k, h = 0.75, 30, 0.2, 0.4, 40

for f in [10, 40, 160]:
    floating = 1 / ((1 - c) + k * (b + f) / h)
    fixed = 1 / ((1 - c + m) + b * m / f)
    print(f"f = {f}: floating {floating:.3f}, fixed {fixed:.3f}")`,
            output: `f = 10: floating 1.538, fixed 0.952
f = 40: floating 1.053, fixed 1.667
f = 160: floating 0.465, fixed 2.051`
          },
          {
            task: "Using the lesson’s calibration with a fixed rate ε = 1 (c₀ = 150, c = 0.75, T = 400, i₀ = 440, b = 30, x₀ = 660, m = 0.2, n = 300, k = 0.4, h = 40, f = 40, r* = 4), find the government spending G that gives Y = 2100. Solve IS and BP for G and r with numpy (unknowns G and r, Y known), then get M/P from LM. Print one line in the form `G = …, r = …, M/P = …` with 1, 2 and 1 decimals.",
            starter: `import numpy as np

c0, c, T, i0, b = 150, 0.75, 400, 440, 30
x0, m, n, k, h, f, r_w, eps = 660, 0.2, 300, 0.4, 40, 40, 4, 1.0
Y = 2100

# unknowns (G, r): IS gives -G + b*r = ..., BP gives f*r = ...
A = np.eye(2)
d = np.zeros(2)
G, r = np.linalg.solve(A, d)
MP = 0.0
print(f"G = {G:.1f}, r = {r:.2f}, M/P = {MP:.1f}")`,
            hint: "IS: (1 − c + m)Y + b·r + n·ε = c₀ − cT + i₀ + G + x₀, so −G + b·r = c₀ − cT + i₀ + x₀ − n·ε − (1 − c + m)Y. BP: f·r = f·r* − x₀ + n·ε + m·Y.",
            solution: `import numpy as np

c0, c, T, i0, b = 150, 0.75, 400, 440, 30
x0, m, n, k, h, f, r_w, eps = 660, 0.2, 300, 0.4, 40, 40, 4, 1.0
Y = 2100

A = np.array([[-1.0, b], [0.0, f]])
d = np.array([c0 - c * T + i0 + x0 - n * eps - (1 - c + m) * Y,
              f * r_w - x0 + n * eps + m * Y])
G, r = np.linalg.solve(A, d)
MP = k * Y - h * r
print(f"G = {G:.1f}, r = {r:.2f}, M/P = {MP:.1f}")`,
            output: `G = 460.0, r = 5.50, M/P = 620.0`
          }
        ]
      },
      {
        id: "econ-mundell-fleming",
        title: "Mundell–Fleming: policy with perfect capital mobility",
        summary: "Solve the Mundell–Fleming model under floating and fixed exchange rates, explain why fiscal policy fails under a float and monetary policy fails under a peg, and use the impossible trinity to read real exchange-rate regimes.",
        blocks: [
          {
            t: "p",
            text: "In the last lesson capital mobility f was a dial. Turn it all the way up. Today money can cross borders in seconds, and for a country like the UK, with deep financial markets and no capital controls, a gap between UK and world interest rates would draw in or push out vast sums almost instantly. In the limit f → ∞ the BP curve is flat at r = r*: the UK interest rate is pinned to the world rate. This is the **Mundell–Fleming model**, worked out by Robert Mundell and Marcus Fleming in the early 1960s; Mundell later received the Nobel prize, partly for this work. It describes a **small open economy**: small enough that its own policies do not move the world interest rate r*."
          },
          {
            t: "p",
            text: "Why does r = r* follow? Recall UIP from the first lesson: i − i* equals the expected depreciation. Mundell–Fleming assumes **static expectations** (nobody expects the exchange rate to change), so the expected depreciation is zero and i = i*. With prices fixed, nominal and real interest rates move together, so r = r*. Every other piece is the IS-LM-BP model you already have, with the BP equation replaced by this simple condition."
          },
          {
            t: "box",
            kind: "model",
            title: "The Mundell–Fleming model (small open economy, prices fixed)",
            text: [
              "IS*: Y = c₀ + c(Y − T) + i₀ − b·r* + G + x₀ − m·Y − n·ε, which rearranges to (1 − c + m)Y + n·ε = c₀ − cT + i₀ + G + x₀ − b·r*.",
              "LM*: M/P = k·Y − h·r*.",
              "**Perfect capital mobility**: r = r*. Any trade deficit is financed by whatever capital flow is needed.",
              "Floating rate: unknowns (Y, ε). Fixed rate: unknowns (Y, M/P).",
              "Calibration (illustrative): as in IS-LM-BP, with world rate r* = 5%. Then IS* is 0.45Y + 300ε = 1200 and LM* is 0.4Y = M/P + 200, with M/P = 600 and G = 400."
            ]
          },
          {
            t: "p",
            text: "Draw the model in a new diagram with output Y across and the exchange rate ε up. IS* slopes **down**: a stronger pound (ε up) cuts net exports, so equilibrium output is lower. LM* is **vertical**: with r fixed at r*, money-market equilibrium kY = M/P + h·r* allows only one level of output, whatever the exchange rate. That one fact drives the most famous results in international macroeconomics."
          },
          {
            t: "p",
            text: "In matrix form the floating-rate system is a 2 × 2 with unknowns (Y, ε). Its determinant is (1 − c + m) × 0 − n × k = −nk, never zero, so there is always a unique solution. Cramer’s rule makes the structure plain: Y = (M/P + h·r*) ÷ k comes from LM* alone, and then IS* decides ε. Output is set by the money market; the exchange rate takes whatever value makes goods demand equal that output."
          },
          {
            t: "matrix",
            label: "Floating rate, unknowns (Y, ε):",
            rows: [["1 − c + m", "n", "c₀ − cT + i₀ + G + x₀ − b·r*"], ["k", "0", "M/P + h·r*"]],
            aug: 2
          },
          {
            t: "matrix",
            label: "Fixed rate, unknowns (Y, M/P):",
            rows: [["1 − c + m", "0", "c₀ − cT + i₀ + G + x₀ − b·r* − n·ε̄"], ["k", "−1", "h·r*"]],
            aug: 2
          },
          {
            t: "example",
            title: "Fiscal expansion under a floating pound",
            question: "Starting from Y = 2000, ε = 1, the government raises G by £30bn. Find the new Y, ε and net exports.",
            steps: [
              "LM* has not moved (M/P and r* are unchanged), so Y = (600 + 40 × 5) ÷ 0.4 = 2000: **output does not change**.",
              "IS*: 0.45 × 2000 + 300ε = 1200 + 30, so 300ε = 330 and ε = **1.1**: the pound appreciates by 10%.",
              "Net exports: ΔNX = −m·ΔY − n·Δε = 0 − 300 × 0.1 = **−30**, exactly the rise in G.",
              "The story: extra spending pushes up the demand for money and puts upward pressure on r; the slightest rise above r* pulls in capital, which bids up the pound until net exports have fallen by as much as G rose. Crowding out is complete, and it works through the exchange rate, not through investment."
            ],
            answer: "Y stays at £2000bn, the pound rises 10% and net exports fall by £30bn: the fiscal multiplier is zero."
          },
          {
            t: "example",
            title: "Monetary expansion under a floating pound",
            question: "Instead, the Bank of England raises real money balances M/P by £20bn. Find the new Y, ε and NX, and check the national accounts.",
            steps: [
              "LM*: Y = (620 + 200) ÷ 0.4 = 2050, so **ΔY = 50** (= ΔM ÷ k = 20 ÷ 0.4).",
              "IS*: 0.45 × 2050 + 300ε = 1200, so ε = (1200 − 922.5) ÷ 300 = **0.925**: the pound depreciates by 7.5%.",
              "ΔNX = −0.2 × 50 − 300 × (−0.075) = −10 + 22.5 = **+12.5**.",
              "Check: ΔC = 0.75 × 50 = 37.5, ΔI = 0 (r is still 5%), ΔG = 0, so ΔY = 37.5 + 12.5 = 50 ✓.",
              "The extra money pushes r down a fraction, capital leaves, the pound falls and net exports rise. Monetary policy works, and works only through the exchange rate."
            ],
            answer: "Y rises by £50bn, the pound falls 7.5% and net exports rise by £12.5bn."
          },
          {
            t: "chart",
            chart: {
              title: "Mundell–Fleming with a floating pound: IS* and LM* in (Y, ε)",
              xlabel: "output Y (£bn)",
              ylabel: "real exchange rate ε",
              series: [
                {
                  kind: "line",
                  x: [1900, 1905, 1910, 1915, 1920, 1925, 1930, 1935, 1940, 1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060, 2065, 2070, 2075, 2080, 2085, 2090, 2095, 2100],
                  y: [1.15, 1.143, 1.135, 1.127, 1.12, 1.113, 1.105, 1.097, 1.09, 1.083, 1.075, 1.067, 1.06, 1.052, 1.045, 1.038, 1.03, 1.022, 1.015, 1.008, 1, 0.9925, 0.985, 0.9775, 0.97, 0.9625, 0.955, 0.9475, 0.94, 0.9325, 0.925, 0.9175, 0.91, 0.9025, 0.895, 0.8875, 0.88, 0.8725, 0.865, 0.8575, 0.85],
                  label: "IS*"
                },
                {
                  kind: "line",
                  x: [1900, 1905, 1910, 1915, 1920, 1925, 1930, 1935, 1940, 1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060, 2065, 2070, 2075, 2080, 2085, 2090, 2095, 2100],
                  y: [1.25, 1.242, 1.235, 1.228, 1.22, 1.212, 1.205, 1.198, 1.19, 1.183, 1.175, 1.167, 1.16, 1.153, 1.145, 1.137, 1.13, 1.123, 1.115, 1.107, 1.1, 1.093, 1.085, 1.077, 1.07, 1.062, 1.055, 1.048, 1.04, 1.032, 1.025, 1.018, 1.01, 1.002, 0.995, 0.9875, 0.98, 0.9725, 0.965, 0.9575, 0.95],
                  label: "IS* after G up £30bn",
                  dashed: true
                },
                {
                  kind: "line",
                  x: [2000, 2000],
                  y: [0.8, 1.2],
                  label: "LM*"
                },
                {
                  kind: "line",
                  x: [2050, 2050],
                  y: [0.8, 1.2],
                  label: "LM* after M/P up £20bn",
                  dashed: true
                }
              ],
              marks: [
                {
                  x: 2000,
                  y: 1,
                  label: "E"
                },
                {
                  x: 2000,
                  y: 1.1,
                  label: "fiscal: E′"
                },
                {
                  x: 2050,
                  y: 0.925,
                  label: "monetary: E″"
                }
              ]
            }
          },
          {
            t: "p",
            text: "Now fix the exchange rate at ε̄. The central bank must buy or sell any amount of pounds at that rate, so it gives up control of the money supply. With r = r* and ε = ε̄, IS* alone fixes Y = (c₀ − cT + i₀ + G + x₀ − b·r* − n·ε̄) ÷ (1 − c + m), and LM* then tells us what M/P must be. The verdicts swap. **Fiscal policy is strong**: an extra £30bn of G raises Y by 30 ÷ 0.45 = £66.7bn, the full open-economy multiplier, because neither the interest rate nor the exchange rate can rise to crowd anything out. The extra money demand is met by the central bank, which buys foreign currency with new pounds to stop the pound rising: M/P rises by k × 66.7 = £26.7bn."
          },
          {
            t: "p",
            text: "**Monetary policy is powerless.** Suppose the central bank prints pounds to buy bonds. The interest rate starts to fall below r*, capital flows out, and people sell pounds. To hold the peg the central bank must buy those pounds back with its foreign-currency reserves, which shrinks the money supply again. It ends where it started, with fewer reserves. The one monetary tool left is the peg itself: a **devaluation** (lowering ε̄) raises net exports and output."
          },
          {
            t: "box",
            kind: "theorem",
            title: "Mundell–Fleming verdicts (small open economy, perfect capital mobility)",
            text: [
              "Floating rate: dY/dG = 0 (complete crowding out through the exchange rate); dY/d(M/P) = 1 ÷ k.",
              "Fixed rate: dY/dG = 1 ÷ (1 − c + m), with the money supply rising alongside; dY/d(M/P) = 0 (the reserve flows undo it); a devaluation of dε̄ gives dY = −n·dε̄ ÷ (1 − c + m).",
              "These are the limits as f → ∞ of the IS-LM-BP multipliers: 1 ÷ [(1 − c) + k(b + f) ÷ h] → 0 and 1 ÷ [(1 − c + m) + bm ÷ f] → 1 ÷ (1 − c + m)."
            ]
          },
          {
            t: "code",
            title: "Both regimes as 2 × 2 systems",
            code: `import numpy as np

a, n, k, h, r_w = 0.45, 300, 0.4, 40, 5    # a = 1 - c + m
base = 800                                 # c0 - cT + i0 + x0 - b r*

def floating(G, MP):
    A = np.array([[a, n], [k, 0.0]])
    return np.linalg.solve(A, [base + G, MP + h * r_w])

def fixed(G, eps_bar):
    A = np.array([[a, 0.0], [k, -1.0]])
    return np.linalg.solve(A, [base + G - n * eps_bar, h * r_w])

Y0, e0 = floating(400, 600)
print(f"start: Y = {Y0:.1f}, eps = {e0:.3f}")
for name, G, MP in [("G + 30", 430, 600), ("M/P + 20", 400, 620)]:
    Y, e = floating(G, MP)
    dY = round(Y - Y0, 6) + 0.0
    print(f"floating, {name}: dY = {dY:5.1f}, d eps = {e - e0:+.3f}")
for name, G, eb in [("G + 30", 430, 1.0), ("devalue 10%", 400, 0.9)]:
    Y, MP = fixed(G, eb)
    print(f"fixed, {name}: dY = {Y - Y0:5.1f}, d(M/P) = {MP - 600:5.1f}")`,
            output: `start: Y = 2000.0, eps = 1.000
floating, G + 30: dY =   0.0, d eps = +0.100
floating, M/P + 20: dY =  50.0, d eps = -0.075
fixed, G + 30: dY =  66.7, d(M/P) =  26.7
fixed, devalue 10%: dY =  66.7, d(M/P) =  26.7`,
            explain: [
              "`base` collects every fixed autonomous term: 150 − 300 + 440 + 660 − 30 × 5 = 800 plus G = 400 gives the right-hand side 1200 of IS*. Writing it this way lets `G` vary on its own.",
              "In `floating` the unknowns are (Y, ε); the second row [k, 0] is LM*, which contains no ε. That zero is why Y is decided by money alone.",
              "In `fixed` the unknowns are (Y, M/P); the first row [a, 0] is IS*, which contains no M/P. That zero is why money cannot affect output.",
              "The devaluation and the fiscal expansion have the same effect here because a 0.1 cut in ε̄ raises net exports by 300 × 0.1 = 30 at every level of output, exactly like £30bn of G."
            ]
          },
          {
            t: "check",
            q: "Under a floating rate the government cuts taxes T by £10bn. Using the Mundell–Fleming calibration with c = 0.75, what happens to Y, ε and NX?",
            a: "Y does not change, because LM* is untouched. IS* shifts right by the extra consumption: c·ΔT = 7.5 more spending at every Y, so 300·Δε = 7.5 and the pound appreciates by 0.025 (2.5%). NX falls by 300 × 0.025 = £7.5bn, exactly offsetting the rise in consumption."
          },
          {
            t: "code",
            title: "Mundell–Fleming as the limit of IS-LM-BP",
            code: `c, b, m, k, h = 0.75, 30, 0.2, 0.4, 40

print("        f  float G  float M  fixed G")
for f in [10, 100, 1000, 10_000, 1_000_000]:
    float_G = 1 / ((1 - c) + k * (b + f) / h)
    float_M = 1 / (k + h * (1 - c) / (b + f))
    fixed_G = 1 / ((1 - c + m) + b * m / f)
    print(f"{f:9d}  {float_G:7.4f}  {float_M:7.4f}  {fixed_G:7.4f}")
print(f"limits:     0.0000  {1 / k:7.4f}  {1 / (1 - c + m):7.4f}")`,
            output: `        f  float G  float M  fixed G
       10   1.5385   1.5385   0.9524
      100   0.6452   2.0968   1.9608
     1000   0.0948   2.4408   2.1930
    10000   0.0099   2.4938   2.2193
  1000000   0.0001   2.4999   2.2222
limits:     0.0000   2.5000   2.2222`,
            explain: [
              "The three formulas are the IS-LM-BP multipliers from the last lesson, now evaluated for ever larger capital mobility f.",
              "The floating fiscal multiplier shrinks roughly like h ÷ (kf): each tenfold rise in f cuts it about tenfold.",
              "The other two approach 1 ÷ k = 2.5 and 1 ÷ (1 − c + m) = 2.2222, the Mundell–Fleming values. A model with perfect mobility is a good approximation once f is in the thousands, that is, when a 0.1-point interest gap moves £100bn or more."
            ]
          },
          {
            t: "p",
            text: "Under a peg, how fast does a monetary expansion unwind? With perfect mobility, instantly. With high but finite mobility it takes a little time, and we can watch it. Use the IS-LM-BP model with the pound fixed at ε = 1. Each month the payments balance S = NX + CF, measured from the starting equilibrium where it is zero, changes the central bank’s reserves, and since reserves are bought and sold with pounds, the money supply changes by the same amount. The money supply then follows a **first-order difference equation**, the subject of the next unit’s first lesson."
          },
          {
            t: "code",
            title: "A peg drains a monetary expansion away",
            code: `import numpy as np
from bedrock import plot, show

def payments_balance(MP, f):
    A = np.array([[0.45, 30], [0.4, -40]])   # IS and LM at eps = 1
    Y, r = np.linalg.solve(A, [1050, MP])
    return -0.2 * (Y - 2000) + f * (r - 5)

for f in [40, 400]:
    MP, path = 620.0, []
    for month in range(25):
        path.append(MP)
        MP = MP + payments_balance(MP, f) / 12
    print(f"f = {f}: M/P after 3, 6, 12 months ="
          f" {path[3]:.1f}, {path[6]:.1f}, {path[12]:.1f}")
    plot(list(range(25)), path, label=f"f = {f}")
show(title="Money supply under a peg after a £20bn expansion",
     xlabel="months", ylabel="M/P (£bn)")`,
            output: `f = 40: M/P after 3, 6, 12 months = 616.3, 613.2, 608.7
f = 400: M/P after 3, 6, 12 months = 602.3, 600.3, 600.0`,
            explain: [
              "`payments_balance` solves IS-LM for the current money supply at ε = 1, then measures NX + CF relative to the starting point (Y = 2000, r = 5).",
              "A deficit (negative S) is a yearly flow, so one month removes S ÷ 12 of reserves and of money: `MP + payments_balance(MP, f) / 12`.",
              "With f = 40 each month closes about 6.7% of the gap, so two-thirds of the expansion is still there after six months. With f = 400 about half the gap goes each month, and within a quarter almost all of the expansion has gone. As f → ∞ it would vanish at once: the Mundell–Fleming result."
            ]
          },
          {
            t: "box",
            kind: "theorem",
            title: "The impossible trinity (the policy trilemma)",
            text: [
              "A country cannot have all three at once: (1) a **fixed exchange rate**, (2) **free capital movement**, (3) an **independent monetary policy**.",
              "Reason: with free capital movement UIP gives i = i* + expected depreciation. A credible peg makes the expected depreciation zero, so i = i*, and the interest rate can no longer be set at home.",
              "Every regime gives one up: a float gives up (1), capital controls give up (2), and a currency union or currency board gives up (3)."
            ]
          },
          {
            t: "p",
            text: "The trinity organises the real world. The UK lets the pound float and sets Bank Rate to hit an inflation target, keeping capital movement free: it gives up a fixed rate. Euro-area countries share a currency with free capital movement: none of them has its own monetary policy. Hong Kong has pegged its dollar to the US dollar through a currency board since 1983, so its interest rates follow US rates. China long combined a managed exchange rate with controls on capital movement. The UK has also tried a peg: it joined the European Exchange Rate Mechanism in 1990 and left in September 1992, when, despite emergency rises in interest rates, it could not hold sterling within its band while its own economy needed lower rates. A month later it adopted an inflation target, and the floating pound has been the regime since."
          },
          {
            t: "p",
            text: "Keep the model’s limits in mind. Prices are fixed, so it is a short-run model: in the long run, as in **AD-AS**, prices adjust and money is neutral. Expectations are static, which is why r must equal r* exactly; once markets expect the pound to move, UIP allows a gap, and that gap is how the Bank of England can set Bank Rate apart from other countries’ rates while capital moves freely. Making those expectations forward-looking leads to Dornbusch’s **overshooting** model at the end of the next unit. Finally, the UK is small relative to world capital markets, but a large economy such as the US can move r* itself, which softens the stark results."
          },
          {
            t: "note",
            text: "Pitfalls. (1) Under a float, fiscal policy does not fail because of higher interest rates: r stays at r*; it fails because the pound appreciates. (2) Under a peg the money supply is endogenous; \"the central bank raises M\" is a temporary event, not a policy. (3) The results are for a **small** economy with **perfect** capital mobility; with finite f use IS-LM-BP. (4) Watch the sign convention: ε up is a stronger pound."
          }
        ],
        practice: [
          {
            q: "In the Mundell–Fleming model with a floating rate, (1 − c + m) = 0.4, n = 200, k = 0.5, h = 50, r* = 4 and M/P = 800. (a) Find Y. (b) If IS* is 0.4Y + 200ε = 600 + G with G = 300, find ε. (c) G rises by 20: find the new Y and ε.",
            a: "(a) LM*: 0.5Y = 800 + 50 × 4 = 1000, so Y = 2000. (b) 0.4 × 2000 + 200ε = 900, so 200ε = 100 and ε = 0.5. (c) Y stays at 2000; 200ε = 920 − 800 = 120, so ε = 0.6: the pound appreciates by 0.1 and net exports fall by 200 × 0.1 = 20, exactly the rise in G."
          },
          {
            q: "Same economy but the exchange rate is fixed at ε̄ = 0.5. (a) Find the effect on Y and on M/P of a rise in G of 20. (b) Find the effect on Y of a devaluation to ε̄ = 0.45.",
            a: "(a) IS*: 0.4·ΔY = 20, so ΔY = 50. LM*: Δ(M/P) = k·ΔY = 0.5 × 50 = 25; the central bank must create £25bn of money to hold the peg. (b) Net exports rise by n × 0.05 = 200 × 0.05 = 10 at every Y, so ΔY = 10 ÷ 0.4 = 25."
          },
          {
            q: "Under a floating rate, the government imposes a tariff that cuts imports, raising x₀ by £15bn at every exchange rate. Use the Mundell–Fleming model to find the effects on Y, ε and NX. Does the tariff improve the trade balance?",
            a: "LM* is unchanged, so Y is unchanged. IS* shifts right by 15, so n·Δε = 15: the pound appreciates. Then ΔNX = Δx₀ − m·ΔY − n·Δε = 15 − 0 − 15 = 0. The trade balance does not improve at all: the appreciation cuts exports and raises other imports until NX is back where it was. Under a fixed rate, by contrast, Y would rise by 15 ÷ (1 − c + m) and NX would improve."
          },
          {
            q: "For each regime, say which corner of the impossible trinity is given up: (a) a country pegs to the euro and bans residents from holding foreign bank accounts; (b) a country joins a monetary union; (c) a country floats its currency and has no capital controls.",
            a: "(a) Free capital movement is given up; this lets it peg and still set its own interest rate, within limits. (b) Independent monetary policy is given up; it keeps a fixed rate (a single currency) and free capital movement. (c) The fixed exchange rate is given up; it keeps free capital movement and its own monetary policy, like the UK."
          }
        ],
        exercises: [
          {
            task: "Write `mf_floating(G, MP)` that solves the floating-rate Mundell–Fleming model 0.45Y + 300ε = 800 + G, 0.4Y = MP + 200 with numpy and returns (Y, ε). Print the results for (G, MP) = (400, 600), (450, 600) and (400, 640), one line each in the form `G = 400, M/P = 600: Y = 2000.0, eps = 1.000`.",
            starter: `import numpy as np

def mf_floating(G, MP):
    # build A (rows IS*, LM*) and the right-hand side, then solve
    return 0.0, 0.0

for G, MP in [(400, 600), (450, 600), (400, 640)]:
    Y, eps = mf_floating(G, MP)
    print(f"G = {G}, M/P = {MP}: Y = {Y:.1f}, eps = {eps:.3f}")`,
            hint: "A = [[0.45, 300], [0.4, 0]] and the right-hand side is [800 + G, MP + 200].",
            solution: `import numpy as np

def mf_floating(G, MP):
    A = np.array([[0.45, 300.0], [0.4, 0.0]])
    Y, eps = np.linalg.solve(A, [800 + G, MP + 200])
    return Y, eps

for G, MP in [(400, 600), (450, 600), (400, 640)]:
    Y, eps = mf_floating(G, MP)
    print(f"G = {G}, M/P = {MP}: Y = {Y:.1f}, eps = {eps:.3f}")`,
            output: `G = 400, M/P = 600: Y = 2000.0, eps = 1.000
G = 450, M/P = 600: Y = 2000.0, eps = 1.167
G = 400, M/P = 640: Y = 2100.0, eps = 0.850`
          },
          {
            task: "Under a fixed rate the same economy has unknowns (Y, M/P): 0.45Y = 800 + G − 300ε̄ and 0.4Y − M/P = 200. For (G, ε̄) = (400, 1.0), (430, 1.0) and (400, 0.95), print one line each in the form `G = 400, eps = 1.00: Y = 2000.0, M/P = 600.0`.",
            starter: `def mf_fixed(G, eps_bar):
    Y = 0.0    # from IS*
    MP = 0.0   # from LM*
    return Y, MP

for G, eb in [(400, 1.0), (430, 1.0), (400, 0.95)]:
    Y, MP = mf_fixed(G, eb)
    print(f"G = {G}, eps = {eb:.2f}: Y = {Y:.1f}, M/P = {MP:.1f}")`,
            hint: "IS* alone gives Y = (800 + G − 300ε̄) ÷ 0.45; then M/P = 0.4Y − 200.",
            solution: `def mf_fixed(G, eps_bar):
    Y = (800 + G - 300 * eps_bar) / 0.45
    MP = 0.4 * Y - 200
    return Y, MP

for G, eb in [(400, 1.0), (430, 1.0), (400, 0.95)]:
    Y, MP = mf_fixed(G, eb)
    print(f"G = {G}, eps = {eb:.2f}: Y = {Y:.1f}, M/P = {MP:.1f}")`,
            output: `G = 400, eps = 1.00: Y = 2000.0, M/P = 600.0
G = 430, eps = 1.00: Y = 2066.7, M/P = 626.7
G = 400, eps = 0.95: Y = 2033.3, M/P = 613.3`
          },
          {
            task: "Repeat the reserve-drain simulation: start from M/P = 620 under a peg, and each month add S ÷ 12 to M/P, where S = −0.2(Y − 2000) + f(r − 5) and (Y, r) solve 0.45Y + 30r = 1050, 0.4Y − 40r = M/P. For f = 100, print the number of months until M/P is first below 601, in the form `f = 100: below 601 after N months`, with your count in place of N.",
            starter: `import numpy as np

def payments_balance(MP, f):
    A = np.array([[0.45, 30], [0.4, -40]])
    Y, r = np.linalg.solve(A, [1050, MP])
    return 0.0   # replace with S

f, MP, months = 100, 620.0, 0
# loop until MP < 601, adding S / 12 each month
print(f"f = {f}: below 601 after {months} months")`,
            hint: "Use a while loop: while MP >= 601, update MP and add 1 to months.",
            solution: `import numpy as np

def payments_balance(MP, f):
    A = np.array([[0.45, 30], [0.4, -40]])
    Y, r = np.linalg.solve(A, [1050, MP])
    return -0.2 * (Y - 2000) + f * (r - 5)

f, MP, months = 100, 620.0, 0
while MP >= 601:
    MP = MP + payments_balance(MP, f) / 12
    months += 1
print(f"f = {f}: below 601 after {months} months")`,
            output: `f = 100: below 601 after 20 months`
          }
        ]
      }
    ]
  },
  {
    id: "econ-dynamics",
    title: "Dynamic models",
    summary: "Difference and differential equations for the economy over time: the cobweb, the multiplier–accelerator, IS-LM adjustment and exchange-rate overshooting, with stability read from eigenvalues.",
    lessons: [
      {
        id: "econ-difference-equations",
        title: "First-order difference equations and the cobweb",
        summary: "Solve first-order linear difference equations, read stability and oscillation from the coefficient, and apply them to a lagged Keynesian cross, the cobweb model of farm prices and a first two-variable system.",
        blocks: [
          {
            t: "p",
            text: "So far every model in this class has been **static**: we found an equilibrium and compared equilibria (comparative statics). That leaves two questions open. Does the economy actually reach the equilibrium after a shock? And what does it do on the way? Answering them needs **dynamics**: equations that link a variable this period to its value last period. You met one already in **The Phillips curve**, where adaptive expectations updated expected inflation each year. This unit builds the tools properly: first-order difference equations here, second-order ones and matrices next, then differential equations and eigenvalues in the last lesson."
          },
          {
            t: "p",
            text: "Start with a concrete case: the Keynesian cross with a lag. Suppose households spend out of **last** period’s income, because pay arrives after the work is done: Cₜ = c₀ + c(Yₜ₋₁ − T). Investment I and government spending G are fixed. Then output this period is Yₜ = Cₜ + I + G = cYₜ₋₁ + A, where A = c₀ − cT + I + G is autonomous spending. Take c = 0.75 and A = £500bn (illustrative). If Y were steady, Y = 0.75Y + 500, so Y = 500 ÷ 0.25 = £2000bn: the Keynesian-cross equilibrium from **The Keynesian cross**. If the economy starts at Y₀ = 1800, then Y₁ = 0.75 × 1800 + 500 = 1850, Y₂ = 1887.5, Y₃ = 1915.6, creeping up towards 2000."
          },
          {
            t: "p",
            text: "Look at the gaps from 2000: 200, 150, 112.5, 84.4. Each is 0.75 times the one before. That is not luck, and it is the whole secret of first-order linear equations. Subtract the steady state from both sides: Yₜ − 2000 = 0.75Yₜ₋₁ + 500 − (0.75 × 2000 + 500) = 0.75(Yₜ₋₁ − 2000). The gap obeys the simplest rule there is: multiply by 0.75 each period."
          },
          {
            t: "box",
            kind: "definition",
            title: "First-order linear difference equation",
            text: [
              "An equation yₜ₊₁ = a·yₜ + b, with constants a and b, that gives each value from the one before. With a starting value y₀ it determines the whole path.",
              "A **fixed point** (steady state) y* satisfies y* = a·y* + b, so `y* = b ÷ (1 − a)` when a ≠ 1.",
              "The **deviation** xₜ = yₜ − y* obeys xₜ₊₁ = a·xₜ, so xₜ = aᵗx₀ and the solution is `yₜ = y* + aᵗ(y₀ − y*)`."
            ]
          },
          {
            t: "p",
            text: "Why is the solution right? By induction. It holds at t = 0, since a⁰ = 1. If it holds at t, then yₜ₊₁ = a·yₜ + b = a·y* + aᵗ⁺¹(y₀ − y*) + b, and a·y* + b = y* by the definition of the fixed point, so yₜ₊₁ = y* + aᵗ⁺¹(y₀ − y*), which is the formula at t + 1. Everything about the path is in the powers aᵗ: a geometric sequence (see **Exponential growth**)."
          },
          {
            t: "example",
            title: "The lagged Keynesian cross",
            question: "With Yₜ = 0.75Yₜ₋₁ + 500 and Y₀ = 1800, find Yₜ in closed form, Y₅, and the first period in which output is within £1bn of equilibrium.",
            steps: [
              "Fixed point: Y* = 500 ÷ (1 − 0.75) = 2000.",
              "Solution: Yₜ = 2000 + 0.75ᵗ(1800 − 2000) = **2000 − 200 × 0.75ᵗ**.",
              "Y₅ = 2000 − 200 × 0.2373 = 2000 − 47.46 = **1952.54**.",
              "Within £1bn: 200 × 0.75ᵗ < 1, so 0.75ᵗ < 0.005. Take logs (both sides of the inequality are positive, and ln 0.75 < 0 flips it): t > ln 0.005 ÷ ln 0.75 = 18.4, so **t = 19**."
            ],
            answer: "Yₜ = 2000 − 200 × 0.75ᵗ; Y₅ ≈ 1952.5; output is within £1bn of equilibrium from period 19."
          },
          {
            t: "p",
            text: "There is a second way to see the same numbers, and it connects to **The Keynesian cross**. If G rises by £50bn in period 1 and stays there, output rises by 50 in period 1, by 50 + 0.75 × 50 in period 2, and by 50(1 + 0.75 + 0.75² + … + 0.75ᵗ⁻¹) = 50(1 − 0.75ᵗ) ÷ 0.25 by period t. That is the geometric series of spending rounds, now unrolled in time; as t → ∞ it tends to 50 ÷ 0.25 = 200, the full multiplier. The difference equation is the multiplier process with a clock attached."
          },
          {
            t: "code",
            title: "Iterate, then compare with the closed form",
            code: `c, A, Y = 0.75, 500.0, 1800.0
Y_star = A / (1 - c)
print("t   iterated   formula")
for t in range(1, 6):
    Y = c * Y + A
    formula = Y_star + c ** t * (1800 - Y_star)
    print(f"{t}  {Y:9.3f}  {formula:8.3f}")

# first period within 1 of equilibrium
t, Y = 0, 1800.0
while abs(Y - Y_star) >= 1:
    Y = c * Y + A
    t += 1
print(f"within 1 of {Y_star:.0f} from period {t}")`,
            output: `t   iterated   formula
1   1850.000  1850.000
2   1887.500  1887.500
3   1915.625  1915.625
4   1936.719  1936.719
5   1952.539  1952.539
within 1 of 2000 from period 19`,
            explain: [
              "The loop applies the rule Yₜ = cYₜ₋₁ + A five times; the `formula` column is Y* + cᵗ(Y₀ − Y*). They agree exactly, as the induction proof promised.",
              "The `while` loop counts periods until the gap is below 1, confirming the answer 19 from the logarithm calculation.",
              "Because 0.75 is not close to 1, convergence is fairly quick: each period removes a quarter of the remaining gap. With c = 0.95 it would remove only a twentieth, and adjustment would drag on for decades."
            ]
          },
          {
            t: "box",
            kind: "theorem",
            title: "Stability of yₜ₊₁ = a·yₜ + b",
            text: [
              "If **|a| < 1** the fixed point is **stable**: yₜ → y* from every starting value, because aᵗ → 0.",
              "If **|a| > 1** it is **unstable**: any starting gap grows without limit.",
              "If **a > 0** the path is **monotone** (the gap keeps its sign); if **a < 0** it **oscillates** (the sign flips every period).",
              "Edge cases: a = 1 gives yₜ = y₀ + bt (no fixed point unless b = 0); a = −1 gives a two-period cycle between y₀ and b − y₀; a = 0 reaches y* in one step."
            ]
          },
          {
            t: "chart",
            chart: {
              title: "Deviation from the fixed point, xₜ = aᵗx₀ with x₀ = 1",
              xlabel: "period t",
              ylabel: "deviation xₜ",
              series: [
                {
                  kind: "line",
                  x: [0.0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                  y: [1, 0.7, 0.49, 0.343, 0.2401, 0.1681, 0.1176, 0.08235, 0.05765, 0.04035, 0.02825, 0.01977, 0.01384],
                  label: "a = 0.7: monotone, stable"
                },
                {
                  kind: "line",
                  x: [0.0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                  y: [1, -0.7, 0.49, -0.343, 0.2401, -0.1681, 0.1176, -0.08235, 0.05765, -0.04035, 0.02825, -0.01977, 0.01384],
                  label: "a = −0.7: oscillating, stable"
                },
                {
                  kind: "line",
                  x: [0.0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                  y: [1, 1.1, 1.21, 1.331, 1.464, 1.611, 1.772, 1.949, 2.144, 2.358, 2.594, 2.853, 3.138],
                  label: "a = 1.1: monotone, unstable",
                  dashed: true
                },
                {
                  kind: "line",
                  x: [0.0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                  y: [1, -1.1, 1.21, -1.331, 1.464, -1.611, 1.772, -1.949, 2.144, -2.358, 2.594, -2.853, 3.138],
                  label: "a = −1.1: oscillating, unstable",
                  dashed: true
                }
              ]
            }
          },
          {
            t: "code",
            title: "Four kinds of behaviour",
            code: `from bedrock import plot, show

def path(a, b, y0, n):
    ys = [y0]
    for t in range(n):
        ys.append(a * ys[-1] + b)
    return ys

for a in [0.7, -0.7, 1.1, -1.1]:
    ys = path(a, 0.0, 1.0, 12)
    first = ", ".join(f"{y:.2f}" for y in ys[:5])
    print(f"a = {a:4}: {first}, ...  y12 = {ys[12]:.3f}")
    plot(list(range(13)), ys, label=f"a = {a}")
show(title="Deviation paths x(t) = a^t", xlabel="t", ylabel="x(t)")`,
            output: `a =  0.7: 1.00, 0.70, 0.49, 0.34, 0.24, ...  y12 = 0.014
a = -0.7: 1.00, -0.70, 0.49, -0.34, 0.24, ...  y12 = 0.014
a =  1.1: 1.00, 1.10, 1.21, 1.33, 1.46, ...  y12 = 3.138
a = -1.1: 1.00, -1.10, 1.21, -1.33, 1.46, ...  y12 = 3.138`,
            explain: [
              "With b = 0 the fixed point is 0, so these are the deviations xₜ = aᵗ themselves.",
              "a = 0.7 and a = −0.7 both shrink, by the same factor |a| each period; the negative one flips sign every time, so it zig-zags towards 0.",
              "a = 1.1 and a = −1.1 both grow by 10% per period. After 12 periods the gap is 1.1¹² ≈ 3.14 times its starting size, positive for both because 12 is even."
            ]
          },
          {
            t: "check",
            q: "For yₜ₊₁ = −1.2yₜ + 11 with y₀ = 4, find the fixed point and describe the path.",
            a: "y* = 11 ÷ (1 + 1.2) = 5. The gap starts at −1 and is multiplied by −1.2 each period: +1.2, −1.44, +1.73, … So y goes 4, 6.2, 3.56, 6.73, …: an oscillation around 5 that grows, because |a| = 1.2 > 1."
          },
          {
            t: "p",
            text: "Now a market where the lag is built into the technology. Farmers must decide how many potatoes to plant a year before they can sell them, so this year’s supply depends on the price they saw **last** year: they use the naive expectation that next year’s price will equal this year’s. Demand depends on this year’s price, and the price adjusts each year so that the harvest is sold. This is the **cobweb model**, named after the picture it draws."
          },
          {
            t: "box",
            kind: "model",
            title: "The cobweb model",
            text: [
              "Demand: Qᵈₜ = α − β·Pₜ. Supply: Qˢₜ = γ + δ·Pₜ₋₁ (planted at last year’s price). Clearing: Qᵈₜ = Qˢₜ.",
              "So α − βPₜ = γ + δPₜ₋₁, which gives **Pₜ = (α − γ) ÷ β − (δ ÷ β)·Pₜ₋₁**: a first-order equation with **a = −δ ÷ β**.",
              "Equilibrium price P* = (α − γ) ÷ (β + δ). Because a < 0 the price always **oscillates**; it converges if and only if **δ < β**, that is, supply responds to price less strongly than demand does."
            ]
          },
          {
            t: "example",
            title: "A potato market",
            question: "Demand is Q = 100 − 2P and supply is Qₜ = 10 + Pₜ₋₁ (Q in thousand tonnes, P in £ per sack, illustrative). Last year’s price was P₀ = £20. Find the equilibrium, the solution, and the prices for the next three years.",
            steps: [
              "Clearing: 100 − 2Pₜ = 10 + Pₜ₋₁, so Pₜ = 45 − 0.5Pₜ₋₁. Here a = −δ ÷ β = −1 ÷ 2 = −0.5.",
              "Fixed point: P* = 45 ÷ 1.5 = **£30**, with Q* = 100 − 60 = **40** thousand tonnes.",
              "Solution: Pₜ = 30 + (−0.5)ᵗ(20 − 30) = **30 − 10(−0.5)ᵗ**.",
              "Year 1: farmers planted at £20, so the harvest is 30; to sell 30 the price must be P₁ = (100 − 30) ÷ 2 = £35. Year 2: harvest 45, P₂ = £27.50. Year 3: harvest 37.5, P₃ = £31.25. The formula agrees: 30 − 10(−0.5)³ = 31.25.",
              "Since |a| = 0.5 < 1 the swings halve each year: a damped cobweb."
            ],
            answer: "P* = £30, Pₜ = 30 − 10(−0.5)ᵗ: prices £35, £27.50, £31.25, converging with alternating swings."
          },
          {
            t: "chart",
            chart: {
              title: "The cobweb: demand Q = 100 − 2P, supply Qₜ = 10 + Pₜ₋₁",
              xlabel: "quantity Q (thousand tonnes)",
              ylabel: "price P (£ per sack)",
              series: [
                {
                  kind: "line",
                  x: [25, 50],
                  y: [37.5, 25],
                  label: "demand"
                },
                {
                  kind: "line",
                  x: [25, 50],
                  y: [15, 40],
                  label: "supply (last year’s price)"
                },
                {
                  kind: "line",
                  x: [30, 30, 45, 45, 37.5, 37.5, 41.25, 41.25, 39.38, 39.38, 40.31, 40.31, 39.84, 39.84, 40.08, 40.08],
                  y: [20, 35, 35, 27.5, 27.5, 31.25, 31.25, 29.38, 29.38, 30.31, 30.31, 29.84, 29.84, 30.08, 30.08, 29.96],
                  label: "path from P₀ = 20",
                  dashed: true
                }
              ],
              marks: [
                {
                  x: 40,
                  y: 30,
                  label: "E"
                },
                {
                  x: 30,
                  y: 20,
                  label: "start"
                },
                {
                  x: 30,
                  y: 35,
                  label: "P₁ = 35"
                },
                {
                  x: 45,
                  y: 27.5,
                  label: "P₂ = 27.5"
                }
              ]
            }
          },
          {
            t: "p",
            text: "The diagram explains the name. Start at last year’s price £20 and go across to the supply line: farmers plant 30. Go up to the demand line: 30 thousand tonnes sell only at £35. Across to supply: next year they plant 45. Down to demand: the price falls to £27.50. The path spirals inwards because the supply line is steeper than the demand line in this picture (slopes 1 and −0.5 in the (Q, P) plane), which is the same as δ < β. Make supply more responsive, for example Qₜ = −50 + 3Pₜ₋₁, and a = −1.5: the same equilibrium at (40, 30), but the web spirals outwards, and prices swing ever more wildly until something not in the model, such as a price that cannot fall below zero, stops them."
          },
          {
            t: "code",
            title: "Simulating stable and unstable cobwebs",
            code: `from bedrock import plot, show

def cobweb(alpha, beta, gamma, delta, P0, years):
    prices = [P0]
    for t in range(years):
        Q = gamma + delta * prices[-1]       # planted last year
        prices.append((alpha - Q) / beta)    # price that sells Q
    return prices

stable = cobweb(100, 2, 10, 1, 20.0, 10)
unstable = cobweb(100, 2, -50, 3, 28.0, 10)
print("stable:  ", ", ".join(f"{p:.2f}" for p in stable[:6]))
print("unstable:", ", ".join(f"{p:.2f}" for p in unstable[:6]))
plot(list(range(11)), stable, label="delta = 1 < beta = 2")
plot(list(range(11)), unstable, label="delta = 3 > beta = 2")
show(title="Cobweb prices", xlabel="year", ylabel="price (£)")`,
            output: `stable:   20.00, 35.00, 27.50, 31.25, 29.38, 30.31
unstable: 28.00, 33.00, 25.50, 36.75, 19.88, 45.19`,
            explain: [
              "`cobweb` follows the economics step by step: the harvest Q is fixed by last year’s price, then the price is whatever makes demand α − βP equal that harvest.",
              "The stable market reproduces the worked example: 20, 35, 27.5, 31.25, … converging to 30.",
              "The unstable market starts only £2 from equilibrium, but the gap is multiplied by −1.5 each year: −2, 3, −4.5, 6.75, … By year 5 the price is about £45 and by year 6 about £7."
            ]
          },
          {
            t: "p",
            text: "The cobweb’s instability comes from farmers’ naive forecasts. Suppose instead they use **adaptive expectations**, as in **The Phillips curve**: Pᵉₜ₊₁ = Pᵉₜ + λ(Pₜ − Pᵉₜ), with 0 < λ ≤ 1, and plant at the expected price. Substituting the market-clearing price Pₜ = (α − γ − δPᵉₜ) ÷ β gives a first-order equation in the expectation with coefficient **a = 1 − λ(1 + δ ÷ β)**. With λ = 1 (naive) this is −δ ÷ β again. Stability needs −1 < a < 1, which means **λ < 2β ÷ (β + δ)**. In the unstable market (β = 2, δ = 3) any λ below 0.8 stabilises it: farmers who adjust their forecasts only partly towards the latest price stop chasing their own tails."
          },
          {
            t: "example",
            title: "Adaptive expectations tame the cobweb",
            question: "In the market with demand Q = 100 − 2P and supply Qₜ = −50 + 3Pᵉₜ, farmers update expectations with λ = 0.5. Find the coefficient a and decide whether the market is stable.",
            steps: [
              "a = 1 − λ(1 + δ ÷ β) = 1 − 0.5 × (1 + 1.5) = 1 − 1.25 = **−0.25**.",
              "|a| = 0.25 < 1, so expected prices, and therefore harvests and prices, converge to the equilibrium (P* = 30, Q* = 40).",
              "Check the threshold: 2β ÷ (β + δ) = 4 ÷ 5 = 0.8, and λ = 0.5 is below it."
            ],
            answer: "a = −0.25: the market is stable, with gaps shrinking to a quarter (and flipping sign) every year."
          },
          {
            t: "p",
            text: "Many economic models have several variables that feed into each other, and the same idea carries over: write the state as a vector, xₜ₊₁ = Axₜ + b. The fixed point solves x* = Ax* + b, so x* = (I − A)⁻¹b, and the deviations obey xₜ − x* = Aᵗ(x₀ − x*). Powers of a matrix are worked out with its eigenvalues (the **Eigenvalues and eigenvectors** topic and the diagonalisation lesson of the Matrix algebra class): the system is stable when **every eigenvalue has |λ| < 1**. The number a of a single equation is just the one eigenvalue of a 1 × 1 matrix. Here is a first example that also looks back to the open economy: two countries whose imports are each other’s exports."
          },
          {
            t: "code",
            title: "Two trading economies: a first system",
            code: `import numpy as np

# Y1 = UK, Y2 = partner; next-period spending out of this period's income
# UK: c = 0.75, m = 0.2; partner: c = 0.7, m = 0.1
A = np.array([[0.75 - 0.2, 0.1],
              [0.2, 0.7 - 0.1]])
b = np.array([750.0, 200.0])

lam = sorted(np.linalg.eigvals(A).real)
print("eigenvalues:", ", ".join(f"{v:.4f}" for v in lam))
x_star = np.linalg.solve(np.eye(2) - A, b)
print(f"fixed point: UK {x_star[0]:.1f}, partner {x_star[1]:.1f}")

x = np.array([1800.0, 1500.0])
for t in range(30):
    x = A @ x + b
print(f"after 30 periods: UK {x[0]:.2f}, partner {x[1]:.2f}")`,
            output: `eigenvalues: 0.4314, 0.7186
fixed point: UK 2000.0, partner 1500.0
after 30 periods: UK 2000.00, partner 1499.99`,
            explain: [
              "Row 1: UK output next period is UK spending on its own goods, (c − m)Y₁ = 0.55Y₁, plus the partner’s imports from the UK, 0.1Y₂, plus autonomous spending 750.",
              "Both eigenvalues (0.4314 and 0.7186) lie inside (−1, 1), so the pair of economies settles down. They are real here; `.real` and `sorted` keep the printout tidy on every platform.",
              "The fixed point (I − A)⁻¹b is (2000, 1500); starting the UK £200bn short, 30 periods of iteration close almost the whole gap, at a pace set by the larger eigenvalue, 0.72."
            ]
          },
          {
            t: "note",
            text: "Pitfalls. (1) Stability needs |a| < 1, not just a < 1: a = −1.5 is unstable. (2) In continuous time, dy/dt = ay is stable when a < 0; in discrete time the test is |a| < 1. Mixing them up is a classic slip, and it is why the last lesson of this unit uses a different eigenvalue test. (3) Check the timing: in the cobweb, supply depends on Pₜ₋₁ but demand on Pₜ. (4) When a = 1 the formula b ÷ (1 − a) breaks down; treat it separately."
          },
          {
            t: "p",
            text: "Next, in **The multiplier–accelerator**, investment responds to the **change** in spending, which brings in two lags and a second-order difference equation. Rewritten as a two-variable system it is exactly the matrix form above, and its eigenvalues can be complex, which is how an economy can produce cycles all by itself."
          }
        ],
        practice: [
          {
            q: "Solve yₜ₊₁ = 0.5yₜ + 6 with y₀ = 4. Find y₃ by the formula and by iterating, and say what happens as t → ∞.",
            a: "Fixed point y* = 6 ÷ (1 − 0.5) = 12. Solution yₜ = 12 + 0.5ᵗ(4 − 12) = 12 − 8 × 0.5ᵗ. y₃ = 12 − 8 × 0.125 = 11. Iterating: y₁ = 8, y₂ = 10, y₃ = 11 ✓. Since |0.5| < 1, yₜ → 12, monotonically from below."
          },
          {
            q: "Classify the behaviour of yₜ₊₁ = a·yₜ + b for (a) a = −0.9, (b) a = 1.2, (c) a = −1, (d) a = 0.3.",
            a: "(a) Oscillating and stable, but slowly: the gap shrinks only 10% per period while flipping sign. (b) Monotone and unstable: the gap grows 20% per period. (c) A two-period cycle: yₜ alternates between y₀ and b − y₀ for ever. (d) Monotone and stable: 70% of the gap disappears each period."
          },
          {
            q: "Demand is Q = 80 − 4P and supply Qₜ = 8 + 2Pₜ₋₁. (a) Find P* and Q*. (b) Write the difference equation for Pₜ and decide whether the market is stable. (c) With P₀ = 10, find P₁ and P₂.",
            a: "(a) 80 − 4P = 8 + 2P gives P* = 72 ÷ 6 = 12 and Q* = 80 − 48 = 32. (b) 80 − 4Pₜ = 8 + 2Pₜ₋₁, so Pₜ = 18 − 0.5Pₜ₋₁; a = −0.5, so it is stable with damped oscillations (δ = 2 < β = 4). (c) P₁ = 18 − 5 = 13 and P₂ = 18 − 6.5 = 11.5."
          },
          {
            q: "In the cobweb with adaptive expectations, Pᵉₜ₊₁ = Pᵉₜ + λ(Pₜ − Pᵉₜ), supply Qₜ = γ + δPᵉₜ and demand Qₜ = α − βPₜ. Show that Pᵉₜ₊₁ = [1 − λ(1 + δ ÷ β)]Pᵉₜ + λ(α − γ) ÷ β and find the condition on λ for stability.",
            a: "Market clearing: α − βPₜ = γ + δPᵉₜ, so Pₜ = (α − γ) ÷ β − (δ ÷ β)Pᵉₜ. Substitute: Pᵉₜ₊₁ = (1 − λ)Pᵉₜ + λ[(α − γ) ÷ β − (δ ÷ β)Pᵉₜ] = [1 − λ − λδ ÷ β]Pᵉₜ + λ(α − γ) ÷ β, as required. Stability needs −1 < 1 − λ(1 + δ ÷ β) < 1. The right inequality holds for any λ > 0; the left gives λ(1 + δ ÷ β) < 2, that is λ < 2β ÷ (β + δ)."
          }
        ],
        exercises: [
          {
            task: "Write a function `solve_linear(a, b, y0, t)` that returns yₜ for yₜ₊₁ = a·yₜ + b using the closed form y* + aᵗ(y₀ − y*). For a = 0.6, b = 8, y₀ = 5, print y₁ to y₅ with 3 decimals, one per line, in the form `y1 = 11.000`, and then a final line `limit = 20.000`.",
            starter: `def solve_linear(a, b, y0, t):
    return y0   # replace with the closed form

a, b, y0 = 0.6, 8.0, 5.0
for t in range(1, 6):
    print(f"y{t} = {solve_linear(a, b, y0, t):.3f}")`,
            hint: "First compute the fixed point y* = b ÷ (1 − a) inside the function. The limit is y* because |a| < 1.",
            solution: `def solve_linear(a, b, y0, t):
    y_star = b / (1 - a)
    return y_star + a ** t * (y0 - y_star)

a, b, y0 = 0.6, 8.0, 5.0
for t in range(1, 6):
    print(f"y{t} = {solve_linear(a, b, y0, t):.3f}")
print(f"limit = {b / (1 - a):.3f}")`,
            output: `y1 = 11.000
y2 = 14.600
y3 = 16.760
y4 = 18.056
y5 = 18.834
limit = 20.000`
          },
          {
            task: "Simulate the cobweb with demand Q = 120 − 3P and supply Qₜ = 20 + 2Pₜ₋₁, starting from P₀ = 25. Print P₁ to P₆ on one line after `prices: ` (2 decimals, separated by a comma and a space), then the equilibrium price as `P* = …` (2 decimals) and finally `stable` or `unstable`.",
            starter: `alpha, beta, gamma, delta = 120, 3, 20, 2
P = 25.0
prices = []
for t in range(6):
    Q = 0.0          # harvest from last year's price
    P = P            # price that sells Q
    prices.append(P)
print("prices: " + ", ".join(f"{p:.2f}" for p in prices))`,
            hint: "Q = γ + δP (with last year’s P), then P = (α − Q) ÷ β. P* = (α − γ) ÷ (β + δ); stable when δ < β.",
            solution: `alpha, beta, gamma, delta = 120, 3, 20, 2
P = 25.0
prices = []
for t in range(6):
    Q = gamma + delta * P
    P = (alpha - Q) / beta
    prices.append(P)
print("prices: " + ", ".join(f"{p:.2f}" for p in prices))
print(f"P* = {(alpha - gamma) / (beta + delta):.2f}")
print("stable" if delta < beta else "unstable")`,
            output: `prices: 16.67, 22.22, 18.52, 20.99, 19.34, 20.44
P* = 20.00
stable`
          },
          {
            task: "For a cobweb with β = 2 and δ = 2.5 and adaptive expectations, the coefficient is a(λ) = 1 − λ(1 + δ ÷ β). Loop over λ = 0.01, 0.02, …, 1.00 and find the largest λ with |a(λ)| < 1. Print it as `largest stable lambda = …` (2 decimals) and then the formula value 2β ÷ (β + δ) as `formula = …` (2 decimals).",
            starter: `beta, delta = 2.0, 2.5
best = 0.0
for k in range(1, 101):
    lam = k / 100
    a = 0.0   # replace with a(lambda)
print(f"largest stable lambda = {best:.2f}")`,
            hint: "Inside the loop, if abs(a) < 1 set best = lam. Because a(λ) falls as λ rises, the last stable λ is the largest.",
            solution: `beta, delta = 2.0, 2.5
best = 0.0
for k in range(1, 101):
    lam = k / 100
    a = 1 - lam * (1 + delta / beta)
    if abs(a) < 1:
        best = lam
print(f"largest stable lambda = {best:.2f}")
print(f"formula = {2 * beta / (beta + delta):.2f}")`,
            output: `largest stable lambda = 0.88
formula = 0.89`
          }
        ]
      },
      {
        id: "econ-multiplier-accelerator",
        title: "The multiplier–accelerator and second-order difference equations",
        summary: "Build Samuelson’s multiplier–accelerator model, solve second-order linear difference equations from their characteristic roots, explain cycles with complex roots, and test stability with the companion matrix’s eigenvalues.",
        blocks: [
          {
            t: "p",
            text: "Economies do not just drift smoothly to equilibrium: output rises and falls in **business cycles**. Can a simple model produce cycles from its own structure, with no outside push each time? In a short paper of 1939, Paul Samuelson, building on a suggestion by his teacher Alvin Hansen, showed that it can. He combined the **multiplier** (spending depends on income) with the **accelerator** (investment depends on how fast spending is growing). The result is a second-order difference equation, and its behaviour, smooth or cyclical, damped or explosive, is decided by the roots of a quadratic."
          },
          {
            t: "p",
            text: "The accelerator needs a word of explanation. A firm keeps a stock of machines in proportion to the sales it expects: if each £1 of annual sales needs £v of capital, then desired capital is K = v × sales. Investment is the **change** in the capital stock, so it is proportional to the **change** in sales: I = v × Δsales. When consumer spending grows, firms invest; when it merely stays high, investment stops; when it falls, investment turns negative. That is why investment is the most volatile part of spending, and why it can turn a recovery into a boom and a slowdown into a slump."
          },
          {
            t: "box",
            kind: "model",
            title: "Samuelson’s multiplier–accelerator model",
            text: [
              "Consumption: Cₜ = c·Yₜ₋₁ (spending out of last period’s income).",
              "Induced investment: Iₜ = v·(Cₜ − Cₜ₋₁), with accelerator v > 0.",
              "Output: Yₜ = Cₜ + Iₜ + G, where G is all autonomous spending (government spending and autonomous investment).",
              "Substituting: Yₜ = cYₜ₋₁ + vc(Yₜ₋₁ − Yₜ₋₂) + G, that is **Yₜ = c(1 + v)Yₜ₋₁ − cvYₜ₋₂ + G**.",
              "Steady state: induced investment is zero, so `Y* = G ÷ (1 − c)`, the Keynesian-cross level."
            ]
          },
          {
            t: "p",
            text: "Each Yₜ now depends on the **two** previous values, so this is a **second-order** difference equation, and it needs two starting values. The steady state is the familiar one from **The Keynesian cross**: once output stops changing, the accelerator switches off and only the multiplier remains. What is new is the journey."
          },
          {
            t: "example",
            title: "A rise in spending, period by period",
            question: "With c = 0.6 and v = 1 the economy is in a steady state with G = 90, so Y = 90 ÷ 0.4 = 225. In period 1, G rises to 100 and stays there. Work out Cₜ, Iₜ and Yₜ for t = 1 to 5.",
            steps: [
              "t = 1: C₁ = 0.6 × 225 = 135; I₁ = 1 × (135 − 135) = 0; Y₁ = 135 + 0 + 100 = **235**.",
              "t = 2: C₂ = 0.6 × 235 = 141; I₂ = 141 − 135 = 6; Y₂ = 141 + 6 + 100 = **247**.",
              "t = 3: C₃ = 0.6 × 247 = 148.2; I₃ = 7.2; Y₃ = **255.4**, already above the new equilibrium 100 ÷ 0.4 = 250.",
              "t = 4: C₄ = 153.24; I₄ = 5.04; Y₄ = **258.28**. Consumption is still rising, but more slowly, so investment is falling.",
              "t = 5: C₅ = 154.968; I₅ = 1.728; Y₅ = **256.696**: output has turned down. Soon consumption falls, investment turns negative, and output drops below 250."
            ],
            answer: "Output goes 235, 247, 255.4, 258.28, 256.70: it overshoots the new equilibrium of 250 and starts a cycle."
          },
          {
            t: "chart",
            chart: {
              title: "Multiplier–accelerator: G rises from 90 to 100 in period 1 (c = 0.6, v = 1)",
              xlabel: "period t",
              ylabel: "output Y (£bn)",
              series: [
                {
                  kind: "line",
                  x: [-1, 0.0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
                  y: [225, 225, 235, 247, 255.4, 258.3, 256.7, 253.1, 249.7, 247.8, 247.5, 248.4, 249.5, 250.4, 250.8, 250.7, 250.4, 250, 249.8, 249.8, 249.8, 249.9],
                  label: "output Yₜ"
                },
                {
                  kind: "line",
                  x: [-1, 20],
                  y: [250, 250],
                  label: "new equilibrium 250",
                  dashed: true
                },
                {
                  kind: "line",
                  x: [-1, 20],
                  y: [225, 225],
                  label: "old equilibrium 225",
                  dashed: true
                }
              ],
              marks: [
                {
                  x: 4,
                  y: 258.3,
                  label: "peak 258.3"
                },
                {
                  x: 9,
                  y: 247.5,
                  label: "trough 247.5"
                }
              ]
            }
          },
          {
            t: "p",
            text: "To understand the cycle, solve the equation. Measure output from the steady state, xₜ = Yₜ − Y*. Subtracting Y* = c(1 + v)Y* − cvY* + G from the model removes G and leaves the **homogeneous** equation xₜ = c(1 + v)xₜ₋₁ − cv·xₜ₋₂. For a first-order equation the solution was a power aᵗ, so try xₜ = λᵗ. Substituting and dividing by λᵗ⁻² gives λ² = c(1 + v)λ − cv, the **characteristic equation**. Each root λ gives a solution, and because the equation is linear, any combination A₁λ₁ᵗ + A₂λ₂ᵗ is also a solution; the two constants are fixed by the two starting values. This is the same method as for second-order differential equations in the Calculus class, with eʳᵗ replaced by λᵗ."
          },
          {
            t: "box",
            kind: "theorem",
            title: "Solving xₜ + a₁xₜ₋₁ + a₂xₜ₋₂ = 0",
            text: [
              "Characteristic equation: **λ² + a₁λ + a₂ = 0**, with roots λ₁, λ₂.",
              "Distinct real roots: xₜ = A₁λ₁ᵗ + A₂λ₂ᵗ.",
              "A repeated root λ: xₜ = (A₁ + A₂t)λᵗ.",
              "Complex roots λ = r(cos θ ± i sin θ): xₜ = rᵗ(B₁ cos θt + B₂ sin θt), where **r = √a₂** is the modulus and cos θ = −a₁ ÷ (2√a₂). The path **cycles** with period 2π ÷ θ, and its amplitude is multiplied by r each period.",
              "For the full equation with a constant b on the right, add the steady state y* = b ÷ (1 + a₁ + a₂)."
            ]
          },
          {
            t: "p",
            text: "Where do the cosines come from? A complex root can be written in polar form, λ = r·e^(iθ) (see **Complex numbers**), so λᵗ = rᵗe^(iθt) = rᵗ(cos θt + i sin θt) by de Moivre’s theorem. The conjugate root gives the same with −θ. Adding suitable complex multiples of the two cancels the imaginary parts and leaves real combinations of rᵗ cos θt and rᵗ sin θt. The modulus comes from the product of the roots: λ₁λ₂ = |λ|² = r² = a₂. In Samuelson’s model a₁ = −c(1 + v) and a₂ = cv, so the roots are complex when the discriminant c²(1 + v)² − 4cv is negative, and then **r = √(cv)**."
          },
          {
            t: "example",
            title: "Solving the example exactly",
            question: "For c = 0.6 and v = 1, find the characteristic roots, the modulus, the period of the cycle, and a formula for Yₜ, given Y₀ = 225 and Y₁ = 235 (G = 100 from period 1).",
            steps: [
              "Characteristic equation: λ² − 1.2λ + 0.6 = 0. Discriminant 1.44 − 2.4 = −0.96 < 0, so the roots are complex: λ = 0.6 ± 0.4899i.",
              "Modulus r = √0.6 = 0.7746 < 1, so the cycle is **damped**: its amplitude shrinks by about 23% each period and halves every ln 0.5 ÷ ln 0.7746 ≈ 2.7 periods.",
              "Angle: cos θ = 1.2 ÷ (2 × 0.7746) = 0.7746, so θ = 0.6847 radians and the period is 2π ÷ θ ≈ **9.18** periods.",
              "With Y* = 250, the deviations are x₀ = −25 and x₁ = −15. Try xₜ = rᵗ(B₁ cos θt + B₂ sin θt): t = 0 gives B₁ = −25; t = 1 gives 0.7746 × (−25 × 0.7746 + B₂ × 0.6325) = −15, so −15 + 0.4899B₂ = −15 and B₂ = 0.",
              "So **Yₜ = 250 − 25 × 0.7746ᵗ × cos(0.6847t)**. Check t = 2: 0.7746² = 0.6 and cos 1.3694 = 0.2, so Y₂ = 250 − 25 × 0.6 × 0.2 = 247 ✓."
            ],
            answer: "Roots 0.6 ± 0.49i, modulus 0.775: damped cycles of period about 9.2, with Yₜ = 250 − 25(0.7746)ᵗcos(0.6847t)."
          },
          {
            t: "code",
            title: "Recursion against the closed form",
            code: `import cmath

c, v, G = 0.6, 1.0, 100.0
a1, a2 = -c * (1 + v), c * v
disc = a1 ** 2 - 4 * a2
l1 = (-a1 + cmath.sqrt(disc)) / 2
l2 = (-a1 - cmath.sqrt(disc)) / 2
print(f"roots {l1.real:.4f} +/- {abs(l1.imag):.4f}i, modulus {abs(l1):.4f}")

Y_star = G / (1 - c)
x0, x1 = 225 - Y_star, 235 - Y_star      # two starting deviations
A2 = (x1 - l1 * x0) / (l2 - l1)          # A1 + A2 = x0
A1 = x0 - A2                             # A1 l1 + A2 l2 = x1

Y = [225.0, 235.0]
for t in range(2, 9):
    Y.append(c * (1 + v) * Y[-1] - c * v * Y[-2] + G)
for t in range(9):
    closed = Y_star + (A1 * l1 ** t + A2 * l2 ** t).real
    print(f"t = {t}: recursion {Y[t]:8.3f}, closed form {closed:8.3f}")`,
            output: `roots 0.6000 +/- 0.4899i, modulus 0.7746
t = 0: recursion  225.000, closed form  225.000
t = 1: recursion  235.000, closed form  235.000
t = 2: recursion  247.000, closed form  247.000
t = 3: recursion  255.400, closed form  255.400
t = 4: recursion  258.280, closed form  258.280
t = 5: recursion  256.696, closed form  256.696
t = 6: recursion  253.067, closed form  253.067
t = 7: recursion  249.663, closed form  249.663
t = 8: recursion  247.755, closed form  247.755`,
            explain: [
              "`cmath.sqrt` takes the square root of a negative number without complaint, so the same code handles real and complex roots.",
              "The two lines for A1 and A2 solve the 2 × 2 system A₁ + A₂ = x₀, A₁λ₁ + A₂λ₂ = x₁ (Cramer’s rule by hand). For complex roots, A₁ and A₂ come out as a conjugate pair.",
              "A₁λ₁ᵗ + A₂λ₂ᵗ is then real up to rounding, and `.real` drops the tiny imaginary part. The two columns agree, which checks the theory against brute force."
            ]
          },
          {
            t: "p",
            text: "When is the model stable? Both roots must have |λ| < 1, so that every term λᵗ dies away. There is a neat test that avoids finding the roots. Let p(λ) = λ² + a₁λ + a₂. If the roots are complex, |λ|² = a₂, so we need a₂ < 1. If they are real, p(λ) is an upward parabola; asking p(1) > 0 and p(−1) > 0 means neither 1 nor −1 lies between the roots, so both roots lie inside (−1, 1), or both above 1, or both below −1. In the last two cases the product of the roots, a₂, would exceed 1. So in every case the three conditions below are exactly what is needed."
          },
          {
            t: "box",
            kind: "theorem",
            title: "Stability of a second-order linear difference equation",
            text: [
              "Both roots of λ² + a₁λ + a₂ = 0 lie inside the unit circle if and only if **1 + a₁ + a₂ > 0**, **1 − a₁ + a₂ > 0** and **a₂ < 1**.",
              "For Samuelson’s model: 1 + a₁ + a₂ = 1 − c > 0 and 1 − a₁ + a₂ = 1 + c(1 + v) + cv > 0 always hold, so the model is **stable if and only if cv < 1**.",
              "Cycles occur when c < 4v ÷ (1 + v)², the condition for complex roots."
            ]
          },
          {
            t: "chart",
            chart: {
              title: "Samuelson’s map: what the economy does for each (v, c)",
              xlabel: "accelerator v",
              ylabel: "marginal propensity to consume c",
              series: [
                {
                  kind: "line",
                  x: [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5, 3.55, 3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4, 4.05, 4.1, 4.15, 4.2, 4.25, 4.3, 4.35, 4.4, 4.45, 4.5, 4.55, 4.6, 4.65, 4.7, 4.75, 4.8, 4.85, 4.9, 4.95, 5],
                  y: [0.1814, 0.3306, 0.4537, 0.5556, 0.64, 0.7101, 0.7682, 0.8163, 0.8561, 0.8889, 0.9157, 0.9375, 0.955, 0.9689, 0.9796, 0.9877, 0.9934, 0.9972, 0.9993, 1, 0.9994, 0.9977, 0.9951, 0.9917, 0.9877, 0.983, 0.9778, 0.9722, 0.9663, 0.96, 0.9535, 0.9467, 0.9398, 0.9328, 0.9256, 0.9184, 0.911, 0.9037, 0.8963, 0.8889, 0.8815, 0.8741, 0.8667, 0.8594, 0.8521, 0.8448, 0.8376, 0.8304, 0.8234, 0.8163, 0.8094, 0.8025, 0.7956, 0.7889, 0.7822, 0.7756, 0.7691, 0.7627, 0.7563, 0.75, 0.7438, 0.7377, 0.7316, 0.7256, 0.7197, 0.7139, 0.7082, 0.7025, 0.6969, 0.6914, 0.6859, 0.6805, 0.6752, 0.67, 0.6648, 0.6597, 0.6547, 0.6497, 0.6448, 0.64, 0.6352, 0.6305, 0.6259, 0.6213, 0.6168, 0.6123, 0.6079, 0.6036, 0.5993, 0.595, 0.5909, 0.5867, 0.5827, 0.5786, 0.5747, 0.5707, 0.5669, 0.5631, 0.5593, 0.5556],
                  label: "c = 4v ÷ (1 + v)²: real ↔ complex roots"
                },
                {
                  kind: "line",
                  x: [1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2, 2.05, 2.1, 2.15, 2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5, 2.55, 2.6, 2.65, 2.7, 2.75, 2.8, 2.85, 2.9, 2.95, 3, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35, 3.4, 3.45, 3.5, 3.55, 3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4, 4.05, 4.1, 4.15, 4.2, 4.25, 4.3, 4.35, 4.4, 4.45, 4.5, 4.55, 4.6, 4.65, 4.7, 4.75, 4.8, 4.85, 4.9, 4.95, 5],
                  y: [1, 0.9524, 0.9091, 0.8696, 0.8333, 0.8, 0.7692, 0.7407, 0.7143, 0.6897, 0.6667, 0.6452, 0.625, 0.6061, 0.5882, 0.5714, 0.5556, 0.5405, 0.5263, 0.5128, 0.5, 0.4878, 0.4762, 0.4651, 0.4545, 0.4444, 0.4348, 0.4255, 0.4167, 0.4082, 0.4, 0.3922, 0.3846, 0.3774, 0.3704, 0.3636, 0.3571, 0.3509, 0.3448, 0.339, 0.3333, 0.3279, 0.3226, 0.3175, 0.3125, 0.3077, 0.303, 0.2985, 0.2941, 0.2899, 0.2857, 0.2817, 0.2778, 0.274, 0.2703, 0.2667, 0.2632, 0.2597, 0.2564, 0.2532, 0.25, 0.2469, 0.2439, 0.241, 0.2381, 0.2353, 0.2326, 0.2299, 0.2273, 0.2247, 0.2222, 0.2198, 0.2174, 0.2151, 0.2128, 0.2105, 0.2083, 0.2062, 0.2041, 0.202, 0.2],
                  label: "cv = 1: stable ↔ unstable",
                  dashed: true
                }
              ],
              marks: [
                {
                  x: 0.15,
                  y: 0.85,
                  label: "A: monotone, stable"
                },
                {
                  x: 1,
                  y: 0.5,
                  label: "B: damped cycles"
                },
                {
                  x: 2.5,
                  y: 0.6,
                  label: "C: explosive cycles"
                },
                {
                  x: 4,
                  y: 0.85,
                  label: "D: explosive, monotone"
                },
                {
                  x: 1,
                  y: 0.6,
                  label: "example (1, 0.6)"
                }
              ]
            }
          },
          {
            t: "p",
            text: "The two boundary curves split the (v, c) plane into Samuelson’s four regions. In **A** (small accelerator) the roots are real and inside the unit circle: output approaches the new level smoothly. In **B** the roots are complex with modulus below 1: damped cycles, like the example at (1, 0.6). In **C** the roots are complex with modulus above 1: cycles that grow. In **D** (large accelerator) the roots are real and at least one exceeds 1: output runs away in one direction. The curves meet at v = 1, c = 1. A strong accelerator makes the economy unstable; a moderate one makes it cyclical."
          },
          {
            t: "p",
            text: "There is a second, more powerful way to see all this: as a matrix. Stack two consecutive deviations into a state vector zₜ = (xₜ, xₜ₋₁). Then zₜ₊₁ = Mzₜ, where the first row of M is the model itself and the second row just copies xₜ down. M is called the **companion matrix**. Its characteristic polynomial is det(M − λI) = (c(1 + v) − λ)(−λ) + cv = λ² − c(1 + v)λ + cv, exactly the characteristic equation. So the roots are the **eigenvalues** of M (see **Eigenvalues and eigenvectors**), the solution is zₜ = Mᵗz₀ = PDᵗP⁻¹z₀ as in the diagonalisation lesson of the Matrix algebra class, and stability means every eigenvalue has |λ| < 1, the same test as for the two-country system in the last lesson."
          },
          {
            t: "matrix",
            label: "M =",
            rows: [["c(1 + v)", "−cv"], ["1", "0"]]
          },
          {
            t: "matrix",
            label: "For c = 0.6, v = 1: M =",
            rows: [["1.2", "−0.6"], ["1", "0"]]
          },
          {
            t: "code",
            title: "Eigenvalues of the companion matrix",
            code: `import numpy as np

def classify(c, v):
    M = np.array([[c * (1 + v), -c * v], [1.0, 0.0]])
    lam = np.linalg.eigvals(M)
    lam = sorted(lam, key=lambda z: (z.imag, z.real))
    size = max(abs(z) for z in lam)
    cycles = abs(lam[0].imag) > 1e-12
    kind = "damped" if size < 1 else "explosive"
    kind += " cycles" if cycles else " monotone"
    return lam[-1], size, kind

for c, v in [(0.5, 0.1), (0.6, 1.0), (0.8, 1.5), (0.8, 4.0)]:
    top, size, kind = classify(c, v)
    print(f"c = {c}, v = {v}: lambda = {top.real:.4f} "
          f"+ {abs(top.imag):.4f}i, |lambda| max = {size:.4f}, {kind}")`,
            output: `c = 0.5, v = 0.1: lambda = 0.4351 + 0.0000i, |lambda| max = 0.4351, damped monotone
c = 0.6, v = 1.0: lambda = 0.6000 + 0.4899i, |lambda| max = 0.7746, damped cycles
c = 0.8, v = 1.5: lambda = 1.0000 + 0.4472i, |lambda| max = 1.0954, explosive cycles
c = 0.8, v = 4.0: lambda = 2.8944 + 0.0000i, |lambda| max = 2.8944, explosive monotone`,
            explain: [
              "`np.linalg.eigvals(M)` returns the two roots; sorting by imaginary part puts the root with the positive imaginary part last, whatever order the platform returns them in.",
              "The largest modulus (the **spectral radius**) decides stability: below 1 the economy settles, above 1 it explodes.",
              "Real roots have zero imaginary part and give monotone paths; complex roots give cycles. The four cases land in regions A, B, C and D of the map. For (0.8, 4) the printed root is the larger real root, 2.8944."
            ]
          },
          {
            t: "check",
            q: "For c = 0.8 and v = 1.5, decide without a computer whether output cycles and whether it is stable.",
            a: "cv = 1.2 > 1, so it is unstable. The discriminant is c²(1 + v)² − 4cv = 0.64 × 6.25 − 4.8 = 4 − 4.8 < 0, so the roots are complex and output cycles. Explosive cycles: region C. The roots are 1 ± 0.447i with modulus √1.2 ≈ 1.095."
          },
          {
            t: "code",
            title: "One path from each region",
            code: `from bedrock import plot, show

def simulate(c, v, n=30):
    G = 100 * (1 - c)              # so the new steady state is 100
    Y = [90.0, 90.0]               # start 10 below it
    for t in range(n):
        Y.append(c * (1 + v) * Y[-1] - c * v * Y[-2] + G)
    return Y

for c, v in [(0.5, 0.1), (0.6, 1.0), (0.8, 1.5), (0.8, 4.0)]:
    Y = simulate(c, v)
    print(f"c = {c}, v = {v}: Y10 = {Y[11]:12.2f}")
    if max(abs(y) for y in Y[:16]) < 1000:
        plot(list(range(-1, 15)), Y[:16], label=f"c = {c}, v = {v}")
show(title="Multiplier-accelerator paths", xlabel="t", ylabel="Y")`,
            output: `c = 0.5, v = 0.1: Y10 =       100.00
c = 0.6, v = 1.0: Y10 =        99.34
c = 0.8, v = 1.5: Y10 =       102.36
c = 0.8, v = 4.0: Y10 =     70564.31`,
            explain: [
              "Choosing G = 100(1 − c) puts every steady state at 100, so the four paths can be compared directly.",
              "Region A reaches 100 smoothly; region B overshoots and cycles inwards; region C cycles outwards.",
              "Region D explodes so fast (the larger root, 2.89, roughly triples the gap each period) that it is left off the chart: after 10 periods output is about 70 000. It started below the steady state yet runs away upwards, because the larger root’s term has a positive weight and soon swamps everything else."
            ]
          },
          {
            t: "p",
            text: "Real economies do not explode, and their cycles do not die out either. Two ideas reconcile the model with the data. John Hicks (1950) kept explosive dynamics but added a **ceiling** (output cannot exceed full capacity) and a **floor** (gross investment cannot fall below zero), which turns runaway cycles into bounded ones: a non-linear model. Ragnar Frisch (1933) took the opposite route: the economy is damped, like a rocking horse that settles when left alone, but it is hit by a stream of random shocks. Each kick sets off a damped cycle, and the overlapping echoes produce irregular, persistent cycles. That idea, shocks plus a damped propagation mechanism, is the basis of the real business cycle and DSGE models in the last unit of this class."
          },
          {
            t: "code",
            title: "Frisch’s rocking horse: damped cycles plus shocks",
            code: `import numpy as np

rng = np.random.default_rng(1)
c, v, G, T = 0.6, 1.0, 100.0, 240
shocks = rng.normal(0.0, 3.0, T)
Y = [250.0, 250.0]
for t in range(T):
    Y.append(c * (1 + v) * Y[-1] - c * v * Y[-2] + G + shocks[t])
x = np.array(Y[2:]) - 250
ups = [t for t in range(1, T) if x[t - 1] < 0 <= x[t]]
gaps = np.diff(ups)
print(f"{len(ups)} upward crossings of the steady state")
print(f"average time between them: {gaps.mean():.1f} periods")
print(f"deterministic period 2 pi / theta: "
      f"{2 * np.pi / np.arccos(0.6 / np.sqrt(0.6)):.1f}")`,
            output: `31 upward crossings of the steady state
average time between them: 7.5 periods
deterministic period 2 pi / theta: 9.2`,
            explain: [
              "`rng.normal(0.0, 3.0, T)` draws 240 random shocks with standard deviation £3bn; the fixed seed 1 makes the run repeatable.",
              "Without shocks the economy would sit at 250 for ever. With them it never settles, and it keeps crossing its steady state.",
              "The average gap between upward crossings is of the same order as the damped cycle’s own period (about 9), though shorter: random shocks also push the path across the line at odd moments. The shape of the cycles comes from the model; the energy comes from the shocks."
            ]
          },
          {
            t: "note",
            text: "Pitfalls. (1) A second-order equation needs **two** starting values; one is not enough to pin down A₁ and A₂. (2) Stability needs **both** roots inside the unit circle: one root of 1.1 is enough to ruin it. (3) Complex roots mean cycles but not instability; it is the modulus √(cv), not the imaginary part, that decides damping. (4) Keep the angle θ in radians when you compute the period 2π ÷ θ."
          }
        ],
        practice: [
          {
            q: "For c = 0.8 and v = 0.5, write the model’s characteristic equation, find its roots, and describe the path of output after a rise in G. What is the period of any cycle?",
            a: "λ² − c(1 + v)λ + cv = λ² − 1.2λ + 0.4 = 0. Discriminant 1.44 − 1.6 = −0.16, so λ = 0.6 ± 0.2i. Modulus √0.4 ≈ 0.632 < 1, so the cycles are damped (region B). cos θ = 0.6 ÷ 0.632 = 0.9487, so θ = 0.3218 radians (also tan θ = 0.2 ÷ 0.6), and the period is 2π ÷ 0.3218 ≈ 19.5 periods: long, slow, heavily damped swings."
          },
          {
            q: "With c = 0.72 and v = 0.25 the model is Yₜ = 0.9Yₜ₋₁ − 0.18Yₜ₋₂ + G. With G = 28, find the steady state. The economy starts with Y₀ = 90 and Y₁ = 92.8. Find the roots and the closed form for Yₜ, and check Y₂.",
            a: "Y* = 28 ÷ (1 − 0.72) = 100. λ² − 0.9λ + 0.18 = 0 gives λ = (0.9 ± √(0.81 − 0.72)) ÷ 2 = (0.9 ± 0.3) ÷ 2, so λ₁ = 0.6 and λ₂ = 0.3: region A. Deviations: x₀ = −10, x₁ = −7.2. A₁ + A₂ = −10 and 0.6A₁ + 0.3A₂ = −7.2; substituting A₂ = −10 − A₁ gives 0.3A₁ − 3 = −7.2, so A₁ = −14 and A₂ = 4. Yₜ = 100 − 14(0.6)ᵗ + 4(0.3)ᵗ. Check: Y₂ = 100 − 5.04 + 0.36 = 95.32, and the recursion gives 0.9 × 92.8 − 0.18 × 90 + 28 = 83.52 − 16.2 + 28 = 95.32 ✓."
          },
          {
            q: "Show that the companion matrix M = [[c(1 + v), −cv], [1, 0]] has det M = cv and trace c(1 + v), and use this to explain why the model is stable exactly when cv < 1 whenever its roots are complex.",
            a: "det M = c(1 + v) × 0 − (−cv) × 1 = cv; trace = c(1 + v) + 0. The eigenvalues satisfy λ₁λ₂ = det M and λ₁ + λ₂ = trace. For complex roots λ₂ is the conjugate of λ₁, so λ₁λ₂ = |λ₁|² = cv. Both roots then have modulus √(cv), which is below 1 exactly when cv < 1."
          }
        ],
        exercises: [
          {
            task: "Simulate Samuelson’s model Yₜ = c(1 + v)Yₜ₋₁ − cvYₜ₋₂ + G with c = 0.8, v = 0.5, starting from the steady state for G = 180 (Y₋₁ = Y₀ = 900), after G rises to 200 in period 1. Print Y₁ to Y₁₂ on one line after `Y: `, with 1 decimal, separated by a comma and a space, and then the highest value as `peak = …` (1 decimal).",
            starter: `c, v, G = 0.8, 0.5, 200.0
Y = [900.0, 900.0]
for t in range(12):
    Y.append(0.0)    # replace with the model
print("Y: " + ", ".join(f"{y:.1f}" for y in Y[2:]))`,
            hint: "Y[-1] is last period’s output and Y[-2] the one before. The peak is max(Y).",
            solution: `c, v, G = 0.8, 0.5, 200.0
Y = [900.0, 900.0]
for t in range(12):
    Y.append(c * (1 + v) * Y[-1] - c * v * Y[-2] + G)
print("Y: " + ", ".join(f"{y:.1f}" for y in Y[2:]))
print(f"peak = {max(Y):.1f}")`,
            output: `Y: 920.0, 944.0, 964.8, 980.2, 990.3, 996.3, 999.4, 1000.8, 1001.2, 1001.1, 1000.8, 1000.6
peak = 1001.2`
          },
          {
            task: "Write `spectral_radius(c, v)` that builds the companion matrix [[c(1 + v), −cv], [1, 0]] and returns the largest modulus of its eigenvalues. For (c, v) in [(0.9, 0.5), (0.5, 1.8), (0.6, 2.5)] print one line each in the form `c = 0.9, v = 0.5: radius = 0.7500, stable` (4 decimals; `stable` or `unstable`).",
            starter: `import numpy as np

def spectral_radius(c, v):
    M = np.zeros((2, 2))    # fill in the companion matrix
    return 0.0

for c, v in [(0.9, 0.5), (0.5, 1.8), (0.6, 2.5)]:
    rho = spectral_radius(c, v)
    print(f"c = {c}, v = {v}: radius = {rho:.4f}")`,
            hint: "Use np.linalg.eigvals(M) and take max(abs(z) for z in ...). Wrap the result in float() before formatting.",
            solution: `import numpy as np

def spectral_radius(c, v):
    M = np.array([[c * (1 + v), -c * v], [1.0, 0.0]])
    return float(max(abs(z) for z in np.linalg.eigvals(M)))

for c, v in [(0.9, 0.5), (0.5, 1.8), (0.6, 2.5)]:
    rho = spectral_radius(c, v)
    verdict = "stable" if rho < 1 else "unstable"
    print(f"c = {c}, v = {v}: radius = {rho:.4f}, {verdict}")`,
            output: `c = 0.9, v = 0.5: radius = 0.7500, stable
c = 0.5, v = 1.8: radius = 0.9487, stable
c = 0.6, v = 2.5: radius = 1.2247, unstable`
          },
          {
            task: "For c = 0.75 and v = 0.5 the roots are complex. Compute the modulus r = √(cv), the angle θ from cos θ = c(1 + v) ÷ (2r), and the period 2π ÷ θ. Print one line in the form `r = …, theta = …, period = …` with 4, 4 and 2 decimals.",
            starter: `import math

c, v = 0.75, 0.5
r = 0.0
theta = 0.0
period = 0.0
print(f"r = {r:.4f}, theta = {theta:.4f}, period = {period:.2f}")`,
            hint: "Use math.sqrt and math.acos; θ is in radians.",
            solution: `import math

c, v = 0.75, 0.5
r = math.sqrt(c * v)
theta = math.acos(c * (1 + v) / (2 * r))
period = 2 * math.pi / theta
print(f"r = {r:.4f}, theta = {theta:.4f}, period = {period:.2f}")`,
            output: `r = 0.6124, theta = 0.4064, period = 15.46`
          }
        ]
      },
      {
        id: "econ-is-lm-dynamics",
        title: "IS-LM dynamics, stability and exchange-rate overshooting",
        summary: "Turn IS-LM into a system of differential equations, judge its stability from the Jacobian’s eigenvalues, draw its phase diagram, and use the same tools to explain why exchange rates overshoot in the Dornbusch model.",
        blocks: [
          {
            t: "p",
            text: "IS-LM tells us where the economy ends up: at the intersection E. It says nothing about the journey, or even whether the economy gets there. In this lesson time runs continuously and each market adjusts at its own speed. Financial markets react within days; firms change output over months. Writing these adjustments as differential equations turns IS-LM into a **linear system of ODEs**, the subject of **Differential equations** and of the lesson on x′ = Ax in the Matrix algebra class. The verdict on stability then comes from eigenvalues, just as in the last two lessons, but with a different test."
          },
          {
            t: "box",
            kind: "model",
            title: "IS-LM with adjustment (closed economy, prices fixed)",
            text: [
              "Goods market: firms raise output when demand exceeds it: **dY/dt = α[c₀ + c(Y − T) + i₀ − b·r + G − Y]** = α[A − (1 − c)Y − b·r], where A = c₀ − cT + i₀ + G and α > 0 is the speed of adjustment.",
              "Money market: the interest rate rises when the demand for money exceeds the supply: **dr/dt = β[k·Y − h·r − M/P]**, with speed β > 0.",
              "Calibration (illustrative, £bn and % points, time in years): c = 0.75, b = 30, k = 0.4, h = 40, A = 650, M/P = 600, α = 1, β = 0.2. The equilibrium is Ȳ = 2000, r̄ = 5, the IS-LM solution (bars mark equilibrium values; r* is kept for the world interest rate)."
            ]
          },
          {
            t: "p",
            text: "The equilibrium is where both derivatives are zero, and that is just the pair of equations IS and LM. So the IS curve is the **nullcline** Ẏ = 0 (writing Ẏ for dY/dt) and the LM curve is the nullcline ṙ = 0. They split the (Y, r) plane into four regions, and the signs tell us which way the economy moves in each. Above IS the interest rate is too high for the level of output: investment is low, demand falls short of output, and Y falls. Below IS, Y rises. To the right of LM (more output at the same r) the demand for money exceeds the supply, so r rises; to the left of LM, r falls. Sketching these arrows already suggests that the economy circles or slides towards E. The eigenvalues make that precise."
          },
          {
            t: "p",
            text: "Measure everything from the equilibrium: y = Y − Ȳ and ρ = r − r̄. Because the model is linear, the constant terms cancel exactly (they are what make Ȳ and r̄ an equilibrium) and we are left with ẋ = Jx for x = (y, ρ). The matrix J of partial derivatives of the right-hand sides is the **Jacobian** (see **Partial derivatives**). For a non-linear model it would describe the system only near E; here it is exact."
          },
          {
            t: "matrix",
            label: "J =",
            rows: [["−α(1 − c)", "−αb"], ["βk", "−βh"]]
          },
          {
            t: "matrix",
            label: "Calibrated: J =",
            rows: [["−0.25", "−30"], ["0.08", "−8"]]
          },
          {
            t: "box",
            kind: "theorem",
            title: "Stability of a 2 × 2 linear system ẋ = Jx",
            text: [
              "The solution is x(t) = C₁e^(λ₁t)v₁ + C₂e^(λ₂t)v₂, where λ₁, λ₂ are the eigenvalues of J and v₁, v₂ their eigenvectors. It tends to 0 from every start if and only if **both eigenvalues have negative real part**.",
              "For a 2 × 2 matrix this holds exactly when **tr J < 0 and det J > 0**.",
              "If tr² − 4det ≥ 0 the eigenvalues are real: a **node** (paths approach without circling). If tr² − 4det < 0 they are complex: a **spiral** (paths circle in). If det J < 0 the eigenvalues have opposite signs: a **saddle**, which is unstable except along one line.",
              "Contrast with difference equations: there the test was |λ| < 1; for differential equations it is Re λ < 0."
            ]
          },
          {
            t: "p",
            text: "Apply the test to IS-LM. The trace is −α(1 − c) − βh, negative whatever the parameters. The determinant is αβ[(1 − c)h + bk], positive. So **IS-LM adjustment is always stable**, as long as IS slopes down and LM slopes up. Notice where the determinant comes from: (1 − c)h + bk is minus the determinant of the IS-LM matrix [[1 − c, b], [k, −h]] from **IS-LM equilibrium**. The same number that let Cramer’s rule find the equilibrium now guarantees the economy gets there."
          },
          {
            t: "example",
            title: "Eigenvalues of the calibrated model",
            question: "For J = [[−0.25, −30], [0.08, −8]] find the trace, determinant and eigenvalues. Is E stable, and is it a node or a spiral? How quickly do the two modes die out?",
            steps: [
              "tr J = −0.25 − 8 = −8.25. det J = (−0.25)(−8) − (−30)(0.08) = 2 + 2.4 = 4.4. Stable, since tr < 0 and det > 0.",
              "The eigenvalues solve λ² − (tr)λ + det = 0, so λ² + 8.25λ + 4.4 = 0, with discriminant 8.25² − 4 × 4.4 = 68.06 − 17.6 = 50.46 > 0: real roots, a **node**.",
              "λ = (−8.25 ± √50.46) ÷ 2 = (−8.25 ± 7.104) ÷ 2, so λ₁ = **−0.573** and λ₂ = **−7.677**.",
              "Each mode decays like e^(λt), so it halves in ln 2 ÷ |λ|: the fast mode in 0.09 years (about a month), the slow one in 1.21 years. The fast mode is the money market clearing; the slow mode is output adjusting."
            ],
            answer: "Stable node with eigenvalues −0.573 and −7.677: a fast adjustment within weeks, then a slow one taking a year or two."
          },
          {
            t: "code",
            title: "Jacobian, eigenvalues and the type of equilibrium",
            code: `import numpy as np

c, b, k, h = 0.75, 30, 0.4, 40

def analyse(alpha, beta):
    J = np.array([[-alpha * (1 - c), -alpha * b],
                  [beta * k, -beta * h]])
    tr, det = np.trace(J), np.linalg.det(J)
    lam = sorted(np.linalg.eigvals(J), key=lambda z: (z.real, z.imag))
    kind = "node" if tr ** 2 - 4 * det >= 0 else "spiral"
    stable = tr < 0 and det > 0
    print(f"alpha = {alpha}, beta = {beta}: tr = {tr:.3f}, "
          f"det = {det:.3f}, {'stable' if stable else 'unstable'} {kind}")
    for z in lam:
        z = complex(z)
        print(f"   lambda = {z.real:.4f} {z.imag:+.4f}i, "
              f"half-life {np.log(2) / -z.real:.2f} years")

analyse(1.0, 0.2)     # money market fast
analyse(1.0, 0.01)    # money market sluggish`,
            output: `alpha = 1.0, beta = 0.2: tr = -8.250, det = 4.400, stable node
   lambda = -7.6768 +0.0000i, half-life 0.09 years
   lambda = -0.5732 +0.0000i, half-life 1.21 years
alpha = 1.0, beta = 0.01: tr = -0.650, det = 0.220, stable spiral
   lambda = -0.3250 -0.3382i, half-life 2.13 years
   lambda = -0.3250 +0.3382i, half-life 2.13 years`,
            explain: [
              "`J` is the Jacobian above with the speeds α and β multiplying each row. The trace and determinant decide stability without even finding the eigenvalues.",
              "Sorting the eigenvalues by real part, then imaginary part, makes the printout the same on every platform; `complex(z)` turns numpy’s number into an ordinary Python complex so its parts can be formatted.",
              "With a fast money market (β = 0.2) the eigenvalues are real and far apart: a node. With a sluggish one (β = 0.01) they are −0.325 ± 0.338i: a spiral, in which output and the interest rate chase each other round E in slow, damped cycles.",
              "The half-life of a mode is ln 2 ÷ |Re λ|; for the spiral both modes share it, about 2.1 years."
            ]
          },
          {
            t: "chart",
            chart: {
              title: "Phase diagram of IS-LM adjustment (α = 1, β = 0.2)",
              xlabel: "output Y (£bn)",
              ylabel: "interest rate r (%)",
              series: [
                {
                  kind: "line",
                  x: [1880, 2120],
                  y: [6, 4],
                  label: "IS (Ẏ = 0)"
                },
                {
                  kind: "line",
                  x: [1880, 2120],
                  y: [3.8, 6.2],
                  label: "LM (ṙ = 0)"
                },
                {
                  kind: "line",
                  x: [1900, 1900, 1900, 1900, 1900, 1901, 1902, 1903, 1903, 1904, 1905, 1906, 1908, 1909, 1910, 1912, 1912, 1913, 1915, 1916, 1917, 1917, 1919, 1920, 1921, 1926, 1930, 1934, 1937, 1941, 1944, 1947, 1950, 1953, 1956, 1958, 1960, 1963, 1965, 1967, 1969, 1970, 1972, 1974, 1975, 1976, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1987, 1988, 1989, 1989, 1990, 1991, 1991, 1992, 1992, 1993, 1993, 1993, 1994, 1994, 1994, 1995, 1995, 1995, 1996, 1996, 1996, 1996, 1996, 1997, 1997, 1997, 1997, 1997, 1997, 1998, 1998, 1998, 1998, 1998, 1998, 1998, 1998, 1998, 1999, 1999, 1999, 1999, 1999],
                  y: [6.5, 5.966, 5.546, 5.216, 5.123, 4.957, 4.756, 4.599, 4.515, 4.478, 4.386, 4.316, 4.264, 4.225, 4.198, 4.18, 4.175, 4.168, 4.162, 4.16, 4.161, 4.162, 4.166, 4.172, 4.18, 4.213, 4.251, 4.29, 4.328, 4.365, 4.4, 4.433, 4.465, 4.494, 4.523, 4.549, 4.574, 4.598, 4.62, 4.642, 4.662, 4.68, 4.698, 4.715, 4.731, 4.746, 4.76, 4.773, 4.786, 4.798, 4.809, 4.82, 4.83, 4.839, 4.848, 4.857, 4.865, 4.872, 4.879, 4.886, 4.892, 4.898, 4.904, 4.909, 4.914, 4.919, 4.924, 4.928, 4.932, 4.936, 4.939, 4.943, 4.946, 4.949, 4.952, 4.954, 4.957, 4.959, 4.962, 4.964, 4.966, 4.968, 4.97, 4.971, 4.973, 4.974, 4.976, 4.977, 4.978, 4.98, 4.981, 4.982, 4.983, 4.984, 4.985, 4.986, 4.986, 4.987, 4.988],
                  label: "path from (1900, 6.5)",
                  dashed: true
                },
                {
                  kind: "line",
                  x: [2100, 2100, 2100, 2100, 2100, 2099, 2098, 2097, 2097, 2096, 2095, 2094, 2092, 2091, 2090, 2088, 2088, 2087, 2085, 2084, 2083, 2083, 2081, 2080, 2079, 2074, 2070, 2066, 2063, 2059, 2056, 2053, 2050, 2047, 2044, 2042, 2040, 2037, 2035, 2033, 2031, 2030, 2028, 2026, 2025, 2024, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2013, 2012, 2011, 2011, 2010, 2009, 2009, 2008, 2008, 2007, 2007, 2007, 2006, 2006, 2006, 2005, 2005, 2005, 2004, 2004, 2004, 2004, 2004, 2003, 2003, 2003, 2003, 2003, 2003, 2002, 2002, 2002, 2002, 2002, 2002, 2002, 2002, 2002, 2001, 2001, 2001, 2001, 2001],
                  y: [3.5, 4.034, 4.454, 4.784, 4.877, 5.043, 5.244, 5.401, 5.485, 5.522, 5.614, 5.684, 5.736, 5.775, 5.802, 5.82, 5.825, 5.832, 5.838, 5.84, 5.839, 5.838, 5.834, 5.828, 5.82, 5.787, 5.749, 5.71, 5.672, 5.635, 5.6, 5.567, 5.535, 5.506, 5.477, 5.451, 5.426, 5.402, 5.38, 5.358, 5.338, 5.32, 5.302, 5.285, 5.269, 5.254, 5.24, 5.227, 5.214, 5.202, 5.191, 5.18, 5.17, 5.161, 5.152, 5.143, 5.135, 5.128, 5.121, 5.114, 5.108, 5.102, 5.096, 5.091, 5.086, 5.081, 5.076, 5.072, 5.068, 5.064, 5.061, 5.057, 5.054, 5.051, 5.048, 5.046, 5.043, 5.041, 5.038, 5.036, 5.034, 5.032, 5.03, 5.029, 5.027, 5.026, 5.024, 5.023, 5.022, 5.02, 5.019, 5.018, 5.017, 5.016, 5.015, 5.014, 5.014, 5.013, 5.012],
                  label: "path from (2100, 3.5)",
                  dashed: true
                },
                {
                  kind: "line",
                  x: [1900, 1902, 1904, 1906, 1906, 1908, 1909, 1911, 1912, 1913, 1914, 1916, 1917, 1919, 1920, 1921, 1922, 1923, 1924, 1925, 1926, 1927, 1928, 1929, 1930, 1934, 1938, 1941, 1945, 1948, 1951, 1953, 1956, 1958, 1961, 1963, 1965, 1967, 1969, 1971, 1972, 1974, 1975, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1988, 1989, 1989, 1990, 1991, 1991, 1992, 1992, 1993, 1993, 1993, 1994, 1994, 1994, 1995, 1995, 1995, 1996, 1996, 1996, 1996, 1996, 1997, 1997, 1997, 1997, 1997, 1997, 1998, 1998, 1998, 1998, 1998, 1998, 1998, 1998, 1999, 1999, 1999, 1999, 1999, 1999, 1999, 1999],
                  y: [3.5, 3.609, 3.699, 3.774, 3.796, 3.836, 3.889, 3.935, 3.961, 3.974, 4.008, 4.038, 4.065, 4.089, 4.111, 4.132, 4.138, 4.151, 4.169, 4.185, 4.196, 4.201, 4.217, 4.231, 4.245, 4.29, 4.33, 4.368, 4.403, 4.437, 4.468, 4.498, 4.526, 4.552, 4.577, 4.601, 4.623, 4.644, 4.664, 4.683, 4.7, 4.717, 4.733, 4.748, 4.762, 4.775, 4.787, 4.799, 4.81, 4.821, 4.831, 4.84, 4.849, 4.858, 4.866, 4.873, 4.88, 4.887, 4.893, 4.899, 4.905, 4.91, 4.915, 4.92, 4.924, 4.928, 4.932, 4.936, 4.94, 4.943, 4.946, 4.949, 4.952, 4.955, 4.957, 4.96, 4.962, 4.964, 4.966, 4.968, 4.97, 4.971, 4.973, 4.975, 4.976, 4.977, 4.979, 4.98, 4.981, 4.982, 4.983, 4.984, 4.985, 4.986, 4.986, 4.987, 4.988, 4.989, 4.989],
                  label: "path from (1900, 3.5)",
                  dashed: true
                },
                {
                  kind: "line",
                  x: [2100, 2098, 2096, 2094, 2094, 2092, 2091, 2089, 2088, 2087, 2086, 2084, 2083, 2081, 2080, 2079, 2078, 2077, 2076, 2075, 2074, 2073, 2072, 2071, 2070, 2066, 2062, 2059, 2055, 2052, 2049, 2047, 2044, 2042, 2039, 2037, 2035, 2033, 2031, 2029, 2028, 2026, 2025, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2012, 2011, 2011, 2010, 2009, 2009, 2008, 2008, 2007, 2007, 2007, 2006, 2006, 2006, 2005, 2005, 2005, 2004, 2004, 2004, 2004, 2004, 2003, 2003, 2003, 2003, 2003, 2003, 2002, 2002, 2002, 2002, 2002, 2002, 2002, 2002, 2001, 2001, 2001, 2001, 2001, 2001, 2001, 2001],
                  y: [6.5, 6.391, 6.301, 6.226, 6.204, 6.164, 6.111, 6.065, 6.039, 6.026, 5.992, 5.962, 5.935, 5.911, 5.889, 5.868, 5.862, 5.849, 5.831, 5.815, 5.804, 5.799, 5.783, 5.769, 5.755, 5.71, 5.67, 5.632, 5.597, 5.563, 5.532, 5.502, 5.474, 5.448, 5.423, 5.399, 5.377, 5.356, 5.336, 5.317, 5.3, 5.283, 5.267, 5.252, 5.238, 5.225, 5.213, 5.201, 5.19, 5.179, 5.169, 5.16, 5.151, 5.142, 5.134, 5.127, 5.12, 5.113, 5.107, 5.101, 5.095, 5.09, 5.085, 5.08, 5.076, 5.072, 5.068, 5.064, 5.06, 5.057, 5.054, 5.051, 5.048, 5.045, 5.043, 5.04, 5.038, 5.036, 5.034, 5.032, 5.03, 5.029, 5.027, 5.025, 5.024, 5.023, 5.021, 5.02, 5.019, 5.018, 5.017, 5.016, 5.015, 5.014, 5.014, 5.013, 5.012, 5.011, 5.011],
                  label: "path from (2100, 6.5)",
                  dashed: true
                }
              ],
              marks: [
                {
                  x: 2000,
                  y: 5,
                  label: "E"
                }
              ]
            }
          },
          {
            t: "p",
            text: "The phase diagram shows the node at work. From any start the economy first moves almost straight up or down: the money market clears within weeks and r jumps close to the LM curve, while Y has barely changed. Then it slides slowly along a line close to LM towards E, at the pace of the slow eigenvalue. That line is the slow eigenvector, (1, 0.0108) after scaling, which is nearly parallel to LM (slope 0.01). Fast and slow eigenvalues are a common pattern in economic models, and they justify a shortcut used throughout this class: when one market is much faster, treat it as always in equilibrium."
          },
          {
            t: "code",
            title: "Numerical solution against the eigenvector formula",
            code: `import numpy as np

J = np.array([[-0.25, -30.0], [0.08, -8.0]])
x0 = np.array([-100.0, 1.5])          # start at Y = 1900, r = 6.5

lam, V = np.linalg.eig(J)             # columns of V: eigenvectors
C = np.linalg.solve(V, x0)            # x0 = C1 v1 + C2 v2

def exact(t):
    return (V @ (C * np.exp(lam * t))).real

def rk4_step(x, dt):
    k1 = J @ x
    k2 = J @ (x + dt / 2 * k1)
    k3 = J @ (x + dt / 2 * k2)
    k4 = J @ (x + dt * k3)
    return x + dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4)

x, dt = x0.copy(), 0.01
for step in range(1, 401):
    x = rk4_step(x, dt)
    if step in (10, 50, 100, 400):
        e = exact(step * dt)
        print(f"t = {step * dt:4.1f}: RK4 Y = {2000 + x[0]:7.2f}, "
              f"r = {5 + x[1]:.3f} | exact Y = {2000 + e[0]:7.2f}, "
              f"r = {5 + e[1]:.3f}")`,
            output: `t =  0.1: RK4 Y = 1900.34, r = 5.123 | exact Y = 1900.34, r = 5.123
t =  0.5: RK4 Y = 1916.98, r = 4.161 | exact Y = 1916.98, r = 4.161
t =  1.0: RK4 Y = 1937.49, r = 4.328 | exact Y = 1937.49, r = 4.328
t =  4.0: RK4 Y = 1988.80, r = 4.879 | exact Y = 1988.80, r = 4.879`,
            explain: [
              "`np.linalg.solve(V, x0)` finds the weights C₁, C₂ that write the starting deviation as a combination of the eigenvectors.",
              "`exact(t)` evaluates x(t) = C₁e^(λ₁t)v₁ + C₂e^(λ₂t)v₂. It does not matter in which order numpy returns the eigenvalues, because each stays paired with its own eigenvector.",
              "`rk4_step` is the Runge–Kutta method from the Calculus class applied to ẋ = Jx. With steps of 0.01 years the two columns agree to the printed accuracy.",
              "By t = 0.1, r has fallen from 6.5 to about 5.1 while Y has hardly moved; by t = 4 both are close to E."
            ]
          },
          {
            t: "p",
            text: "Now a policy experiment. The Bank raises the money supply by £20bn, to M/P = 620. The new equilibrium solves IS and LM again: by Cramer’s rule, ΔY = bΔM ÷ [(1 − c)h + bk] = 30 × 20 ÷ 22 = 27.27 and Δr = −(1 − c)ΔY ÷ b = −0.227. But the path there is not a straight line."
          },
          {
            t: "example",
            title: "The interest rate overshoots",
            question: "Starting from Y = 2000, r = 5, the money supply jumps to 620. Describe the path of r using the fast and slow modes.",
            steps: [
              "On impact Y = 2000 cannot jump, but the money market clears within weeks. With Y still at 2000, LM gives r = (0.4 × 2000 − 620) ÷ 40 = **4.5**.",
              "So r falls quickly from 5 to near 4.5, **below** its new equilibrium of 5 − 0.227 = 4.773.",
              "The low interest rate boosts investment, so Y starts to rise along the slow mode. As Y rises, the demand for money rises, and r climbs back up along LM towards 4.773.",
              "The interest rate **overshoots**: its short-run fall (about 0.45) is twice its long-run fall (0.227), because the fast market takes all the strain while the slow one catches up."
            ],
            answer: "r drops quickly to about 4.5, then rises over a couple of years to 4.77, while Y rises steadily from 2000 to 2027."
          },
          {
            t: "code",
            title: "A monetary expansion over time",
            code: `import numpy as np
from bedrock import plot, show

c, b, k, h, A, alpha, beta = 0.75, 30, 0.4, 40, 650, 1.0, 0.2

def f(x, MP):
    Y, r = x
    return np.array([alpha * (A - (1 - c) * Y - b * r),
                     beta * (k * Y - h * r - MP)])

x, dt, MP = np.array([2000.0, 5.0]), 0.01, 620.0
ts, rs = [], []
for step in range(1001):
    ts.append(step * dt)
    rs.append(x[1])
    x = x + dt * f(x + dt / 2 * f(x, MP), MP)      # midpoint method
low = min(rs)
print(f"lowest r = {low:.3f} at t = {ts[rs.index(low)]:.2f} years")
print(f"after 10 years: Y = {x[0]:.2f}, r = {x[1]:.3f}")
print(f"new equilibrium: Y = {2000 + 600 / 22:.2f}, "
      f"r = {5 - 0.25 * 600 / 22 / 30:.3f}")
plot(ts, rs, label="r(t)")
plot([0, 10], [4.773, 4.773], label="new equilibrium")
show(title="Interest rate after a monetary expansion",
     xlabel="years", ylabel="r (%)")`,
            output: `lowest r = 4.545 at t = 0.44 years
after 10 years: Y = 2027.18, r = 4.772
new equilibrium: Y = 2027.27, r = 4.773`,
            explain: [
              "The midpoint method takes half an Euler step to estimate the slope at the middle of the step, then uses that slope for the whole step: second-order accurate, and enough here.",
              "The lowest interest rate, about 4.545 after five months, is well below the new equilibrium 4.773, confirming the overshoot.",
              "After 10 years the economy has essentially reached the Cramer’s-rule equilibrium (2027.27, 4.773)."
            ]
          },
          {
            t: "check",
            q: "If the money market were sluggish (β = 0.01, a spiral), would the interest rate still overshoot after a monetary expansion? What else would change?",
            a: "It would still dip below its new equilibrium, but for a different reason and on a much slower clock. With complex eigenvalues −0.325 ± 0.338i the economy spirals into E: both Y and r would cycle around their new values, overshooting more than once, with a period of 2π ÷ 0.338 ≈ 18.6 years and amplitude shrinking by e^(−0.325) ≈ 0.72 each year."
          },
          {
            t: "p",
            text: "The same fast-and-slow logic explains one of the most striking facts in international finance: exchange rates move far more than the prices of goods. Rudiger Dornbusch’s 1976 paper \"Expectations and exchange rate dynamics\" showed why in a model with three ingredients: prices are sticky, the exchange rate is free to jump, and investors look ahead. It combines the UIP condition from **Exchange rates, interest parity and net exports** with the sticky prices of **AD-AS**. Work in natural logs: s = ln E (the pound’s value, with E in foreign currency per £), p = ln P, m = ln M."
          },
          {
            t: "box",
            kind: "model",
            title: "The Dornbusch overshooting model (small open economy, output at its natural level ȳ)",
            text: [
              "Money market: m − p = φȳ − η·i (the log-linear cousin of LM, with semi-elasticity η).",
              "Uncovered interest parity with perfect foresight: i = i* − ds/dt (UK deposits pay less if the pound is expected to rise).",
              "Sticky prices: dp/dt = κ[u − δ(s + p − p*) − ȳ], where u − δ(s + p − p*) is demand for UK output (u collects everything else that shifts it). Prices rise when demand exceeds ȳ, and demand falls when the real exchange rate s + p − p* rises.",
              "Long run: dp/dt = 0, ds/dt = 0 and i = i*. A rise in m raises p̄ one for one and lowers s̄ one for one: money is neutral in the long run."
            ]
          },
          {
            t: "p",
            text: "Measure p and s from their long-run values. The money market gives i − i* = (p − p̄) ÷ η, so UIP says ds/dt = −(p − p̄) ÷ η, and the price equation becomes dp/dt = −κδ[(p − p̄) + (s − s̄)]. That is ẋ = Jx with J = [[−κδ, −κδ], [−1/η, 0]] for x = (p − p̄, s − s̄). Its determinant is −κδ ÷ η < 0: a **saddle**. One eigenvalue is negative, one positive. Unlike output in IS-LM, the exchange rate is a **jump variable**: it is a price in a market that reprices every second, and investors who look ahead will not hold the pound at a value that sets it on an explosive path. So on impact s jumps to the one line that leads back to equilibrium, the **stable eigenvector**, while p is stuck where it was."
          },
          {
            t: "example",
            title: "How far does the pound overshoot?",
            question: "Take κ = 0.5, δ = 0.5 and η = 2 (time in years). The money supply rises unexpectedly and permanently by 10% (dm = 0.1). Find the eigenvalues, the stable path, and the impact and long-run effects on the pound.",
            steps: [
              "J = [[−0.25, −0.25], [−0.5, 0]]. Characteristic equation λ² + 0.25λ − 0.125 = 0, which factorises as (λ + 0.5)(λ − 0.25) = 0: λ = **−0.5** (stable) and **0.25** (unstable). A saddle, as det J = −0.125 < 0 says.",
              "Stable eigenvector: the second row of (J − λI)v = 0 with λ = −0.5 reads −0.5v_p + 0.5v_s = 0, so v_s = v_p. On the stable path **s − s̄ = p − p̄**.",
              "Long run: p̄ rises by 0.1 and s̄ falls by 0.1 (a 10% weaker pound). On impact p has not moved, so p − p̄ = −0.1, hence s − s̄ = −0.1 too, and s falls by 0.1 + 0.1 = **0.2**.",
              "The pound falls about 20% on impact, twice its long-run fall, then recovers as prices rise: both gaps shrink like e^(−0.5t), halving every ln 2 ÷ 0.5 ≈ 1.4 years.",
              "Why the overshoot? The money increase lowers the UK interest rate (i − i* = −0.1 ÷ 2 = −5 points on impact). UIP then needs the pound to be expected to **rise**, by 5% a year at first. The only way it can be expected to rise towards its new, lower long-run level is to fall below that level first."
            ],
            answer: "λ = −0.5 and 0.25; the pound jumps down 20% and then recovers towards its long-run fall of 10%."
          },
          {
            t: "chart",
            chart: {
              title: "Dornbusch overshooting: a 10% rise in the money supply at t = 0",
              xlabel: "years",
              ylabel: "log change from the old equilibrium",
              series: [
                {
                  kind: "line",
                  x: [-1, -0.001, 0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10],
                  y: [0.0, 0.0, -20, -19.51, -19.05, -18.61, -18.19, -17.79, -17.41, -17.05, -16.7, -16.38, -16.07, -15.77, -15.49, -15.22, -14.97, -14.72, -14.49, -14.27, -14.07, -13.87, -13.68, -13.5, -13.33, -13.17, -13.01, -12.87, -12.73, -12.59, -12.47, -12.35, -12.23, -12.12, -12.02, -11.92, -11.83, -11.74, -11.65, -11.57, -11.5, -11.42, -11.35, -11.29, -11.22, -11.16, -11.11, -11.05, -11, -10.95, -10.91, -10.86, -10.82, -10.78, -10.74, -10.71, -10.67, -10.64, -10.61, -10.58, -10.55, -10.52, -10.5, -10.47, -10.45, -10.43, -10.41, -10.39, -10.37, -10.35, -10.33, -10.32, -10.3, -10.29, -10.27, -10.26, -10.25, -10.24, -10.22, -10.21, -10.2, -10.19, -10.18, -10.17, -10.17, -10.16, -10.15, -10.14, -10.14, -10.13, -10.12, -10.12, -10.11, -10.11, -10.1, -10.1, -10.09, -10.09, -10.08, -10.08, -10.07, -10.07, -10.07],
                  label: "pound, s (×100, % approx.)"
                },
                {
                  kind: "line",
                  x: [-1, -0.001, 0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 7, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10],
                  y: [0.0, 0.0, 0.0, 0.4877, 0.9516, 1.393, 1.813, 2.212, 2.592, 2.953, 3.297, 3.624, 3.935, 4.231, 4.512, 4.78, 5.034, 5.276, 5.507, 5.726, 5.934, 6.133, 6.321, 6.501, 6.671, 6.834, 6.988, 7.135, 7.275, 7.408, 7.534, 7.654, 7.769, 7.878, 7.981, 8.08, 8.173, 8.262, 8.347, 8.428, 8.504, 8.577, 8.647, 8.713, 8.775, 8.835, 8.892, 8.946, 8.997, 9.046, 9.093, 9.137, 9.179, 9.219, 9.257, 9.293, 9.328, 9.361, 9.392, 9.422, 9.45, 9.477, 9.502, 9.526, 9.55, 9.571, 9.592, 9.612, 9.631, 9.649, 9.666, 9.683, 9.698, 9.713, 9.727, 9.74, 9.753, 9.765, 9.776, 9.787, 9.798, 9.807, 9.817, 9.826, 9.834, 9.842, 9.85, 9.857, 9.864, 9.871, 9.877, 9.883, 9.889, 9.894, 9.899, 9.904, 9.909, 9.913, 9.918, 9.922, 9.926, 9.929, 9.933],
                  label: "UK price level, p (×100)"
                },
                {
                  kind: "line",
                  x: [-1, 10],
                  y: [-10, -10],
                  label: "long-run fall in the pound",
                  dashed: true
                }
              ],
              marks: [
                {
                  x: 0.0,
                  y: -20,
                  label: "impact: −20%"
                },
                {
                  x: 10,
                  y: -10.07,
                  label: "long run −10%"
                }
              ]
            }
          },
          {
            t: "code",
            title: "Dornbusch: the saddle path and the jump",
            code: `import numpy as np

kappa, delta, eta, dm = 0.5, 0.5, 2.0, 0.10
J = np.array([[-kappa * delta, -kappa * delta], [-1 / eta, 0.0]])
lam, V = np.linalg.eig(J)
i = int(np.argmin(lam.real))                 # the stable root
theta = -lam[i].real
v = V[:, i].real / V[0, i].real              # scale so v = (1, slope)
print(f"eigenvalues: {min(lam.real):.4f} and {max(lam.real):.4f}")
print(f"stable path: s - s_bar = {v[1]:.4f} x (p - p_bar)")

gap_p = -dm                                  # p sticky, p_bar up by dm
jump = -dm + v[1] * gap_p                    # s_bar falls by dm
print(f"impact change in s: {jump:.3f} (long run {-dm:.3f})")
print(f"overshoot factor: {jump / -dm:.2f}, formula "
      f"{1 + 1 / (eta * theta):.2f}")
for t in [0.5, 1, 2, 5]:
    gap = gap_p * np.exp(-theta * t)
    print(f"t = {t}: p = {dm + gap:.4f}, s = {-dm + v[1] * gap:.4f}")`,
            output: `eigenvalues: -0.5000 and 0.2500
stable path: s - s_bar = 1.0000 x (p - p_bar)
impact change in s: -0.200 (long run -0.100)
overshoot factor: 2.00, formula 2.00
t = 0.5: p = 0.0221, s = -0.1779
t = 1: p = 0.0393, s = -0.1607
t = 2: p = 0.0632, s = -0.1368
t = 5: p = 0.0918, s = -0.1082`,
            explain: [
              "`np.argmin(lam.real)` picks the negative eigenvalue whatever order numpy returns them in; dividing the eigenvector by its first entry removes the arbitrary sign and scale.",
              "The slope of the stable path is 1, so the gap in s always equals the gap in p. The impact jump −0.2 is the long-run fall −0.1 plus the extra −0.1 from the price gap.",
              "Solving the stable root θ from θ² − κδθ − κδ ÷ η = 0 and substituting gives the overshoot factor 1 + 1 ÷ (ηθ) = 1 + 1 ÷ (2 × 0.5) = 2, which the code confirms.",
              "Along the path p rises and s recovers together, both closing their gaps by the factor e^(−0.5t)."
            ]
          },
          {
            t: "p",
            text: "Dornbusch’s model is the first **saddle-path** model you have met, and the pattern will come back. In **Ramsey–Cass–Koopmans** growth, consumption jumps onto the saddle path while capital adjusts slowly; in **DSGE** models the Blanchard–Kahn condition counts eigenvalues to check that there are exactly as many unstable roots as jump variables. In each case the stable eigenvector tells you where the jump variables must go."
          },
          {
            t: "note",
            text: "Pitfalls. (1) For differential equations, stability means Re λ < 0, not |λ| < 1. (2) The trace–determinant test works for 2 × 2 systems; for larger ones check every eigenvalue. (3) A saddle is not a failed model when a jump variable can put the economy on the stable path, as in Dornbusch; it is a failure when every variable is sticky. (4) Keep units straight: here time is in years, r in percentage points and Y in £bn, so α and β carry those units."
          }
        ],
        practice: [
          {
            q: "For the adjustment model with general parameters, show that tr J < 0 and det J > 0, and that det J = −αβ × det [[1 − c, b], [k, −h]].",
            a: "tr J = −α(1 − c) − βh < 0 because α, β, h > 0 and 0 < c < 1. det J = (−α(1 − c))(−βh) − (−αb)(βk) = αβ(1 − c)h + αβbk = αβ[(1 − c)h + bk] > 0. The IS-LM matrix has det = (1 − c)(−h) − bk = −[(1 − c)h + bk], so det J = −αβ × det(IS-LM matrix)."
          },
          {
            q: "With c = 0.8, b = 20, k = 0.5, h = 20, α = 2 and β = 0.1, find J, its trace and determinant, its eigenvalues, and say whether E is a node or a spiral.",
            a: "J = [[−0.4, −40], [0.05, −2]]. tr = −2.4, det = 0.8 + 2 = 2.8. tr² − 4det = 5.76 − 11.2 = −5.44 < 0, so the eigenvalues are complex: λ = (−2.4 ± i√5.44) ÷ 2 = −1.2 ± 1.166i. Stable spiral, with period 2π ÷ 1.166 ≈ 5.4 years and amplitude multiplied by e^(−1.2) ≈ 0.30 each year."
          },
          {
            q: "In the Dornbusch model take κ = 0.6, δ = 0.5 and η = 3. Find the eigenvalues, the slope of the stable path, and the impact change in s after a 6% rise in the money supply.",
            a: "κδ = 0.3, so J = [[−0.3, −0.3], [−1/3, 0]] and λ² + 0.3λ − 0.1 = 0, which factorises as (λ + 0.5)(λ − 0.2) = 0: λ = −0.5 (stable) and 0.2. Second row with λ = −0.5: −(1/3)v_p + 0.5v_s = 0, so v_s = (2/3)v_p. On impact p − p̄ = −0.06, so s − s̄ = −0.04, and s falls by 0.06 + 0.04 = 0.10. The overshoot factor is 1 + 1 ÷ (ηθ) = 1 + 1 ÷ 1.5 = 5/3 ✓."
          }
        ],
        exercises: [
          {
            task: "Write `classify(alpha, beta)` for the IS-LM adjustment model with c = 0.75, b = 30, k = 0.4, h = 40. It should build J = [[−α(1 − c), −αb], [βk, −βh]] and return the trace, the determinant and `\"stable node\"` or `\"stable spiral\"` (use tr² − 4det). For (α, β) = (1, 0.2), (1, 0.01) and (0.5, 0.05), print one line each in the form `alpha = 1, beta = 0.2: tr = -8.250, det = 4.400, stable node`.",
            starter: `import numpy as np

c, b, k, h = 0.75, 30, 0.4, 40

def classify(alpha, beta):
    J = np.zeros((2, 2))   # fill in the Jacobian
    tr, det = 0.0, 0.0
    return tr, det, "?"

for alpha, beta in [(1, 0.2), (1, 0.01), (0.5, 0.05)]:
    tr, det, kind = classify(alpha, beta)
    print(f"alpha = {alpha}, beta = {beta}: tr = {tr:.3f}, "
          f"det = {det:.3f}, {kind}")`,
            hint: "tr = J[0, 0] + J[1, 1]; det = J[0, 0]J[1, 1] − J[0, 1]J[1, 0]. Convert with float() so the formatting is plain.",
            solution: `import numpy as np

c, b, k, h = 0.75, 30, 0.4, 40

def classify(alpha, beta):
    J = np.array([[-alpha * (1 - c), -alpha * b], [beta * k, -beta * h]])
    tr = float(J[0, 0] + J[1, 1])
    det = float(J[0, 0] * J[1, 1] - J[0, 1] * J[1, 0])
    kind = "stable node" if tr ** 2 - 4 * det >= 0 else "stable spiral"
    return tr, det, kind

for alpha, beta in [(1, 0.2), (1, 0.01), (0.5, 0.05)]:
    tr, det, kind = classify(alpha, beta)
    print(f"alpha = {alpha}, beta = {beta}: tr = {tr:.3f}, "
          f"det = {det:.3f}, {kind}")`,
            output: `alpha = 1, beta = 0.2: tr = -8.250, det = 4.400, stable node
alpha = 1, beta = 0.01: tr = -0.650, det = 0.220, stable spiral
alpha = 0.5, beta = 0.05: tr = -2.125, det = 0.550, stable node`
          },
          {
            task: "Simulate the adjustment model dY/dt = α[650 − 0.25Y − 30r], dr/dt = β[0.4Y − 40r − 600] with α = 1 and β = 0.01 (a spiral) from Y = 1900, r = 5, using Euler’s method with step 0.01 up to t = 20. Print Y and r at t = 5, 10 and 20, one line each in the form `t = 5: Y = …, r = …` (Y to 2 decimals, r to 3).",
            starter: `alpha, beta = 1.0, 0.01
Y, r, dt = 1900.0, 5.0, 0.01
for step in range(1, 2001):
    dY = 0.0   # replace with the goods-market equation
    dr = 0.0   # replace with the money-market equation
    Y, r = Y + dt * dY, r + dt * dr
    if step in (500, 1000, 2000):
        print(f"t = {step * dt:.0f}: Y = {Y:.2f}, r = {r:.3f}")`,
            hint: "Compute both derivatives from the old (Y, r) before updating either of them, which the tuple assignment already does.",
            solution: `alpha, beta = 1.0, 0.01
Y, r, dt = 1900.0, 5.0, 0.01
for step in range(1, 2001):
    dY = alpha * (650 - 0.25 * Y - 30 * r)
    dr = beta * (0.4 * Y - 40 * r - 600)
    Y, r = Y + dt * dY, r + dt * dr
    if step in (500, 1000, 2000):
        print(f"t = {step * dt:.0f}: Y = {Y:.2f}, r = {r:.3f}")`,
            output: `t = 5: Y = 1998.14, r = 4.769
t = 10: Y = 2003.97, r = 5.011
t = 20: Y = 1999.85, r = 4.999`
          },
          {
            task: "In the Dornbusch model the stable root is θ = [κδ + √((κδ)² + 4κδ ÷ η)] ÷ 2 and the pound’s impact change after a money rise dm is −dm × (1 + 1 ÷ (ηθ)). For κ = 0.4, δ = 0.5, η = 2.5 and dm = 0.05, print `theta = …` (4 decimals) and then `impact change in s = …` (4 decimals), each on its own line.",
            starter: `import math

kappa, delta, eta, dm = 0.4, 0.5, 2.5, 0.05
theta = 0.0
impact = 0.0
print(f"theta = {theta:.4f}")
print(f"impact change in s = {impact:.4f}")`,
            hint: "Compute `kd = kappa * delta` first; then `theta = (kd + math.sqrt(kd ** 2 + 4 * kd / eta)) / 2`.",
            solution: `import math

kappa, delta, eta, dm = 0.4, 0.5, 2.5, 0.05
kd = kappa * delta
theta = (kd + math.sqrt(kd ** 2 + 4 * kd / eta)) / 2
impact = -dm * (1 + 1 / (eta * theta))
print(f"theta = {theta:.4f}")
print(f"impact change in s = {impact:.4f}")`,
            output: `theta = 0.4000
impact change in s = -0.1000`
          }
        ]
      }
    ]
  }
];
