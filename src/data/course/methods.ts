import type { CourseUnit } from './types';

// Units 10–14: numerical methods. Simulation, randomness, data and regression, solving equations, linear algebra.
// Every output below was produced by running the code.
export const UNITS_C: CourseUnit[] = [
  {
    id: 'simulation',
    title: 'Simulation step by step',
    level: 'intermediate',
    summary: "Step changing quantities forward in time, meet Euler's method and measure its error, then simulate quantities that drive each other.",
    lessons: [
      {
        id: 'stepping-forward',
        title: 'Stepping a quantity forward in time',
        summary: 'Build a simulation from one idea: the new value is the old value plus the rate of change times a small time step.',
        blocks: [
          { t: 'p', text: 'A lot of science is written as **rates of change** rather than as formulas: water flows into a tank at 12 litres per minute, a population grows by 5% a year, a falling ball speeds up by 9.8 m/s every second. If you know a quantity now and how fast it is changing now, you can predict it a short time later: new value ≈ old value + rate × time step. Repeat that step again and again and you have a **simulation**. Weather forecasts, the physics inside video games and every model in the last part of this course are built on this one idea.' },
          {
            t: 'code',
            title: 'A tank filling at a steady rate',
            code: `volume = 0.0     # litres in the tank
rate = 12.0      # litres per minute flowing in
dt = 0.5         # time step in minutes
t = 0.0

while t < 3:
    volume = volume + rate * dt
    t = t + dt
    print(f't = {t:3.1f} min   volume = {volume:5.1f} L')`,
            output: `t = 0.5 min   volume =   6.0 L
t = 1.0 min   volume =  12.0 L
t = 1.5 min   volume =  18.0 L
t = 2.0 min   volume =  24.0 L
t = 2.5 min   volume =  30.0 L
t = 3.0 min   volume =  36.0 L`,
            explain: [
              'Each pass of the loop moves time on by `dt` = 0.5 minutes and adds `rate * dt` = 6 litres. That one line is the whole simulation: new volume = old volume + rate × time step.',
              'Because the rate never changes, the answer is exact: 12 litres a minute for 3 minutes is 36 litres, whatever step size you choose.',
              'Steps of 0.5 are stored exactly in binary, so `t` lands exactly on 3.0. A step like 0.1 is not stored exactly and `t` could end up at 2.9999999…, so later code counts steps with `range` instead of testing `t`.',
            ],
          },
          { t: 'p', text: 'The interesting case is when the rate depends on the quantity itself. Picture a tank filled at 3 litres per minute with a small hole in the bottom. The more water there is, the harder it pushes out through the hole, so say the leak is 0.1 × volume litres per minute. The rate of change is then 3 − 0.1 × volume, and it changes all the time. In symbols, dV/dt = 3 − 0.1V: a **differential equation** (look up Differential equations in the Learn tab). The trick is that over a short step the volume hardly changes, so the rate hardly changes either. Treat it as constant for one step, update the volume, then work out the new rate.' },
          {
            t: 'code',
            title: 'A leaky tank',
            code: `from bedrock import plot, show

inflow = 3.0     # litres per minute in
k = 0.1          # fraction of the water that leaks out per minute
dt = 0.1         # minutes
volume = 0.0
ts = [0.0]
vs = [volume]

for step in range(1, 601):           # 600 steps of 0.1 min = 60 min
    rate = inflow - k * volume       # litres per minute, right now
    volume = volume + rate * dt
    ts.append(step * dt)
    vs.append(volume)

for minute in [0, 10, 20, 30, 60]:
    i = minute * 10                  # 10 steps per minute
    print(f'after {minute:2d} min: {vs[i]:5.2f} L')

plot(ts, vs, label='volume')
show(title='A leaky tank', xlabel='time (min)', ylabel='volume (L)')`,
            output: `after  0 min:  0.00 L
after 10 min: 19.02 L
after 20 min: 25.98 L
after 30 min: 28.53 L
after 60 min: 29.93 L`,
            explain: [
              'The rate is recalculated at the start of every step from the current volume. That is the only change from the steady tank.',
              'The volume climbs quickly at first, then more and more slowly, because the leak grows as the tank fills.',
              'It levels off at 30 litres. There the leak, 0.1 × 30 = 3 litres per minute, exactly balances the inflow, so the rate is zero: a **steady state**, or equilibrium.',
              '`vs[i]` with `i = minute * 10` picks out whole minutes, because each minute is 10 steps of 0.1.',
            ],
          },
          { t: 'note', text: 'You can find a steady state without simulating: set the rate to zero and solve. 3 − 0.1V = 0 gives V = 30 (see Solving two-step equations). The simulation adds what the algebra alone cannot: how long the tank takes to get there.' },
          { t: 'p', text: 'The step method pretends the rate stays fixed for a whole step, which is only nearly true. So the answer depends a little on `dt`. Here the same 10 minutes of the leaky tank are simulated with steps from 5 minutes down to 0.01 minutes.' },
          {
            t: 'code',
            title: 'Does the step size matter?',
            code: `def simulate(dt, minutes=10):
    volume = 0.0
    for step in range(round(minutes / dt)):
        volume = volume + (3.0 - 0.1 * volume) * dt
    return volume

for dt in [5, 2, 1, 0.5, 0.1, 0.01]:
    print(f'dt = {dt:<5} volume after 10 min = {simulate(dt):.4f} L')`,
            output: `dt = 5     volume after 10 min = 22.5000 L
dt = 2     volume after 10 min = 20.1696 L
dt = 1     volume after 10 min = 19.5396 L
dt = 0.5   volume after 10 min = 19.2454 L
dt = 0.1   volume after 10 min = 19.0190 L
dt = 0.01  volume after 10 min = 18.9691 L`,
            explain: [
              'With `dt = 5` there are only two steps. The first uses the starting rate, 3 litres per minute, for all 5 minutes, but by then the tank is leaking and the true rate is lower, so the volume overshoots to 22.5 litres.',
              'As `dt` shrinks the answers settle down near 18.97 litres. Smaller steps take more work: `dt = 0.01` needs 1000 steps.',
              'The next lesson compares numbers like these with an exact answer and measures the error properly.',
            ],
          },
        ],
        exercises: [
          {
            task: 'A bath holds 80 litres and drains through the plughole at a rate of 0.1 × volume litres per minute, with nothing flowing in. Step it forward with `dt = 0.5` for 10 minutes (20 steps) and print the volume to 2 decimal places, like `After 10 min: 12.34 L`.',
            starter: `volume = 80.0   # litres
k = 0.1         # fraction draining per minute
dt = 0.5        # minutes

# step forward 10 minutes here

print(f'After 10 min: {volume:.2f} L')`,
            hint: 'Inside `for step in range(20):` the rate is `-k * volume`. Add `rate * dt` to the volume each time.',
            solution: `volume = 80.0
k = 0.1
dt = 0.5

for step in range(20):
    rate = -k * volume
    volume = volume + rate * dt

print(f'After 10 min: {volume:.2f} L')`,
            output: `After 10 min: 28.68 L`,
          },
          {
            task: 'A tank starts empty, fills at 5 litres per minute and leaks 0.25 × volume litres per minute. With `dt = 0.1`, keep stepping **while** the volume is below 15 litres, counting the steps. Print the time (steps × dt) to 1 decimal place, like `Reaches 15 L after 1.2 min`. Then print the steady state worked out by algebra, like `Steady state: 12.3 L`.',
            starter: `volume = 0.0    # litres
dt = 0.1        # minutes
steps = 0

# keep stepping while volume < 15, counting the steps

print(f'Reaches 15 L after {steps * dt:.1f} min')`,
            hint: 'Use `while volume < 15:` and add 1 to `steps` inside the loop. At the steady state the inflow equals the leak: 5 = 0.25 × V.',
            solution: `volume = 0.0
dt = 0.1
steps = 0

while volume < 15:
    volume = volume + (5 - 0.25 * volume) * dt
    steps += 1

print(f'Reaches 15 L after {steps * dt:.1f} min')
print(f'Steady state: {5 / 0.25:.1f} L')`,
            output: `Reaches 15 L after 5.5 min
Steady state: 20.0 L`,
          },
        ],
      },
      {
        id: 'euler-method',
        title: "Euler's method and its error",
        summary: 'Give the stepping idea its name, test it against an exact answer, and find out why halving the step roughly halves the error.',
        blocks: [
          { t: 'p', text: "The rule from the last lesson has a name: **Euler's method**, after the Swiss mathematician Leonhard Euler, who described it in 1768. Write the rate of change as a function of time and the current value, dy/dt = f(t, y). With a step size h, one Euler step is y_new = y + h × f(t, y). In picture form: at the point where you are, draw the tangent to the solution curve (its gradient is f(t, y); see Differentiation) and walk along that straight line for a time h. The real curve bends away from its tangent, so every step picks up a small error, and the errors pile up." },
          { t: 'p', text: 'To measure the error you need a problem with a known answer. A colony of bacteria grows at a rate of 0.5 × y per hour, so dy/dt = 0.5y. Starting from 100 bacteria, the exact solution is y = 100 × e^(0.5t) (see Exponential growth), so after 4 hours there are 100 × e² ≈ 738.91.' },
          {
            t: 'code',
            title: 'A reusable Euler function',
            code: `import math

def euler(f, y0, t_end, h):
    """Step dy/dt = f(t, y) from t = 0 to t_end with step h."""
    t, y = 0.0, y0
    for step in range(round(t_end / h)):
        y = y + h * f(t, y)
        t = t + h
    return y

def growth(t, y):
    return 0.5 * y           # bacteria per hour

approx = euler(growth, 100, 4, 0.5)
exact = 100 * math.exp(0.5 * 4)
print(f'Euler (h = 0.5): {approx:.2f}')
print(f'Exact:           {exact:.2f}')
print(f'Error:           {exact - approx:.2f}')`,
            output: `Euler (h = 0.5): 596.05
Exact:           738.91
Error:           142.86`,
            explain: [
              '`euler` takes the rate function `f` as an argument, so the same few lines solve any equation of the form dy/dt = f(t, y). A function can be passed around like any other value.',
              '`round(t_end / h)` is the number of steps: 4 ÷ 0.5 = 8. Counting steps is safer than testing `t < t_end`, which tiny rounding errors can throw off.',
              'With h = 0.5 each step multiplies y by 1 + 0.5 × 0.5 = 1.25, so Euler gives 100 × 1.25⁸ ≈ 596.05, well short of 738.91.',
            ],
          },
          { t: 'p', text: 'Why too low? The growth rate rises as the colony grows, but Euler uses the rate at the start of each step for the whole step, so it always lags behind. On a graph, the curve bends upwards and every tangent line lies below it. Smaller steps must help; the question is how much.' },
          {
            t: 'code',
            title: 'Halve the step, halve the error',
            code: `import math

def euler(f, y0, t_end, h):
    t, y = 0.0, y0
    for step in range(round(t_end / h)):
        y = y + h * f(t, y)
        t = t + h
    return y

def growth(t, y):
    return 0.5 * y

exact = 100 * math.exp(2)
previous = None
for h in [0.4, 0.2, 0.1, 0.05, 0.025]:
    error = exact - euler(growth, 100, 4, h)
    note = ''
    if previous is not None:
        note = f'{previous / error:.2f} times smaller'
    print(f'h = {h:<6} error = {error:8.3f}   {note}')
    previous = error`,
            output: `h = 0.4    error =  119.732
h = 0.2    error =   66.156   1.81 times smaller
h = 0.1    error =   34.907   1.90 times smaller
h = 0.05   error =   17.949   1.94 times smaller
h = 0.025  error =    9.104   1.97 times smaller`,
            explain: [
              'Each row halves h, then prints the error and how many times smaller it is than the row before.',
              "The ratio creeps up towards 2: halve the step and you halve the error. The error is proportional to h, so Euler's method is called **first order**.",
              'Here is why. Over one step the curve pulls away from its tangent by an amount proportional to h² (the next term of its Taylor series). There are t_end ÷ h steps, so the total error is roughly h² × (1 ÷ h), which is proportional to h.',
            ],
          },
          { t: 'note', text: "First order is slow. To gain one more correct digit you must make h ten times smaller, which means ten times as many steps. That is why scientists often use cleverer methods such as Runge–Kutta, which sample the rate several times per step. Euler's method is still the right one to learn first, because the better methods are refinements of it." },
          {
            t: 'code',
            title: 'See the steps fall below the curve',
            code: `import math
from bedrock import plot, show

def euler_path(h, t_end=4):
    ts, ys = [0.0], [100.0]
    for step in range(round(t_end / h)):
        ys.append(ys[-1] + h * 0.5 * ys[-1])
        ts.append(ts[-1] + h)
    return ts, ys

for h in [1.0, 0.5, 0.1]:
    ts, ys = euler_path(h)
    plot(ts, ys, label=f'Euler h = {h}')
    print(f'h = {h}: {len(ts) - 1} steps, final value {ys[-1]:.2f}')

ts = [i * 0.05 for i in range(81)]
plot(ts, [100 * math.exp(0.5 * t) for t in ts], label='exact')
show(title='Euler steps below the curve', xlabel='time (hours)',
     ylabel='bacteria')`,
            output: `h = 1.0: 4 steps, final value 506.25
h = 0.5: 8 steps, final value 596.05
h = 0.1: 40 steps, final value 704.00`,
            explain: [
              '`euler_path` keeps every value in a list, so the whole path can be drawn, not just the end point. `ys[-1]` is the latest value.',
              'With h = 1 there are only 4 straight segments, each following the tangent at its start, and the gap to the exact curve is easy to see. With h = 0.1 the path sits almost on top of the curve.',
            ],
          },
        ],
        exercises: [
          {
            task: "A radioactive substance decays at a rate of 0.3 × N grams per hour, so dN/dt = −0.3N, and there are 50 g at the start. Use Euler's method with h = 0.1 to find N after 10 hours and print it to 3 decimal places, then print the exact value 50 × e^(−3) the same way, as two lines like `Euler: 1.234` and `Exact: 1.234`.",
            starter: `import math

def decay(t, y):
    return 0.0      # change this to the rate of change

t, y = 0.0, 50.0
h = 0.1
# step y forward to t = 10 here

print(f'Euler: {y:.3f}')
print(f'Exact: {50 * math.exp(-0.3 * 10):.3f}')`,
            hint: 'Make `decay` return `-0.3 * y`. Then loop `round(10 / h)` times, doing `y = y + h * decay(t, y)` and `t = t + h`.',
            solution: `import math

def decay(t, y):
    return -0.3 * y

t, y = 0.0, 50.0
h = 0.1
for step in range(round(10 / h)):
    y = y + h * decay(t, y)
    t = t + h

print(f'Euler: {y:.3f}')
print(f'Exact: {50 * math.exp(-0.3 * 10):.3f}')`,
            output: `Euler: 2.378
Exact: 2.489`,
          },
          {
            task: "For dy/dt = t with y = 0 at t = 0, the exact answer is y = t² ÷ 2, so y = 2 when t = 2. Use Euler's method from t = 0 to t = 2 with h = 0.5, then 0.25, then 0.125, and print one line for each, like `h = 0.5: y = 1.2345, error = 0.1234`. What happens to the error each time h halves?",
            starter: `def rate(t, y):
    return t

for h in [0.5, 0.25, 0.125]:
    t, y = 0.0, 0.0
    # step forward to t = 2 here
    print(f'h = {h}: y = {y:.4f}, error = {2 - y:.4f}')`,
            hint: 'Inside the `for h` loop, add a loop that runs `round(2 / h)` times and does one Euler step each time, moving `t` on by `h` as well.',
            solution: `def rate(t, y):
    return t

for h in [0.5, 0.25, 0.125]:
    t, y = 0.0, 0.0
    for step in range(round(2 / h)):
        y = y + h * rate(t, y)
        t = t + h
    print(f'h = {h}: y = {y:.4f}, error = {2 - y:.4f}')`,
            output: `h = 0.5: y = 1.5000, error = 0.5000
h = 0.25: y = 1.7500, error = 0.2500
h = 0.125: y = 1.8750, error = 0.1250`,
          },
        ],
      },
      {
        id: 'linked-variables',
        title: 'Two variables that drive each other',
        summary: 'Simulate position and velocity together, then foxes and rabbits, by stepping several linked quantities forward at once.',
        blocks: [
          { t: 'p', text: "One number is not enough for most moving things. To predict a ball you need its height **and** its velocity: the height changes at a rate equal to the velocity, and the velocity changes at a rate equal to the acceleration. As a pair of linked differential equations: dh/dt = v and dv/dt = −g, where g = 9.8 m/s² is the pull of gravity. Euler's method handles both at once: in each step, work out both rates from the **current** values, then update both." },
          {
            t: 'code',
            title: 'A ball thrown straight up',
            code: `g = 9.8                      # m/s², downwards
dt = 0.01                    # s
t, h, v = 0.0, 0.0, 14.0     # time, height (m), velocity (m/s, up)
top = 0.0
steps = 0

while h >= 0:
    h, v = h + v * dt, v - g * dt    # both use the old values
    steps += 1
    top = max(top, h)

print(f'lands after about {steps * dt:.2f} s')
print(f'highest point about {top:.2f} m')
print(f'exact: {2 * 14 / g:.2f} s and {14**2 / (2 * g):.2f} m')`,
            output: `lands after about 2.87 s
highest point about 10.07 m
exact: 2.86 s and 10.00 m`,
            explain: [
              '`h, v = h + v * dt, v - g * dt` works out the whole right-hand side first, so the new height is found with the old velocity. If you updated the velocity first on its own line, the height would move with the new velocity instead: a different method, which you will meet on purpose in unit 15.',
              'The loop runs until the ball drops below the ground, so the landing time can overshoot by up to one step of 0.01 s.',
              'The exact answers come from the constant-acceleration formulas: time of flight 2u ÷ g and highest point u² ÷ 2g, with u = 14 m/s. The simulation is within about 7 cm and a hundredth of a second.',
            ],
          },
          { t: 'p', text: 'Two quantities can also drive each other. In the 1920s Alfred Lotka and Vito Volterra modelled predators and their prey. Let R be the number of rabbits and F the number of foxes. Rabbits breed at a rate a × R, but are caught at a rate b × R × F: a catch needs a fox to meet a rabbit, and the number of meetings grows with both populations. Foxes grow thanks to the rabbits they catch, c × R × F, and die off at a rate d × F. So dR/dt = aR − bRF and dF/dt = cRF − dF. There is no simple formula for the answer, so simulation is the natural tool.' },
          {
            t: 'code',
            title: 'Rabbits and foxes',
            code: `from bedrock import plot, show

a, b = 1.0, 0.02     # rabbit birth rate, rate of being caught
c, d = 0.01, 0.8     # fox growth from food, fox death rate
R, F = 60.0, 20.0    # rabbits and foxes at the start
dt = 0.001           # years
ts, rabbits, foxes = [], [], []

for step in range(15001):            # 15 years
    if step % 50 == 0:               # store every 50th step for the chart
        ts.append(step * dt)
        rabbits.append(R)
        foxes.append(F)
    if step % 2500 == 0:
        print(f'year {step * dt:4.1f}: {R:6.1f} rabbits, {F:5.1f} foxes')
    dR = a * R - b * R * F
    dF = c * R * F - d * F
    R, F = R + dR * dt, F + dF * dt

plot(ts, rabbits, label='rabbits')
plot(ts, foxes, label='foxes')
show(title='Predator and prey', xlabel='time (years)', ylabel='animals')`,
            output: `year  0.0:   60.0 rabbits,  20.0 foxes
year  2.5:  173.6 rabbits,  63.5 foxes
year  5.0:   27.5 rabbits,  60.2 foxes
year  7.5:   60.3 rabbits,  19.9 foxes
year 10.0:  173.5 rabbits,  64.1 foxes
year 12.5:   27.3 rabbits,  59.9 foxes
year 15.0:   60.5 rabbits,  19.8 foxes`,
            explain: [
              'Both rates, `dR` and `dF`, are worked out from the current R and F before either changes; then both populations are stepped forward together.',
              'The populations chase each other round a cycle: rabbits boom, foxes boom a little later, rabbits crash, then foxes crash, and round again. Only every 2500th step is printed and every 50th is stored for the chart, or the table would be 15 000 lines long.',
              'Setting both rates to zero gives the balance point: R = d ÷ c = 80 rabbits and F = a ÷ b = 50 foxes. Start exactly there and nothing changes; start anywhere else and the populations circle around it.',
            ],
          },
          { t: 'p', text: "Euler's method has a hidden weakness with cycles like these. A mass on a spring obeys dx/dt = v and dv/dt = −x (see Second-order ODEs: oscillations), and its energy ½v² + ½x² should stay the same for ever. Watch what Euler's method does to it." },
          {
            t: 'code',
            title: 'Euler leaks energy into a spring',
            code: `import math

x, v = 1.0, 0.0          # stretched by 1 m and let go
dt = 0.05
steps_per_cycle = round(2 * math.pi / dt)   # one cycle takes 2π seconds

for cycle in range(1, 6):
    for step in range(steps_per_cycle):
        x, v = x + v * dt, v - x * dt       # acceleration = −x
    energy = 0.5 * v**2 + 0.5 * x**2
    print(f'after cycle {cycle}: x = {x:6.3f}, energy = {energy:.3f}')`,
            output: `after cycle 1: x =  1.170, energy = 0.685
after cycle 2: x =  1.369, energy = 0.938
after cycle 3: x =  1.602, energy = 1.285
after cycle 4: x =  1.874, energy = 1.760
after cycle 5: x =  2.192, energy = 2.411`,
            explain: [
              'The energy starts at 0.5 and grows every cycle, so the simulated spring swings wider and wider, which a real spring never does.',
              'The algebra shows why. One step turns x² + v² into (x + v × dt)² + (v − x × dt)². Expand the brackets and the cross terms cancel, leaving (x² + v²) × (1 + dt²). So every step multiplies the energy by exactly 1 + dt², here 1.0025, and 126 steps a cycle add up to about 37% more energy per cycle.',
              'Smaller steps shrink the growth but never stop it. Unit 15 shows a one-line change to the update that stops the energy growing.',
            ],
          },
        ],
        exercises: [
          {
            task: "A ball is thrown straight up at 20 m/s. Using Euler's method with `dt = 0.01` and g = 9.8, step forward until the height drops below zero, keeping track of the highest point and counting steps. Print `Highest point: 12.34 m` and `Flight time: 1.23 s`, both to 2 decimal places (the flight time is steps × dt).",
            starter: `g = 9.8
dt = 0.01
h, v = 0.0, 20.0
top = 0.0
steps = 0

# step forward while h >= 0 here

print(f'Highest point: {top:.2f} m')
print(f'Flight time: {steps * dt:.2f} s')`,
            hint: 'Copy the loop from the lesson: update `h` and `v` together, add 1 to `steps`, and use `top = max(top, h)`.',
            solution: `g = 9.8
dt = 0.01
h, v = 0.0, 20.0
top = 0.0
steps = 0

while h >= 0:
    h, v = h + v * dt, v - g * dt
    steps += 1
    top = max(top, h)

print(f'Highest point: {top:.2f} m')
print(f'Flight time: {steps * dt:.2f} s')`,
            output: `Highest point: 20.51 m
Flight time: 4.10 s`,
          },
          {
            task: 'Run the spring from the lesson with `dt = 0.01` instead of 0.05, working out the steps per cycle from `dt` in the same way. Print the energy after 5 cycles to 3 decimal places, like `Energy after 5 cycles: 0.123`. It should still grow, but much less.',
            starter: `import math

x, v = 1.0, 0.0
dt = 0.05      # change this
steps_per_cycle = round(2 * math.pi / dt)

# run 5 cycles here

energy = 0.5 * v**2 + 0.5 * x**2
print(f'Energy after 5 cycles: {energy:.3f}')`,
            hint: 'Set `dt = 0.01`, then use a loop of `5 * steps_per_cycle` steps, each doing `x, v = x + v * dt, v - x * dt`.',
            solution: `import math

x, v = 1.0, 0.0
dt = 0.01
steps_per_cycle = round(2 * math.pi / dt)

for step in range(5 * steps_per_cycle):
    x, v = x + v * dt, v - x * dt

energy = 0.5 * v**2 + 0.5 * x**2
print(f'Energy after 5 cycles: {energy:.3f}')`,
            output: `Energy after 5 cycles: 0.684`,
          },
        ],
      },
    ],
  },
  {
    id: 'randomness',
    title: 'Randomness and Monte Carlo',
    level: 'intermediate',
    summary: 'Make random numbers you can repeat, simulate dice, watch relative frequencies settle, estimate π with random points and explore random walks.',
    lessons: [
      {
        id: 'random-and-seeds',
        title: 'Random numbers you can repeat',
        summary: 'Use the `random` module, see how a formula can look random and why a seed makes results repeatable, then simulate dice.',
        blocks: [
          { t: 'p', text: 'A computer follows its instructions exactly, so how can it produce random numbers? It cheats, cleverly. A **pseudo-random number generator** is a formula that turns one number into the next, scrambling it so thoroughly that the results pass statistical tests for randomness. The number it starts from is the **seed**. The same seed always gives the same sequence, and that is a feature: scientists record their seeds so that anyone can rerun a simulation and get identical results. Every random program in this course sets a seed, so your output matches the one shown.' },
          {
            t: 'code',
            title: 'The random module',
            code: `import random

random.seed(42)
print(random.random())         # a float from 0 up to (not including) 1
print(random.randint(1, 6))    # a whole number from 1 to 6, both included
print(random.choice(['red', 'green', 'blue']))
print(random.uniform(10, 20))  # a float between 10 and 20

random.seed(42)                # the same seed again...
print(random.random())         # ...gives the same first number`,
            output: `0.6394267984578837
1
blue
12.750293183691193
0.6394267984578837`,
            explain: [
              '`random.seed(42)` sets the starting point. Run the block several times and the output never changes. Change 42 to another number and you get a different, but again repeatable, sequence.',
              '`random()` is the basic building block and the others are made from it. `randint(1, 6)` is built so that each of the six whole numbers is equally likely.',
              'Delete the first `random.seed(42)` line and the numbers change on every run, because Python then seeds itself from an unpredictable source inside the computer.',
            ],
          },
          { t: 'p', text: "How can a formula look random? Here is a tiny generator of the kind used in early computers, a **linear congruential generator**: x_new = (a × x + c) mod m. The mod (Python's `%`) keeps only the remainder after dividing by m, so x always lands between 0 and m − 1. Multiplying by a huge number a and then throwing most of the result away scrambles the digits. Dividing by m turns x into a number between 0 and 1. Python's own generator, the Mersenne Twister, is far more sophisticated, but it rests on the same idea: a fixed rule, a hidden state and a seed." },
          {
            t: 'code',
            title: 'A home-made generator',
            code: `m = 2**31
a = 1103515245         # constants used by an old C library
c = 12345
x = 2026               # the seed

for i in range(8):
    x = (a * x + c) % m          # the next state
    u = x / m                    # a number from 0 up to 1
    roll = int(6 * u) + 1        # a die roll from 1 to 6
    print(f'state {x:>10}   u = {u:.4f}   die: {roll}')`,
            output: `state  191421147   u = 0.0891   die: 1
state  783686008   u = 0.3649   die: 3
state  169580625   u = 0.0790   die: 1
state  365869238   u = 0.1704   die: 2
state 1477462455   u = 0.6880   die: 5
state 1877955876   u = 0.8745   die: 6
state  313550989   u = 0.1460   die: 1
state 1594206786   u = 0.7424   die: 5`,
            explain: [
              'Each new state depends only on the previous one, so the whole sequence is fixed the moment the seed is chosen. Change the seed to 2027 and every number changes.',
              '`int(6 * u) + 1` turns u into a die roll: 6u lies between 0 and 6, `int` chops off the decimals to leave 0 to 5, and adding 1 gives 1 to 6, each covering an equal sixth of the range.',
              'Simple generators like this have flaws (their lowest binary digits repeat in short cycles), which is why modern generators are far more elaborate.',
            ],
          },
          { t: 'p', text: 'Now to simulate dice. A fair die has six equally likely faces, so each has probability 1/6 (see Probability basics). In 600 rolls we expect each face about 600 × 1/6 = 100 times, but not exactly 100 times: randomness wobbles.' },
          {
            t: 'code',
            title: 'Rolling a die 600 times',
            code: `import random
from bedrock import bar, show

random.seed(7)
counts = {face: 0 for face in range(1, 7)}
for roll in range(600):
    counts[random.randint(1, 6)] += 1

for face, n in counts.items():
    print(f'{face}: {n:3d}  ' + '#' * (n // 5))

bar(list(counts), list(counts.values()), label='rolls')
show(title='600 rolls of a die', xlabel='face', ylabel='count')`,
            output: `1: 107  #####################
2: 107  #####################
3:  93  ##################
4:  99  ###################
5: 109  #####################
6:  85  #################`,
            explain: [
              'The dictionary starts every face at 0, and each roll adds 1 to the count for the face that came up: the counting pattern from the unit on dictionaries.',
              'The counts land near 100 but not on it. How far off is normal? For n rolls the typical wobble in a count is about √(n × p × (1 − p)), which is about 9 here, so counts from roughly 80 to 120 are nothing unusual.',
              'Each `#` stands for 5 rolls, a quick chart made of text; the bar chart shows the same thing.',
            ],
          },
        ],
        exercises: [
          {
            task: 'With `random.seed(3)`, roll two dice 10 times. For each roll call `random.randint(1, 6)` twice (first die, then second die) and add them. Print each total on its own line, like `Roll 1: 7`.',
            starter: `import random

random.seed(3)
for roll in range(1, 11):
    total = 0     # roll two dice here
    print(f'Roll {roll}: {total}')`,
            hint: 'Replace the 0 with `random.randint(1, 6) + random.randint(1, 6)`.',
            solution: `import random

random.seed(3)
for roll in range(1, 11):
    total = random.randint(1, 6) + random.randint(1, 6)
    print(f'Roll {roll}: {total}')`,
            output: `Roll 1: 7
Roll 2: 7
Roll 3: 8
Roll 4: 10
Roll 5: 6
Roll 6: 6
Roll 7: 7
Roll 8: 7
Roll 9: 8
Roll 10: 9`,
          },
          {
            task: 'Build a small generator with m = 16, a = 5, c = 3 and seed x = 7. Keep making new states with x = (a × x + c) mod m, adding each to a list, until x comes back to 7. Print the list and the number of states, like `States: [6, 1, 8]` and `Period: 3`. Does every number from 0 to 15 appear?',
            starter: `m, a, c = 16, 5, 3
x = 7
states = []

# make states until x is 7 again

print('States:', states)
print('Period:', len(states))`,
            hint: 'Use `while True:` with `x = (a * x + c) % m`, append `x`, and `break` when `x == 7`.',
            solution: `m, a, c = 16, 5, 3
x = 7
states = []

while True:
    x = (a * x + c) % m
    states.append(x)
    if x == 7:
        break

print('States:', states)
print('Period:', len(states))`,
            output: `States: [6, 1, 8, 11, 10, 5, 12, 15, 14, 9, 0, 3, 2, 13, 4, 7]
Period: 16`,
          },
        ],
      },
      {
        id: 'monte-carlo-pi',
        title: 'Relative frequency and estimating π',
        summary: 'Watch relative frequencies settle towards probabilities, then use random points to estimate π and see why the error shrinks like 1 ÷ √n.',
        blocks: [
          { t: 'p', text: 'The **relative frequency** of an event is the number of times it happened divided by the number of trials. As the number of trials grows, the relative frequency settles towards the probability: the **law of large numbers**. Take two dice and the event "the total is 7". Of the 36 equally likely pairs, six give 7 (1 + 6, 2 + 5, …, 6 + 1), so the probability is 6/36 = 1/6 ≈ 0.1667.' },
          {
            t: 'code',
            title: 'Relative frequency settles down',
            code: `import random

random.seed(10)
hits = 0
n = 0
for target in [10, 100, 1000, 10000, 100000]:
    while n < target:
        if random.randint(1, 6) + random.randint(1, 6) == 7:
            hits += 1
        n += 1
    print(f'{n:>6} rolls: relative frequency {hits / n:.4f}')
print(f'exact probability: {6 / 36:.4f}')`,
            output: `    10 rolls: relative frequency 0.2000
   100 rolls: relative frequency 0.1400
  1000 rolls: relative frequency 0.1530
 10000 rolls: relative frequency 0.1588
100000 rolls: relative frequency 0.1676
exact probability: 0.1667`,
            explain: [
              'The rolls carry on from one checkpoint to the next: `n` keeps counting, so the figure for 100 rolls includes the first 10, and so on.',
              'After 10 rolls the estimate is far off; after 100 000 it is within about 0.001 of 1/6.',
              'Each line has 10 times as many rolls as the one before, yet the estimate does not get 10 times better. More trials help, but slowly.',
            ],
          },
          { t: 'p', text: 'How good is a relative frequency from n trials? Its typical error (its standard deviation; see Normal distribution) is √(p(1 − p) ÷ n), where p is the true probability. The √n on the bottom is the key: 100 times more trials make the error only 10 times smaller, so every extra correct digit takes 100 times more work. For p = 1/6 and n = 100 000 the typical error is about 0.0012.' },
          { t: 'p', text: "**Monte Carlo methods** turn this around: they use randomness to calculate things that are not random at all. To estimate π, scatter random points over a 1 × 1 square. A quarter circle of radius 1 fits in the square, with area π × 1² ÷ 4 = π/4. A point (x, y) is inside the quarter circle when x² + y² ≤ 1 (by Pythagoras' theorem, its distance from the corner is at most 1). The fraction of points inside should match the fraction of the area, π/4, so π ≈ 4 × the fraction inside." },
          {
            t: 'code',
            title: 'Estimating π with random points',
            code: `import math
import random

random.seed(1)
inside = 0
n = 100000
for i in range(n):
    x = random.random()
    y = random.random()
    if x * x + y * y <= 1:      # Pythagoras: distance from (0, 0) <= 1
        inside += 1

estimate = 4 * inside / n
print(f'points inside: {inside} of {n}')
print(f'estimate of pi: {estimate:.4f}')
print(f'error: {abs(estimate - math.pi):.4f}')`,
            output: `points inside: 78446 of 100000
estimate of pi: 3.1378
error: 0.0038`,
            explain: [
              'Each point needs two calls to `random.random()`, one for x and one for y. The test `x * x + y * y <= 1` is Pythagoras without the square root, since √d ≤ 1 exactly when d ≤ 1.',
              'The estimate 3.1378 is off by about 0.004. The error formula with p = π/4 predicts a typical error of 4 × √(p(1 − p) ÷ n) ≈ 0.005 for n = 100 000, so this was an ordinary run.',
            ],
          },
          {
            t: 'code',
            title: 'NumPy: a million points at once',
            code: `import numpy as np
from bedrock import scatter, show

rng = np.random.default_rng(2026)
for n in [100, 10_000, 1_000_000]:
    x = rng.random(n)
    y = rng.random(n)
    inside = x**2 + y**2 <= 1             # a boolean mask
    estimate = 4 * inside.mean()
    typical = 4 * np.sqrt(np.pi / 4 * (1 - np.pi / 4) / n)
    print(f'n = {n:>9,}: pi ≈ {estimate:.5f}  '
          f'(typical error {typical:.5f})')

x, y = rng.random(1500), rng.random(1500)
mask = x**2 + y**2 <= 1
scatter(x[mask], y[mask], label='inside')
scatter(x[~mask], y[~mask], label='outside')
show(title='Random points in a square', xlabel='x', ylabel='y')`,
            output: `n =       100: pi ≈ 3.48000  (typical error 0.16422)
n =    10,000: pi ≈ 3.13760  (typical error 0.01642)
n = 1,000,000: pi ≈ 3.14112  (typical error 0.00164)`,
            explain: [
              '`rng.random(n)` makes n random numbers in one go. `x**2 + y**2 <= 1` is a boolean mask, and the mean of a mask is the fraction of `True` values, because `True` counts as 1 and `False` as 0.',
              'Each line multiplies n by 100 and divides the typical error by 10, just as √n predicts. A million points still only pins π down to two or three decimal places: Monte Carlo is a blunt tool for π. It shines in problems with many dimensions, where a grid of points would need far too many.',
              '`~mask` flips every `True` to `False` and every `False` to `True`, picking out the points outside the circle for the chart.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Estimate the area under y = x² between x = 0 and x = 1 (the exact answer is 1/3; see Integration as area). With `random.seed(5)`, make 10 000 points, calling `random.random()` for x and then for y each time, and count the points with y < x². The square has area 1, so the area is about the fraction of points below the curve. Print it to 4 decimal places, like `Area: 0.1234`.',
            starter: `import random

random.seed(5)
n = 10000
below = 0

# make n points and count those below the curve

print(f'Area: {below / n:.4f}')`,
            hint: 'Inside `for i in range(n):` set `x = random.random()` then `y = random.random()`, and add 1 to `below` when `y < x * x`.',
            solution: `import random

random.seed(5)
n = 10000
below = 0

for i in range(n):
    x = random.random()
    y = random.random()
    if y < x * x:
        below += 1

print(f'Area: {below / n:.4f}')`,
            output: `Area: 0.3420`,
          },
          {
            task: 'With `random.seed(4)`, roll two dice 6000 times (two calls to `random.randint(1, 6)` per roll) and count the doubles, where both dice show the same number. Print the relative frequency and then the exact probability, both to 4 decimal places, like `Doubles: 0.1234` and `Probability: 0.1234`.',
            starter: `import random

random.seed(4)
rolls = 6000
doubles = 0

# roll and count here

print(f'Doubles: {doubles / rolls:.4f}')`,
            hint: 'Store the two dice in variables `a` and `b` so you can compare them with `a == b`. Of the 36 equally likely pairs, 6 are doubles.',
            solution: `import random

random.seed(4)
rolls = 6000
doubles = 0

for i in range(rolls):
    a = random.randint(1, 6)
    b = random.randint(1, 6)
    if a == b:
        doubles += 1

print(f'Doubles: {doubles / rolls:.4f}')
print(f'Probability: {6 / 36:.4f}')`,
            output: `Doubles: 0.1710
Probability: 0.1667`,
          },
        ],
      },
      {
        id: 'random-walks',
        title: 'Random walks',
        summary: 'Simulate a walker who steps left or right at random, and discover why the typical distance grows like √n rather than n.',
        blocks: [
          { t: 'p', text: 'Picture a walker on a long straight path who tosses a coin before every step: heads, one step right; tails, one step left. This is a **random walk**, one of the most useful models in science. It describes a grain of pollen jostled by water molecules (Brownian motion, which Einstein explained in 1905, helping to prove that molecules are real), a smell spreading through a still room, and heat creeping along a metal bar. The big question: after n steps, how far from the start is the walker, typically?' },
          {
            t: 'code',
            title: 'One walker',
            code: `import random
from bedrock import plot, show

random.seed(3)
position = 0
path = [position]
for step in range(200):
    position += random.choice([-1, 1])
    path.append(position)

print(f'final position after 200 steps: {position}')
print(f'furthest right: {max(path)}, furthest left: {min(path)}')
plot(path, label='position')
show(title='A random walk', xlabel='step', ylabel='position')`,
            output: `final position after 200 steps: 20
furthest right: 27, furthest left: -5`,
            explain: [
              '`random.choice([-1, 1])` picks a step left or right with equal chances, and the running total is the position.',
              'One walk can wander a long way and come back again, which says little about walks in general. Change the seed and the picture changes completely.',
            ],
          },
          { t: 'p', text: 'To find the typical distance, average over many walkers. The average position is 0, since left and right are equally likely, so use the **root-mean-square** distance instead: square every final position, take the mean, then take the square root. There is a neat argument for what it should be. Write the position as a sum of steps, X = s₁ + s₂ + … + sₙ, where each s is +1 or −1. Squaring the sum gives two kinds of terms: n squares like s₁², each exactly 1, and lots of cross terms like s₁ × s₂, each +1 or −1 with equal chances, so they average to 0. So the mean of X² is n, and the root-mean-square distance is √n. A walker who takes 100 steps typically ends about 10 steps from the start, not 100.' },
          {
            t: 'code',
            title: 'Five thousand walkers with NumPy',
            code: `import math
import numpy as np

rng = np.random.default_rng(11)
walkers, steps = 5000, 400
moves = np.where(rng.random((walkers, steps)) < 0.5, -1, 1)
positions = moves.cumsum(axis=1)     # running total along each row

for n in [25, 100, 400]:
    x = positions[:, n - 1]          # every walker after n steps
    rms = math.sqrt(np.mean(x**2))
    print(f'n = {n:3d}: mean {x.mean():5.2f}, '
          f'rms distance {rms:5.2f}, √n = {math.sqrt(n):4.1f}')`,
            output: `n =  25: mean  0.02, rms distance  4.98, √n =  5.0
n = 100: mean  0.13, rms distance  9.90, √n = 10.0
n = 400: mean  0.23, rms distance 19.93, √n = 20.0`,
            explain: [
              '`rng.random((walkers, steps))` makes a grid of random numbers with one row per walker. `np.where(condition, -1, 1)` puts −1 where the number is below 0.5 and 1 everywhere else, so every entry is a fair step.',
              "`cumsum(axis=1)` adds up along each row, turning steps into positions, and `positions[:, n - 1]` is the column holding every walker's position after n steps.",
              'The means are close to 0 and the root-mean-square distances are close to √n: 5, 10 and 20. Four times as many steps only doubles the typical distance.',
            ],
          },
          { t: 'note', text: 'This √n law is why diffusion is quick over tiny distances and slow over big ones: spreading twice as far takes four times as long. By diffusion alone, a drop of ink would take days to spread through a still glass of water, which is why we stir.' },
          {
            t: 'code',
            title: 'A walk in two dimensions',
            code: `import math
import random
from bedrock import plot, show

random.seed(8)
x, y = 0, 0
xs, ys = [0], [0]
for step in range(1000):
    dx, dy = random.choice([(1, 0), (-1, 0), (0, 1), (0, -1)])
    x, y = x + dx, y + dy
    xs.append(x)
    ys.append(y)

print(f'after 1000 steps: ({x}, {y})')
print(f'distance from start: {math.hypot(x, y):.1f}')
print(f'square root of 1000: {math.sqrt(1000):.1f}')
plot(xs, ys, label='path')
show(title='A 2-D random walk', xlabel='x', ylabel='y')`,
            output: `after 1000 steps: (11, 13)
distance from start: 17.0
square root of 1000: 31.6`,
            explain: [
              'Each step picks one of four directions, stored as tuples and unpacked into `dx, dy`. `math.hypot(x, y)` is √(x² + y²), the straight-line distance back to the start.',
              'The same argument works in two dimensions: on average each step adds exactly 1 to x² + y², so after n steps the root-mean-square distance is still √n, about 31.6 for 1000 steps. A single walk can end well inside or outside that.',
            ],
          },
        ],
        exercises: [
          {
            task: 'With `random.seed(6)`, simulate 1000 walkers, each taking 100 steps of `random.choice([-1, 1])`. Work out the mean of the squared final positions and print it to 1 decimal place, like `Mean square: 12.3`. Theory says it should be close to 100.',
            starter: `import random

random.seed(6)
total = 0     # add up the squared final positions here

# simulate the walkers

print(f'Mean square: {total / 1000:.1f}')`,
            hint: 'Use two loops: `for walker in range(1000):` sets `position = 0`, an inner loop of 100 steps moves it, then `total += position ** 2`.',
            solution: `import random

random.seed(6)
total = 0

for walker in range(1000):
    position = 0
    for step in range(100):
        position += random.choice([-1, 1])
    total += position ** 2

print(f'Mean square: {total / 1000:.1f}')`,
            output: `Mean square: 96.8`,
          },
          {
            task: 'A walker starts at 0 and steps left or right at random (`random.choice([-1, 1])`) until they first reach +10 or −10. With `random.seed(2)`, repeat this 200 times and print the average number of steps to 1 decimal place, like `Average steps: 12.3`. Theory says 10² = 100: the √n law run backwards.',
            starter: `import random

random.seed(2)
total_steps = 0

for trial in range(200):
    position = 0
    steps = 0
    # step until abs(position) == 10, counting steps
    total_steps += steps

print(f'Average steps: {total_steps / 200:.1f}')`,
            hint: 'Inside each trial use `while abs(position) < 10:` and add 1 to `steps` every time the walker moves.',
            solution: `import random

random.seed(2)
total_steps = 0

for trial in range(200):
    position = 0
    steps = 0
    while abs(position) < 10:
        position += random.choice([-1, 1])
        steps += 1
    total_steps += steps

print(f'Average steps: {total_steps / 200:.1f}')`,
            output: `Average steps: 96.5`,
          },
        ],
      },
    ],
  },
  {
    id: 'data-regression',
    title: 'Data and statistics',
    level: 'intermediate',
    summary: 'Summarise data, deal with outliers, fit least-squares lines by formula and with NumPy, judge fits with residuals and R², and straighten exponential data with logs.',
    lessons: [
      {
        id: 'summary-statistics',
        title: 'Summary statistics and outliers',
        summary: 'Describe a data set by its centre and spread, see how one bad value distorts the mean, and flag outliers with the quartile rule.',
        blocks: [
          { t: 'p', text: 'Before fitting any model, look at the data and summarise it. A class rolls a toy car down a ramp ten times and times each run in seconds. The **mean** (add them up, divide by how many) and the **median** (the middle value once sorted) describe the centre; the **range** and the **standard deviation** describe the spread (see Mean, median and mode). The standard deviation is the typical distance of a value from the mean: square each distance from the mean, average the squares, then take the square root.' },
          {
            t: 'code',
            title: 'Centre and spread, by formula and by module',
            code: `import statistics as st

times = [2.31, 2.18, 2.25, 2.40, 2.22, 2.29, 2.35, 2.27, 2.19, 2.33]
n = len(times)
mean = sum(times) / n
ordered = sorted(times)
median = (ordered[n // 2 - 1] + ordered[n // 2]) / 2   # n is even
variance = sum((t - mean) ** 2 for t in times) / (n - 1)
sd = variance ** 0.5

print(f'mean   {mean:.3f} s   (module: {st.mean(times):.3f})')
print(f'median {median:.3f} s   (module: {st.median(times):.3f})')
print(f'sd     {sd:.3f} s   (module: {st.stdev(times):.3f})')
print(f'range  {max(times) - min(times):.2f} s')`,
            output: `mean   2.279 s   (module: 2.279)
median 2.280 s   (module: 2.280)
sd     0.071 s   (module: 0.071)
range  0.22 s`,
            explain: [
              'With 10 values there is no single middle one, so the median is the mean of the 5th and 6th sorted values, `ordered[4]` and `ordered[5]`.',
              "The standard deviation divides by n − 1, not n. The distances are measured from the sample's own mean, which sits closer to the data than the true mean does, so dividing by n would underestimate the spread a little; n − 1 corrects for that. This is the **sample** standard deviation, `st.stdev`.",
              "Watch out: `st.pstdev` and NumPy's `np.std` divide by n unless you write `np.std(data, ddof=1)`. Always check which one a tool uses.",
            ],
          },
          { t: 'p', text: 'Now suppose one more run was recorded as 21.4 s, because someone typed the decimal point in the wrong place for 2.14. A value far from the rest is an **outlier**. An outlier can be a mistake or the most interesting result in the whole data set, so never delete one without a reason, but always know it is there.' },
          {
            t: 'code',
            title: 'One bad value',
            code: `import statistics as st

times = [2.31, 2.18, 2.25, 2.40, 2.22, 2.29, 2.35, 2.27, 2.19, 2.33]
bad = times + [21.4]      # 2.14 with the point in the wrong place

for name, data in [('clean', times), ('with typo', bad)]:
    print(f'{name:>9}: mean {st.mean(data):.3f}, '
          f'median {st.median(data):.3f}, sd {st.stdev(data):.3f}')`,
            output: `    clean: mean 2.279, median 2.280, sd 0.071
with typo: mean 4.017, median 2.290, sd 5.766`,
            explain: [
              'The mean jumps from 2.279 to 4.017, larger than every honest time, because the mean uses the size of every value. The median moves only from 2.28 to 2.29, because it only cares about the order.',
              'The standard deviation is hit hardest. It squares the distances, so the one huge distance dominates and the sd grows from about 0.07 to about 5.77.',
              'This is why the median is called **robust**: one wild value cannot drag it far.',
            ],
          },
          { t: 'p', text: 'To flag outliers automatically, a common rule uses the **quartiles**. Q1 is the value a quarter of the way through the sorted data and Q3 the value three quarters of the way; the **interquartile range** IQR = Q3 − Q1 is the spread of the middle half. Anything below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR is flagged. Quartiles, like the median, ignore how extreme the extreme values are, so the rule is not fooled by the very outliers it is hunting for.' },
          {
            t: 'code',
            title: 'Flag outliers with the IQR rule',
            code: `import numpy as np

data = np.array([2.31, 2.18, 2.25, 2.40, 2.22, 2.29, 2.35, 2.27, 2.19,
                 2.33, 21.4])
q1, q3 = np.percentile(data, [25, 75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print(f'Q1 = {q1:.3f}, Q3 = {q3:.3f}, IQR = {iqr:.3f}')
print(f'fences: {low:.4f} to {high:.4f}')
print('outliers:', data[(data < low) | (data > high)])

z = (data - data.mean()) / data.std(ddof=1)
print(f'z-score of 21.4: {z[-1]:.2f}')`,
            output: `Q1 = 2.235, Q3 = 2.340, IQR = 0.105
fences: 2.0775 to 2.4975
outliers: [21.4]
z-score of 21.4: 3.01`,
            explain: [
              '`np.percentile(data, [25, 75])` returns Q1 and Q3 together. There are several conventions for the quartiles of small data sets (`statistics.quantiles` uses a different one), so tools can disagree slightly.',
              '`(data < low) | (data > high)` is a boolean mask that is `True` for values outside the fences. For masks, `|` means "or", and the brackets are needed.',
              'The z-score, (value − mean) ÷ sd, of 21.4 is only about 3, because the outlier has inflated the sd. Measured against the clean runs it is more than 260 standard deviations away. Outliers hide from rules built on the mean and sd, which is why the quartile rule is preferred for small data sets.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Nine reaction times, in milliseconds, are `[251, 238, 263, 245, 229, 270, 244, 258, 236]`. Use the `statistics` module to print the mean, the median and the sample standard deviation, each to 1 decimal place, like `Mean: 123.4 ms`, `Median: 123.4 ms` and `SD: 12.3 ms`.',
            starter: `import statistics as st

reaction = [251, 238, 263, 245, 229, 270, 244, 258, 236]

print(f'Mean: {0:.1f} ms')`,
            hint: 'The functions are `st.mean`, `st.median` and `st.stdev`. Put each call inside the braces of an f-string with `:.1f`.',
            solution: `import statistics as st

reaction = [251, 238, 263, 245, 229, 270, 244, 258, 236]

print(f'Mean: {st.mean(reaction):.1f} ms')
print(f'Median: {st.median(reaction):.1f} ms')
print(f'SD: {st.stdev(reaction):.1f} ms')`,
            output: `Mean: 248.2 ms
Median: 245.0 ms
SD: 13.5 ms`,
          },
          {
            task: 'Seedling heights in centimetres are `[12.1, 13.4, 11.8, 14.0, 12.7, 3.2, 13.1, 12.9, 25.6, 13.8, 12.4, 12.2]`. Find Q1 and Q3 with `np.percentile`, then print the fences to 2 decimal places, like `Fences: 1.23 to 4.56`, and a list of the outliers in the order they appear, like `Outliers: [1.5, 2.5]`.',
            starter: `import numpy as np

heights = [12.1, 13.4, 11.8, 14.0, 12.7, 3.2, 13.1, 12.9, 25.6, 13.8,
           12.4, 12.2]
q1, q3 = np.percentile(heights, [25, 75])

# work out the fences and the outliers here`,
            hint: 'The fences are `q1 - 1.5 * iqr` and `q3 + 1.5 * iqr`. A comprehension like `[h for h in heights if h < low or h > high]` keeps the outliers in order.',
            solution: `import numpy as np

heights = [12.1, 13.4, 11.8, 14.0, 12.7, 3.2, 13.1, 12.9, 25.6, 13.8,
           12.4, 12.2]
q1, q3 = np.percentile(heights, [25, 75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr

print(f'Fences: {low:.2f} to {high:.2f}')
print('Outliers:', [h for h in heights if h < low or h > high])`,
            output: `Fences: 10.19 to 15.49
Outliers: [3.2, 25.6]`,
          },
        ],
      },
      {
        id: 'least-squares',
        title: 'The least-squares line',
        summary: 'Fit the best straight line through scattered measurements, by formula and with `np.polyfit`, and see why it is the best.',
        blocks: [
          { t: 'p', text: "In a physics practical you hang loads on a spring and measure how far it stretches. Hooke's law says the extension is proportional to the load, so the points should lie on a straight line, but real measurements always scatter a little. Which line fits best? For any line y = mx + c, the **residual** of a point is how far it sits above or below the line: measured y − (mx + c). The **least-squares line** is the one that makes the sum of the squared residuals as small as possible (see Linear regression)." },
          { t: 'p', text: 'Why squares? Squaring makes every miss count as positive, punishes big misses more than small ones, and leads to a formula you can solve exactly. Setting the partial derivatives of the sum of squares with respect to m and c to zero (see Partial derivatives) gives m = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² and c = ȳ − m x̄, where x̄ and ȳ are the means. The second formula says that the best line always passes through the mean point (x̄, ȳ).' },
          {
            t: 'code',
            title: 'The formula, step by step',
            code: `loads = [0, 1, 2, 3, 4, 5, 6]                    # newtons
ext = [0.1, 2.1, 3.9, 6.2, 7.9, 10.1, 12.0]      # extension in cm

n = len(loads)
xbar = sum(loads) / n
ybar = sum(ext) / n
sxy = sum((x - xbar) * (y - ybar) for x, y in zip(loads, ext))
sxx = sum((x - xbar) ** 2 for x in loads)
m = sxy / sxx
c = ybar - m * xbar

print(f'mean point: ({xbar:.2f}, {ybar:.4f})')
print(f'gradient m = {m:.4f} cm per N')
print(f'intercept c = {c:.4f} cm')
print(f'spring constant = {100 / m:.1f} N per metre')`,
            output: `mean point: (3.00, 6.0429)
gradient m = 1.9893 cm per N
intercept c = 0.0750 cm
spring constant = 50.3 N per metre`,
            explain: [
              '`zip(loads, ext)` pairs the two lists up, so `x, y` walks through the points together: (0, 0.1), (1, 2.1) and so on.',
              '`sxy` adds up (x − x̄)(y − ȳ). It is large and positive when big x goes with big y, as here. `sxx` measures how spread out the x values are.',
              'The gradient of 1.9893 cm per newton means each extra newton stretches the spring about 2 cm. The spring constant is the other way round, newtons per unit of stretch: 1 ÷ 1.9893 ≈ 0.503 N per cm, which is about 50.3 N per metre.',
            ],
          },
          {
            t: 'code',
            title: 'Check with np.polyfit and draw it',
            code: `import numpy as np
from bedrock import scatter, plot, show

loads = np.array([0, 1, 2, 3, 4, 5, 6])
ext = np.array([0.1, 2.1, 3.9, 6.2, 7.9, 10.1, 12.0])
m, c = np.polyfit(loads, ext, 1)       # degree 1: a straight line
print(f'polyfit: m = {m:.4f}, c = {c:.4f}')
print(f'predicted extension at 4.5 N: {m * 4.5 + c:.2f} cm')

scatter(loads, ext, label='measured')
xs = np.array([0, 6])
plot(xs, m * xs + c, label='best fit')
show(title="Hooke's law", xlabel='load (N)', ylabel='extension (cm)')`,
            output: `polyfit: m = 1.9893, c = 0.0750
predicted extension at 4.5 N: 9.03 cm`,
            explain: [
              '`np.polyfit(x, y, 1)` fits a polynomial of degree 1, a straight line, by least squares and returns its coefficients highest power first: the gradient, then the intercept. They match the formula.',
              'Using the line between the measured points (here at 4.5 N) is **interpolation** and is usually safe. Using it far outside the data, say at 60 N, is **extrapolation**: the spring might stretch out of shape long before then, and the line knows nothing about that.',
            ],
          },
          { t: 'p', text: 'Is this line really the best? Here is a direct test: work out the sum of squared residuals for the best line, then nudge the gradient or the intercept and work it out again.' },
          {
            t: 'code',
            title: 'Nudge the line and the fit gets worse',
            code: `loads = [0, 1, 2, 3, 4, 5, 6]
ext = [0.1, 2.1, 3.9, 6.2, 7.9, 10.1, 12.0]

def sse(m, c):
    """Sum of squared residuals for the line y = m x + c."""
    return sum((y - (m * x + c)) ** 2 for x, y in zip(loads, ext))

best_m, best_c = 1.9892857, 0.075      # from the formula above
print(f'best line:        {sse(best_m, best_c):.4f}')
for dm, dc in [(0.05, 0), (-0.05, 0), (0, 0.2), (0, -0.2)]:
    total = sse(best_m + dm, best_c + dc)
    print(f'm {dm:+.2f}, c {dc:+.1f}:  {total:.4f}')`,
            output: `best line:        0.0739
m +0.05, c +0.0:  0.3014
m -0.05, c +0.0:  0.3014
m +0.00, c +0.2:  0.3539
m +0.00, c -0.2:  0.3539`,
            explain: [
              '`sse` adds up the squared residuals for any line. The best line gives the smallest total, and every nudge, in either direction, makes it bigger.',
              'Opposite nudges add exactly the same amount. The sum of squares is shaped like a bowl (a parabola in each direction), and the least-squares line sits at the very bottom of it.',
            ],
          },
        ],
        exercises: [
          {
            task: "A trolley's distance from a sensor, in metres, is recorded every second: times `[0, 1, 2, 3, 4, 5]` and distances `[1.1, 3.4, 6.2, 8.4, 11.1, 13.5]`. Use the least-squares formulas (no NumPy needed) to print the gradient and intercept to 2 decimal places, like `m = 1.23, c = 4.56`. The gradient is the trolley's speed in m/s.",
            starter: `times = [0, 1, 2, 3, 4, 5]
dist = [1.1, 3.4, 6.2, 8.4, 11.1, 13.5]
n = len(times)
xbar = sum(times) / n
ybar = sum(dist) / n

m = 0.0   # work out sxy and sxx, then m
c = 0.0

print(f'm = {m:.2f}, c = {c:.2f}')`,
            hint: 'Copy the `sxy` and `sxx` lines from the lesson, using `times` and `dist`. Then `m = sxy / sxx` and `c = ybar - m * xbar`.',
            solution: `times = [0, 1, 2, 3, 4, 5]
dist = [1.1, 3.4, 6.2, 8.4, 11.1, 13.5]
n = len(times)
xbar = sum(times) / n
ybar = sum(dist) / n

sxy = sum((x - xbar) * (y - ybar) for x, y in zip(times, dist))
sxx = sum((x - xbar) ** 2 for x in times)
m = sxy / sxx
c = ybar - m * xbar

print(f'm = {m:.2f}, c = {c:.2f}')`,
            output: `m = 2.49, c = 1.05`,
          },
          {
            task: 'Fit the spring data with `np.polyfit`, then use the line backwards: what load gives an extension of 9 cm? Rearrange 9 = m × load + c and print the answer to 2 decimal places, like `Load for 9 cm: 1.23 N`.',
            starter: `import numpy as np

loads = np.array([0, 1, 2, 3, 4, 5, 6])
ext = np.array([0.1, 2.1, 3.9, 6.2, 7.9, 10.1, 12.0])
m, c = np.polyfit(loads, ext, 1)

load = 0.0    # rearrange 9 = m * load + c
print(f'Load for 9 cm: {load:.2f} N')`,
            hint: 'Subtract c from both sides, then divide by m (see Solving two-step equations).',
            solution: `import numpy as np

loads = np.array([0, 1, 2, 3, 4, 5, 6])
ext = np.array([0.1, 2.1, 3.9, 6.2, 7.9, 10.1, 12.0])
m, c = np.polyfit(loads, ext, 1)

load = (9 - c) / m
print(f'Load for 9 cm: {load:.2f} N')`,
            output: `Load for 9 cm: 4.49 N`,
          },
        ],
      },
      {
        id: 'residuals-r-squared',
        title: 'Residuals, R² and exponential data',
        summary: 'Judge a fit by its residuals and by R², spot when a straight line is the wrong model, and fit exponential data by taking logs.',
        blocks: [
          { t: 'p', text: 'A fitted line is only as good as its residuals. For a good model they are small and scattered at random about zero; if they form a pattern, such as a curve or a funnel, the model is missing something. The least-squares line passes through the mean point, so its residuals always add up to zero: what matters is their size and their pattern. One number summarises the size: **R²**. Compare the squared residuals left over by the line, SS_res, with the total variation of y around its mean, SS_tot = Σ(y − ȳ)². Then R² = 1 − SS_res ÷ SS_tot is the fraction of the variation that the line explains. R² = 1 is a perfect fit, and R² = 0 means the line does no better than guessing ȳ every time.' },
          {
            t: 'code',
            title: 'Residuals and R² for the spring',
            code: `import numpy as np

loads = np.array([0, 1, 2, 3, 4, 5, 6])
ext = np.array([0.1, 2.1, 3.9, 6.2, 7.9, 10.1, 12.0])
m, c = np.polyfit(loads, ext, 1)
residuals = ext - (m * loads + c)

print('residuals:', np.round(residuals, 3))
print('they add up to zero:', bool(abs(residuals.sum()) < 1e-9))
ss_res = np.sum(residuals ** 2)
ss_tot = np.sum((ext - ext.mean()) ** 2)
print(f'SS_res = {ss_res:.4f}, SS_tot = {ss_tot:.4f}')
print(f'R² = {1 - ss_res / ss_tot:.4f}')`,
            output: `residuals: [ 0.025  0.036 -0.154  0.157 -0.132  0.079 -0.011]
they add up to zero: True
SS_res = 0.0739, SS_tot = 110.8771
R² = 0.9993`,
            explain: [
              'The residuals are all smaller than 0.16 cm and switch sign with no clear pattern: the sign of a good model plus honest measuring errors.',
              'The sum is not printed directly because rounding leaves something like 0.00000000000002 instead of 0; testing that it is tiny is the reliable way to say "zero".',
              'R² = 0.9993: the line explains 99.93% of the variation in the extensions.',
            ],
          },
          { t: 'p', text: 'Now a different experiment: the count rate from a radioactive sample, measured every 10 minutes. Radioactive decay is exponential, N = N₀ × e^(−kt), so a straight line ought to fit badly. Watch how R² can still look impressive.' },
          {
            t: 'code',
            title: 'A straight line through a curve',
            code: `import numpy as np

t = np.array([0, 10, 20, 30, 40, 50, 60, 70, 80])          # minutes
rate = np.array([812, 630, 498, 405, 318, 251, 205, 157, 128])
m, c = np.polyfit(t, rate, 1)
res = rate - (m * t + c)
r2 = 1 - np.sum(res**2) / np.sum((rate - rate.mean())**2)
print(f'straight line: R² = {r2:.3f}')
print('residual signs:', ''.join('+' if r > 0 else '-' for r in res))
print(f'predicted count rate at 120 min: {m * 120 + c:.0f} per second')`,
            output: `straight line: R² = 0.933
residual signs: ++-----++
predicted count rate at 120 min: -274 per second`,
            explain: [
              'R² = 0.933 sounds good, yet the model is wrong.',
              'The residual signs go + + − − − − − + +: above the line at both ends and below it in the middle. That is the signature of a curve being forced through a straight line.',
              'Extrapolating shows the damage: the line predicts a negative count rate at 120 minutes, which is impossible.',
            ],
          },
          { t: 'p', text: 'Logarithms straighten exponentials. Taking the natural log of both sides of N = N₀ × e^(−kt) gives ln N = ln N₀ − kt (see Exponentials and logarithms). So ln N plotted against t is a straight line with gradient −k and intercept ln N₀. Fit that line, then undo the log.' },
          {
            t: 'code',
            title: 'Straighten it with a logarithm',
            code: `import numpy as np
from bedrock import scatter, plot, show

t = np.array([0, 10, 20, 30, 40, 50, 60, 70, 80])
rate = np.array([812, 630, 498, 405, 318, 251, 205, 157, 128])
logs = np.log(rate)
slope, intercept = np.polyfit(t, logs, 1)
res = logs - (slope * t + intercept)
r2 = 1 - np.sum(res**2) / np.sum((logs - logs.mean())**2)
k = -slope
N0 = np.exp(intercept)
print(f'log fit: R² = {r2:.4f}')
print(f'k = {k:.4f} per minute, N0 = {N0:.0f} counts per second')
print(f'half-life = ln 2 ÷ k = {np.log(2) / k:.1f} minutes')

scatter(t, rate, label='measured')
ts = np.linspace(0, 80, 81)
plot(ts, N0 * np.exp(-k * ts), label='exponential fit')
show(title='Radioactive decay', xlabel='time (min)', ylabel='counts/s')`,
            output: `log fit: R² = 0.9996
k = 0.0230 per minute, N0 = 800 counts per second
half-life = ln 2 ÷ k = 30.1 minutes`,
            explain: [
              '`np.log` is the natural logarithm, ln. After the fit, `np.exp(intercept)` undoes the log to give N₀.',
              'The half-life T is the time for the count rate to halve: e^(−kT) = ½ gives T = ln 2 ÷ k, about 30 minutes. Check it against the data: 812 at the start, 405 after 30 minutes.',
              'On the log scale the points lie almost exactly on a line, and R² is very close to 1.',
            ],
          },
          { t: 'note', text: 'Fitting a line to ln y is not quite the same as fitting the curve to y. A miss of 5 counts matters more at 128 than at 812, and the log fit judges points by their relative error. For clean data like this the difference is tiny. The same trick works for power laws y = a × xⁿ: plot ln y against ln x, and the gradient is n.' },
        ],
        exercises: [
          {
            task: 'Using the trolley data from the last lesson (times `[0, 1, 2, 3, 4, 5]`, distances `[1.1, 3.4, 6.2, 8.4, 11.1, 13.5]`), fit a line with `np.polyfit` and print R² to 4 decimal places, like `R² = 0.1234`.',
            starter: `import numpy as np

t = np.array([0, 1, 2, 3, 4, 5])
d = np.array([1.1, 3.4, 6.2, 8.4, 11.1, 13.5])
m, c = np.polyfit(t, d, 1)

r2 = 0.0   # work out the residuals, SS_res and SS_tot first
print(f'R² = {r2:.4f}')`,
            hint: 'The residuals are `d - (m * t + c)`. SS_res is the sum of their squares and SS_tot is `np.sum((d - d.mean()) ** 2)`.',
            solution: `import numpy as np

t = np.array([0, 1, 2, 3, 4, 5])
d = np.array([1.1, 3.4, 6.2, 8.4, 11.1, 13.5])
m, c = np.polyfit(t, d, 1)

res = d - (m * t + c)
ss_res = np.sum(res ** 2)
ss_tot = np.sum((d - d.mean()) ** 2)
r2 = 1 - ss_res / ss_tot
print(f'R² = {r2:.4f}')`,
            output: `R² = 0.9993`,
          },
          {
            task: 'Duckweed fronds on a pond are counted every day for a week: days `[0, 1, 2, 3, 4, 5, 6]` and fronds `[20, 25, 32, 40, 50, 64, 80]`. Growth is exponential, N = N₀ × e^(kt). Fit a line to ln(fronds) against day and print the growth rate k to 3 decimal places and the doubling time ln 2 ÷ k to 1 decimal place, like `k = 0.123 per day` and `Doubling time: 1.2 days`.',
            starter: `import numpy as np

days = np.array([0, 1, 2, 3, 4, 5, 6])
fronds = np.array([20, 25, 32, 40, 50, 64, 80])

k = 1.0   # fit ln(fronds) against days; the gradient is k
print(f'k = {k:.3f} per day')`,
            hint: 'Use `slope, intercept = np.polyfit(days, np.log(fronds), 1)`. For growth the gradient is +k, so `k = slope`.',
            solution: `import numpy as np

days = np.array([0, 1, 2, 3, 4, 5, 6])
fronds = np.array([20, 25, 32, 40, 50, 64, 80])

slope, intercept = np.polyfit(days, np.log(fronds), 1)
k = slope
print(f'k = {k:.3f} per day')
print(f'Doubling time: {np.log(2) / k:.1f} days')`,
            output: `k = 0.232 per day
Doubling time: 3.0 days`,
          },
        ],
      },
    ],
  },
  {
    id: 'equations-integration',
    title: 'Solving equations and integrating',
    level: 'modelling',
    summary: "Find roots by bisection and Newton–Raphson, learn when each method fails, and compute areas with the trapezium and Simpson's rules.",
    lessons: [
      {
        id: 'bisection',
        title: 'Bisection: trap a root and halve',
        summary: 'Solve equations that cannot be rearranged by trapping the root between a sign change and halving the bracket until it is tiny.',
        blocks: [
          { t: 'p', text: 'Many equations cannot be rearranged to get x on its own: cos x = x, x⁵ + x = 3, or the depth at which a floating ball sits. The numerical approach is to move everything to one side, f(x) = 0, and hunt for the **root**, where the graph of f crosses the x-axis (see Functions and graphs). The key fact is this: if f is continuous (its graph has no jumps) and f(a) and f(b) have opposite signs, then the graph must cross the axis somewhere between a and b. That is the **intermediate value theorem**.' },
          { t: 'p', text: '**Bisection** uses that fact again and again. Look at the midpoint m of the bracket [a, b]. If f(a) and f(m) have opposite signs, the root is in the left half; otherwise it is in the right half. Keep that half and repeat. Each step halves the width of the bracket, so the root is trapped more and more tightly. Try it on x³ − x − 2 = 0, which has f(1) = −2 and f(2) = 4.' },
          {
            t: 'code',
            title: 'Watching the bracket shrink',
            code: `def f(x):
    return x**3 - x - 2

a, b = 1.0, 2.0          # f(1) = -2 < 0 and f(2) = 4 > 0
for step in range(1, 11):
    m = (a + b) / 2
    if f(a) * f(m) <= 0:     # sign change in the left half
        b = m
    else:                    # otherwise it is in the right half
        a = m
    print(f'step {step:2d}: root in [{a:.7f}, {b:.7f}], width {b - a:.7f}')`,
            output: `step  1: root in [1.5000000, 2.0000000], width 0.5000000
step  2: root in [1.5000000, 1.7500000], width 0.2500000
step  3: root in [1.5000000, 1.6250000], width 0.1250000
step  4: root in [1.5000000, 1.5625000], width 0.0625000
step  5: root in [1.5000000, 1.5312500], width 0.0312500
step  6: root in [1.5156250, 1.5312500], width 0.0156250
step  7: root in [1.5156250, 1.5234375], width 0.0078125
step  8: root in [1.5195312, 1.5234375], width 0.0039062
step  9: root in [1.5195312, 1.5214844], width 0.0019531
step 10: root in [1.5205078, 1.5214844], width 0.0009766`,
            explain: [
              '`f(a) * f(m) <= 0` is a neat test for "opposite signs, or one of them is zero": the product of two numbers is negative exactly when their signs differ.',
              'The width halves every step, so after 10 steps it is 1 ÷ 2¹⁰ = 1/1024, just under 0.001. Both ends of the bracket now start 1.52, so the root is about 1.52.',
            ],
          },
          { t: 'p', text: 'How many steps does a given accuracy need? After n steps the width is (b − a) ÷ 2ⁿ. To get it below a tolerance tol you need 2ⁿ ≥ (b − a) ÷ tol, so n ≥ log₂((b − a) ÷ tol) (see Exponentials and logarithms). For a bracket of width 1 and a tolerance of one millionth that is 20 steps, since 2²⁰ is just over a million. Each extra decimal digit takes about 3.3 steps, because log₂ 10 ≈ 3.32. Bisection is slow, but once you have a sign change it **cannot fail**, and you know in advance exactly how many steps it will take.' },
          {
            t: 'code',
            title: 'A reusable bisection function',
            code: `import math

def bisect(f, a, b, tol=1e-10):
    """Find a root of f between a and b; f(a), f(b) must differ in sign."""
    if f(a) * f(b) > 0:
        raise ValueError('f(a) and f(b) must have opposite signs')
    steps = 0
    while b - a > tol:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
        steps += 1
    return (a + b) / 2, steps

def g(x):
    return math.cos(x) - x     # solving cos x = x

root, steps = bisect(g, 0, 1)
print(f'cos x = x at x = {root:.10f}, after {steps} steps')
print(f'predicted steps: {math.ceil(math.log2(1 / 1e-10))}')
print(f'check: cos(root) = {math.cos(root):.10f}')`,
            output: `cos x = x at x = 0.7390851332, after 34 steps
predicted steps: 34
check: cos(root) = 0.7390851332`,
            explain: [
              'The function checks the signs first and refuses to start without a sign change, using `raise` to stop with a clear error message.',
              'It returns two values, the root and the number of steps, as a tuple that unpacks into `root, steps`.',
              'The predicted number of steps, log₂(1 ÷ 10⁻¹⁰) ≈ 33.2 rounded up to 34, matches the count exactly. The last line checks the answer by substituting it back.',
            ],
          },
          { t: 'p', text: "A real use: how deep does a floating ball sit? A ball of radius 1 m made of material 0.6 times as dense as water floats with 60% of its volume under water (Archimedes' principle). The volume of a cap of depth h cut from a sphere of radius 1 is πh²(3 − h) ÷ 3, and the whole ball is 4π ÷ 3, so h must satisfy πh²(3 − h) ÷ 3 = 0.6 × 4π ÷ 3. Cancel π ÷ 3 and tidy up to get h³ − 3h² + 2.4 = 0, with h somewhere between 0 and 2." },
          {
            t: 'code',
            title: 'How deep does a ball float?',
            code: `def bisect(f, a, b, tol=1e-10):
    steps = 0
    while b - a > tol:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
        steps += 1
    return (a + b) / 2, steps

def depth_eq(h):
    return h**3 - 3 * h**2 + 2.4

print(f'f(0) = {depth_eq(0):.1f}, f(2) = {depth_eq(2):.1f}')
h, steps = bisect(depth_eq, 0, 2)
print(f'the ball floats {h:.4f} m deep ({steps} steps)')
print(f'that is {h / 2:.1%} of its height under water')`,
            output: `f(0) = 2.4, f(2) = -1.6
the ball floats 1.1341 m deep (35 steps)
that is 56.7% of its height under water`,
            explain: [
              'f(0) and f(2) have opposite signs, so a root is trapped in [0, 2]. The cubic has two other roots, near −0.80 and 2.66, but a depth must be between 0 and the diameter, so the bracket picks the only one that makes sense.',
              '60% of the volume is under water but only about 57% of the height, because the widest part of the ball is in the middle. The `:.1%` format multiplies by 100 and adds a percent sign.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Use bisection on f(x) = x² − 5 between 2 and 3 to find √5, halving while the bracket is wider than 10⁻⁸ (`1e-8`) and counting the steps. Print the midpoint of the final bracket to 6 decimal places and the number of steps, like `Root: 1.234567` and `Steps: 12`.',
            starter: `def f(x):
    return x**2 - 5

a, b = 2.0, 3.0
steps = 0
# halve the bracket while b - a > 1e-8

print(f'Root: {(a + b) / 2:.6f}')
print(f'Steps: {steps}')`,
            hint: 'Use `while b - a > 1e-8:` with the midpoint test from the lesson inside, and add 1 to `steps` each time. You can predict the count: 2ⁿ must reach 10⁸.',
            solution: `def f(x):
    return x**2 - 5

a, b = 2.0, 3.0
steps = 0
while b - a > 1e-8:
    m = (a + b) / 2
    if f(a) * f(m) <= 0:
        b = m
    else:
        a = m
    steps += 1

print(f'Root: {(a + b) / 2:.6f}')
print(f'Steps: {steps}')`,
            output: `Root: 2.236068
Steps: 27`,
          },
          {
            task: 'Solve x⁵ + x = 3. Write it as f(x) = x⁵ + x − 3, which changes sign between 1 and 2 (check!), then use bisection with a tolerance of `1e-10` and print the root to 5 decimal places, like `x = 1.23456`.',
            starter: `def f(x):
    return 0.0     # change this

a, b = 1.0, 2.0
print(f'f(1) = {f(a)}, f(2) = {f(b)}')
# bisect here

print(f'x = {(a + b) / 2:.5f}')`,
            hint: 'f(1) = −1 and f(2) = 31, so there is a sign change. Copy the `while` loop from the lesson with `1e-10` as the tolerance.',
            solution: `def f(x):
    return x**5 + x - 3

a, b = 1.0, 2.0
print(f'f(1) = {f(a)}, f(2) = {f(b)}')
while b - a > 1e-10:
    m = (a + b) / 2
    if f(a) * f(m) <= 0:
        b = m
    else:
        a = m

print(f'x = {(a + b) / 2:.5f}')`,
            output: `f(1) = -1.0, f(2) = 31.0
x = 1.13300`,
          },
        ],
      },
      {
        id: 'newton-raphson',
        title: 'Newton–Raphson, and when methods fail',
        summary: 'Follow the tangent line to a root, see the number of correct digits double each step, and meet the ways root-finding can go wrong.',
        blocks: [
          { t: 'p', text: "Bisection only uses the signs of f. **Newton–Raphson** also uses its gradient, and is dramatically faster. Start from a guess x₀. Close to x₀ the curve looks like its tangent line, whose gradient is f′(x₀) (see Differentiation, and Newton's method in the Learn tab). The tangent is y = f(x₀) + f′(x₀)(x − x₀). Setting y = 0 and solving shows where the tangent crosses the axis: x₁ = x₀ − f(x₀) ÷ f′(x₀). That is the next guess. Repeat." },
          {
            t: 'code',
            title: 'Square root of 2, digit by digit',
            code: `import math

def f(x):
    return x**2 - 2

def df(x):
    return 2 * x

x = 1.0
for n in range(1, 6):
    x = x - f(x) / df(x)
    error = abs(x - math.sqrt(2))
    print(f'x{n} = {x:.15f}   error {error:.1e}')`,
            output: `x1 = 1.500000000000000   error 8.6e-02
x2 = 1.416666666666667   error 2.5e-03
x3 = 1.414215686274510   error 2.1e-06
x4 = 1.414213562374690   error 1.6e-12
x5 = 1.414213562373095   error 0.0e+00`,
            explain: [
              'For f(x) = x² − 2 the step x − (x² − 2) ÷ 2x simplifies to (x + 2/x) ÷ 2: the average of x and 2/x. This is the "Babylonian method" for square roots, far older than calculus.',
              'Look at the errors: about 10⁻¹, 10⁻³, 10⁻⁶ and 10⁻¹². The number of correct digits roughly **doubles** every step, and after 5 steps the answer is as accurate as a float can be.',
            ],
          },
          { t: 'p', text: 'Why doubling? Let r be the root and e = x − r the error. A Taylor expansion of f around the guess (see Taylor series) shows that after one step the new error is about e² × f″(r) ÷ (2f′(r)): proportional to the **square** of the old error. An error of 0.001 becomes something like 0.000001. This is called **quadratic convergence**. Bisection, by comparison, only halves the error each step.' },
          {
            t: 'code',
            title: 'A general Newton solver',
            code: `import math

def newton(f, df, x, tol=1e-12, max_steps=50):
    """Solve f(x) = 0 from the guess x, using the derivative df."""
    for step in range(1, max_steps + 1):
        slope = df(x)
        if slope == 0:
            raise ZeroDivisionError(f'flat tangent at x = {x}')
        x_new = x - f(x) / slope
        if abs(x_new - x) < tol:
            return x_new, step
        x = x_new
    raise RuntimeError('no convergence: try another starting guess')

def g(x):
    return math.cos(x) - x

def dg(x):
    return -math.sin(x) - 1

root, steps = newton(g, dg, 1.0)
print(f'cos x = x at x = {root:.12f}, after {steps} steps')`,
            output: `cos x = x at x = 0.739085133215, after 5 steps`,
            explain: [
              'There are two safety nets: a flat tangent (gradient 0) would mean dividing by zero, and `max_steps` stops the loop if the guesses never settle down.',
              'The test `abs(x_new - x) < tol` stops when a step barely moves the guess, a sign that it has converged.',
              'Newton needs 5 steps here, where bisection needed 34 for less accuracy. The catch is that you must know the derivative f′(x) and have a reasonable starting guess.',
            ],
          },
          { t: 'p', text: 'That speed comes with no guarantee, and Newton can fail in several ways. The tangent can be flat, sending the next guess off towards infinity. It can **cycle**: for x³ − 2x + 2 starting at 0, the guesses go 0, 1, 0, 1, … for ever. It can **diverge**: for arctan x starting at 1.5, each tangent overshoots the root at 0 by more than the last. And when there are several roots, the starting guess decides which one you get.' },
          {
            t: 'code',
            title: 'Three ways to fail',
            code: `import math

def newton_path(f, df, x, n):
    path = [x]
    for i in range(n):
        x = x - f(x) / df(x)
        path.append(x)
    return ', '.join(f'{v:.3g}' for v in path)

def cubic(x):
    return x**3 - 2 * x + 2

def d_cubic(x):
    return 3 * x**2 - 2

def d_atan(x):
    return 1 / (1 + x**2)

print('cycle:  ', newton_path(cubic, d_cubic, 0.0, 6))
print('diverge:', newton_path(math.atan, d_atan, 1.5, 5))
print('fixed:  ', newton_path(cubic, d_cubic, -2.0, 5))

# bisection on 1/x, which changes sign but has no root
a, b = -1.0, 2.0
for i in range(50):
    m = (a + b) / 2
    if (1 / a) * (1 / m) <= 0:
        b = m
    else:
        a = m
print(f'bisection "root" of 1/x: {m:.2g}, where 1/x = {1 / m:.2g}')`,
            output: `cycle:   0, 1, 0, 1, 0, 1, 0
diverge: 1.5, -1.69, 2.32, -5.11, 32.3, -1.58e+03
fixed:   -2, -1.8, -1.77, -1.77, -1.77, -1.77
bisection "root" of 1/x: -8.9e-16, where 1/x = -1.1e+15`,
            explain: [
              'For the cubic, the guesses bounce between 0 and 1 for ever: the tangent at 0 points to 1, and the tangent at 1 points back to 0. Starting at −2 instead, Newton finds the real root, about −1.77, in a few steps.',
              'For arctan the guesses swing from side to side and grow. Far from the root the graph is nearly flat, so each tangent lands a long way off. Start at 1 instead and it converges quickly to 0.',
              'Bisection fails too if its assumption fails. 1/x changes sign between −1 and 2, but it jumps across the axis at x = 0 instead of crossing it, so the "root" bisection finds is really a break in the graph, where 1/x is enormous. Always check that f really is close to 0 at the answer.',
            ],
          },
          { t: 'note', text: 'In practice: plot the function first to see roughly where its roots are, and check every answer by substituting it back. Professional solvers combine the two ideas, using bisection to stay safe and Newton-style steps to finish fast.' },
        ],
        exercises: [
          {
            task: 'Use Newton–Raphson to solve x³ − 10 = 0 (so x is the cube root of 10), starting from x = 2. Print the first four estimates to 10 decimal places, one per line, like `x1 = 1.2345678901`.',
            starter: `def f(x):
    return x**3 - 10

def df(x):
    return 0.0    # change this to the derivative

x = 2.0
for n in range(1, 5):
    # x = ... one Newton step
    print(f'x{n} = {x:.10f}')`,
            hint: 'The derivative of x³ − 10 is 3x². The step is `x = x - f(x) / df(x)`.',
            solution: `def f(x):
    return x**3 - 10

def df(x):
    return 3 * x**2

x = 2.0
for n in range(1, 5):
    x = x - f(x) / df(x)
    print(f'x{n} = {x:.10f}')`,
            output: `x1 = 2.1666666667
x2 = 2.1545036160
x3 = 2.1544346922
x4 = 2.1544346900`,
          },
          {
            task: 'eˣ = 3x has two solutions. Using f(x) = eˣ − 3x and f′(x) = eˣ − 3, run 20 Newton steps starting from x = 0, then 20 starting from x = 2, and print both answers to 6 decimal places, like `start 0: 1.234567` and `start 2: 1.234567`.',
            starter: `import math

def f(x):
    return math.exp(x) - 3 * x

def df(x):
    return math.exp(x) - 3

for start in [0.0, 2.0]:
    x = start
    # 20 Newton steps here
    print(f'start {start:.0f}: {x:.6f}')`,
            hint: 'Inside the `for start` loop, add `for i in range(20):` doing `x = x - f(x) / df(x)`.',
            solution: `import math

def f(x):
    return math.exp(x) - 3 * x

def df(x):
    return math.exp(x) - 3

for start in [0.0, 2.0]:
    x = start
    for i in range(20):
        x = x - f(x) / df(x)
    print(f'start {start:.0f}: {x:.6f}')`,
            output: `start 0: 0.619061
start 2: 1.512135`,
          },
        ],
      },
      {
        id: 'trapezium-simpson',
        title: "Trapezium and Simpson's rules",
        summary: 'Find areas under curves and under measured data by adding up strips, and see why parabolas beat straight lines.',
        blocks: [
          { t: 'p', text: 'An integral is an area under a graph (see Integration as area). Sometimes you can find it exactly with an antiderivative, but often you cannot: the bell curve e^(−x²) has no antiderivative made from ordinary functions, and measured data has no formula at all. Numerical integration cuts the area into n strips of width h = (b − a) ÷ n and adds them up. The **trapezium rule** joins neighbouring points with straight lines, so each strip is a trapezium with area h × (y_left + y_right) ÷ 2. Adding the strips, every inside point is shared by two of them: area ≈ h × (y₀ ÷ 2 + y₁ + y₂ + … + yₙ₋₁ + yₙ ÷ 2).' },
          {
            t: 'code',
            title: 'The trapezium rule',
            code: `import math

def trapezium(f, a, b, n):
    h = (b - a) / n
    total = (f(a) + f(b)) / 2
    for i in range(1, n):
        total += f(a + i * h)
    return h * total

exact = 2.0            # the area under sin x from 0 to π
previous = None
for n in [4, 8, 16, 32]:
    error = exact - trapezium(math.sin, 0, math.pi, n)
    note = ''
    if previous is not None:
        note = f'   {previous / error:.2f} times smaller'
    print(f'n = {n:2d}: error {error:.7f}{note}')
    previous = error`,
            output: `n =  4: error 0.1038811
n =  8: error 0.0257684   4.03 times smaller
n = 16: error 0.0064297   4.01 times smaller
n = 32: error 0.0016066   4.00 times smaller`,
            explain: [
              '`total` starts with half of each end value, then the loop adds each inside value once; multiplying by h at the end gives the area.',
              'Each time n doubles the error shrinks by a factor of almost exactly 4: halving h quarters the error. The error is proportional to h², so the trapezium rule is **second order**.',
              'Why h²? In each strip the curve bends away from the straight top edge, leaving a sliver whose area is proportional to h³. There are (b − a) ÷ h strips, so the total error is proportional to h³ ÷ h = h². Here the curve bends downwards, so the straight edges cut under it and the rule always comes out a little too small.',
            ],
          },
          { t: 'p', text: "**Simpson's rule** replaces the straight lines with parabolas. Take the strips in pairs, fit a parabola through each group of three points, and add up the areas under the parabolas. For three points spaced h apart, the area under the parabola is h ÷ 3 × (y₀ + 4y₁ + y₂). You can check it: for y = px² + qx + r between −h and h, integrating gives 2ph³ ÷ 3 + 2rh, and the formula gives h ÷ 3 × (ph² − qh + r + 4r + ph² + qh + r), which simplifies to the same thing. Joining the pairs gives weights 1, 4, 2, 4, 2, …, 4, 1, which needs an **even** number of strips." },
          {
            t: 'code',
            title: "Simpson's rule",
            code: `import math

def simpson(f, a, b, n):
    """Simpson's rule with n strips; n must be even."""
    h = (b - a) / n
    total = f(a) + f(b)
    for i in range(1, n):
        weight = 4 if i % 2 == 1 else 2
        total += weight * f(a + i * h)
    return h / 3 * total

previous = None
for n in [4, 8, 16, 32]:
    error = simpson(math.sin, 0, math.pi, n) - 2.0
    note = ''
    if previous is not None:
        note = f'   {previous / error:.1f} times smaller'
    print(f'n = {n:2d}: error {error:.7f}{note}')
    previous = error`,
            output: `n =  4: error 0.0045598
n =  8: error 0.0002692   16.9 times smaller
n = 16: error 0.0000166   16.2 times smaller
n = 32: error 0.0000010   16.1 times smaller`,
            explain: [
              'The weight is 4 for the odd-numbered points (the middle of each pair) and 2 for the even-numbered inside points (where two pairs meet).',
              'Now each doubling of n cuts the error by about 16: the error is proportional to h⁴. With 32 strips Simpson is over 1500 times more accurate than the trapezium rule, from exactly the same function values.',
              "A bonus: Simpson's rule is exact for cubics, not just parabolas, because the errors from the x³ term cancel by symmetry. That is where its extra accuracy comes from.",
            ],
          },
          { t: 'p', text: 'Both rules work just as well on measured values, as long as they are equally spaced. Distance travelled is the area under a speed–time graph, so speed readings taken every 10 seconds are enough to find how far a cyclist went.' },
          {
            t: 'code',
            title: 'Areas with no formula',
            code: `import math

def simpson_data(ys, h):
    """Simpson's rule for equally spaced values; len(ys) must be odd."""
    total = ys[0] + ys[-1]
    total += 4 * sum(ys[1:-1:2]) + 2 * sum(ys[2:-1:2])
    return h / 3 * total

# a cyclist's speed in m/s, read every 10 s for 2 minutes
speeds = [0.0, 3.1, 5.4, 6.8, 7.5, 7.9, 8.2, 8.0, 7.7, 7.9, 8.3, 8.1, 8.0]
trap = 10 * (sum(speeds) - (speeds[0] + speeds[-1]) / 2)
print(f'distance (trapezium): {trap:.0f} m')
print(f'distance (Simpson):   {simpson_data(speeds, 10):.0f} m')

xs = [i / 10 for i in range(11)]
ys = [math.exp(-x * x) for x in xs]
print(f'area under e^(-x²) from 0 to 1: {simpson_data(ys, 0.1):.7f}')`,
            output: `distance (trapezium): 829 m
distance (Simpson):   831 m
area under e^(-x²) from 0 to 1: 0.7468249`,
            explain: [
              '`ys[1:-1:2]` takes every second value starting from index 1, the odd-numbered points with weight 4; `ys[2:-1:2]` takes the even-numbered inside points with weight 2.',
              '13 readings make 12 strips, an even number, so Simpson can be used. The two rules agree to within a couple of metres: about 830 m in two minutes.',
              'For e^(−x²) from 0 to 1, Simpson with only 10 strips is within 0.000001 of the true value, 0.7468241…. This area is at the heart of the Normal distribution.',
            ],
          },
        ],
        exercises: [
          {
            task: "The area under y = 4 ÷ (1 + x²) from x = 0 to x = 1 is exactly π. Estimate it with the trapezium rule and with Simpson's rule, both with n = 10, and print both to 6 decimal places, like `Trapezium: 1.234567` and `Simpson: 1.234567`.",
            starter: `def f(x):
    return 4 / (1 + x**2)

def trapezium(f, a, b, n):
    return 0.0    # fill this in

def simpson(f, a, b, n):
    return 0.0    # fill this in

print(f'Trapezium: {trapezium(f, 0, 1, 10):.6f}')
print(f'Simpson: {simpson(f, 0, 1, 10):.6f}')`,
            hint: "Copy the two functions from the lesson. The trapezium rule gives ends a weight of ½; Simpson's gives the ends 1, odd points 4 and even inside points 2, all times h ÷ 3.",
            solution: `def f(x):
    return 4 / (1 + x**2)

def trapezium(f, a, b, n):
    h = (b - a) / n
    total = (f(a) + f(b)) / 2
    for i in range(1, n):
        total += f(a + i * h)
    return h * total

def simpson(f, a, b, n):
    h = (b - a) / n
    total = f(a) + f(b)
    for i in range(1, n):
        weight = 4 if i % 2 == 1 else 2
        total += weight * f(a + i * h)
    return h / 3 * total

print(f'Trapezium: {trapezium(f, 0, 1, 10):.6f}')
print(f'Simpson: {simpson(f, 0, 1, 10):.6f}')`,
            output: `Trapezium: 3.139926
Simpson: 3.141593`,
          },
          {
            task: "Water flows out of a tank through a valve, and the flow rate in litres per minute is read every 5 minutes for 40 minutes: `[0, 12, 21, 26, 28, 27, 22, 14, 6]`. The total volume is the area under the flow-rate graph. Use Simpson's rule to estimate it and print it to the nearest litre, like `Total: 123 litres`.",
            starter: `flow = [0, 12, 21, 26, 28, 27, 22, 14, 6]   # litres per minute
h = 5                                       # minutes between readings

total = 0.0   # Simpson's rule here
print(f'Total: {total:.0f} litres')`,
            hint: 'There are 9 readings, so 8 strips. Use the ends once, `4 * sum(flow[1:-1:2])` and `2 * sum(flow[2:-1:2])`, then multiply by h ÷ 3.',
            solution: `flow = [0, 12, 21, 26, 28, 27, 22, 14, 6]
h = 5

total = flow[0] + flow[-1]
total += 4 * sum(flow[1:-1:2]) + 2 * sum(flow[2:-1:2])
total = h / 3 * total
print(f'Total: {total:.0f} litres')`,
            output: `Total: 773 litres`,
          },
        ],
      },
    ],
  },
  {
    id: 'linear-algebra',
    title: 'Linear algebra',
    level: 'modelling',
    summary: 'Work with vectors, dot products and angles in NumPy, solve linear systems by hand and by machine, and find eigenvalues by power iteration, including the steady state of a Markov chain.',
    lessons: [
      {
        id: 'vectors-dot-product',
        title: 'Vectors: length, dot product and angle',
        summary: 'Treat NumPy arrays as vectors, find lengths with Pythagoras, and use the dot product to measure angles and work done.',
        blocks: [
          { t: 'p', text: "A **vector** is a quantity with a size and a direction, such as a displacement, a velocity or a force, written as a list of components (see Vectors). In NumPy a vector is simply a 1-D array, and the array arithmetic from unit 8 is exactly vector arithmetic: `+` adds vectors component by component, and multiplying by a number scales every component. The length of a vector, its **norm** |a|, comes from Pythagoras' theorem: in three dimensions, |a| = √(a₁² + a₂² + a₃²)." },
          {
            t: 'code',
            title: 'Vectors as arrays',
            code: `import numpy as np

a = np.array([3.0, 4.0, 0.0])
b = np.array([1.0, 2.0, 2.0])
print('a + b =', a + b)
print('a - b =', a - b)
print('2a    =', 2 * a)
print(f'|a| = {np.linalg.norm(a):.3f}, by hand {np.sqrt(np.sum(a**2)):.3f}')
print(f'|b| = {np.linalg.norm(b):.3f}')
print(f'|a + b| = {np.linalg.norm(a + b):.3f}')`,
            output: `a + b = [4. 6. 2.]
a - b = [ 2.  2. -2.]
2a    = [6. 8. 0.]
|a| = 5.000, by hand 5.000
|b| = 3.000
|a + b| = 7.483`,
            explain: [
              'NumPy prints whole-number floats with a trailing dot: `4.` means 4.0.',
              '`np.linalg.norm(a)` is the length. Writing it out as `np.sqrt(np.sum(a**2))` shows it is just Pythagoras: √(3² + 4² + 0²) = 5.',
              '|b| = √(1 + 4 + 4) = 3. Lengths do not simply add: |a + b| = √(16 + 36 + 4) ≈ 7.483, less than 5 + 3, because the vectors point in different directions.',
            ],
          },
          { t: 'p', text: 'The **dot product** multiplies matching components and adds them up: a · b = a₁b₁ + a₂b₂ + a₃b₃. It has a beautiful geometric meaning: a · b = |a||b| cos θ, where θ is the angle between the vectors (see Dot and cross product). Why? Put a and b tail to tail; the third side of the triangle is a − b. The cosine rule says |a − b|² = |a|² + |b|² − 2|a||b| cos θ. Expanding |a − b|² with components gives |a|² + |b|² − 2 a · b. Comparing the two, a · b = |a||b| cos θ. So cos θ = a · b ÷ (|a||b|), and a · b = 0 exactly when the vectors are perpendicular.' },
          {
            t: 'code',
            title: 'Dot product and the angle between',
            code: `import numpy as np

a = np.array([3.0, 4.0, 0.0])
b = np.array([1.0, 2.0, 2.0])
dot = a @ b                 # the same as np.dot(a, b) or np.sum(a * b)
cos_theta = dot / (np.linalg.norm(a) * np.linalg.norm(b))
theta = np.degrees(np.arccos(cos_theta))
print(f'a · b = {dot:.1f}')
print(f'angle = {theta:.2f}°')

# the two sides of the cosine-rule argument
lhs = np.linalg.norm(a - b) ** 2
rhs = np.linalg.norm(a)**2 + np.linalg.norm(b)**2 - 2 * dot
print(f'|a − b|² = {lhs:.4f} and |a|² + |b|² − 2a·b = {rhs:.4f}')

u = np.array([2.0, -1.0, 3.0])
v = np.array([1.0, 5.0, 1.0])
print(f'u · v = {u @ v:.1f}, so u and v are perpendicular')`,
            output: `a · b = 11.0
angle = 42.83°
|a − b|² = 12.0000 and |a|² + |b|² − 2a·b = 12.0000
u · v = 0.0, so u and v are perpendicular`,
            explain: [
              '`a @ b` is the dot product of two 1-D arrays: 3 × 1 + 4 × 2 + 0 × 2 = 11.',
              'cos θ = 11 ÷ (5 × 3) = 11/15. `np.arccos` turns that back into an angle in radians, and `np.degrees` converts it to degrees.',
              'The two sides of the cosine-rule argument agree. And u · v = 2 − 5 + 3 = 0, so u and v are at right angles, which would be hard to see from a sketch in three dimensions.',
            ],
          },
          { t: 'p', text: 'The dot product turns up all over physics. When a force F moves an object through a displacement d, the **work done** is W = F · d = |F||d| cos θ: only the part of the force along the motion does any work. That part, the component of F along d, is F · d ÷ |d|.' },
          {
            t: 'code',
            title: 'Work done pulling a sledge',
            code: `import numpy as np

force = np.array([40.0, 30.0])     # newtons: 40 forwards, 30 upwards
move = np.array([25.0, 0.0])       # metres: 25 m along flat snow
work = force @ move
along = work / np.linalg.norm(move)   # component of force along the motion
size = np.linalg.norm(force)
print(f'work done: {work:.0f} J')
print(f'force along the motion: {along:.0f} N out of {size:.0f} N')
angle = np.degrees(np.arccos(along / size))
print(f'rope angle above the ground: {angle:.1f}°')`,
            output: `work done: 1000 J
force along the motion: 40 N out of 50 N
rope angle above the ground: 36.9°`,
            explain: [
              'The rope pulls with 50 N, the length of (40, 30), but only the 40 N along the ground moves the sledge forwards; the 30 N upwards just lightens it.',
              'Work = 40 × 25 + 30 × 0 = 1000 joules. The angle of the rope comes from cos θ = 40 ÷ 50, which gives about 36.9° (see Right-angled trigonometry).',
            ],
          },
        ],
        exercises: [
          {
            task: 'For p = (2, 1, −2) and q = (1, 4, 8), print the length of each vector and the angle between them, like `Length of p: 1.0`, `Length of q: 1.0` and `Angle: 12.3 degrees` (lengths and angle to 1 decimal place).',
            starter: `import numpy as np

p = np.array([2.0, 1.0, -2.0])
q = np.array([1.0, 4.0, 8.0])

print(f'Length of p: {0:.1f}')`,
            hint: 'Use `np.linalg.norm` for the lengths. Then cos θ = (p @ q) ÷ (|p| × |q|), and `np.degrees(np.arccos(...))` gives the angle.',
            solution: `import numpy as np

p = np.array([2.0, 1.0, -2.0])
q = np.array([1.0, 4.0, 8.0])
lp = np.linalg.norm(p)
lq = np.linalg.norm(q)
angle = np.degrees(np.arccos(p @ q / (lp * lq)))

print(f'Length of p: {lp:.1f}')
print(f'Length of q: {lq:.1f}')
print(f'Angle: {angle:.1f} degrees')`,
            output: `Length of p: 3.0
Length of q: 9.0
Angle: 111.7 degrees`,
          },
          {
            task: 'A force of (5, 12) N moves a box through a displacement of (3, 4) m. Print the work done to the nearest joule and the component of the force along the motion to 1 decimal place, like `Work: 12 J` and `Component along motion: 1.2 N`.',
            starter: `import numpy as np

force = np.array([5.0, 12.0])
move = np.array([3.0, 4.0])

work = 0.0    # the dot product
print(f'Work: {work:.0f} J')`,
            hint: 'Work is `force @ move`. Divide it by the length of the displacement, `np.linalg.norm(move)`, to get the component.',
            solution: `import numpy as np

force = np.array([5.0, 12.0])
move = np.array([3.0, 4.0])

work = force @ move
print(f'Work: {work:.0f} J')
print(f'Component along motion: {work / np.linalg.norm(move):.1f} N')`,
            output: `Work: 63 J
Component along motion: 12.6 N`,
          },
        ],
      },
      {
        id: 'solving-linear-systems',
        title: 'Solving linear systems',
        summary: 'Write simultaneous equations as A x = b, solve them with NumPy and by Gaussian elimination, and spot systems with no unique answer.',
        blocks: [
          { t: 'p', text: 'Simultaneous equations (see Simultaneous equations) can be written as one matrix equation, A x = b (see Matrices as transformations). A holds the coefficients, x the unknowns and b the right-hand sides. For 2x + y = 7 and x − 3y = −7, A = [[2, 1], [1, −3]], x = (x, y) and b = (7, −7). NumPy solves it in one line.' },
          {
            t: 'code',
            title: 'np.linalg.solve',
            code: `import numpy as np

# 2x +  y =  7
#  x - 3y = -7
A = np.array([[2.0, 1.0],
              [1.0, -3.0]])
b = np.array([7.0, -7.0])
x = np.linalg.solve(A, b)
print('solution:', x)
print('check, A @ x =', A @ x)`,
            output: `solution: [2. 3.]
check, A @ x = [ 7. -7.]`,
            explain: [
              'Each row of A holds the coefficients of one equation, so `A @ x` works out the left-hand sides for the solution and should give back b.',
              'The solution is x = 2, y = 3. Check by substituting: 2 × 2 + 3 = 7 and 2 − 3 × 3 = −7.',
            ],
          },
          { t: 'p', text: 'How does it work? By **Gaussian elimination**, which is the elimination method for simultaneous equations done systematically. Use the first equation to remove the first unknown from every equation below it, then use the new second equation to remove the second unknown from the equations below that, and so on, until the system is a triangle: the last equation has one unknown, the one above it two, and so on. Then **back-substitute**: solve the last equation, put that value into the one above, and work upwards. It works because subtracting a multiple of one equation from another never changes which values satisfy them all.' },
          { t: 'p', text: 'Here is a use. A ball is thrown upwards and its height is measured three times: 6.775 m at 0.5 s, 9.1 m at 1.0 s and 8.975 m at 1.5 s. Its height should follow h = pt² + qt + r, and three points fix three unknowns. Each measurement gives one equation, for example 0.25p + 0.5q + r = 6.775. Physics says p = −g ÷ 2, so solving the system measures g.' },
          {
            t: 'code',
            title: 'Gaussian elimination by hand',
            code: `import numpy as np

def solve(A, b):
    """Solve A x = b by elimination and back-substitution."""
    A = A.astype(float)          # work on copies
    b = b.astype(float)
    n = len(b)
    for col in range(n):                       # forward elimination
        for row in range(col + 1, n):
            factor = A[row, col] / A[col, col]
            A[row] = A[row] - factor * A[col]
            b[row] = b[row] - factor * b[col]
    x = np.zeros(n)
    for row in range(n - 1, -1, -1):           # back-substitution
        known = A[row, row + 1:] @ x[row + 1:]
        x[row] = (b[row] - known) / A[row, row]
    return x, A

t = np.array([0.5, 1.0, 1.5])
h = np.array([6.775, 9.1, 8.975])
A = np.column_stack([t**2, t, np.ones(3)])     # columns: t², t, 1
x, U = solve(A, h)
p, q, r = x
print('after elimination:')
print(np.round(U, 3))
print(f'h = {p:.2f}t² + {q:.2f}t + {r:.2f}, so g = {-2 * p:.2f} m/s²')
print('numpy agrees:', np.allclose(x, np.linalg.solve(A, h)))`,
            output: `after elimination:
[[ 0.25  0.5   1.  ]
 [ 0.   -1.   -3.  ]
 [ 0.    0.    1.  ]]
h = -4.90t² + 12.00t + 2.00, so g = 9.80 m/s²
numpy agrees: True`,
            explain: [
              '`np.column_stack` builds A from three columns: t², t and 1. Row i of A is then the equation for measurement i.',
              "`factor * A[col]` is a multiple of the pivot row. Subtracting it from a lower row makes that row's entry in column `col` zero, and the same is done to b so the equations stay true. Afterwards everything below the diagonal is 0.",
              'Back-substitution starts at the bottom row, where only one unknown is left. `A[row, row + 1:] @ x[row + 1:]` adds up the terms whose unknowns are already known.',
              'The fit gives p = −4.90, so g = 9.80 m/s². This simple version divides by the pivot `A[col, col]`, so it breaks if a pivot is 0. Real solvers swap rows to use the largest pivot available (partial pivoting), which also keeps rounding errors small.',
            ],
          },
          { t: 'p', text: 'Not every system has a unique answer. If one equation is a multiple of another, the lines are parallel (no solution) or the same line (infinitely many). The test is the **determinant**: for a 2 × 2 matrix [[a, b], [c, d]] it is ad − bc, and the system has exactly one solution only when the determinant is not 0. Geometrically, a matrix with determinant 0 squashes the whole plane onto a line, so its effect cannot be undone.' },
          {
            t: 'code',
            title: 'When there is no unique answer',
            code: `import numpy as np

A = np.array([[1.0, 2.0],
              [2.0, 4.0]])     # the second row is twice the first
b = np.array([3.0, 7.0])
det = A[0, 0] * A[1, 1] - A[0, 1] * A[1, 0]
print(f'determinant: {det:.1f}')
if abs(det) < 1e-12:
    print('no unique solution: the matrix is singular')
else:
    print(np.linalg.solve(A, b))`,
            output: `determinant: 0.0
no unique solution: the matrix is singular`,
            explain: [
              'x + 2y = 3 and 2x + 4y = 7 cannot both be true, because doubling the first gives 2x + 4y = 6. The lines are parallel.',
              'A matrix with determinant 0 is called **singular**: it has no inverse. Always test the determinant (or `np.linalg.matrix_rank`) before solving. Depending on the system it runs on, NumPy either stops with a `LinAlgError` or quietly returns `nan` (not a number) for a singular matrix, so checking first is the reliable way.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Solve x + y + z = 6, 2x − y + z = 3 and x + 2y − z = 2 with `np.linalg.solve`, and print the answer to 1 decimal place, like `x = 1.0, y = 2.0, z = 3.0`.',
            starter: `import numpy as np

A = np.array([[1.0, 1.0, 1.0],
              [0.0, 0.0, 0.0],      # fill in the second equation
              [0.0, 0.0, 0.0]])     # and the third
b = np.array([6.0, 0.0, 0.0])

# solve and print here`,
            hint: 'Each row of A is one equation, with the coefficients of x, y and z in that order. Unpack the answer with `x, y, z = np.linalg.solve(A, b)`.',
            solution: `import numpy as np

A = np.array([[1.0, 1.0, 1.0],
              [2.0, -1.0, 1.0],
              [1.0, 2.0, -1.0]])
b = np.array([6.0, 3.0, 2.0])

x, y, z = np.linalg.solve(A, b)
print(f'x = {x:.1f}, y = {y:.1f}, z = {z:.1f}')`,
            output: `x = 1.0, y = 2.0, z = 3.0`,
          },
          {
            task: 'A chemist mixes a 20% salt solution with a 50% salt solution to make 12 litres of 30% solution. With x litres of the first and y litres of the second, x + y = 12 and 0.2x + 0.5y = 0.3 × 12. Solve the system and print the amounts to 1 decimal place, like `20% solution: 1.0 L` and `50% solution: 1.0 L`.',
            starter: `import numpy as np

A = np.array([[1.0, 1.0],
              [0.2, 0.5]])
b = np.array([12.0, 0.0])    # fix the second right-hand side

x, y = np.linalg.solve(A, b)
print(f'20% solution: {x:.1f} L')`,
            hint: 'The second right-hand side is 0.3 × 12 = 3.6, the litres of salt in the final mixture. Then print `y` in the same way.',
            solution: `import numpy as np

A = np.array([[1.0, 1.0],
              [0.2, 0.5]])
b = np.array([12.0, 0.3 * 12])

x, y = np.linalg.solve(A, b)
print(f'20% solution: {x:.1f} L')
print(f'50% solution: {y:.1f} L')`,
            output: `20% solution: 8.0 L
50% solution: 4.0 L`,
          },
        ],
      },
      {
        id: 'eigenvalues-markov',
        title: 'Eigenvalues: power iteration and steady states',
        summary: 'Find the vectors a matrix only stretches, compute the biggest stretch by power iteration, and use it to find the long-run state of a Markov chain.',
        blocks: [
          { t: 'p', text: 'A matrix moves vectors around: multiply a vector by A and you usually get a vector pointing in a new direction (see Matrices as transformations). But some special vectors only get stretched or shrunk, keeping their direction: A v = λv. Such a v is an **eigenvector**, and the stretch factor λ is its **eigenvalue** (see Eigenvalues and eigenvectors). They describe what a matrix really does, and they appear everywhere: the ways a bridge can vibrate, the long-run state of a population, the ranking of web pages.' },
          {
            t: 'code',
            title: 'Vectors that keep their direction',
            code: `import numpy as np

A = np.array([[2.0, 1.0],
              [1.0, 2.0]])
for v in [np.array([1.0, 0.0]), np.array([1.0, 1.0]), np.array([1.0, -1.0])]:
    print(f'v = {v}  ->  A v = {A @ v}')

print('eigenvalues from numpy:', np.linalg.eigvalsh(A))`,
            output: `v = [1. 0.]  ->  A v = [2. 1.]
v = [1. 1.]  ->  A v = [3. 3.]
v = [ 1. -1.]  ->  A v = [ 1. -1.]
eigenvalues from numpy: [1. 3.]`,
            explain: [
              '(1, 0) becomes (2, 1), a new direction, so it is not an eigenvector.',
              '(1, 1) becomes (3, 3) = 3 × (1, 1): an eigenvector with eigenvalue 3. And (1, −1) comes back unchanged: an eigenvector with eigenvalue 1.',
              '`np.linalg.eigvalsh` finds the eigenvalues of a symmetric matrix (one that equals its own mirror image across the diagonal) and lists them smallest first.',
            ],
          },
          { t: 'p', text: '**Power iteration** finds the biggest eigenvalue by brute force: start with almost any vector and keep multiplying by A. Why does that work? Write the starting vector as a mix of eigenvectors, c₁v₁ + c₂v₂ + c₃v₃. Multiplying by A k times multiplies each part by its own eigenvalue k times, giving c₁λ₁ᵏv₁ + c₂λ₂ᵏv₂ + c₃λ₃ᵏv₃. If λ₁ is the biggest in size, its part grows fastest and swamps the rest, because (λ₂ ÷ λ₁)ᵏ shrinks towards 0. So the direction settles on v₁, and the stretch at each step settles on λ₁. Rescaling to length 1 after every step stops the numbers growing out of control.' },
          {
            t: 'code',
            title: 'Power iteration',
            code: `import numpy as np

A = np.array([[4.0, 1.0, 0.0],
              [1.0, 3.0, 1.0],
              [0.0, 1.0, 2.0]])
v = np.array([1.0, 0.0, 0.0])
for k in range(1, 26):
    w = A @ v
    stretch = np.linalg.norm(w)     # v has length 1
    v = w / stretch                 # rescale to length 1
    if k in (1, 2, 5, 10, 25):
        print(f'step {k:2d}: stretch {stretch:.6f}, v = {np.round(v, 4)}')

print('numpy:', np.round(np.linalg.eigvalsh(A), 6))`,
            output: `step  1: stretch 4.123106, v = [0.9701 0.2425 0.    ]
step  2: stretch 4.465554, v = [0.9233 0.3802 0.0543]
step  5: stretch 4.712490, v = [0.8297 0.5324 0.1679]
step 10: stretch 4.731843, v = [0.7931 0.5729 0.2069]
step 25: stretch 4.732051, v = [0.7887 0.5773 0.2113]
numpy: [1.267949 3.       4.732051]`,
            explain: [
              '`w = A @ v` is one multiplication. Because v always has length 1, the length of w is how much v was stretched.',
              'The stretch settles on 4.732051, which is 3 + √3, and NumPy agrees. The error in the direction shrinks by a factor of about λ₂ ÷ λ₁ = 3 ÷ 4.732 ≈ 0.63 every step, so after 25 steps v is still settling in its fourth decimal place. The stretch settles faster: for a symmetric matrix its error shrinks by about 0.63² ≈ 0.4 per step.',
              'Power iteration needs one eigenvalue bigger in size than all the others; if two tie, it cannot choose between them.',
            ],
          },
          { t: 'p', text: "A **Markov chain** is a system that hops between states at random, where the chances depend only on the current state. A simple weather model has three states: sunny, cloudy and rainy. Column j of the matrix P holds the probabilities of tomorrow's weather given that today is in state j, so every column adds up to 1. If x holds today's probabilities, tomorrow's are P @ x. Running the chain day after day **is** power iteration, and the long-run, or **steady**, state is an eigenvector with eigenvalue 1: P x = x, a set of probabilities that stays the same from one day to the next." },
          {
            t: 'code',
            title: 'The weather in the long run',
            code: `import numpy as np

# columns: today is sunny, cloudy, rainy; rows: tomorrow's weather
P = np.array([[0.6, 0.3, 0.2],
              [0.3, 0.4, 0.4],
              [0.1, 0.3, 0.4]])
print('columns add up to', P.sum(axis=0))

x = np.array([1.0, 0.0, 0.0])          # today is sunny for certain
for day in range(1, 31):
    x = P @ x
    if day in (1, 2, 3, 10, 30):
        print(f'day {day:2d}: sunny {x[0]:.4f}, cloudy {x[1]:.4f}, '
              f'rainy {x[2]:.4f}')

values, vectors = np.linalg.eig(P)
i = np.argmin(np.abs(values - 1))      # the eigenvalue closest to 1
steady = np.real(vectors[:, i] / vectors[:, i].sum())
print('eigenvector for λ = 1, scaled to add up to 1:', np.round(steady, 4))
sizes = np.sort(np.abs(values))
print(f'eigenvalue sizes: {sizes[0]:.4f}, {sizes[1]:.4f}, {sizes[2]:.4f}')`,
            output: `columns add up to [1. 1. 1.]
day  1: sunny 0.6000, cloudy 0.3000, rainy 0.1000
day  2: sunny 0.4700, cloudy 0.3400, rainy 0.1900
day  3: sunny 0.4220, cloudy 0.3530, rainy 0.2250
day 10: sunny 0.3935, cloudy 0.3606, rainy 0.2459
day 30: sunny 0.3934, cloudy 0.3607, rainy 0.2459
eigenvector for λ = 1, scaled to add up to 1: [0.3934 0.3607 0.2459]
eigenvalue sizes: 0.0268, 0.3732, 1.0000`,
            explain: [
              'Starting from a day that is certainly sunny, the probabilities change quickly at first and then settle. By day 10 the starting weather has been forgotten.',
              'The eigenvector matches day 30: in the long run about 39% of days are sunny, 36% cloudy and 25% rainy. An eigenvector can be scaled by any number, so it is divided by its sum to make the entries add up to 1, like probabilities. `np.real` drops the zero imaginary parts that `eig` can return.',
              'Why eigenvalue 1? Because each column adds up to 1, total probability is never created or lost. The other eigenvalues here are about 0.37 and 0.03, both smaller than 1, so their parts die away just as in power iteration.',
            ],
          },
        ],
        exercises: [
          {
            task: 'A heron feeds at pond A or pond B each day. If it is at A today, it is at A tomorrow with probability 0.7; if it is at B today, it moves to A with probability 0.4. So P = [[0.7, 0.4], [0.3, 0.6]], with columns for today. Starting at A for certain, run the chain for 50 days and print the probabilities to 4 decimal places, like `A: 0.1234, B: 0.5678`.',
            starter: `import numpy as np

P = np.array([[0.7, 0.4],
              [0.3, 0.6]])
x = np.array([1.0, 0.0])     # at pond A for certain

# run the chain for 50 days here

print(f'A: {x[0]:.4f}, B: {x[1]:.4f}')`,
            hint: 'Repeat `x = P @ x` inside `for day in range(50):`. The steady state should satisfy P x = x; check that A is about 4/7.',
            solution: `import numpy as np

P = np.array([[0.7, 0.4],
              [0.3, 0.6]])
x = np.array([1.0, 0.0])

for day in range(50):
    x = P @ x

print(f'A: {x[0]:.4f}, B: {x[1]:.4f}')`,
            output: `A: 0.5714, B: 0.4286`,
          },
          {
            task: 'Use power iteration on A = [[5, 2], [2, 2]], starting from v = (1, 0), for 20 steps. Print the final stretch to 4 decimal places and the final unit vector to 4 decimal places, like `Largest eigenvalue: 1.2345` and `Eigenvector: (0.1234, 0.5678)`.',
            starter: `import numpy as np

A = np.array([[5.0, 2.0],
              [2.0, 2.0]])
v = np.array([1.0, 0.0])
stretch = 0.0

# 20 steps of power iteration here

print(f'Largest eigenvalue: {stretch:.4f}')
print(f'Eigenvector: ({v[0]:.4f}, {v[1]:.4f})')`,
            hint: 'Each step: `w = A @ v`, `stretch = np.linalg.norm(w)`, `v = w / stretch`.',
            solution: `import numpy as np

A = np.array([[5.0, 2.0],
              [2.0, 2.0]])
v = np.array([1.0, 0.0])
stretch = 0.0

for k in range(20):
    w = A @ v
    stretch = np.linalg.norm(w)
    v = w / stretch

print(f'Largest eigenvalue: {stretch:.4f}')
print(f'Eigenvector: ({v[0]:.4f}, {v[1]:.4f})')`,
            output: `Largest eigenvalue: 6.0000
Eigenvector: (0.8944, 0.4472)`,
          },
        ],
      },
    ],
  },
];
