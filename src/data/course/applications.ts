import type { CourseUnit } from './types';

// Units 15–18: modelling in physics, engineering and economics, then capstone projects.
// Every output below was produced by running its code. No money or anything commercial anywhere.
export const UNITS_D: CourseUnit[] = [
  {
    id: 'physics-models',
    title: 'Physics models',
    level: 'modelling',
    summary: 'Newton’s second law turned into code: a ball with air resistance, a damped spring and its energy, a pendulum on big swings, and a planet whose orbit stays closed thanks to a better time step.',
    lessons: [
      {
        id: 'projectile-air-resistance',
        title: 'A kicked ball, with and without air',
        summary: 'Step a ball through the air with Euler’s method, check it against the exact formula when there is no air, then add drag and see how much it changes.',
        blocks: [
          { t: 'p', text: 'Every model in this unit starts from **Newton’s second law**: acceleration = force ÷ mass. For a ball in flight we split the motion into horizontal and vertical parts, which is the **vectors** topic in the Learn tab at work. With no air the only force is gravity, so the acceleration is (0, −g) with g = 9.81 m/s². That case has an exact answer: the ball follows a parabola and lands at a range R = v₀² × sin(2θ) ÷ g, where v₀ is the launch speed and θ the launch angle (**right-angled trigonometry** splits v₀ into v₀cos θ across and v₀sin θ up). An exact answer is gold for a modeller, because it lets us test the code before we trust it on harder cases.' },
          {
            t: 'code',
            title: 'No air: simulate, then check against the formula',
            code: `import math

g = 9.81
v0, angle = 25.0, 40.0        # launch speed (m/s), angle (degrees)
th = math.radians(angle)
x, y = 0.0, 0.0
vx, vy = v0 * math.cos(th), v0 * math.sin(th)
dt, t = 0.001, 0.0

while y >= 0:
    x_old, y_old = x, y
    x += vx * dt
    y += vy * dt
    vy -= g * dt               # gravity changes vy only
    t += dt

# the ball crossed y = 0 during the last step: interpolate
frac = y_old / (y_old - y)
x_land = x_old + frac * (x - x_old)
exact = v0**2 * math.sin(2 * th) / g
print(f'Simulated range: {x_land:.2f} m')
print(f'Exact range:     {exact:.2f} m')
print(f'Flight time:     {t:.2f} s')`,
            output: `Simulated range: 62.76 m
Exact range:     62.74 m
Flight time:     3.28 s`,
            explain: [
              'Each pass of the loop is one Euler step of 1 millisecond: move with the current velocity, then let gravity change the vertical velocity.',
              'The loop stops on the first step below ground, so the last point is slightly underground. The fraction `frac` of the last step at which y hit zero comes from a straight line between the last two points (linear interpolation).',
              'The simulated and exact ranges agree to within 2 cm, which tells us the stepping is right. Euler’s error shrinks in proportion to `dt`: try `dt = 0.01` and watch the gap grow about tenfold.',
            ],
          },
          { t: 'p', text: 'Now the air. A ball moving at speed v pushes air aside, and the air pushes back with a **drag force** of about ½ρC_dAv², pointing against the velocity. Here ρ is the air density, A the ball’s cross-section and C_d a shape factor. Dividing by the mass gives a drag acceleration of −k × v × (v_x, v_y), where k = ρC_dA ÷ (2m). For a football, k ≈ 0.0133 per metre. Because drag depends on the speed, the x and y motions are now linked and there is no neat formula for the path. We solve this **differential equation** by stepping, which is exactly why we checked the stepping first.' },
          {
            t: 'code',
            title: 'Add drag and compare the two paths',
            code: `import math
from bedrock import plot, show

def flight(v0, angle, k, dt=0.001, g=9.81):
    """Step a ball with drag constant k; return lists xs, ys."""
    th = math.radians(angle)
    x, y = 0.0, 0.0
    vx, vy = v0 * math.cos(th), v0 * math.sin(th)
    xs, ys = [x], [y]
    while y >= 0:
        speed = math.hypot(vx, vy)
        ax = -k * speed * vx
        ay = -g - k * speed * vy
        x, y = x + vx * dt, y + vy * dt
        vx, vy = vx + ax * dt, vy + ay * dt
        xs.append(x)
        ys.append(y)
    # pull the last point back to the ground
    frac = ys[-2] / (ys[-2] - ys[-1])
    xs[-1] = xs[-2] + frac * (xs[-1] - xs[-2])
    ys[-1] = 0.0
    return xs, ys

for k, name in [(0.0, 'no air'), (0.0133, 'with air')]:
    xs, ys = flight(25.0, 40.0, k)
    plot(xs, ys, label=name)
    print(f'{name:>8}: range {xs[-1]:.1f} m, height {max(ys):.1f} m')
show(title='Kick at 25 m/s and 40 degrees', xlabel='x (m)',
     ylabel='height (m)')`,
            output: `  no air: range 62.8 m, height 13.2 m
with air: range 40.1 m, height 10.2 m`,
            explain: [
              '`math.hypot(vx, vy)` is the speed, √(v_x² + v_y²), from **Pythagoras’ theorem**.',
              'Drag points against the velocity, so its components are −k × speed × v_x and −k × speed × v_y. On the way up drag adds to gravity; on the way down it partly cancels it.',
              'Wrapping the model in a function with `k` as a parameter means `k = 0` gives the old model back: a built-in check that the new code still agrees with the old.',
              'With air the range falls from 62.8 m to 40.1 m, and the path is no longer symmetric: the ball comes down more steeply than it went up.',
            ],
          },
          { t: 'note', text: 'Why such a big change? Drag equals the ball’s weight when kv² = g, at the **terminal speed** √(g ÷ k) ≈ 27 m/s. The kick starts at 25 m/s, so for the first part of the flight drag is almost as strong as gravity. A light table-tennis ball has a far larger k, so air matters even more for it.' },
          {
            t: 'code',
            title: 'Which angle goes furthest?',
            code: `import math

def flight_range(v0, angle, k, dt=0.001, g=9.81):
    """Return only the landing distance."""
    th = math.radians(angle)
    x, y = 0.0, 0.0
    vx, vy = v0 * math.cos(th), v0 * math.sin(th)
    while y >= 0:
        x_old, y_old = x, y
        speed = math.hypot(vx, vy)
        x, y = x + vx * dt, y + vy * dt
        vx -= k * speed * vx * dt
        vy -= (g + k * speed * vy) * dt
    return x_old + y_old / (y_old - y) * (x - x_old)

for k in [0.0, 0.0133, 0.05]:
    best = max(range(20, 61), key=lambda a: flight_range(25, a, k))
    print(f'k = {k:<6}: best angle {best} degrees, '
          f'range {flight_range(25, best, k):.1f} m')`,
            output: `k = 0.0   : best angle 45 degrees, range 63.7 m
k = 0.0133: best angle 41 degrees, range 40.1 m
k = 0.05  : best angle 37 degrees, range 22.0 m`,
            explain: [
              '`max(range(20, 61), key=...)` tries every whole angle from 20° to 60° and keeps the one whose range is largest: a **grid search**.',
              'With no air the best angle is 45°, because sin(2θ) is largest when 2θ = 90°. Drag pulls the best angle lower, since a flatter path spends less time in the air for drag to act.',
            ],
          },
        ],
        exercises: [
          {
            task: 'A table-tennis ball has a drag constant of about k = 0.14 per metre. Using `flight`, launch it at 10 m/s and 45°, once with k = 0 and once with k = 0.14. Print the two ranges to 2 decimal places, first `No air: 10.20 m` and then `With air: ` followed by the range and ` m`.',
            starter: `import math

def flight(v0, angle, k, dt=0.001, g=9.81):
    th = math.radians(angle)
    x, y = 0.0, 0.0
    vx, vy = v0 * math.cos(th), v0 * math.sin(th)
    xs, ys = [x], [y]
    while y >= 0:
        speed = math.hypot(vx, vy)
        ax = -k * speed * vx
        ay = -g - k * speed * vy
        x, y = x + vx * dt, y + vy * dt
        vx, vy = vx + ax * dt, vy + ay * dt
        xs.append(x)
        ys.append(y)
    frac = ys[-2] / (ys[-2] - ys[-1])
    xs[-1] = xs[-2] + frac * (xs[-1] - xs[-2])
    ys[-1] = 0.0
    return xs, ys

# call flight twice and print xs[-1] each time`,
            hint: '`flight` returns two lists; the landing distance is the last x value, `xs[-1]`. Unpack with `xs, ys = flight(10, 45, 0.14)`.',
            solution: `import math

def flight(v0, angle, k, dt=0.001, g=9.81):
    th = math.radians(angle)
    x, y = 0.0, 0.0
    vx, vy = v0 * math.cos(th), v0 * math.sin(th)
    xs, ys = [x], [y]
    while y >= 0:
        speed = math.hypot(vx, vy)
        ax = -k * speed * vx
        ay = -g - k * speed * vy
        x, y = x + vx * dt, y + vy * dt
        vx, vy = vx + ax * dt, vy + ay * dt
        xs.append(x)
        ys.append(y)
    frac = ys[-2] / (ys[-2] - ys[-1])
    xs[-1] = xs[-2] + frac * (xs[-1] - xs[-2])
    ys[-1] = 0.0
    return xs, ys

xs, ys = flight(10, 45, 0.0)
print(f'No air: {xs[-1]:.2f} m')
xs, ys = flight(10, 45, 0.14)
print(f'With air: {xs[-1]:.2f} m')`,
            output: `No air: 10.20 m
With air: 5.19 m`,
          },
          {
            task: 'Drop the football (k = 0.0133) from rest and let it fall for 10 seconds, using Euler steps of 0.001 s on the downward speed only: each step, the speed v grows by (g − k × v²) × dt. Then print the speed after 10 s and the terminal speed √(g ÷ k), each to 1 decimal place, in the form `After 10 s: 25.0 m/s` and `Terminal: 25.0 m/s` (with your own numbers).',
            starter: `import math

g, k = 9.81, 0.0133
dt = 0.001
v = 0.0
# step v forward 10000 times here`,
            hint: '`for n in range(10000):` gives 10 seconds of 0.001 s steps. Inside it, `v += (g - k * v**2) * dt`.',
            solution: `import math

g, k = 9.81, 0.0133
dt = 0.001
v = 0.0
for n in range(10000):
    v += (g - k * v**2) * dt
print(f'After 10 s: {v:.1f} m/s')
print(f'Terminal: {math.sqrt(g / k):.1f} m/s')`,
            output: `After 10 s: 27.1 m/s
Terminal: 27.2 m/s`,
          },
        ],
      },
      {
        id: 'damped-spring',
        title: 'A damped spring and its energy',
        summary: 'Model a mass on a spring with friction, use energy as a check on the method, and compare light, critical and heavy damping.',
        blocks: [
          { t: 'p', text: 'A mass m on a spring of stiffness k feels a force −kx when it is pulled a distance x from rest (Hooke’s law), and a damper such as a car’s shock absorber adds a force −cv against the velocity v. Newton’s second law gives m × a = −kx − cv. With c = 0 this is **simple harmonic motion**, which swings for ever at the angular frequency ω = √(k ÷ m); see **second-order ODEs: oscillations** in the Learn tab. To step a second-order equation we track two numbers, x and v, as in the position–velocity model of unit 10.' },
          { t: 'p', text: 'A good physics check is **energy**: E = ½mv² + ½kx², the kinetic energy of the mass plus the elastic energy in the spring. With no damper, E must stay constant. Let us test plain Euler against that rule, using m = 0.5 kg and k = 8 N/m, so ω = 4 rad/s.' },
          {
            t: 'code',
            title: 'Plain Euler adds energy; Euler–Cromer does not',
            code: `m, k = 0.5, 8.0          # mass (kg), stiffness (N/m)
dt, steps = 0.01, 1000   # 10 seconds

def energy(x, v):
    return 0.5 * m * v**2 + 0.5 * k * x**2

# plain Euler: both updates use the old values
x, v = 0.1, 0.0
for n in range(steps):
    a = -k / m * x
    x, v = x + v * dt, v + a * dt
print(f'Start:        E = {energy(0.1, 0.0):.4f} J')
print(f'Euler:        E = {energy(x, v):.4f} J')

# Euler-Cromer: new velocity first, then move with it
x, v = 0.1, 0.0
for n in range(steps):
    a = -k / m * x
    v = v + a * dt
    x = x + v * dt
print(f'Euler-Cromer: E = {energy(x, v):.4f} J')`,
            output: `Start:        E = 0.0400 J
Euler:        E = 0.1979 J
Euler-Cromer: E = 0.0408 J`,
            explain: [
              'With plain Euler the energy grows almost fivefold in 10 seconds. A little algebra shows why: each step multiplies E by exactly 1 + ω²dt², here 1.0016, and 1.0016 to the power 1000 is about 5.',
              'The **Euler–Cromer** method changes one thing: it updates v first and then moves x with the new v. Its energy wobbles slightly within each swing, between 0.0392 and 0.0408 J, but it never drifts away, however long you run it.',
              'Methods that keep energy from drifting like this are called **symplectic**. They are the standard choice for anything that oscillates or orbits.',
            ],
          },
          { t: 'p', text: 'Now switch the damper on with c = 0.4 N s/m. The damper turns motion into heat at a rate of c × v² watts, so the energy lost by time t should equal the integral of cv² from 0 to t. That gives us a second check, using the **trapezium rule** from unit 13 on the stored velocities.' },
          {
            t: 'code',
            title: 'Damping: where does the energy go?',
            code: `import math
from bedrock import plot, show

m, k, c = 0.5, 8.0, 0.4
dt, steps = 0.001, 10000
x, v = 0.1, 0.0
ts, xs, vs = [0.0], [x], [v]
for n in range(steps):
    a = (-k * x - c * v) / m
    v = v + a * dt
    x = x + v * dt
    ts.append((n + 1) * dt)
    xs.append(x)
    vs.append(v)

E0 = 0.5 * k * 0.1**2
E1 = 0.5 * m * vs[-1]**2 + 0.5 * k * xs[-1]**2
power = [c * u**2 for u in vs]
heat = dt * (sum(power) - (power[0] + power[-1]) / 2)
print(f'Energy at start:   {E0:.5f} J')
print(f'Energy at 10 s:    {E1:.5f} J')
print(f'Lost:              {E0 - E1:.5f} J')
print(f'Integral of c v^2: {heat:.5f} J')

env = [0.1 * math.exp(-c / (2 * m) * t) for t in ts]
plot(ts, xs, label='x')
plot(ts, env, label='envelope')
show(title='Damped spring', xlabel='t (s)', ylabel='x (m)')`,
            output: `Energy at start:   0.04000 J
Energy at 10 s:    0.00001 J
Lost:              0.03999 J
Integral of c v^2: 0.03999 J`,
            explain: [
              'The force now includes the damper, so the acceleration is (−kx − cv) ÷ m. The update order is still Euler–Cromer.',
              'The trapezium rule for equally spaced values is dt × (sum of all values − half the first − half the last).',
              'The energy lost and the heat made by the damper agree to the last digit shown, so the model obeys **conservation of energy** with the damper included.',
              'For light damping the swings shrink inside the envelope 0.1 × e^(−ct ÷ (2m)), an **exponential decay** you can check against the peaks on the chart.',
            ],
          },
          {
            t: 'code',
            title: 'Light, critical and heavy damping',
            code: `import math
from bedrock import plot, show

m, k = 0.5, 8.0
print(f'critical c = 2*sqrt(m*k) = {2 * math.sqrt(m * k):.1f}')
for c in [0.4, 4.0, 10.0]:
    x, v, dt = 0.1, 0.0, 0.001
    ts, xs, settle = [], [], 0.0
    for n in range(15000):
        a = (-k * x - c * v) / m
        v += a * dt
        x += v * dt
        t = (n + 1) * dt
        if abs(x) > 0.001:
            settle = t          # last time it was more than 1 mm out
        if n % 20 == 0:
            ts.append(t)
            xs.append(x)
    plot(ts, xs, label=f'c = {c}')
    print(f'c = {c:>4}: settles within 1 mm after {settle:.2f} s')
show(title='Three dampers', xlabel='t (s)', ylabel='x (m)')`,
            output: `critical c = 2*sqrt(m*k) = 4.0
c =  0.4: settles within 1 mm after 11.20 s
c =  4.0: settles within 1 mm after 1.66 s
c = 10.0: settles within 1 mm after 5.57 s`,
            explain: [
              'Trying a solution x = e^(λt) in m × a = −kx − cv gives the quadratic mλ² + cλ + k = 0. Its discriminant c² − 4mk decides the behaviour: negative means oscillation, zero is **critical damping** at c = 2√(mk) = 4, positive means a slow creep back with no swing.',
              'Critical damping settles fastest (1.66 s here). Too little damping keeps swinging for 11.2 s; too much makes the mass ooze back over 5.57 s. Door closers and measuring instruments are designed to sit near the critical value; car suspensions sit below it, accepting a little bounce for a softer ride.',
              '`n % 20 == 0` keeps every 20th point for the chart, which is plenty for a smooth line.',
            ],
          },
        ],
        exercises: [
          {
            task: 'With m = 0.5, k = 8 and c = 0.4, start at x = 0.1, v = 0 and take Euler–Cromer steps of 0.001 s. Find the first time the energy ½mv² + ½kx² falls below half its starting value, and print it to 2 decimal places in the form `Energy halves at t = 0.50 s` (with your own number).',
            starter: `m, k, c = 0.5, 8.0, 0.4
dt = 0.001
x, v = 0.1, 0.0
E0 = 0.5 * k * x**2
t = 0.0
# step until the energy is below E0 / 2`,
            hint: 'Use `while energy >= E0 / 2:` and recompute the energy after each step, or a `for` loop with `break`.',
            solution: `m, k, c = 0.5, 8.0, 0.4
dt = 0.001
x, v = 0.1, 0.0
E0 = 0.5 * k * x**2
t = 0.0
E = E0
while E >= E0 / 2:
    a = (-k * x - c * v) / m
    v += a * dt
    x += v * dt
    t += dt
    E = 0.5 * m * v**2 + 0.5 * k * x**2
print(f'Energy halves at t = {t:.2f} s')`,
            output: `Energy halves at t = 1.00 s`,
          },
          {
            task: 'A heavier system has m = 2 kg and k = 18 N/m. Print its critical damping 2√(mk) as `Critical: 12.0`, then, for c = 6, 12 and 24 in turn, simulate 15 s from x = 0.1, v = 0 with steps of 0.001 s and print the settling time (the last time |x| > 0.001) as `c = 6: 2.92 s`.',
            starter: `import math

m, k = 2.0, 18.0
print(f'Critical: {2 * math.sqrt(m * k):.1f}')
for c in [6, 12, 24]:
    x, v, dt = 0.1, 0.0, 0.001
    settle = 0.0
    # step 15000 times, remembering the last time abs(x) > 0.001`,
            hint: 'Inside the loop, after each Euler–Cromer step, set `settle = (n + 1) * dt` whenever `abs(x) > 0.001`.',
            solution: `import math

m, k = 2.0, 18.0
print(f'Critical: {2 * math.sqrt(m * k):.1f}')
for c in [6, 12, 24]:
    x, v, dt = 0.1, 0.0, 0.001
    settle = 0.0
    for n in range(15000):
        a = (-k * x - c * v) / m
        v += a * dt
        x += v * dt
        if abs(x) > 0.001:
            settle = (n + 1) * dt
    print(f'c = {c}: {settle:.2f} s')`,
            output: `Critical: 12.0
c = 6: 2.92 s
c = 12: 2.22 s
c = 24: 5.82 s`,
          },
        ],
      },
      {
        id: 'pendulum-big-swings',
        title: 'A pendulum on big swings',
        summary: 'Test the textbook pendulum formula by simulation, see where the small-angle approximation breaks, and check the result against the exact answer.',
        blocks: [
          { t: 'p', text: 'A pendulum of length L swinging through an angle θ from the vertical obeys θ″ = −(g ÷ L) × sin θ, where θ″ is the angular acceleration. The textbook period T₀ = 2π√(L ÷ g) comes from replacing sin θ by θ, the first term of its **Taylor series**. That turns the equation into simple harmonic motion, but it is only true for small swings. Simulation lets us ask how small is small enough.' },
          { t: 'p', text: 'To measure the period with little work, release the pendulum from rest at angle θ₀. By symmetry it reaches the bottom (θ = 0) after exactly a quarter of a period, so we only need to step until θ changes sign and multiply that time by 4. We use Euler–Cromer, which you met with the spring, because it keeps the energy of an undamped swing steady.' },
          {
            t: 'code',
            title: 'Measure the period by simulation',
            code: `import math

g, length = 9.81, 1.0
T0 = 2 * math.pi * math.sqrt(length / g)

def period(amp_deg, dt=0.0001):
    """Release from rest at amp_deg; return 4 x time to reach the bottom."""
    th, w, t = math.radians(amp_deg), 0.0, 0.0
    while th > 0:
        th_old = th
        w -= g / length * math.sin(th) * dt
        th += w * dt
        t += dt
    t_cross = t - dt + th_old / (th_old - th) * dt   # interpolate
    return 4 * t_cross

print(f'Small-angle formula T0 = {T0:.4f} s')
for amp in [5, 20, 45, 90]:
    T = period(amp)
    print(f'{amp:>3} degrees: T = {T:.4f} s, T/T0 = {T / T0:.4f}')`,
            output: `Small-angle formula T0 = 2.0061 s
  5 degrees: T = 2.0068 s, T/T0 = 1.0004
 20 degrees: T = 2.0213 s, T/T0 = 1.0076
 45 degrees: T = 2.0861 s, T/T0 = 1.0399
 90 degrees: T = 2.3676 s, T/T0 = 1.1802`,
            explain: [
              '`th` is the angle in radians and `w` the angular velocity. Each step changes `w` by the angular acceleration times `dt`, then moves `th` with the new `w` (Euler–Cromer).',
              'The interpolation line finds where θ crossed zero within the last step, just as the ball’s landing point was found in the first lesson.',
              'At 5° the formula is right to about 0.05%. At 90° the real period is 18% longer, because sin θ is less than θ, so the restoring pull is weaker than the formula assumes.',
            ],
          },
          { t: 'p', text: 'Is the simulation itself right? Mathematicians found the exact period long ago, and it can be computed with a beautiful trick called the **arithmetic–geometric mean** (AGM): start with a = 1 and b = cos(θ₀ ÷ 2), then repeatedly replace a by the average (a + b) ÷ 2 and b by √(ab). The two numbers close in on each other very fast, and the exact period is T₀ ÷ AGM. A second check comes from the Taylor series of that exact answer: T ≈ T₀ × (1 + θ₀² ÷ 16), with θ₀ in radians.' },
          {
            t: 'code',
            title: 'Check against the exact answer, then plot',
            code: `import math
from bedrock import plot, scatter, show

def agm(a, b):
    while abs(a - b) > 1e-15:
        a, b = (a + b) / 2, math.sqrt(a * b)
    return a

amps = list(range(5, 176, 5))
exact = [1 / agm(1, math.cos(math.radians(d) / 2)) for d in amps]
series = [1 + math.radians(d)**2 / 16 for d in amps]

for d in [20, 45, 90, 150]:
    i = amps.index(d)
    print(f'{d:>3} degrees: exact T/T0 = {exact[i]:.4f}, '
          f'series {series[i]:.4f}')

plot(amps, exact, label='exact')
plot(amps, series, label='1 + theta^2/16')
scatter([5, 20, 45, 90], [1.0004, 1.0076, 1.0399, 1.1802],
        label='simulated')
show(title='Pendulum period / small-angle period',
     xlabel='amplitude (degrees)', ylabel='T / T0')`,
            output: ` 20 degrees: exact T/T0 = 1.0077, series 1.0076
 45 degrees: exact T/T0 = 1.0400, series 1.0386
 90 degrees: exact T/T0 = 1.1803, series 1.1542
150 degrees: exact T/T0 = 1.7622, series 1.4284`,
            explain: [
              'The exact ratios agree with the simulated ones to within 0.0001, so the simulation and the exact theory confirm each other.',
              'The series is very good up to about 45° but falls behind for huge swings. Near 180° the pendulum balances almost upside down and the period grows without limit, which no short series can follow.',
              'The scattered points are the simulated ratios printed by the previous block.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Using the AGM formula T ÷ T₀ = 1 ÷ AGM(1, cos(θ₀ ÷ 2)), find by **bisection** the amplitude at which the small-angle formula is 1% too short (T ÷ T₀ = 1.01). Bisect on the amplitude in degrees between 1 and 60 for 40 steps and print `1% error at 22.8 degrees`, to 1 decimal place.',
            starter: `import math

def agm(a, b):
    while abs(a - b) > 1e-15:
        a, b = (a + b) / 2, math.sqrt(a * b)
    return a

def ratio(deg):
    return 1 / agm(1, math.cos(math.radians(deg) / 2))

lo, hi = 1.0, 60.0
# bisect here: keep the half where ratio crosses 1.01`,
            hint: 'Each step, set `mid = (lo + hi) / 2`. If `ratio(mid) < 1.01` the answer is above `mid`, so `lo = mid`; otherwise `hi = mid`.',
            solution: `import math

def agm(a, b):
    while abs(a - b) > 1e-15:
        a, b = (a + b) / 2, math.sqrt(a * b)
    return a

def ratio(deg):
    return 1 / agm(1, math.cos(math.radians(deg) / 2))

lo, hi = 1.0, 60.0
for step in range(40):
    mid = (lo + hi) / 2
    if ratio(mid) < 1.01:
        lo = mid
    else:
        hi = mid
print(f'1% error at {lo:.1f} degrees')`,
            output: `1% error at 22.8 degrees`,
          },
          {
            task: 'A playground swing is a pendulum about 2.5 m long. Using the `period` function, print its small-angle period and its period at a 60° swing, each to 2 decimal places, as `Small swings: 3.17 s` and `60 degrees: 3.40 s`.',
            starter: `import math

g, length = 9.81, 2.5

def period(amp_deg, dt=0.0001):
    th, w, t = math.radians(amp_deg), 0.0, 0.0
    while th > 0:
        th_old = th
        w -= g / length * math.sin(th) * dt
        th += w * dt
        t += dt
    return 4 * (t - dt + th_old / (th_old - th) * dt)

# print the formula 2*pi*sqrt(L/g), then period(60)`,
            hint: 'The small-angle period is `2 * math.pi * math.sqrt(length / g)`.',
            solution: `import math

g, length = 9.81, 2.5

def period(amp_deg, dt=0.0001):
    th, w, t = math.radians(amp_deg), 0.0, 0.0
    while th > 0:
        th_old = th
        w -= g / length * math.sin(th) * dt
        th += w * dt
        t += dt
    return 4 * (t - dt + th_old / (th_old - th) * dt)

print(f'Small swings: {2 * math.pi * math.sqrt(length / g):.2f} s')
print(f'60 degrees: {period(60):.2f} s')`,
            output: `Small swings: 3.17 s
60 degrees: 3.40 s`,
          },
        ],
      },
      {
        id: 'orbit-energy-check',
        title: 'An orbit that stays closed',
        summary: 'Put a planet round the Sun with numpy vectors, watch plain Euler spiral it away, fix it with Euler–Cromer, and check energy and Kepler’s third law.',
        blocks: [
          { t: 'p', text: 'Newton’s law of gravity says the Sun pulls a planet towards it with an acceleration of GM ÷ r², where r is the distance and GM measures the Sun’s pull. As a vector the acceleration is **a** = −GM × **r** ÷ |**r**|³: it points from the planet to the Sun, and dividing by |**r**|³ rather than |**r**|² makes up for the length of **r** itself. Astronomers measure distance in **astronomical units** (1 AU is the Earth–Sun distance) and time in years. In those units GM = 4π², because then a circular orbit of radius 1 AU at speed 2π AU per year takes exactly one year.' },
          { t: 'p', text: 'The check for an orbit is again energy. Per kilogram of planet, E = ½v² − GM ÷ r: kinetic energy plus gravitational energy, which is negative because the planet is bound to the Sun. For the circular orbit E = −2π² ≈ −19.74 and it must stay there.' },
          {
            t: 'code',
            title: 'Plain Euler: the planet drifts away',
            code: `import numpy as np

GM = 4 * np.pi**2
r = np.array([1.0, 0.0])           # AU
v = np.array([0.0, 2 * np.pi])     # AU per year
dt = 0.01                          # years

def energy(r, v):
    return 0.5 * (v @ v) - GM / np.linalg.norm(r)

print(f'year 0: r = 1.000 AU, E = {energy(r, v):.2f}')
for year in range(1, 6):
    for n in range(100):
        a = -GM * r / np.linalg.norm(r)**3
        r, v = r + v * dt, v + a * dt
    dist = float(np.linalg.norm(r))
    print(f'year {year}: r = {dist:.3f} AU, E = {energy(r, v):.2f}')`,
            output: `year 0: r = 1.000 AU, E = -19.74
year 1: r = 1.717 AU, E = -12.86
year 2: r = 1.586 AU, E = -11.00
year 3: r = 2.215 AU, E = -9.41
year 4: r = 2.492 AU, E = -8.99
year 5: r = 2.059 AU, E = -8.42`,
            explain: [
              'Position and velocity are numpy vectors, so one line of arithmetic updates both components. `v @ v` is the **dot product** of v with itself, which is the speed squared.',
              'The planet should stay at 1 AU, but with plain Euler it swings out beyond 2 AU and its energy climbs towards zero year after year. Each step moves along the tangent to the orbit, which always lands slightly outside it.',
              '`float(...)` turns a numpy number into an ordinary Python float, so it prints cleanly.',
            ],
          },
          {
            t: 'code',
            title: 'Euler–Cromer: the same orbit, closed',
            code: `import numpy as np
from bedrock import plot, show

GM = 4 * np.pi**2
dt = 0.01

def orbit(cromer, years=5):
    r, v = np.array([1.0, 0.0]), np.array([0.0, 2 * np.pi])
    xs, ys = [1.0], [0.0]
    for n in range(int(years / dt)):
        a = -GM * r / np.linalg.norm(r)**3
        if cromer:
            v = v + a * dt          # new velocity first ...
            r = r + v * dt          # ... then move with it
        else:
            r, v = r + v * dt, v + a * dt
        xs.append(float(r[0]))
        ys.append(float(r[1]))
    E = 0.5 * (v @ v) - GM / np.linalg.norm(r)
    return xs, ys, float(E)

for cromer, name in [(False, 'Euler'), (True, 'Euler-Cromer')]:
    xs, ys, E = orbit(cromer)
    plot(xs, ys, label=name)
    print(f'{name:>12}: after 5 years r = '
          f'{np.hypot(xs[-1], ys[-1]):.3f} AU, E = {E:.2f}')
show(title='Five years of orbit, dt = 0.01 year', xlabel='x (AU)',
     ylabel='y (AU)')`,
            output: `       Euler: after 5 years r = 2.059 AU, E = -8.42
Euler-Cromer: after 5 years r = 1.002 AU, E = -19.74`,
            explain: [
              'The only change is the order of the two updates, exactly as for the spring. With the same step size the Euler–Cromer planet stays at 1 AU and its energy stays at −19.74.',
              'Euler–Cromer also keeps the **angular momentum** r × v exactly fixed, because the velocity change is parallel to **r** (gravity is a central force). That is Kepler’s second law, equal areas in equal times, built into the method.',
              'The chart shows plain Euler spiralling outwards while Euler–Cromer retraces one closed circle.',
            ],
          },
          { t: 'p', text: 'Now a real test. Launch the planet from 1 AU at only 5 AU per year, slower than the circular speed, so it falls inwards on an ellipse. **Kepler’s third law** says the period in years is a^(3/2), where a is the semi-major axis (half the longest width) in AU. And a comes straight from the energy: a = −GM ÷ (2E). If the simulation’s measured period matches a^(3/2), the model is reproducing a law that was discovered from telescopes.' },
          {
            t: 'code',
            title: 'An ellipse and Kepler’s third law',
            code: `import numpy as np

GM = 4 * np.pi**2
r, v = np.array([1.0, 0.0]), np.array([0.0, 5.0])
E = 0.5 * (v @ v) - GM / np.linalg.norm(r)
a_axis = -GM / (2 * E)

dt, t = 0.0001, 0.0
closest = 1.0
while True:
    y_old = r[1]
    a = -GM * r / np.linalg.norm(r)**3
    v = v + a * dt
    r = r + v * dt
    t += dt
    closest = min(closest, float(np.linalg.norm(r)))
    if y_old < 0 <= r[1]:       # back across the x-axis going up
        break

print(f'Energy E = {E:.3f}, so a = {a_axis:.4f} AU')
print(f'Closest approach: {closest:.4f} AU')
print(f'Measured period:  {t:.4f} years')
print(f'Kepler a^1.5:     {a_axis**1.5:.4f} years')`,
            output: `Energy E = -26.978, so a = 0.7317 AU
Closest approach: 0.4633 AU
Measured period:  0.6259 years
Kepler a^1.5:     0.6258 years`,
            explain: [
              'The planet starts on the positive x-axis moving up (anticlockwise), so one lap ends when y changes from negative to positive.',
              'The closest approach is 0.4633 AU and the start was 1 AU, so the longest width is 1.4633 AU and a = 0.7317 AU, exactly what the energy formula said.',
              'Measured period and a^(3/2) agree to about 0.0001 years, roughly one step. Try `dt = 0.001`: the agreement is slightly worse but the orbit still closes.',
            ],
          },
        ],
        exercises: [
          {
            task: 'A planet starts at r = 1 AU and its energy per kilogram is E = ½v² − 4π². For launch speeds 7.0, 8.8 and 9.0 AU per year, print E to 2 decimal places and whether the planet is `bound` (E < 0) or `escapes` (E ≥ 0), in the form `v = 7.0: E = -14.98, bound`. Then print the escape speed √(2GM) to 3 decimal places as `Escape speed: 8.886 AU/year`.',
            starter: `import math

GM = 4 * math.pi**2
for v in [7.0, 8.8, 9.0]:
    E = 0.5 * v**2 - GM
    # choose the word and print the line`,
            hint: 'Use `word = \'bound\' if E < 0 else \'escapes\'`. The escape speed is where E = 0, so ½v² = GM.',
            solution: `import math

GM = 4 * math.pi**2
for v in [7.0, 8.8, 9.0]:
    E = 0.5 * v**2 - GM
    word = 'bound' if E < 0 else 'escapes'
    print(f'v = {v}: E = {E:.2f}, {word}')
print(f'Escape speed: {math.sqrt(2 * GM):.3f} AU/year')`,
            output: `v = 7.0: E = -14.98, bound
v = 8.8: E = -0.76, bound
v = 9.0: E = 1.02, escapes
Escape speed: 8.886 AU/year`,
          },
          {
            task: 'Launch the planet from (1, 0) with velocity (0, 7) AU per year. Use the energy to print the semi-major axis a = −GM ÷ (2E) as `a = 1.3178 AU`, then measure one lap with Euler–Cromer steps of 0.0001 years and print `Measured: ` and `Kepler: ` lines in the form `Measured: 1.0000 years`, each to 4 decimal places.',
            starter: `import numpy as np

GM = 4 * np.pi**2
r, v = np.array([1.0, 0.0]), np.array([0.0, 7.0])
E = 0.5 * (v @ v) - GM / np.linalg.norm(r)
a_axis = -GM / (2 * E)
print(f'a = {a_axis:.4f} AU')
dt, t = 0.0001, 0.0
# step until y goes from negative to positive, then print t and a^1.5`,
            hint: 'Copy the `while True:` loop from the ellipse example: remember `y_old = r[1]`, take one Euler–Cromer step, add `dt` to `t`, and `break` when `y_old < 0 <= r[1]`.',
            solution: `import numpy as np

GM = 4 * np.pi**2
r, v = np.array([1.0, 0.0]), np.array([0.0, 7.0])
E = 0.5 * (v @ v) - GM / np.linalg.norm(r)
a_axis = -GM / (2 * E)
print(f'a = {a_axis:.4f} AU')
dt, t = 0.0001, 0.0
while True:
    y_old = r[1]
    a = -GM * r / np.linalg.norm(r)**3
    v = v + a * dt
    r = r + v * dt
    t += dt
    if y_old < 0 <= r[1]:
        break
print(f'Measured: {t:.4f} years')
print(f'Kepler: {a_axis**1.5:.4f} years')`,
            output: `a = 1.3178 AU
Measured: 1.5129 years
Kepler: 1.5128 years`,
          },
        ],
      },
    ],
  },
  {
    id: 'engineering-models',
    title: 'Engineering models',
    level: 'modelling',
    summary: 'Models engineers use every day: a capacitor charging through a resistor, a cooling mug fitted to data, a heater under on/off and proportional control, the forces in a truss, and smoothing a noisy sensor.',
    lessons: [
      {
        id: 'rc-circuit-time-constant',
        title: 'Charging a capacitor: the time constant',
        summary: 'Model a resistor–capacitor circuit as a differential equation, check Euler against the exact exponential, and discover where half the energy goes.',
        blocks: [
          { t: 'p', text: 'A capacitor stores electric charge, and the voltage across it is V = Q ÷ C, where Q is the charge and C the capacitance in farads. Connect it to a supply of V_s volts through a resistor R. Ohm’s law gives the current I = (V_s − V) ÷ R, and that current is the rate at which charge arrives, so dV/dt = I ÷ C = (V_s − V) ÷ (RC). This is a first-order **differential equation**: the voltage rises fast while the gap V_s − V is large and slows as the gap closes. Its exact solution is V = V_s × (1 − e^(−t ÷ τ)) with τ = RC, the **time constant**, and the same equation turns up in cooling, charging, filling and draining problems all over engineering.' },
          {
            t: 'code',
            title: 'Euler against the exact answer',
            code: `import math

R, C, Vs = 10_000.0, 100e-6, 5.0     # ohms, farads, volts
tau = R * C
print(f'time constant tau = R*C = {tau:.2f} s')

exact = Vs * (1 - math.exp(-1.0))      # at t = tau = 1 s
for dt in [0.1, 0.01, 0.001]:
    V = 0.0
    for n in range(round(1.0 / dt)):
        I = (Vs - V) / R       # Ohm's law for the resistor
        V += I / C * dt        # charge arriving raises V
    print(f'dt = {dt:<5}: V(1 s) = {V:.4f} V, error {V - exact:+.4f} V')
print(f'exact:        V(1 s) = {exact:.4f} V')`,
            output: `time constant tau = R*C = 1.00 s
dt = 0.1  : V(1 s) = 3.2566 V, error +0.0960 V
dt = 0.01 : V(1 s) = 3.1698 V, error +0.0092 V
dt = 0.001: V(1 s) = 3.1615 V, error +0.0009 V
exact:        V(1 s) = 3.1606 V`,
            explain: [
              '10 kΩ and 100 µF give τ = 10 000 × 0.0001 = 1 second. `10_000` is just 10000 written with a separator so it is easier to read.',
              'Dividing `dt` by 10 divides the error by about 10: Euler is a **first-order** method, with error proportional to the step size. Here it overshoots slightly, because each step uses the current at the start of the step, which is always a little too large.',
              'At t = τ the capacitor has reached 3.1606 V, which is 63.2% of the 5 V supply, because 1 − e^(−1) ≈ 0.632.',
            ],
          },
          { t: 'p', text: 'What does τ mean in practice? Taking logarithms of the exact solution shows that the voltage reaches a fraction f of the supply at t = −τ × ln(1 − f) (see **exponentials and logarithms** in the Learn tab). Each extra τ closes 63.2% of whatever gap is left, so engineers say a first-order system has “settled” after about five time constants.' },
          {
            t: 'code',
            title: 'Fractions of the way, and a chart',
            code: `import math
from bedrock import plot, show

R, C, Vs = 10_000.0, 100e-6, 5.0
tau = R * C
for n in range(1, 6):
    print(f'after {n} tau: {100 * (1 - math.exp(-n)):.1f}% charged')
for f in [0.5, 0.95, 0.99]:
    print(f'{100 * f:.0f}% charged at t = {-tau * math.log(1 - f):.2f} s')

ts = [i * 0.05 for i in range(101)]
V = [Vs * (1 - math.exp(-t / tau)) for t in ts]
I_mA = [(Vs - v) / R * 1000 for v in V]
plot(ts, V, label='V across capacitor (V)')
plot(ts, I_mA, label='current (mA)')
show(title='Charging through 10 kilohms', xlabel='t (s)')`,
            output: `after 1 tau: 63.2% charged
after 2 tau: 86.5% charged
after 3 tau: 95.0% charged
after 4 tau: 98.2% charged
after 5 tau: 99.3% charged
50% charged at t = 0.69 s
95% charged at t = 3.00 s
99% charged at t = 4.61 s`,
            explain: [
              'The first loop prints 63.2%, 86.5%, 95.0%, 98.2% and 99.3%. Notice 95% takes almost exactly 3τ, because ln 20 ≈ 3.',
              'The current starts at V_s ÷ R = 0.5 mA and decays with the same time constant, since it is proportional to the gap V_s − V.',
            ],
          },
          { t: 'p', text: 'Here is a surprise worth checking by computer. The supply pushes a charge Q = CV_s through the circuit at voltage V_s, so it delivers energy CV_s². But a charged capacitor stores only ½CV_s². The other half becomes heat in the resistor, at a rate of I²R watts. Remarkably, the split is half and half whatever the resistance: a smaller R gives a bigger current for a shorter time. Let us integrate I²R numerically for three resistors.' },
          {
            t: 'code',
            title: 'Half the energy is always lost',
            code: `import math

C, Vs = 100e-6, 5.0
print(f'stored in capacitor: {0.5 * C * Vs**2 * 1000:.4f} mJ')
for R in [1_000.0, 10_000.0, 100_000.0]:
    tau = R * C
    dt = tau / 1000
    t = [i * dt for i in range(15001)]       # 15 time constants
    P = [((Vs / R) * math.exp(-s / tau))**2 * R for s in t]
    heat = dt * (sum(P) - (P[0] + P[-1]) / 2)    # trapezium rule
    print(f'R = {R:>8.0f} ohms: tau = {tau:5.1f} s, '
          f'heat in resistor = {heat * 1000:.4f} mJ')`,
            output: `stored in capacitor: 1.2500 mJ
R =     1000 ohms: tau =   0.1 s, heat in resistor = 1.2500 mJ
R =    10000 ohms: tau =   1.0 s, heat in resistor = 1.2500 mJ
R =   100000 ohms: tau =  10.0 s, heat in resistor = 1.2500 mJ`,
            explain: [
              'The current is I = (V_s ÷ R) × e^(−t ÷ τ), and the heating power is I²R. The **trapezium rule** from unit 13 adds up power × time.',
              'Fifteen time constants is long enough that the current has died away completely, so the sum is the total heat.',
              'Every resistor turns the same 1.25 mJ into heat, matching the 1.25 mJ stored. Faster charging does not avoid the loss; it only concentrates it.',
            ],
          },
        ],
        exercises: [
          {
            task: 'A capacitor charged to 5 V discharges through a resistor with τ = 1 s, so dV/dt = −V ÷ τ. Starting from V = 5, take Euler steps of 0.001 s until V drops below 1 V, then print the time to 2 decimal places as `Below 1 V after 1.00 s` (with your own number). Then print the exact time τ × ln 5 in the same format, starting `Exact: `.',
            starter: `import math

tau, dt = 1.0, 0.001
V, t = 5.0, 0.0
# step until V < 1`,
            hint: 'Use `while V >= 1:` with `V += -V / tau * dt` and `t += dt` inside. The exact time comes from solving 5e^(−t ÷ τ) = 1 with logarithms.',
            solution: `import math

tau, dt = 1.0, 0.001
V, t = 5.0, 0.0
while V >= 1:
    V += -V / tau * dt
    t += dt
print(f'Below 1 V after {t:.2f} s')
print(f'Exact: {tau * math.log(5):.2f} s')`,
            output: `Below 1 V after 1.61 s
Exact: 1.61 s`,
          },
          {
            task: 'A 47 kΩ resistor charges a 220 µF capacitor. Print the time constant as `tau = 10.34 s` and the time to reach 99% of the supply, −τ × ln(0.01), as `99% after 47.62 s`, both to 2 decimal places.',
            starter: `import math

R = 47_000.0
C = 220e-6
# tau = R * C`,
            hint: '220 µF is `220e-6` farads. Multiply to get τ, then use `math.log(0.01)`, which is negative.',
            solution: `import math

R = 47_000.0
C = 220e-6
tau = R * C
print(f'tau = {tau:.2f} s')
print(f'99% after {-tau * math.log(0.01):.2f} s')`,
            output: `tau = 10.34 s
99% after 47.62 s`,
          },
        ],
      },
      {
        id: 'cooling-from-data',
        title: 'Newton’s law of cooling from measurements',
        summary: 'Fit the cooling constant of a mug of tea from real-looking readings with a log transform and least squares, then use the model to predict.',
        blocks: [
          { t: 'p', text: '**Newton’s law of cooling** says an object loses heat at a rate proportional to how much hotter it is than its surroundings: dT/dt = −k(T − T_a), where T_a is the room temperature. It is the capacitor equation again, with the temperature difference T − T_a playing the part of the voltage, so the solution is T = T_a + (T₀ − T_a) × e^(−kt). The difference is that nobody can tell you k for your mug. It depends on the mug, the lid, a draught, even the stirring. An engineer measures it, and this lesson is the full **modelling cycle**: model, measure, fit, predict, check.' },
          {
            t: 'code',
            title: 'The readings, and two guesses',
            code: `from bedrock import plot, scatter, show
import math

t = [0, 5, 10, 15, 20, 25, 30, 35, 40]      # minutes
T = [90.0, 76.0, 64.6, 55.4, 48.3, 42.4, 38.2, 34.9, 31.4]
Ta = 20.0                                    # room, degrees C
scatter(t, T, label='measured')

for k in [0.03, 0.06]:
    model = [Ta + (T[0] - Ta) * math.exp(-k * s) for s in t]
    sse = sum((m - y)**2 for m, y in zip(model, T))
    print(f'k = {k}: sum of squared errors {sse:.1f}')
    fine = [i * 0.5 for i in range(81)]
    plot(fine, [Ta + (T[0] - Ta) * math.exp(-k * s) for s in fine],
         label=f'k = {k}')
show(title='A mug of tea cooling', xlabel='t (min)', ylabel='T (C)')`,
            output: `k = 0.03: sum of squared errors 663.2
k = 0.06: sum of squared errors 311.1`,
            explain: [
              'The sum of squared errors measures how far a model is from the data: square each gap so that misses above and below both count, then add.',
              'Neither guess is good: k = 0.03 cools too slowly and k = 0.06 too fast. We could try more values, but there is a much better way.',
            ],
          },
          { t: 'p', text: 'Rearrange the solution: T − T_a = (T₀ − T_a)e^(−kt), and take natural logarithms of both sides to get ln(T − T_a) = ln(T₀ − T_a) − kt. That is a straight line in t with gradient −k. So we transform the data, fit the **least-squares line** with `np.polyfit` exactly as for exponential data in unit 12, and read k off the gradient. The intercept gives an estimate of T₀ − T_a too.' },
          {
            t: 'code',
            title: 'Straighten the curve and fit',
            code: `import numpy as np

t = np.array([0, 5, 10, 15, 20, 25, 30, 35, 40], dtype=float)
T = np.array([90.0, 76.0, 64.6, 55.4, 48.3, 42.4, 38.2, 34.9, 31.4])
Ta = 20.0

y = np.log(T - Ta)
slope, intercept = np.polyfit(t, y, 1)
k = -slope
T0 = Ta + np.exp(intercept)

fit = intercept + slope * t
r2 = 1 - np.sum((y - fit)**2) / np.sum((y - y.mean())**2)
print(f'k  = {k:.4f} per minute')
print(f'T0 = {T0:.1f} C')
print(f'R^2 of the straight line = {r2:.4f}')`,
            output: `k  = 0.0449 per minute
T0 = 89.8 C
R^2 of the straight line = 0.9996`,
            explain: [
              '`np.log` takes the natural logarithm of every value at once. After the transform the points lie almost exactly on a line.',
              'An R² of 0.9996 means the line explains 99.96% of the variation in ln(T − T_a), so the exponential model fits these readings very well.',
              'The fitted k is about 0.045 per minute: the temperature difference shrinks by about 4.5% each minute.',
            ],
          },
          {
            t: 'code',
            title: 'Predict, then check the prediction by stepping',
            code: `import math

k, T0, Ta = 0.0449, 89.8, 20.0     # from the fit
target = 60.0
t_exact = math.log((T0 - Ta) / (target - Ta)) / k
print(f'model says {target:.0f} C after {t_exact:.1f} minutes')

T, t, dt = T0, 0.0, 0.01
while T > target:
    T += -k * (T - Ta) * dt     # Newton's law of cooling, Euler step
    t += dt
print(f'Euler stepping gives {t:.1f} minutes')`,
            output: `model says 60 C after 12.4 minutes
Euler stepping gives 12.4 minutes`,
            explain: [
              'Setting T = 60 in the solution and taking logs gives t = ln((T₀ − T_a) ÷ (60 − T_a)) ÷ k.',
              'Stepping the differential equation directly gives the same answer, a useful check that the algebra is right. Looking at the data, the tea passed 60 °C between 10 and 15 minutes, which also agrees.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Using the fitted values k = 0.0449, T₀ = 89.8 and T_a = 20, print when the tea reaches 40 °C, to 1 decimal place, in the form `40 C after 10.0 minutes` (with your own number).',
            starter: `import math

k, T0, Ta = 0.0449, 89.8, 20.0
target = 40.0
# t = ln((T0 - Ta) / (target - Ta)) / k`,
            hint: 'Copy the formula from the comment, then print it with `:.1f`.',
            solution: `import math

k, T0, Ta = 0.0449, 89.8, 20.0
target = 40.0
t = math.log((T0 - Ta) / (target - Ta)) / k
print(f'40 C after {t:.1f} minutes')`,
            output: `40 C after 27.8 minutes`,
          },
          {
            task: 'Suppose nobody noted the room temperature. Repeat the log fit for T_a = 15, 20 and 25 and print the R² for each, to 4 decimal places, as `Ta = 15: R^2 = 0.9900` (with your own numbers). The right room temperature should give the straightest line.',
            starter: `import numpy as np

t = np.array([0, 5, 10, 15, 20, 25, 30, 35, 40], dtype=float)
T = np.array([90.0, 76.0, 64.6, 55.4, 48.3, 42.4, 38.2, 34.9, 31.4])
for Ta in [15, 20, 25]:
    y = np.log(T - Ta)
    # fit a line, work out r2, print it`,
            hint: 'Inside the loop: `slope, intercept = np.polyfit(t, y, 1)`, then `fit = intercept + slope * t` and R² = 1 − (sum of squared residuals) ÷ (sum of squares about the mean).',
            solution: `import numpy as np

t = np.array([0, 5, 10, 15, 20, 25, 30, 35, 40], dtype=float)
T = np.array([90.0, 76.0, 64.6, 55.4, 48.3, 42.4, 38.2, 34.9, 31.4])
for Ta in [15, 20, 25]:
    y = np.log(T - Ta)
    slope, intercept = np.polyfit(t, y, 1)
    fit = intercept + slope * t
    r2 = 1 - np.sum((y - fit)**2) / np.sum((y - y.mean())**2)
    print(f'Ta = {Ta}: R^2 = {r2:.4f}')`,
            output: `Ta = 15: R^2 = 0.9979
Ta = 20: R^2 = 0.9996
Ta = 25: R^2 = 0.9948`,
          },
        ],
      },
      {
        id: 'heater-control',
        title: 'Keeping a room warm: on/off and proportional control',
        summary: 'Simulate a room losing heat, then compare a thermostat that switches the heater on and off with a controller that turns it up in proportion to the error.',
        blocks: [
          { t: 'p', text: 'A room loses heat through its walls at a rate proportional to the difference between inside and outside, which is Newton’s law of cooling once more. A heater adds heat. If u is the heater setting, from 0 (off) to 1 (full power), the room temperature T obeys dT/dt = −a(T − T_out) + b × u. Here a = 0.02 per minute, so the room’s time constant is 1 ÷ a = 50 minutes, and b = 0.6 °C per minute is the warming rate at full power. Outside it is 5 °C. With the heater always on, the room would settle where the two terms balance, at T_out + b ÷ a = 35 °C. Far too hot! We want 20 °C, so u must depend on the measured temperature. That is **feedback control**.' },
          {
            t: 'code',
            title: 'A thermostat: on below 19.5 C, off above 20.5 C',
            code: `from bedrock import plot, show

a, b, T_out = 0.02, 0.6, 5.0
T, on, switches = 10.0, False, 0
dt, minutes = 0.1, 240
ts, Ts, heater_late = [], [], 0.0
for n in range(round(minutes / dt)):
    if T < 19.5 and not on:
        on, switches = True, switches + 1
    elif T > 20.5 and on:
        on, switches = False, switches + 1
    u = 1.0 if on else 0.0
    T += (-a * (T - T_out) + b * u) * dt
    if n * dt >= 120:
        heater_late += u * dt     # heater use in the last 2 hours
    ts.append((n + 1) * dt)
    Ts.append(T)

late = Ts[len(Ts) // 2:]          # the last two hours
print(f'switched {switches} times in {minutes} minutes')
print(f'last 2 hours: {min(late):.2f} to {max(late):.2f} C')
print(f'heater on for {heater_late:.0f} of the last 120 minutes')
plot(ts, Ts, label='on/off')
show(title='Thermostat control', xlabel='t (min)', ylabel='T (C)')`,
            output: `switched 62 times in 240 minutes
last 2 hours: 19.47 to 20.53 C
heater on for 60 of the last 120 minutes`,
            explain: [
              'The gap between 19.5 and 20.5 °C, called **hysteresis**, stops the heater from flicking on and off every step when the temperature sits right at 20 °C.',
              'The room saw-tooths between the two limits, switching 62 times in four hours. Real thermostats work like this, and the constant switching is hard on the boiler or the switch.',
              'Once the room is warm, the heater is on about half the time. That matches a balance of heat: holding 20 °C needs an average setting of u = a × (20 − 5) ÷ b = 0.5.',
            ],
          },
          { t: 'p', text: 'A **proportional controller** is smoother: it sets u = K_p × (20 − T), so a large error means more heat and a small error less, clipped to stay between 0 and 1. The number K_p is the **gain**. There is a catch. In steady state the heater setting must be u = a(T − T_out) ÷ b to replace the lost heat, and a proportional controller only gives heat when T is below 20 °C. So it settles a little short. Setting dT/dt = 0 and solving the linear equation gives the settling temperature T = (a × T_out + b × K_p × 20) ÷ (a + b × K_p).' },
          {
            t: 'code',
            title: 'Proportional control with three gains',
            code: `a, b, T_out, T_set = 0.02, 0.6, 5.0, 20.0

def run(Kp, minutes=240, dt=0.1):
    T = 10.0
    for n in range(round(minutes / dt)):
        u = Kp * (T_set - T)
        u = min(1.0, max(0.0, u))     # the heater cannot exceed 0..1
        T += (-a * (T - T_out) + b * u) * dt
    return T

for Kp in [0.2, 0.5, 2.0]:
    formula = (a * T_out + b * Kp * T_set) / (a + b * Kp)
    print(f'Kp = {Kp}: settles at {run(Kp):.2f} C '
          f'(formula {formula:.2f} C)')`,
            output: `Kp = 0.2: settles at 17.86 C (formula 17.86 C)
Kp = 0.5: settles at 19.06 C (formula 19.06 C)
Kp = 2.0: settles at 19.75 C (formula 19.75 C)`,
            explain: [
              'A higher gain shrinks the offset: 2.14 °C short with K_p = 0.2, but only 0.25 °C short with K_p = 2.',
              'The simulated and formula values agree, so the steady-state algebra is right. Raising the gain further shrinks the offset more, but a very high gain behaves like an on/off switch again.',
              '`min(1.0, max(0.0, u))` clips u into the range the heater can actually deliver, a **saturation** limit every real controller has.',
            ],
          },
          { t: 'note', text: 'The cure for the offset is to add a term that grows while any error remains: u = K_p × e + K_i × (the running total of e × dt), where e = 20 − T. This **integral** term keeps nudging the heater until the error is exactly zero. Together with a derivative term it makes the PID controller found in ovens, drones, cruise control and chemical plants. Try it in the first exercise.' },
        ],
        exercises: [
          {
            task: 'Add integral action. Keep a running total `I` of the error × dt, and set u = 0.5 × e + 0.005 × I, clipped between 0 and 1, where e = 20 − T. Run for 480 minutes from T = 10 with dt = 0.1 and print the final temperature to 2 decimal places as `Final: 20.00 C` (check yours).',
            starter: `a, b, T_out = 0.02, 0.6, 5.0
T, I, dt = 10.0, 0.0, 0.1
for n in range(4800):
    e = 20 - T
    u = 0.5 * e                  # add the integral term here
    u = min(1.0, max(0.0, u))
    T += (-a * (T - T_out) + b * u) * dt
print(f'Final: {T:.2f} C')`,
            hint: 'Before working out u, update the total with `I += e * dt`; then `u = 0.5 * e + 0.005 * I`.',
            solution: `a, b, T_out = 0.02, 0.6, 5.0
T, I, dt = 10.0, 0.0, 0.1
for n in range(4800):
    e = 20 - T
    I += e * dt
    u = 0.5 * e + 0.005 * I
    u = min(1.0, max(0.0, u))
    T += (-a * (T - T_out) + b * u) * dt
print(f'Final: {T:.2f} C')`,
            output: `Final: 20.00 C`,
          },
          {
            task: 'On a colder day T_out = −5 °C. With K_p = 1, use the steady-state formula to print where the proportional controller settles, to 2 decimal places, in the form `Kp = 1: settles at 18.00 C` (with your own number).',
            starter: `a, b = 0.02, 0.6
T_out, T_set, Kp = -5.0, 20.0, 1.0
# formula: (a*T_out + b*Kp*T_set) / (a + b*Kp)`,
            hint: 'Work out the formula into a variable, then print it with `Kp = 1:` in front.',
            solution: `a, b = 0.02, 0.6
T_out, T_set, Kp = -5.0, 20.0, 1.0
T = (a * T_out + b * Kp * T_set) / (a + b * Kp)
print(f'Kp = 1: settles at {T:.2f} C')`,
            output: `Kp = 1: settles at 19.19 C`,
          },
        ],
      },
      {
        id: 'truss-forces',
        title: 'Forces in a truss as a linear system',
        summary: 'Turn the balance of forces at every joint of a truss into simultaneous equations, solve them with numpy, and see why tall trusses carry loads more easily.',
        blocks: [
          { t: 'p', text: 'A **truss** is a frame of straight bars pinned together at their ends: roof frames, crane arms, pylons and many bridges. When loads act only at the joints, each bar is simply pulled (**tension**) or pushed (**compression**) along its own length. Every joint is at rest, so the forces on it add to zero, separately in x and y. With j joints that gives 2j equations, and the unknowns are one force per bar plus the push of the supports. These are **simultaneous equations**, and `np.linalg.solve` from unit 14 solves them in one line.' },
          { t: 'p', text: 'Start with the smallest truss: a triangle with joints A(0, 0), B(4, 0) and C(2, 2) in metres, pinned at A (which can push in x and y) and resting on a roller at B (which can only push up). A 10 kN load hangs from C. Each bar force is counted positive for tension, and the force a bar puts on a joint points along the bar towards its other end, so its components use the bar’s direction cosines.' },
          {
            t: 'code',
            title: 'A triangle truss, equation by equation',
            code: `import numpy as np

s = 1 / np.sqrt(2)         # cos 45 degrees = sin 45 degrees
# unknowns:  F_AB  F_AC  F_BC   Ax   Ay   By
M = np.array([
    [ 1,    s,    0,     1,   0,   0],    # joint A, x
    [ 0,    s,    0,     0,   1,   0],    # joint A, y
    [-1,    0,   -s,     0,   0,   0],    # joint B, x
    [ 0,    0,    s,     0,   0,   1],    # joint B, y
    [ 0,   -s,    s,     0,   0,   0],    # joint C, x
    [ 0,   -s,   -s,     0,   0,   0],    # joint C, y
])
loads = np.array([0, 0, 0, 0, 0, 10.0])     # kN, moved to the right side
F = np.linalg.solve(M, loads)
names = ['AB', 'AC', 'BC', 'Ax', 'Ay', 'By']
for name, f in zip(names, F):
    print(f'{name}: {f:6.2f} kN')`,
            output: `AB:   5.00 kN
AC:  -7.07 kN
BC:  -7.07 kN
Ax:   0.00 kN
Ay:   5.00 kN
By:   5.00 kN`,
            explain: [
              'Row by row, each line says “forces at this joint add to zero”. In the last row the load of −10 kN at C has been moved across the equals sign, which is why +10 appears on the right.',
              'AC and BC come out at −7.07 kN, negative so compression: the two sloping bars push up on C. AB is +5 kN, in tension: it stops the feet of the triangle spreading apart.',
              'The supports share the load equally, 5 kN each, as symmetry says they must. Checking a computed answer against a simple fact like this is an engineering habit.',
            ],
          },
          { t: 'p', text: 'Writing the matrix by hand is error-prone for a real truss, so let the computer build it. For a bar from joint i to joint j, the unit vector **u** from i to j gives the bar’s pull on joint i as F × **u** and on joint j as −F × **u**. A **Warren truss**, the zig-zag of equal triangles seen on many footbridges, has 5 joints, 7 bars and 3 support reactions: 10 equations for 10 unknowns.' },
          {
            t: 'code',
            title: 'Build and solve any small truss',
            code: `import numpy as np

h = np.sqrt(3)                     # height of a triangle with sides 2 m
joints = {'A': (0, 0), 'B': (2, 0), 'C': (4, 0), 'D': (1, h), 'E': (3, h)}
bars = ['AB', 'BC', 'AD', 'BD', 'BE', 'CE', 'DE']
supports = [('A', 0), ('A', 1), ('C', 1)]   # (joint, 0 = x or 1 = y)
loads = {'B': (0, -12.0)}                   # kN at joint B

names = list(joints)
row = {jn: 2 * k for k, jn in enumerate(names)}
n = len(bars) + len(supports)
M = np.zeros((2 * len(names), n))
rhs = np.zeros(2 * len(names))
for col, bar in enumerate(bars):
    i, j = bar[0], bar[1]
    u = np.subtract(joints[j], joints[i]) / np.hypot(
        *np.subtract(joints[j], joints[i]))
    M[row[i]:row[i] + 2, col] += u
    M[row[j]:row[j] + 2, col] -= u
for col, (jn, axis) in enumerate(supports, start=len(bars)):
    M[row[jn] + axis, col] = 1
for jn, (fx, fy) in loads.items():
    rhs[row[jn]], rhs[row[jn] + 1] = -fx, -fy

F = np.linalg.solve(M, rhs)
for bar, f in zip(bars, F):
    kind = 'tension' if f > 0 else 'compression'
    print(f'{bar}: {abs(f):5.2f} kN {kind}')
print(f'supports: Ax {F[7]:.2f}, Ay {F[8]:.2f}, Cy {F[9]:.2f} kN')`,
            output: `AB:  3.46 kN tension
BC:  3.46 kN tension
AD:  6.93 kN compression
BD:  6.93 kN tension
BE:  6.93 kN tension
CE:  6.93 kN compression
DE:  6.93 kN compression
supports: Ax 0.00, Ay 6.00, Cy 6.00 kN`,
            explain: [
              '`row` gives the first of the two equation rows for each joint. Each bar adds its unit vector to the rows of one end and subtracts it from the other.',
              'The bottom bars are in tension and the top bar DE is in compression, like a beam that bends: the bottom stretches and the top squeezes.',
              'The 12 kN load at the middle splits into 6 kN at each support, which you can confirm by taking moments about A.',
            ],
          },
          {
            t: 'code',
            title: 'How tall should the triangle be?',
            code: `import numpy as np
from bedrock import plot, show

def triangle(height, load=10.0):
    """Bar forces for the A-B-C triangle with C at (2, height)."""
    L = np.hypot(2, height)
    c, s = 2 / L, height / L          # direction cosines of AC
    M = np.array([[1, c, 0, 1, 0, 0], [0, s, 0, 0, 1, 0],
                  [-1, 0, -c, 0, 0, 0], [0, 0, s, 0, 0, 1],
                  [0, -c, c, 0, 0, 0], [0, -s, -s, 0, 0, 0]])
    return np.linalg.solve(M, [0, 0, 0, 0, 0, load])

hs = [0.25 * i for i in range(1, 17)]
push = [float(-triangle(h)[1]) for h in hs]
pull = [float(triangle(h)[0]) for h in hs]
for h in [0.5, 1.0, 2.0, 4.0]:
    F = triangle(h)
    print(f'height {h}: AC pushes {-F[1]:.2f} kN, AB pulls {F[0]:.2f} kN')
plot(hs, push, label='compression in AC')
plot(hs, pull, label='tension in AB')
show(title='Taller trusses carry less force', xlabel='height (m)',
     ylabel='force (kN)')`,
            output: `height 0.5: AC pushes 20.62 kN, AB pulls 20.00 kN
height 1.0: AC pushes 11.18 kN, AB pulls 10.00 kN
height 2.0: AC pushes 7.07 kN, AB pulls 5.00 kN
height 4.0: AC pushes 5.59 kN, AB pulls 2.50 kN`,
            explain: [
              'With a sloping bar at angle θ, the vertical part of its force must hold half the load, so the force is 5 ÷ sin θ, which is huge when the truss is flat. AB’s tension is 10 ÷ height.',
              'A taller truss uses longer bars, though, so engineers balance force against length and material. That is one reason many roofs are pitched between about 20° and 45°.',
            ],
          },
        ],
        exercises: [
          {
            task: 'In the Warren truss, move the 12 kN load from joint B to the top joint D, so `loads = {\'D\': (0, -12.0)}`. Print the support line in the same format as the example, `supports: Ax 0.00, Ay 9.00, Cy 3.00 kN`.',
            starter: `import numpy as np

h = np.sqrt(3)
joints = {'A': (0, 0), 'B': (2, 0), 'C': (4, 0), 'D': (1, h), 'E': (3, h)}
bars = ['AB', 'BC', 'AD', 'BD', 'BE', 'CE', 'DE']
supports = [('A', 0), ('A', 1), ('C', 1)]
loads = {'B': (0, -12.0)}

names = list(joints)
row = {jn: 2 * k for k, jn in enumerate(names)}
M = np.zeros((10, 10))
rhs = np.zeros(10)
for col, bar in enumerate(bars):
    i, j = bar[0], bar[1]
    d = np.subtract(joints[j], joints[i])
    u = d / np.hypot(*d)
    M[row[i]:row[i] + 2, col] += u
    M[row[j]:row[j] + 2, col] -= u
for col, (jn, axis) in enumerate(supports, start=7):
    M[row[jn] + axis, col] = 1
for jn, (fx, fy) in loads.items():
    rhs[row[jn]], rhs[row[jn] + 1] = -fx, -fy
F = np.linalg.solve(M, rhs)`,
            hint: 'Change the `loads` line, then print `F[7]`, `F[8]` and `F[9]` with `:.2f`. Taking moments about A, joint D is a quarter of the way along the 4 m span, so C should carry a quarter of the load.',
            solution: `import numpy as np

h = np.sqrt(3)
joints = {'A': (0, 0), 'B': (2, 0), 'C': (4, 0), 'D': (1, h), 'E': (3, h)}
bars = ['AB', 'BC', 'AD', 'BD', 'BE', 'CE', 'DE']
supports = [('A', 0), ('A', 1), ('C', 1)]
loads = {'D': (0, -12.0)}

names = list(joints)
row = {jn: 2 * k for k, jn in enumerate(names)}
M = np.zeros((10, 10))
rhs = np.zeros(10)
for col, bar in enumerate(bars):
    i, j = bar[0], bar[1]
    d = np.subtract(joints[j], joints[i])
    u = d / np.hypot(*d)
    M[row[i]:row[i] + 2, col] += u
    M[row[j]:row[j] + 2, col] -= u
for col, (jn, axis) in enumerate(supports, start=7):
    M[row[jn] + axis, col] = 1
for jn, (fx, fy) in loads.items():
    rhs[row[jn]], rhs[row[jn] + 1] = -fx, -fy
F = np.linalg.solve(M, rhs)
print(f'supports: Ax {F[7]:.2f}, Ay {F[8]:.2f}, Cy {F[9]:.2f} kN')`,
            output: `supports: Ax 0.00, Ay 9.00, Cy 3.00 kN`,
          },
          {
            task: 'Using the `triangle(height)` function, find the smallest height in the list 0.25, 0.5, …, 4.0 (as in the example) for which the compression in AC, `-triangle(h)[1]`, is at most 8 kN. Print it as `Smallest height: 1.50 m` (with your own number, to 2 decimal places).',
            starter: `import numpy as np

def triangle(height, load=10.0):
    L = np.hypot(2, height)
    c, s = 2 / L, height / L
    M = np.array([[1, c, 0, 1, 0, 0], [0, s, 0, 0, 1, 0],
                  [-1, 0, -c, 0, 0, 0], [0, 0, s, 0, 0, 1],
                  [0, -c, c, 0, 0, 0], [0, -s, -s, 0, 0, 0]])
    return np.linalg.solve(M, [0, 0, 0, 0, 0, load])

hs = [0.25 * i for i in range(1, 17)]
# loop over hs and stop at the first height that is good enough`,
            hint: '`for h in hs:` then `if -triangle(h)[1] <= 8:` print and `break`. The heights are in increasing order, so the first one that works is the smallest.',
            solution: `import numpy as np

def triangle(height, load=10.0):
    L = np.hypot(2, height)
    c, s = 2 / L, height / L
    M = np.array([[1, c, 0, 1, 0, 0], [0, s, 0, 0, 1, 0],
                  [-1, 0, -c, 0, 0, 0], [0, 0, s, 0, 0, 1],
                  [0, -c, c, 0, 0, 0], [0, -s, -s, 0, 0, 0]])
    return np.linalg.solve(M, [0, 0, 0, 0, 0, load])

hs = [0.25 * i for i in range(1, 17)]
for h in hs:
    if -triangle(h)[1] <= 8:
        print(f'Smallest height: {h:.2f} m')
        break`,
            output: `Smallest height: 1.75 m`,
          },
        ],
      },
      {
        id: 'smoothing-sensor-signals',
        title: 'Smoothing a noisy sensor',
        summary: 'Clean up noisy readings with a moving average and with exponential smoothing, and measure the trade-off between removing noise and lagging behind.',
        blocks: [
          { t: 'p', text: 'Every real sensor is noisy: a temperature probe, an accelerometer in a phone or a level gauge on a water tank gives readings that jitter around the true value. Engineers smooth the readings before using them, for example before feeding them to a controller like the one two lessons ago. To judge smoothing methods fairly we will make our own data, so that we know the truth: a temperature drifting as 20 + 3 sin(2πt ÷ 300) °C, read once a second for 300 seconds, plus random noise from a **normal distribution** with standard deviation 1 °C. Each method gets a score: the root-mean-square (RMS) error against the truth.' },
          {
            t: 'code',
            title: 'Make the data and score the raw readings',
            code: `import numpy as np
from bedrock import plot, scatter, show

rng = np.random.default_rng(1)
t = np.arange(300.0)                       # seconds
true = 20 + 3 * np.sin(2 * np.pi * t / 300)
raw = true + rng.normal(0, 1.0, t.size)    # noise, sd 1 C

def rms(err):
    return float(np.sqrt(np.mean(err**2)))

print(f'RMS error of raw readings: {rms(raw - true):.3f} C')
scatter(t, raw, label='sensor')
plot(t, true, label='true')
show(title='A noisy temperature sensor', xlabel='t (s)', ylabel='T (C)')`,
            output: `RMS error of raw readings: 0.927 C`,
            explain: [
              '`default_rng(1)` makes a seeded random generator, so everyone gets the same noise and the same numbers. `rng.normal(0, 1.0, t.size)` draws one number per reading from a bell-shaped normal distribution with mean 0 and standard deviation 1.',
              'RMS error is the square root of the mean squared error, which puts the error back into °C. The raw readings are off by 0.93 °C on average, close to the noise level of 1 we chose.',
            ],
          },
          { t: 'p', text: 'A **moving average** replaces each reading by the mean of the last w readings. If the noise in each reading is independent with standard deviation σ, the mean of w of them has standard deviation σ ÷ √w, so a window of 9 cuts the noise to a third. But the average of the last w seconds describes the signal as it was about (w − 1) ÷ 2 seconds ago, so it **lags** behind a changing signal. A wider window removes more noise and adds more lag: the best w balances the two.' },
          {
            t: 'code',
            title: 'Moving averages: noise against lag',
            code: `import numpy as np

rng = np.random.default_rng(1)
t = np.arange(300.0)
true = 20 + 3 * np.sin(2 * np.pi * t / 300)
raw = true + rng.normal(0, 1.0, t.size)

def rms(err):
    return float(np.sqrt(np.mean(err**2)))

c = np.cumsum(np.concatenate([[0.0], raw]))
for w in [3, 9, 25, 41]:
    avg = (c[w:] - c[:-w]) / w           # mean of raw[i:i+w]
    lag = (w - 1) // 2
    live = rms(avg - true[w - 1:])       # compared with the newest time
    centred = rms(avg - true[lag:lag + avg.size])
    print(f'w = {w:>2}: live {live:.3f} C, centred {centred:.3f} C')`,
            output: `w =  3: live 0.457 C, centred 0.454 C
w =  9: live 0.315 C, centred 0.252 C
w = 25: live 0.552 C, centred 0.165 C
w = 41: live 0.838 C, centred 0.152 C`,
            explain: [
              'Using `cumsum` (unit 8), the sum of any run of w readings is a difference of two running totals, so every average takes just one subtraction.',
              '“Live” compares each average with the true value at the newest reading, as a controller would have to. Of the windows tried, w = 9 does best (0.315 °C); wider windows lag too much.',
              '“Centred” compares it with the middle of the window instead, which is possible only after the fact, when the later readings are already recorded. With no lag, much wider windows win: w = 41 gives 0.152 °C.',
            ],
          },
          {
            t: 'code',
            title: 'Exponential smoothing: one number of memory',
            code: `import numpy as np
from bedrock import plot, show

rng = np.random.default_rng(1)
t = np.arange(300.0)
true = 20 + 3 * np.sin(2 * np.pi * t / 300)
raw = true + rng.normal(0, 1.0, t.size)

def smooth(xs, alpha):
    y, out = xs[0], []
    for x in xs:
        y = y + alpha * (x - y)     # move a fraction alpha towards x
        out.append(float(y))
    return np.array(out)

for alpha in [0.05, 0.2, 0.5]:
    err = smooth(raw, alpha) - true
    print(f'alpha = {alpha}: RMS {np.sqrt(np.mean(err**2)):.3f} C')
plot(t, raw, label='sensor')
plot(t, smooth(raw, 0.2), label='smoothed, alpha 0.2')
plot(t, true, label='true')
show(title='Exponential smoothing', xlabel='t (s)', ylabel='T (C)')`,
            output: `alpha = 0.05: RMS 0.715 C
alpha = 0.2: RMS 0.317 C
alpha = 0.5: RMS 0.486 C`,
            explain: [
              'Each new estimate moves a fraction α of the way towards the new reading. Unrolled, it is a weighted average of all past readings with weights shrinking by a factor 1 − α each step: an **exponential decay** of memory.',
              'It needs only the previous estimate, not a list of readings, which is why tiny devices use it. Small α smooths hard but lags; large α follows the noise. Here α = 0.2 scores 0.317 °C, about as good as the best live moving average.',
              'Step for step it is Euler’s method for the RC circuit: the smoothed value charges towards each reading with time constant about 1 ÷ α seconds.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Try every α in 0.05, 0.10, …, 0.95 (use `[0.05 * i for i in range(1, 20)]`) and print the one with the smallest RMS error, to 2 decimal places, in the form `Best alpha: 0.50, RMS 0.400 C` (with your own numbers).',
            starter: `import numpy as np

rng = np.random.default_rng(1)
t = np.arange(300.0)
true = 20 + 3 * np.sin(2 * np.pi * t / 300)
raw = true + rng.normal(0, 1.0, t.size)

def smooth(xs, alpha):
    y, out = xs[0], []
    for x in xs:
        y = y + alpha * (x - y)
        out.append(float(y))
    return np.array(out)

def rms(err):
    return float(np.sqrt(np.mean(err**2)))

alphas = [0.05 * i for i in range(1, 20)]
# keep track of the best alpha and its error`,
            hint: 'Start with `best = None` and `best_err = 1e9`; inside a loop over `alphas`, compute `e = rms(smooth(raw, a) - true)` and keep it if it is smaller.',
            solution: `import numpy as np

rng = np.random.default_rng(1)
t = np.arange(300.0)
true = 20 + 3 * np.sin(2 * np.pi * t / 300)
raw = true + rng.normal(0, 1.0, t.size)

def smooth(xs, alpha):
    y, out = xs[0], []
    for x in xs:
        y = y + alpha * (x - y)
        out.append(float(y))
    return np.array(out)

def rms(err):
    return float(np.sqrt(np.mean(err**2)))

alphas = [0.05 * i for i in range(1, 20)]
best, best_err = None, 1e9
for a in alphas:
    e = rms(smooth(raw, a) - true)
    if e < best_err:
        best, best_err = a, e
print(f'Best alpha: {best:.2f}, RMS {best_err:.3f} C')`,
            output: `Best alpha: 0.20, RMS 0.317 C`,
          },
          {
            task: 'Check the √w rule. Make 16 000 readings of a constant 20 °C with noise of standard deviation 1 using `np.random.default_rng(2)`, group them into 1000 blocks of 16 with `raw.reshape(1000, 16)`, and average each block. Print the standard deviation of the raw readings and of the 1000 averages, to 3 decimal places, in the form `raw sd: 0.500` and `averages sd: 0.100` (with your own numbers).',
            starter: `import numpy as np

rng = np.random.default_rng(2)
raw = 20 + rng.normal(0, 1.0, 16000)
blocks = raw.reshape(1000, 16)
# average each row with blocks.mean(axis=1)`,
            hint: '`blocks.mean(axis=1)` gives one mean per row. Use `.std()` for a standard deviation and wrap it in `float()` or format it with `:.3f`. Theory says the averages should have sd close to 1 ÷ √16 = 0.25.',
            solution: `import numpy as np

rng = np.random.default_rng(2)
raw = 20 + rng.normal(0, 1.0, 16000)
blocks = raw.reshape(1000, 16)
means = blocks.mean(axis=1)
print(f'raw sd: {raw.std():.3f}')
print(f'averages sd: {means.std():.3f}')`,
            output: `raw sd: 1.000
averages sd: 0.249`,
          },
        ],
      },
    ],
  },
  {
    id: 'economics-models',
    title: 'Economics models',
    level: 'modelling',
    summary: 'Economics as the study of turning limited resources into useful things, all in physical units: production from labour and machines, sharing a scarce resource, growth with machines that wear out, sectors that feed each other, and a fishery that must last.',
    lessons: [
      {
        id: 'production-functions',
        title: 'Production functions: output from labour and machines',
        summary: 'Model a bakery’s daily output from labour hours and oven hours, measure the marginal product with a partial derivative, test returns to scale, and fit the model to data.',
        blocks: [
          { t: 'p', text: 'Economics is about turning limited resources into things people need. A **production function** says how much output a set of inputs can make. Take a bakery that uses L labour hours and K oven hours each day. A shape economists use a lot is the **Cobb–Douglas** function Y = A × L^α × K^β. Here we take A = 5, α = 0.6 and β = 0.4, with Y in loaves per day. It captures three common-sense facts. With no labour or no ovens there is no bread. More of either input helps. And piling on more of one input while the other stays fixed helps less and less. Working with it is mostly the **laws of indices**.' },
          {
            t: 'code',
            title: 'The bakery’s production function',
            code: `def output(L, K, A=5.0, alpha=0.6, beta=0.4):
    """Loaves per day from L labour hours and K oven hours."""
    return A * L**alpha * K**beta

for L, K in [(20, 20), (40, 20), (20, 40), (40, 40)]:
    print(f'L = {L:>2} h, K = {K:>2} h: {output(L, K):6.1f} loaves')

# marginal product of labour at L = 40, K = 20
h = 0.001
numeric = (output(40 + h, 20) - output(40 - h, 20)) / (2 * h)
formula = 0.6 * output(40, 20) / 40
print(f'extra loaves per extra labour hour: {numeric:.4f} '
      f'(formula {formula:.4f})')`,
            output: `L = 20 h, K = 20 h:  100.0 loaves
L = 40 h, K = 20 h:  151.6 loaves
L = 20 h, K = 40 h:  132.0 loaves
L = 40 h, K = 40 h:  200.0 loaves
extra loaves per extra labour hour: 2.2736 (formula 2.2736)`,
            explain: [
              'Doubling labour alone, from (20, 20) to (40, 20), raises output from 100 to 151.6 loaves, not to 200. Doubling both inputs gives exactly 200.',
              'The **marginal product of labour** is the **partial derivative** ∂Y/∂L: the extra output from one more labour hour with the oven hours held fixed. The **central difference** (Y(L + h) − Y(L − h)) ÷ 2h, the gradient of a tiny chord either side of the point, estimates it numerically (see **differentiation**).',
              'For Cobb–Douglas the power rule gives ∂Y/∂L = αA L^(α−1) K^β = α × Y ÷ L, so at (40, 20) each extra labour hour adds about 2.27 loaves.',
            ],
          },
          { t: 'p', text: 'Why does the marginal product fall? With the oven hours fixed, each extra baker shares the same ovens, so the hundredth labour hour adds less than the tenth. This is **diminishing marginal product**, and for Cobb–Douglas it follows from α < 1: the power L^α has a decreasing gradient. The chart shows output against labour for three amounts of oven time.' },
          {
            t: 'code',
            title: 'Diminishing returns to labour',
            code: `from bedrock import plot, show

def output(L, K, A=5.0, alpha=0.6, beta=0.4):
    return A * L**alpha * K**beta

Ls = list(range(0, 101, 2))
for K in [10, 20, 40]:
    plot(Ls, [output(L, K) for L in Ls], label=f'K = {K} oven hours')
show(title='Bakery output', xlabel='labour hours L', ylabel='loaves')

for L in [10, 20, 40, 80]:
    mp = 0.6 * output(L, 20) / L
    print(f'L = {L:>2}: output {output(L, 20):5.1f}, '
          f'marginal product {mp:.2f} loaves per hour')`,
            output: `L = 10: output  66.0, marginal product 3.96 loaves per hour
L = 20: output 100.0, marginal product 3.00 loaves per hour
L = 40: output 151.6, marginal product 2.27 loaves per hour
L = 80: output 229.7, marginal product 1.72 loaves per hour`,
            explain: [
              'Each curve rises steeply at first and then flattens: its gradient is the marginal product, and it keeps shrinking.',
              'As L doubles from 10 to 20 to 40 to 80 hours, the marginal product falls from 3.96 to 1.72 loaves per hour. More oven time lifts the whole curve: the ovens make labour more productive.',
            ],
          },
          { t: 'p', text: 'What if the bakery doubles *everything*? Then Y(2L, 2K) = A(2L)^α(2K)^β = 2^(α+β) × Y. When α + β = 1, output exactly doubles: **constant returns to scale**. If α + β < 1, doubling the inputs less than doubles the output (decreasing returns); if α + β > 1 it more than doubles (increasing returns).' },
          {
            t: 'code',
            title: 'Returns to scale, and fitting the exponents to data',
            code: `import numpy as np

for a, b in [(0.6, 0.4), (0.5, 0.3), (0.7, 0.5)]:
    Y1 = 5 * 20**a * 20**b
    Y2 = 5 * 40**a * 40**b
    print(f'alpha + beta = {a + b:.1f}: doubling inputs '
          f'multiplies output by {Y2 / Y1:.3f}')

# twelve bakeries: labour hours, oven hours, loaves
L = np.array([16, 27, 66, 51, 17, 40, 44, 21, 61, 18, 37, 46.0])
K = np.array([20, 26, 31, 38, 15, 28, 29, 15, 5, 39, 15, 16.0])
Y = np.array([87, 137, 269, 224, 80, 182, 178, 90, 117, 126, 130, 156.0])
X = np.column_stack([np.ones(L.size), np.log(L), np.log(K)])
coef = np.linalg.lstsq(X, np.log(Y), rcond=None)[0]
print(f'fitted: A = {np.exp(coef[0]):.2f}, alpha = {coef[1]:.2f}, '
      f'beta = {coef[2]:.2f}')`,
            output: `alpha + beta = 1.0: doubling inputs multiplies output by 2.000
alpha + beta = 0.8: doubling inputs multiplies output by 1.741
alpha + beta = 1.2: doubling inputs multiplies output by 2.297
fitted: A = 4.50, alpha = 0.63, beta = 0.40`,
            explain: [
              'The three multipliers are 2^1.0 = 2, 2^0.8 ≈ 1.741 and 2^1.2 ≈ 2.297.',
              'Taking logs turns the model into ln Y = ln A + α ln L + β ln K, which is **linear** in the unknowns ln A, α and β. So **least squares** fits it, just like a straight line in unit 12, only with two inputs.',
              'Each column of `X` is one ingredient of the model: a column of ones for the constant ln A, then ln L, then ln K. `np.linalg.lstsq(X, np.log(Y), rcond=None)[0]` returns the three coefficients that make the sum of squared residuals smallest.',
              'The twelve bakeries were made from A = 5, α = 0.6, β = 0.4 with a little random scatter. The fit recovers A ≈ 4.5, α ≈ 0.63 and β ≈ 0.40: close, and it would get closer with more bakeries.',
            ],
          },
        ],
        exercises: [
          {
            task: 'With K = 20 oven hours, how many labour hours make 200 loaves? Rearrange 200 = 5 × L^0.6 × 20^0.4 for L and print it to 1 decimal place in the form `L = 50.0 hours` (with your own number).',
            starter: `K = 20
target = 200
# L**0.6 = target / (5 * K**0.4), so raise both sides to the power 1/0.6`,
            hint: 'Work out `rhs = target / (5 * K**0.4)` first, then `L = rhs ** (1 / 0.6)`.',
            solution: `K = 20
target = 200
rhs = target / (5 * K**0.4)
L = rhs ** (1 / 0.6)
print(f'L = {L:.1f} hours')`,
            output: `L = 63.5 hours`,
          },
          {
            task: 'Estimate the **marginal product of oven hours**, ∂Y/∂K, at L = 40 and K = 20, using a central difference with h = 0.001. Print it and the formula β × Y ÷ K, each to 4 decimal places, as `numeric: 3.0314` and `formula: 3.0314`.',
            starter: `def output(L, K, A=5.0, alpha=0.6, beta=0.4):
    return A * L**alpha * K**beta

h = 0.001
# change K up and down by h, keeping L = 40`,
            hint: '`(output(40, 20 + h) - output(40, 20 - h)) / (2 * h)` is the central difference in K.',
            solution: `def output(L, K, A=5.0, alpha=0.6, beta=0.4):
    return A * L**alpha * K**beta

h = 0.001
numeric = (output(40, 20 + h) - output(40, 20 - h)) / (2 * h)
formula = 0.4 * output(40, 20) / 20
print(f'numeric: {numeric:.4f}')
print(f'formula: {formula:.4f}')`,
            output: `numeric: 3.0314
formula: 3.0314`,
          },
        ],
      },
      {
        id: 'sharing-a-fixed-resource',
        title: 'Sharing a fixed resource for the most output',
        summary: 'Split a limited supply of water, then of energy, to make as much as possible: first by grid search, then exactly with Lagrange’s method and the equal-marginal rule.',
        blocks: [
          { t: 'p', text: 'Scarcity is the heart of economics: there is a fixed amount of something, and we must decide how to share it. A farm has 52 megalitres (ML) of irrigation water for the season and two fields. Field 1 has better soil and yields 12√w tonnes of grain from w ML of water; field 2 yields 8√w. The square roots build in diminishing returns: the first megalitre does far more good than the fiftieth. How should the water be split? The simplest honest method is to try every split.' },
          {
            t: 'code',
            title: 'Grid search over the split',
            code: `import math
from bedrock import plot, show

W = 52                                  # ML of water in total

def grain(w1):
    return 12 * math.sqrt(w1) + 8 * math.sqrt(W - w1)

splits = list(range(0, W + 1))
totals = [grain(w) for w in splits]
best = max(splits, key=grain)
print(f'best: {best} ML to field 1, {W - best} ML to field 2, '
      f'{grain(best):.2f} tonnes')
print(f'equal split: {grain(W / 2):.2f} tonnes')
plot(splits, totals, label='total grain')
show(title='Sharing 52 ML of water', xlabel='ML to field 1',
     ylabel='tonnes of grain')`,
            output: `best: 36 ML to field 1, 16 ML to field 2, 104.00 tonnes
equal split: 101.98 tonnes`,
            explain: [
              'Once w₁ is chosen, field 2 gets the rest, W − w₁. So there is only one number to search over, and every whole megalitre is tried.',
              'The best split is 36 ML and 16 ML, giving 104 tonnes. An equal split gives 101.98 tonnes. Close, but the chart shows the curve is flat near its top, so small mistakes matter little while large ones matter a lot.',
            ],
          },
          { t: 'p', text: 'Why exactly 36 and 16? At the best split, moving one megalitre from one field to the other cannot help, so the two fields must gain equally from a last megalitre: their **marginal products** are equal. That is the **equal-marginal rule**, and it is what **Lagrange’s method** says (see **constrained optimisation** in the Learn tab). We maximise Y = 12√w₁ + 8√w₂ subject to w₁ + w₂ = 52 by asking that each partial derivative equals the same multiplier λ: 6 ÷ √w₁ = λ and 4 ÷ √w₂ = λ. So w₁ = 36 ÷ λ² and w₂ = 16 ÷ λ². Adding them gives 52 ÷ λ² = 52, so λ = 1, and the split is 36 and 16. The multiplier has a meaning: λ is the extra output one more megalitre of water would give.' },
          {
            t: 'code',
            title: 'Lagrange for any number of fields',
            code: `import math

def best_split(a, W):
    """Maximise the sum of a_i*sqrt(w_i) with the w_i adding up to W."""
    total = sum(x**2 for x in a)
    w = [W * x**2 / total for x in a]       # w_i is proportional to a_i^2
    Y = sum(x * math.sqrt(wi) for x, wi in zip(a, w))
    lam = a[0] / (2 * math.sqrt(w[0]))       # marginal product, field 1
    return w, Y, lam

w, Y, lam = best_split([12, 8], 52)
print(f'split {w[0]:.1f} and {w[1]:.1f} ML, {Y:.2f} tonnes, '
      f'lambda = {lam:.4f}')
w2, Y2, lam2 = best_split([12, 8], 53)
print(f'with 53 ML: {Y2:.4f} tonnes, a gain of {Y2 - Y:.4f}')`,
            output: `split 36.0 and 16.0 ML, 104.00 tonnes, lambda = 1.0000
with 53 ML: 104.9952 tonnes, a gain of 0.9952`,
            explain: [
              'From a_i ÷ (2√w_i) = λ, each w_i equals a_i² ÷ (4λ²), so the water is shared in proportion to a_i². Field 1 gets 144 ÷ (144 + 64) of it.',
              'One more megalitre adds 0.9952 tonnes, very close to λ = 1. Planners use λ to judge whether getting more of a resource is worth the effort.',
            ],
          },
          { t: 'p', text: 'The same method handles two different inputs. Suppose the bakery from the last lesson runs on its own solar panels and batteries, with 400 kWh of electricity a day. Each labour hour uses 2 kWh (lights, mixers) and each oven hour uses 12 kWh. Maximising Y = 5L^0.6K^0.4 subject to 2L + 12K = 400 with Lagrange gives a tidy answer: because the exponents add up to 1, the share of the energy given to each input equals its exponent. So 60% (240 kWh) goes to labour, giving L = 120, and 40% (160 kWh) to the ovens, giving K ≈ 13.3.' },
          {
            t: 'code',
            title: 'The bakery’s energy limit',
            code: `def output(L, K):
    return 5 * L**0.6 * K**0.4

E = 400.0                             # kWh per day
best_L, best_Y = 0.0, 0.0
for i in range(1, 2000):
    L = i * 0.1                       # labour hours, in steps of 0.1
    K = (E - 2 * L) / 12              # oven hours the rest allows
    if K > 0 and output(L, K) > best_Y:
        best_L, best_Y = L, output(L, K)
print(f'grid search: L = {best_L:.1f}, K = {(E - 2 * best_L) / 12:.2f}, '
      f'Y = {best_Y:.2f}')

L, K = 0.6 * E / 2, 0.4 * E / 12      # Lagrange: shares = exponents
print(f'Lagrange:    L = {L:.1f}, K = {K:.2f}, Y = {output(L, K):.2f}')
L2, K2 = 0.6 * 401 / 2, 0.4 * 401 / 12
print(f'one more kWh adds {output(L2, K2) - output(L, K):.4f} loaves')`,
            output: `grid search: L = 120.0, K = 13.33, Y = 249.15
Lagrange:    L = 120.0, K = 13.33, Y = 249.15
one more kWh adds 0.6229 loaves`,
            explain: [
              'The grid search walks along the constraint line: each choice of L fixes K, so again there is only one number to search.',
              'With constant returns to scale, λ equals Y ÷ E: here 249.15 ÷ 400 ≈ 0.623 loaves per extra kWh, matching the re-solved gain.',
            ],
          },
        ],
        exercises: [
          {
            task: 'A third field yields 6√w. Share 61 ML between the three fields using the rule w_i = W × a_i² ÷ (sum of the a_i²), with a = 12, 8 and 6. Print the split and total output in the form `split: 20.0, 20.0, 21.0 ML` and `output: 100.0 tonnes`, to 1 decimal place (with your own numbers).',
            starter: `import math

a = [12, 8, 6]
W = 61
total = sum(x**2 for x in a)
# work out each w_i, then the output`,
            hint: '`w = [W * x**2 / total for x in a]` gives the split. The output is the sum of `x * math.sqrt(wi)` over the fields.',
            solution: `import math

a = [12, 8, 6]
W = 61
total = sum(x**2 for x in a)
w = [W * x**2 / total for x in a]
Y = sum(x * math.sqrt(wi) for x, wi in zip(a, w))
print(f'split: {w[0]:.1f}, {w[1]:.1f}, {w[2]:.1f} ML')
print(f'output: {Y:.1f} tonnes')`,
            output: `split: 36.0, 16.0, 9.0 ML
output: 122.0 tonnes`,
          },
          {
            task: 'A different bakery has Y = 5L^0.7K^0.3 and the same 400 kWh limit (2 kWh per labour hour, 12 kWh per oven hour). Using “energy share = exponent”, print the best inputs to 1 decimal place as `L = 100.0, K = 20.0` (with your own numbers).',
            starter: `E = 400.0
# 70% of E goes to labour at 2 kWh per hour,
# 30% of E goes to ovens at 12 kWh per hour`,
            hint: '`L = 0.7 * E / 2` and `K = 0.3 * E / 12`.',
            solution: `E = 400.0
L = 0.7 * E / 2
K = 0.3 * E / 12
print(f'L = {L:.1f}, K = {K:.1f}')`,
            output: `L = 140.0, K = 10.0`,
          },
        ],
      },
      {
        id: 'growth-with-machines',
        title: 'Growth with machines and wear-out',
        summary: 'Step a growth model in which output builds machines and machines wear out, find its steady state, and choose the share of output for building machines that leaves the most for everyday use.',
        blocks: [
          { t: 'p', text: 'Over decades an economy grows largely by building machines: tools, tractors, trains, power stations. This is the **Solow–Swan growth model**, written per worker. Let k be the number of machines per worker, measured in standard machines. Output per worker is y = k^α with α = 0.3, a Cobb–Douglas function with diminishing returns. Each year a share s = 0.2 of output is used to build new machines, and the rest is used for everyday needs. A fraction δ = 0.05 of the machines wear out each year, and the workforce grows by n = 1% a year, which spreads the machines more thinly. Together that gives a **difference equation**, stepped one year at a time: k_next = ((1 − δ)k + s × y) ÷ (1 + n).' },
          {
            t: 'code',
            title: 'A hundred years of growth',
            code: `s, delta, n, alpha = 0.2, 0.05, 0.01, 0.3
k = 1.0                                 # machines per worker
for year in range(101):
    y = k**alpha                        # output per worker
    if year % 20 == 0:
        print(f'year {year:>3}: k = {k:.3f}, y = {y:.3f}')
    k = ((1 - delta) * k + s * y) / (1 + n)

k_star = (s / (delta + n)) ** (1 / (1 - alpha))
print(f'steady state: k* = {k_star:.3f}, y* = {k_star**alpha:.3f}')`,
            output: `year   0: k = 1.000, y = 1.000
year  20: k = 3.343, y = 1.436
year  40: k = 4.582, y = 1.579
year  60: k = 5.148, y = 1.635
year  80: k = 5.396, y = 1.658
year 100: k = 5.504, y = 1.668
steady state: k* = 5.584, y* = 1.675`,
            explain: [
              'Each year’s update keeps the machines that did not wear out, (1 − δ)k, adds the new ones, s × y, and divides by 1 + n to share them among the larger workforce.',
              'Growth is fast at first and then slows: in the first 20 years output per worker rises 44%, but in the last 20 it rises less than 1%.',
              'At the **steady state** the machines built each year just replace those worn out and equip the new workers: s × k^α = (δ + n) × k. Solving with indices gives k* = (s ÷ (δ + n))^(1 ÷ (1 − α)) ≈ 5.584.',
            ],
          },
          { t: 'p', text: 'Why does growth stop? Machines built each year are s × k^α, which grows ever more slowly as k rises (diminishing returns), while machines lost each year are (δ + n) × k, which grows in proportion. Where the two curves cross is the steady state. Below it more machines are built than lost, so k rises; above it, k falls. Either way k heads to k*, so the steady state is **stable**. How fast? Differentiating the update at k* gives a factor of (1 − δ + α(δ + n)) ÷ (1 + n) ≈ 0.958, so the gap to k* shrinks by about 4.2% a year. For any repeated rule k → g(k), the gap to a fixed point is multiplied each step by roughly the **derivative** g′ there, so a size below 1 means the gap shrinks.' },
          {
            t: 'code',
            title: 'Two starting points, one destination',
            code: `from bedrock import plot, show

s, delta, n, alpha = 0.2, 0.05, 0.01, 0.3
years = list(range(151))
for k0 in [1.0, 10.0]:
    k, path = k0, []
    for year in years:
        path.append(k)
        k = ((1 - delta) * k + s * k**alpha) / (1 + n)
    plot(years, path, label=f'start k = {k0}')
    print(f'start {k0:>4}: after 150 years k = {path[-1]:.3f}')
show(title='Machines per worker', xlabel='year', ylabel='k')

ks = [0.1 * i for i in range(1, 101)]
plot(ks, [s * k**alpha for k in ks], label='built: s k^alpha')
plot(ks, [(delta + n) * k for k in ks], label='lost: (delta + n) k')
show(title='Where building meets wear-out', xlabel='k',
     ylabel='machines per worker per year')`,
            output: `start  1.0: after 150 years k = 5.575
start 10.0: after 150 years k = 5.591`,
            explain: [
              'A poorly equipped economy (k = 1) grows towards k* and a richly equipped one (k = 10) shrinks towards it. After 150 years both are within 0.01 of k* = 5.584, one from below and one from above.',
              'The second chart is the reason: the curve of machines built crosses the straight line of machines lost exactly once (apart from k = 0).',
            ],
          },
          { t: 'p', text: 'Building more machines raises output, but every unit of output turned into a machine is a unit not used today. Output left for everyday use per worker is c = (1 − s) × y. Which s makes c largest in the long run? Too little and output stays low; too much and almost nothing is left over. Grid search finds the answer, and it is the economists’ **golden rule**: s = α.' },
          {
            t: 'code',
            title: 'The golden-rule share',
            code: `delta, n, alpha = 0.05, 0.01, 0.3

def everyday_use(s):
    k_star = (s / (delta + n)) ** (1 / (1 - alpha))
    return (1 - s) * k_star**alpha

shares = [i / 100 for i in range(1, 100)]
best = max(shares, key=everyday_use)
for s in [0.1, 0.2, best, 0.5]:
    print(f's = {s:.2f}: everyday use per worker {everyday_use(s):.3f}')`,
            output: `s = 0.10: everyday use per worker 1.120
s = 0.20: everyday use per worker 1.340
s = 0.30: everyday use per worker 1.395
s = 0.50: everyday use per worker 1.241`,
            explain: [
              'The best share is 0.30, exactly α. Calculus confirms it: differentiating (1 − s) × (s ÷ (δ + n))^(α ÷ (1 − α)) and setting the derivative to zero gives s = α.',
              'Our economy, building with s = 0.2, leaves 1.340 per worker for everyday use; at the golden rule it would be 1.395.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Another economy has s = 0.25, δ = 0.04 and n = 0.02, with α = 0.3. Print its steady state to 3 decimal places in the form `k* = 1.000, y* = 1.000` (with your own numbers).',
            starter: `s, delta, n, alpha = 0.25, 0.04, 0.02, 0.3
# k* = (s / (delta + n)) ** (1 / (1 - alpha)), y* = k* ** alpha`,
            hint: 'Copy the formula into a variable `k_star`, then print `k_star` and `k_star ** alpha`.',
            solution: `s, delta, n, alpha = 0.25, 0.04, 0.02, 0.3
k_star = (s / (delta + n)) ** (1 / (1 - alpha))
print(f'k* = {k_star:.3f}, y* = {k_star**alpha:.3f}')`,
            output: `k* = 7.681, y* = 1.843`,
          },
          {
            task: 'Starting from k = 10 with the lesson’s values (s = 0.2, δ = 0.05, n = 0.01, α = 0.3), count how many yearly steps it takes for the gap |k − k*| to fall to half its starting size or less. Print it as `Gap halves after 10 years` (with your own number). The derivative estimate was about 16 years.',
            starter: `s, delta, n, alpha = 0.2, 0.05, 0.01, 0.3
k_star = (s / (delta + n)) ** (1 / (1 - alpha))
k = 10.0
gap0 = abs(k - k_star)
years = 0
# step while the gap is bigger than gap0 / 2`,
            hint: '`while abs(k - k_star) > gap0 / 2:` then update k with the growth rule and add 1 to `years`.',
            solution: `s, delta, n, alpha = 0.2, 0.05, 0.01, 0.3
k_star = (s / (delta + n)) ** (1 / (1 - alpha))
k = 10.0
gap0 = abs(k - k_star)
years = 0
while abs(k - k_star) > gap0 / 2:
    k = ((1 - delta) * k + s * k**alpha) / (1 + n)
    years += 1
print(f'Gap halves after {years} years')`,
            output: `Gap halves after 16 years`,
          },
        ],
      },
      {
        id: 'input-output-model',
        title: 'Sectors that feed each other: the Leontief model',
        summary: 'Model farming, energy and transport in physical units, find how much each must produce with one linear solve, and see why the answer is a geometric series of matrices.',
        blocks: [
          { t: 'p', text: 'No part of an economy works alone. Farms need energy for tractors and transport to move crops; power stations need transport for fuel; lorries and trains need energy. So to deliver a final amount of food, energy and transport to households, schools and hospitals, each sector must produce extra for the others. Wassily Leontief turned this into linear algebra. We measure everything in physical units: farming in kilotonnes (kt) of food, energy in gigawatt-hours (GWh) and transport in million tonne-kilometres (Mt km).' },
          { t: 'p', text: 'Column j of the **input–output matrix** A lists what one unit of sector j’s output uses up. For example, each kt of food uses 0.1 kt of food (seed and feed), 0.3 GWh of energy and 0.2 Mt km of transport. If x is the vector of total outputs and d the **final demand** (what is used outside the three sectors), every unit made must be used somewhere: x = Ax + d. Rearranged, (I − A)x = d, a system of **simultaneous equations** (see **matrices as transformations** in the Learn tab).' },
          {
            t: 'code',
            title: 'How much must each sector make?',
            code: `import numpy as np

names = ['farming (kt)', 'energy (GWh)', 'transport (Mt km)']
#              farming energy transport   <- one unit of each uses
A = np.array([[0.10,   0.05,  0.00],    # food
              [0.30,   0.10,  0.40],    # energy
              [0.20,   0.10,  0.05]])   # transport
d = np.array([100.0, 200.0, 50.0])      # final demand

x = np.linalg.solve(np.eye(3) - A, d)
used = A @ x                            # used by the sectors themselves
for name, xi, ui, di in zip(names, x, used, d):
    print(f'{name:<18} make {xi:6.1f} = {ui:5.1f} for sectors '
          f'+ {di:5.1f} final')`,
            output: `farming (kt)       make  128.6 =  28.6 for sectors + 100.0 final
energy (GWh)       make  315.3 = 115.3 for sectors + 200.0 final
transport (Mt km)  make  112.9 =  62.9 for sectors +  50.0 final`,
            explain: [
              'Row i of A x adds up how much of good i all three sectors use: this is matrix–vector multiplication doing the bookkeeping.',
              'To deliver 200 GWh of energy for final use, the energy sector must make 315.3 GWh, because 115.3 GWh go into growing food, moving goods and running the energy sector itself.',
              'Every line balances: make = used by sectors + final demand, which is x = Ax + d checked row by row.',
            ],
          },
          { t: 'p', text: 'The matrix (I − A)⁻¹, the **Leontief inverse**, answers “what if” questions at once. Its column j is the extra output every sector must make so that one more unit of j reaches final use, counting every indirect chain: the energy to move the food, the transport for the fuel for that energy, and so on.' },
          {
            t: 'code',
            title: 'The Leontief inverse',
            code: `import numpy as np

A = np.array([[0.10, 0.05, 0.00],
              [0.30, 0.10, 0.40],
              [0.20, 0.10, 0.05]])
Linv = np.linalg.inv(np.eye(3) - A)
print('per extra unit of final:  food  energy  transport')
for name, row in zip(['food', 'energy', 'transport'], Linv):
    print(f'{name:>10} must rise by ' + '  '.join(f'{v:.3f}' for v in row))

extra = Linv @ np.array([10.0, 0.0, 0.0])    # 10 kt more food
print('10 kt more food needs: ' +
      ', '.join(f'{v:.2f}' for v in extra))`,
            output: `per extra unit of final:  food  energy  transport
      food must rise by 1.139  0.066  0.028
    energy must rise by 0.510  1.195  0.503
 transport must rise by 0.294  0.140  1.111
10 kt more food needs: 11.39, 5.10, 2.94`,
            explain: [
              'Column 1 says each extra kt of food for final use needs 1.139 kt of farming, 0.510 GWh of energy and 0.294 Mt km of transport in total.',
              'The diagonal entries are all above 1, since each sector also feeds itself and the others that feed it.',
            ],
          },
          { t: 'p', text: 'Why must (I − A) have an inverse, and why are all the entries positive? Think in rounds. First the sectors make d. Making d uses up Ad, which must also be made, and making that uses A²d, and so on. So x = d + Ad + A²d + … , a **geometric series** of matrices, like 1 + a + a² + … = 1 ÷ (1 − a) for numbers. It converges when the largest **eigenvalue** of A has size below 1. Each round is then smaller than the last, and every term is positive.' },
          {
            t: 'code',
            title: 'Production in rounds',
            code: `import numpy as np

A = np.array([[0.10, 0.05, 0.00],
              [0.30, 0.10, 0.40],
              [0.20, 0.10, 0.05]])
d = np.array([100.0, 200.0, 50.0])
exact = np.linalg.solve(np.eye(3) - A, d)

lam = np.abs(np.linalg.eigvals(A)).max()
print(f'largest eigenvalue size: {lam:.3f}')
x = d.copy()
for r in range(1, 11):
    x = d + A @ x                # one more round of inputs
    err = np.abs(x - exact).max()
    if r in [1, 2, 3, 5, 10]:
        print(f'round {r:>2}: energy {x[1]:7.2f} GWh, error {err:.4f}')`,
            output: `largest eigenvalue size: 0.348
round  1: energy  270.00 GWh, error 45.2744
round  2: energy  300.00 GWh, error 15.2744
round  3: energy  309.90 GWh, error 5.3744
round  5: energy  314.62 GWh, error 0.6510
round 10: energy  315.27 GWh, error 0.0033`,
            explain: [
              '`x = d + A @ x` adds one more round each time. After r rounds, x holds d + Ad + … + A^r d.',
              'The error shrinks by about a factor of 0.35 per round, the size of the largest eigenvalue, as for power iteration in unit 14.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Final demand for transport rises from 50 to 80 Mt km, with food and energy unchanged. Solve again and print the three outputs to 1 decimal place in the form `outputs: 100.0, 200.0, 50.0` (with your own numbers).',
            starter: `import numpy as np

A = np.array([[0.10, 0.05, 0.00],
              [0.30, 0.10, 0.40],
              [0.20, 0.10, 0.05]])
d = np.array([100.0, 200.0, 50.0])
# change d, then solve (I - A) x = d`,
            hint: 'Set `d[2] = 80.0` (or write a new array), then `x = np.linalg.solve(np.eye(3) - A, d)`.',
            solution: `import numpy as np

A = np.array([[0.10, 0.05, 0.00],
              [0.30, 0.10, 0.40],
              [0.20, 0.10, 0.05]])
d = np.array([100.0, 200.0, 80.0])
x = np.linalg.solve(np.eye(3) - A, d)
print(f'outputs: {x[0]:.1f}, {x[1]:.1f}, {x[2]:.1f}')`,
            output: `outputs: 129.5, 330.4, 146.2`,
          },
          {
            task: 'Better power stations halve the energy the energy sector uses on itself: change `A[1, 1]` from 0.10 to 0.05. With the original final demand (100, 200, 50), print the energy output needed, to 1 decimal place, in the form `energy: 300.0 GWh` (with your own number).',
            starter: `import numpy as np

A = np.array([[0.10, 0.05, 0.00],
              [0.30, 0.10, 0.40],
              [0.20, 0.10, 0.05]])
d = np.array([100.0, 200.0, 50.0])
# change A[1, 1], then solve`,
            hint: '`A[1, 1] = 0.05` changes row 2, column 2. The energy output is `x[1]`.',
            solution: `import numpy as np

A = np.array([[0.10, 0.05, 0.00],
              [0.30, 0.10, 0.40],
              [0.20, 0.10, 0.05]])
d = np.array([100.0, 200.0, 50.0])
A[1, 1] = 0.05
x = np.linalg.solve(np.eye(3) - A, d)
print(f'energy: {x[1]:.1f} GWh')`,
            output: `energy: 297.5 GWh`,
          },
        ],
      },
      {
        id: 'fish-stock-sustainable-catch',
        title: 'A fish stock and a sustainable catch',
        summary: 'Model a fish population with logistic growth, find the largest catch it can sustain, and see why a fixed quota can collapse a stock while a fixed fishing fraction cannot.',
        blocks: [
          { t: 'p', text: 'Fish, forests and groundwater are **renewable resources**: they regrow, but only so fast. A fish stock of N thousand tonnes grows by **logistic growth**, dN/dt = rN(1 − N ÷ K). When N is small this is nearly exponential growth at rate r. As N approaches the **carrying capacity** K, food and space run short and growth stops. We take r = 0.4 per year and K = 100 thousand tonnes. The logistic equation has an exact solution, N = K ÷ (1 + ((K − N₀) ÷ N₀)e^(−rt)), which we use to check Euler.' },
          {
            t: 'code',
            title: 'Logistic growth, checked',
            code: `import math
from bedrock import plot, show

r, K, N0 = 0.4, 100.0, 10.0
per_year = 10                          # Euler steps per year
dt = 1 / per_year
N, ts, Ns = N0, [0.0], [N0]
for i in range(30 * per_year):         # 30 years
    N += r * N * (1 - N / K) * dt
    ts.append((i + 1) * dt)
    Ns.append(N)

for year in [5, 10, 20]:
    exact = K / (1 + (K - N0) / N0 * math.exp(-r * year))
    euler = Ns[year * per_year]
    print(f'year {year:>2}: Euler {euler:.2f}, exact {exact:.2f}')
plot(ts, Ns, label='fish stock')
show(title='Logistic growth', xlabel='year', ylabel='thousand tonnes')`,
            output: `year  5: Euler 44.59, exact 45.09
year 10: Euler 85.77, exact 85.85
year 20: Euler 99.72, exact 99.70`,
            explain: [
              '`Ns[year * per_year]` picks out the value at the end of a whole year.',
              'With dt = 0.1, Euler is within about half a thousand tonnes of the exact solution. Try `per_year = 100`: the gap shrinks about tenfold. The S-shaped curve is steepest at N = K ÷ 2 = 50.',
            ],
          },
          { t: 'p', text: 'Now catch H thousand tonnes a year: dN/dt = rN(1 − N ÷ K) − H. The natural growth rN(1 − N ÷ K) is a parabola in N with its peak at N = K ÷ 2, where it equals rK ÷ 4 = 10. That is the **maximum sustainable yield**: no constant catch above 10 can last. For H below 10, setting dN/dt = 0 gives a **quadratic**, with two steady states N = (K ÷ 2)(1 ± √(1 − 4H ÷ (rK))). The upper one is stable. The lower one is a tipping point: below it the catch exceeds growth and the stock collapses.' },
          {
            t: 'code',
            title: 'Three quotas',
            code: `import math
from bedrock import plot, show

r, K = 0.4, 100.0
for H in [6.0, 9.0, 11.0]:
    N, dt, path, fate = 80.0, 0.01, [], ''
    for i in range(6000):                  # 60 years
        N += (r * N * (1 - N / K) - H) * dt
        if i % 50 == 0:
            path.append(max(N, 0.0))
        if N <= 0:
            fate = f'collapses after {(i + 1) * dt:.1f} years'
            break
    if not fate:
        fate = f'settles at {N:.1f}'
    plot([j * 0.5 for j in range(len(path))], path, label=f'H = {H}')
    root = 1 - 4 * H / (r * K)
    if root >= 0:
        lo = K / 2 * (1 - math.sqrt(root))
        hi = K / 2 * (1 + math.sqrt(root))
        print(f'H = {H}: steady states {lo:.1f} and {hi:.1f}; {fate}')
    else:
        print(f'H = {H}: no steady state; {fate}')
show(title='Fixed quotas from a stock of 80', xlabel='year',
     ylabel='thousand tonnes')`,
            output: `H = 6.0: steady states 18.4 and 81.6; settles at 81.6
H = 9.0: steady states 34.2 and 65.8; settles at 65.8
H = 11.0: no steady state; collapses after 37.2 years`,
            explain: [
              'With H = 6 or 9 the stock settles at the upper steady state, 81.6 or 65.8, exactly as the quadratic formula predicts.',
              'With H = 11, just 10% above the maximum sustainable yield, there is no steady state at all. The stock declines slowly for decades and then crashes after 37.2 years: a slow decline is no proof of safety.',
              '`root < 0` means the quadratic has no real roots: the catch is larger than the growth at every stock size.',
            ],
          },
          { t: 'p', text: 'A different rule is safer: catch a fixed **fraction** F of the stock each year, so H = F × N. Then the steady state is N = K(1 − F ÷ r) and the sustainable catch is F × K(1 − F ÷ r), which is largest at F = r ÷ 2 = 0.2 with the same 10 thousand tonnes. The big difference shows after a bad year: if the stock drops, the catch drops with it, and the stock can recover.' },
          {
            t: 'code',
            title: 'After a bad year: quota against fraction',
            code: `from bedrock import plot, show

r, K, dt = 0.4, 100.0, 0.01
for rule in ['quota 9', 'fraction 0.2']:
    N, path = 30.0, []                    # a bad year left only 30
    for i in range(4000):                 # 40 years
        catch = 9.0 if rule == 'quota 9' else 0.2 * N
        N = max(N + (r * N * (1 - N / K) - catch) * dt, 0.0)
        if i % 50 == 0:
            path.append(N)
    plot([j * 0.5 for j in range(len(path))], path, label=rule)
    print(f'{rule:>12}: stock after 40 years {N:.1f}')
show(title='Recovering from a stock of 30', xlabel='year',
     ylabel='thousand tonnes')`,
            output: `     quota 9: stock after 40 years 0.0
fraction 0.2: stock after 40 years 50.0`,
            explain: [
              'The quota of 9 is below the maximum sustainable yield, yet from 30 it wipes the stock out, because 30 is below the tipping point of 34.2.',
              'The fraction rule takes less when there are fewer fish, so the stock climbs back to 50, where it gives the maximum sustainable catch of 10.',
            ],
          },
        ],
        exercises: [
          {
            task: 'For a quota of H = 8, print the two steady states from the quadratic formula, to 2 decimal places, in the form `steady states: 10.00 and 90.00` (with your own numbers).',
            starter: `import math

r, K, H = 0.4, 100.0, 8.0
root = 1 - 4 * H / (r * K)
# lo and hi are K/2 * (1 - sqrt(root)) and K/2 * (1 + sqrt(root))`,
            hint: 'Use `math.sqrt(root)` and print both values with `:.2f`.',
            solution: `import math

r, K, H = 0.4, 100.0, 8.0
root = 1 - 4 * H / (r * K)
lo = K / 2 * (1 - math.sqrt(root))
hi = K / 2 * (1 + math.sqrt(root))
print(f'steady states: {lo:.2f} and {hi:.2f}')`,
            output: `steady states: 27.64 and 72.36`,
          },
          {
            task: 'With a quota of H = 9, simulate 50 years with dt = 0.01 starting from N = 30 and then from N = 40. For each start print either `start 30: collapses after 5.0 years` (to 1 decimal place) if N reaches 0, or `start 40: settles at 50.0` (to 1 decimal place) otherwise (with your own numbers).',
            starter: `r, K, H, dt = 0.4, 100.0, 9.0, 0.01
for N0 in [30, 40]:
    N = float(N0)
    collapsed = False
    # step 5000 times; if N <= 0, record the time and stop`,
            hint: 'Inside a `for i in range(5000):` loop, update N, and if `N <= 0`, print the collapse line with `(i + 1) * dt`, set `collapsed = True` and `break`. After the loop, if not collapsed, print the settle line.',
            solution: `r, K, H, dt = 0.4, 100.0, 9.0, 0.01
for N0 in [30, 40]:
    N = float(N0)
    collapsed = False
    for i in range(5000):
        N += (r * N * (1 - N / K) - H) * dt
        if N <= 0:
            print(f'start {N0}: collapses after {(i + 1) * dt:.1f} years')
            collapsed = True
            break
    if not collapsed:
        print(f'start {N0}: settles at {N:.1f}')`,
            output: `start 30: collapses after 11.8 years
start 40: settles at 65.6`,
          },
        ],
      },
    ],
  },
  {
    id: 'capstone-projects',
    title: 'Capstone projects',
    level: 'modelling',
    summary: 'Four projects that pull the whole course together: aiming a kick through the air, keeping a computer chip cool, feeding an island from the sea and the fields, and rediscovering Kepler’s law from planet data.',
    lessons: [
      {
        id: 'capstone-kick-design',
        title: 'Project: a pass that reaches a team-mate',
        summary: 'Use the air-resistance model, bisection and Monte Carlo together to find how hard to kick a ball and how accurate the kick must be.',
        blocks: [
          { t: 'p', text: '**The brief.** A coach asks: a player kicks a football at 30° to a team-mate 30 m away. How fast must the ball leave the boot, allowing for air resistance? And real kicks are never perfect, so how often will the pass arrive within 1.5 m of the team-mate? The plan uses four earlier units: the drag model (unit 15) stepped with Euler (unit 10), **bisection** to hit the distance (unit 13), a check on the step size, and **Monte Carlo** to handle imperfect kicks (unit 11). Each block below is one stage of the project.' },
          {
            t: 'code',
            title: 'Stage 1: the model, tested',
            code: `import math

def land(v0, angle, k=0.0133, dt=0.001, g=9.81):
    """Distance where a ball kicked at v0 (m/s) and angle lands."""
    th = math.radians(angle)
    x, y = 0.0, 0.0
    vx, vy = v0 * math.cos(th), v0 * math.sin(th)
    while y >= 0:
        x_old, y_old = x, y
        speed = math.hypot(vx, vy)
        x, y = x + vx * dt, y + vy * dt
        vx -= k * speed * vx * dt
        vy -= (g + k * speed * vy) * dt
    return x_old + y_old / (y_old - y) * (x - x_old)

exact = 20**2 * math.sin(math.radians(60)) / 9.81
print(f'test, no air: {land(20, 30, k=0):.2f} m (exact {exact:.2f} m)')
for v in [10, 15, 20, 25, 30]:
    print(f'v0 = {v} m/s: lands at {land(v, 30):.2f} m')`,
            output: `test, no air: 35.33 m (exact 35.31 m)
v0 = 10 m/s: lands at 8.17 m
v0 = 15 m/s: lands at 16.84 m
v0 = 20 m/s: lands at 26.93 m
v0 = 25 m/s: lands at 37.44 m
v0 = 30 m/s: lands at 47.79 m`,
            explain: [
              'Before using a model, test it where the answer is known. With k = 0 the range must match v₀² sin(2θ) ÷ g.',
              'With drag, the range grows steadily with the kick speed. That matters: it means exactly one speed gives 30 m, and the table shows it lies between 20 and 25 m/s.',
            ],
          },
          { t: 'p', text: 'We cannot rearrange the model to give the speed, but we can compute the range for any speed. This is the **shooting method**: guess, fire, adjust. Because land(v) − 30 is negative at 5 m/s and positive at 40 m/s, bisection is guaranteed to close in on the answer, halving the interval each time. Space agencies aim spacecraft with the same idea.' },
          {
            t: 'code',
            title: 'Stage 2: bisection on the kick speed',
            code: `import math

def land(v0, angle, k=0.0133, dt=0.001, g=9.81):
    th = math.radians(angle)
    x, y = 0.0, 0.0
    vx, vy = v0 * math.cos(th), v0 * math.sin(th)
    while y >= 0:
        x_old, y_old = x, y
        speed = math.hypot(vx, vy)
        x, y = x + vx * dt, y + vy * dt
        vx -= k * speed * vx * dt
        vy -= (g + k * speed * vy) * dt
    return x_old + y_old / (y_old - y) * (x - x_old)

def speed_for(target, angle, dt=0.001):
    lo, hi = 5.0, 40.0
    for step in range(30):
        mid = (lo + hi) / 2
        if land(mid, angle, dt=dt) < target:
            lo = mid              # too short: kick harder
        else:
            hi = mid
    return (lo + hi) / 2

no_air = math.sqrt(9.81 * 30 / math.sin(math.radians(60)))
print(f'with no air:   {no_air:.2f} m/s')
for dt in [0.01, 0.001, 0.0001]:
    print(f'with air, dt = {dt:<6}: {speed_for(30, 30, dt):.3f} m/s')`,
            output: `with no air:   18.43 m/s
with air, dt = 0.01  : 21.418 m/s
with air, dt = 0.001 : 21.467 m/s
with air, dt = 0.0001: 21.472 m/s`,
            explain: [
              'Thirty halvings shrink the 35 m/s starting interval to about 0.00000003 m/s, far finer than any kick.',
              'Air resistance means the kick must be about 3 m/s harder than the no-air formula says: 21.47 m/s rather than 18.43 m/s.',
              'Stage 3 is built in: repeating with smaller steps changes the answer by 0.049 and then 0.005 m/s, shrinking tenfold each time as Euler’s error should. So 21.47 m/s is trustworthy to the nearest 0.01 m/s.',
            ],
          },
          { t: 'p', text: 'Now the human part. Suppose the player’s kick speed varies with a standard deviation of 0.5 m/s and the angle with 2°, both following a **normal distribution**. Simulating 2000 kicks one at a time would be slow, so we step all of them together with numpy arrays: each array holds one number per kick, and a boolean mask records which balls are still in the air.' },
          {
            t: 'code',
            title: 'Stage 4: two thousand kicks at once',
            code: `import numpy as np

def kicks(v, sd_speed, sd_angle, n=2000, k=0.0133, dt=0.002):
    rng = np.random.default_rng(1)
    speed = v + sd_speed * rng.standard_normal(n)
    th = np.radians(30 + sd_angle * rng.standard_normal(n))
    vx, vy = speed * np.cos(th), speed * np.sin(th)
    x, y = np.zeros(n), np.zeros(n)
    landed = np.zeros(n)
    flying = np.ones(n, dtype=bool)
    while flying.any():
        x_old, y_old = x, y
        s = np.hypot(vx, vy)
        x, y = x + vx * dt, y + vy * dt
        vx, vy = vx - k * s * vx * dt, vy - (9.81 + k * s * vy) * dt
        down = flying & (y < 0)              # landed on this step
        f = y_old[down] / (y_old[down] - y[down])
        landed[down] = x_old[down] + f * (x[down] - x_old[down])
        flying = flying & ~down
    return landed

for label, sv, sa in [('both', 0.5, 2.0), ('speed only', 0.5, 0.0),
                      ('angle only', 0.0, 2.0)]:
    d = kicks(21.47, sv, sa)
    good = np.mean(np.abs(d - 30) < 1.5)
    print(f'{label:>10}: within 1.5 m {100 * good:.1f}%, '
          f'spread (sd) {d.std():.2f} m')`,
            output: `      both: within 1.5 m 73.9%, spread (sd) 1.33 m
speed only: within 1.5 m 85.2%, spread (sd) 1.06 m
angle only: within 1.5 m 92.8%, spread (sd) 0.84 m`,
            explain: [
              '`rng.standard_normal(n)` draws n numbers from a normal distribution with mean 0 and standard deviation 1, so `v + sd_speed * ...` gives each kick its own speed around 21.47 m/s.',
              '`down = flying & (y < 0)` picks out the balls that crossed the ground on this step; only those get a landing point, using the same interpolation as before.',
              'With both errors, 73.9% of passes arrive within 1.5 m. Speed errors alone give a spread of 1.06 m, angle errors alone 0.84 m, so speed control matters more here.',
              'Why is the angle less important? Near the best angle (about 42° at this speed) the range curve is flat at the top, so a small change of angle hardly moves the landing point. At 30° we are not at the top, but close enough to benefit.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Using `land` and bisection with 30 halvings between 5 and 40 m/s, find the speed needed for a 25 m pass kicked at 35°. Print it to 2 decimal places in the form `Speed needed: 10.00 m/s` (with your own number).',
            starter: `import math

def land(v0, angle, k=0.0133, dt=0.001, g=9.81):
    th = math.radians(angle)
    x, y = 0.0, 0.0
    vx, vy = v0 * math.cos(th), v0 * math.sin(th)
    while y >= 0:
        x_old, y_old = x, y
        speed = math.hypot(vx, vy)
        x, y = x + vx * dt, y + vy * dt
        vx -= k * speed * vx * dt
        vy -= (g + k * speed * vy) * dt
    return x_old + y_old / (y_old - y) * (x - x_old)

lo, hi = 5.0, 40.0
# bisect: if land(mid, 35) < 25 the kick was too soft`,
            hint: 'Loop 30 times: `mid = (lo + hi) / 2`; if `land(mid, 35) < 25` set `lo = mid`, otherwise `hi = mid`. Print `(lo + hi) / 2` at the end.',
            solution: `import math

def land(v0, angle, k=0.0133, dt=0.001, g=9.81):
    th = math.radians(angle)
    x, y = 0.0, 0.0
    vx, vy = v0 * math.cos(th), v0 * math.sin(th)
    while y >= 0:
        x_old, y_old = x, y
        speed = math.hypot(vx, vy)
        x, y = x + vx * dt, y + vy * dt
        vx -= k * speed * vx * dt
        vy -= (g + k * speed * vy) * dt
    return x_old + y_old / (y_old - y) * (x - x_old)

lo, hi = 5.0, 40.0
for step in range(30):
    mid = (lo + hi) / 2
    if land(mid, 35) < 25:
        lo = mid
    else:
        hi = mid
print(f'Speed needed: {(lo + hi) / 2:.2f} m/s')`,
            output: `Speed needed: 18.38 m/s`,
          },
          {
            task: 'A more practised player has a speed spread of 0.3 m/s and an angle spread of 1°. Using `kicks`, print the percentage of passes landing within 1.5 m of 30 m, to 1 decimal place, in the form `Within 1.5 m: 50.0%` (with your own number).',
            starter: `import numpy as np

def kicks(v, sd_speed, sd_angle, n=2000, k=0.0133, dt=0.002):
    rng = np.random.default_rng(1)
    speed = v + sd_speed * rng.standard_normal(n)
    th = np.radians(30 + sd_angle * rng.standard_normal(n))
    vx, vy = speed * np.cos(th), speed * np.sin(th)
    x, y = np.zeros(n), np.zeros(n)
    landed = np.zeros(n)
    flying = np.ones(n, dtype=bool)
    while flying.any():
        x_old, y_old = x, y
        s = np.hypot(vx, vy)
        x, y = x + vx * dt, y + vy * dt
        vx, vy = vx - k * s * vx * dt, vy - (9.81 + k * s * vy) * dt
        down = flying & (y < 0)
        f = y_old[down] / (y_old[down] - y[down])
        landed[down] = x_old[down] + f * (x[down] - x_old[down])
        flying = flying & ~down
    return landed

# call kicks(21.47, 0.3, 1.0) and count the good ones`,
            hint: '`d = kicks(21.47, 0.3, 1.0)`, then `np.mean(np.abs(d - 30) < 1.5)` is the fraction; multiply by 100.',
            solution: `import numpy as np

def kicks(v, sd_speed, sd_angle, n=2000, k=0.0133, dt=0.002):
    rng = np.random.default_rng(1)
    speed = v + sd_speed * rng.standard_normal(n)
    th = np.radians(30 + sd_angle * rng.standard_normal(n))
    vx, vy = speed * np.cos(th), speed * np.sin(th)
    x, y = np.zeros(n), np.zeros(n)
    landed = np.zeros(n)
    flying = np.ones(n, dtype=bool)
    while flying.any():
        x_old, y_old = x, y
        s = np.hypot(vx, vy)
        x, y = x + vx * dt, y + vy * dt
        vx, vy = vx - k * s * vx * dt, vy - (9.81 + k * s * vy) * dt
        down = flying & (y < 0)
        f = y_old[down] / (y_old[down] - y[down])
        landed[down] = x_old[down] + f * (x[down] - x_old[down])
        flying = flying & ~down
    return landed

d = kicks(21.47, 0.3, 1.0)
print(f'Within 1.5 m: {100 * np.mean(np.abs(d - 30) < 1.5):.1f}%')`,
            output: `Within 1.5 m: 95.3%`,
          },
        ],
      },
      {
        id: 'capstone-chip-cooling',
        title: 'Project: keeping a computer chip cool',
        summary: 'Model the heat path from a chip to the air as a network, solve its steady state as a linear system, step its warm-up, explain it with eigenvalues and size the fan by bisection.',
        blocks: [
          { t: 'p', text: '**The brief.** A computer chip turns 30 W of electrical power into heat, and it must stay below 85 °C. Heat flows from the chip through a thin layer of paste into a metal heat sink, then from the fins into air at 25 °C. Engineers model this with the electrical analogy of unit 16. A temperature difference drives a heat flow through a **thermal resistance**: ΔT = heat flow × R, like Ohm’s law. The paste has R₁ = 0.4 K/W and the fins have R₂ = 1.5 K/W with the fan at 2000 rpm. Each part stores heat like a capacitor stores charge: the chip has a heat capacity C₁ = 5 J/K and the heavier sink C₂ = 200 J/K. The project uses linear systems and eigenvalues (unit 14), Euler stepping (unit 10) and bisection (unit 13).' },
          {
            t: 'code',
            title: 'Stage 1: the steady state is a linear system',
            code: `import numpy as np

R1, R2, Ta, P = 0.4, 1.5, 25.0, 30.0
# heat balance at each node, as G @ T = q
G = np.array([[1 / R1, -1 / R1],
              [-1 / R1, 1 / R1 + 1 / R2]])
q = np.array([P, Ta / R2])
chip, sink = np.linalg.solve(G, q)
print(f'chip {chip:.1f} C, heat sink {sink:.1f} C')`,
            output: `chip 82.0 C, heat sink 70.0 C`,
            explain: [
              'Row 1 says the 30 W made in the chip all flows through the paste: (T_chip − T_sink) ÷ R₁ = P. Row 2 says whatever reaches the sink flows on to the air: (T_chip − T_sink) ÷ R₁ = (T_sink − 25) ÷ R₂.',
              'The sink sits 30 × 1.5 = 45 K above the air and the chip another 30 × 0.4 = 12 K above that, so 82 °C: inside the limit, but only by 3 K.',
            ],
          },
          {
            t: 'code',
            title: 'Stage 2: warming up',
            code: `import numpy as np
from bedrock import plot, show

R1, R2, Ta, P = 0.4, 1.5, 25.0, 30.0
C = np.array([5.0, 200.0])                 # heat capacities, J/K
G = np.array([[1 / R1, -1 / R1], [-1 / R1, 1 / R1 + 1 / R2]])
q = np.array([P, Ta / R2])

T, dt = np.array([Ta, Ta]), 0.05
ts, chip, sink, t95 = [], [], [], None
for n in range(30000):                     # 1500 seconds
    T = T + dt * (q - G @ T) / C           # C dT/dt = q - G T
    t = (n + 1) * dt
    if t95 is None and T[0] >= 25 + 0.95 * (82 - 25):
        t95 = t
    if n % 100 == 0:
        ts.append(t)
        chip.append(float(T[0]))
        sink.append(float(T[1]))
print(f'after 10 s the chip is at {chip[2]:.1f} C')
print(f'95% of the way to 82 C after {t95:.0f} s')
plot(ts, chip, label='chip')
plot(ts, sink, label='heat sink')
show(title='Warm-up', xlabel='t (s)', ylabel='temperature (C)')`,
            output: `after 10 s the chip is at 37.8 C
95% of the way to 82 C after 853 s`,
            explain: [
              'Away from equilibrium, the heat that does not balance, q − G T, warms each part at a rate divided by its heat capacity. That is two linked differential equations, stepped as one vector equation.',
              'The chip leaps 12 K above the sink within seconds, then both creep up together for many minutes, reaching 95% of the final rise only after 853 s. Two very different speeds are at work.',
            ],
          },
          { t: 'p', text: 'The two speeds are the **eigenvalues** of M = C⁻¹G, the matrix in dT/dt = C⁻¹q − MT. Every solution is a steady part plus a mix of e^(−λ₁t) and e^(−λ₂t), so 1 ÷ λ gives each mode’s time constant. Eigenvalues also explain a danger from unit 10: Euler multiplies each mode by 1 − λ × dt per step, which grows in size if dt > 2 ÷ λ.' },
          {
            t: 'code',
            title: 'Stage 3: eigenvalues and a stability limit',
            code: `import numpy as np

R1, R2, Ta, P = 0.4, 1.5, 25.0, 30.0
C = np.array([5.0, 200.0])
G = np.array([[1 / R1, -1 / R1], [-1 / R1, 1 / R1 + 1 / R2]])
q = np.array([P, Ta / R2])
M = G / C[:, None]                    # divide row i by C_i
lams = np.sort(np.linalg.eigvals(M).real)
for lam in lams:
    print(f'lambda = {lam:.5f} per s, time constant {1 / lam:.2f} s')
print(f'Euler is stable only for dt < {2 / lams[-1]:.2f} s')

for dt in [3.8, 4.0]:
    T = np.array([Ta, Ta])
    for n in range(round(400 / dt)):
        T = T + dt * (q - G @ T) / C
    print(f'dt = {dt}: chip after 400 s = {T[0]:.1f} C')`,
            output: `lambda = 0.00325 per s, time constant 307.55 s
lambda = 0.51258 per s, time constant 1.95 s
Euler is stable only for dt < 3.90 s
dt = 3.8: chip after 400 s = 69.7 C
dt = 4.0: chip after 400 s = -1479.1 C`,
            explain: [
              '`C[:, None]` turns C into a column, so dividing divides each row of G by that node’s heat capacity. `.real` drops the zero imaginary parts that `eigvals` can report.',
              'The fast mode, 1.95 s, is the small chip settling against the sink; the slow mode, about 308 s, is the heavy sink warming.',
              'With dt = 3.8 s the answer is rough but sensible; with dt = 4.0 s, just past the limit, the fast mode blows up and the “temperature” is nonsense. Stiff systems like this one are why engineers use smaller steps or other methods.',
            ],
          },
          { t: 'p', text: '**The design question.** Under heavy work the chip makes 45 W. The fan can spin from 1000 to 5000 rpm, and tests show R₂ = 0.5 + 2 ÷ f, with f in thousands of rpm. What is the slowest (quietest) fan speed that keeps the chip at or below 85 °C? The chip temperature falls as f rises, so bisection works.' },
          {
            t: 'code',
            title: 'Stage 4: size the fan',
            code: `import numpy as np

def chip_temp(f, P=45.0, R1=0.4, Ta=25.0):
    R2 = 0.5 + 2.0 / f                 # faster fan, lower resistance
    G = np.array([[1 / R1, -1 / R1], [-1 / R1, 1 / R1 + 1 / R2]])
    return float(np.linalg.solve(G, [P, Ta / R2])[0])

lo, hi = 1.0, 5.0
for step in range(40):
    mid = (lo + hi) / 2
    if chip_temp(mid) > 85:
        lo = mid                       # too hot: spin faster
    else:
        hi = mid
print(f'at 2000 rpm: {chip_temp(2.0):.1f} C (too hot)')
print(f'slowest safe fan: {1000 * hi:.0f} rpm, chip {chip_temp(hi):.2f} C')`,
            output: `at 2000 rpm: 110.5 C (too hot)
slowest safe fan: 4615 rpm, chip 85.00 C`,
            explain: [
              'Each bisection step solves the whole network again. The model is linear in P, so we could solve by hand, but this way the method still works if R₂ came from a table or a more detailed model.',
              'At least 4615 rpm is needed, and a designer would add a safety margin. The slow mode’s 5-minute time constant also shows there is time for the fan to speed up when the load suddenly jumps.',
            ],
          },
        ],
        exercises: [
          {
            task: 'At the 2000 rpm setting (R₁ = 0.4, R₂ = 1.5), the network is linear, so T_chip = 25 + P × (R₁ + R₂). Print the largest power that keeps the chip at or below 85 °C, to 2 decimal places, in the form `Max power: 20.00 W` (with your own number).',
            starter: `R1, R2, Ta, limit = 0.4, 1.5, 25.0, 85.0
# rearrange limit = Ta + P * (R1 + R2) for P`,
            hint: 'P = (limit − Ta) ÷ (R1 + R2).',
            solution: `R1, R2, Ta, limit = 0.4, 1.5, 25.0, 85.0
P = (limit - Ta) / (R1 + R2)
print(f'Max power: {P:.2f} W')`,
            output: `Max power: 31.58 W`,
          },
          {
            task: 'With the fan at 4000 rpm, R₂ = 0.5 + 2 ÷ 4 = 1.0. Find the eigenvalues of M and print the two time constants and the largest stable Euler step, each to 2 decimal places, in the form `time constants: 1.00 s and 100.00 s` and `largest stable step: 2.00 s` (with your own numbers).',
            starter: `import numpy as np

R1, R2 = 0.4, 1.0
C = np.array([5.0, 200.0])
G = np.array([[1 / R1, -1 / R1], [-1 / R1, 1 / R1 + 1 / R2]])
M = G / C[:, None]
# eigenvalues, then 1 / lambda and 2 / (largest lambda)`,
            hint: '`lams = np.sort(np.linalg.eigvals(M).real)` puts the small one first. The time constants are `1 / lams[1]` (fast) and `1 / lams[0]` (slow).',
            solution: `import numpy as np

R1, R2 = 0.4, 1.0
C = np.array([5.0, 200.0])
G = np.array([[1 / R1, -1 / R1], [-1 / R1, 1 / R1 + 1 / R2]])
M = G / C[:, None]
lams = np.sort(np.linalg.eigvals(M).real)
print(f'time constants: {1 / lams[1]:.2f} s and {1 / lams[0]:.2f} s')
print(f'largest stable step: {2 / lams[1]:.2f} s')`,
            output: `time constants: 1.95 s and 205.05 s
largest stable step: 3.90 s`,
          },
        ],
      },
      {
        id: 'capstone-island-food',
        title: 'Project: feeding an island',
        summary: 'Combine a fish stock, a farm with fixed land and a hundred workers, find the split that gives the most food for ever, and see why the quick gains of overfishing do not last.',
        blocks: [
          { t: 'p', text: '**The brief.** An island has 100 workers, and each one either fishes or farms. The fish stock grows logistically with r = 0.5 per year up to K = 2000 tonnes, and each fisher catches 0.4% of the stock per year, so E fishers catch qEN tonnes a year with q = 0.004. The farmland is fixed, so farming has diminishing returns: L farmers grow 30√L tonnes of food a year. How many should fish to give the most food year after year? The project uses the fishery and the equal-marginal rule (unit 17), Euler stepping (unit 10), grid search and bisection (unit 13), all measured in tonnes and workers.' },
          {
            t: 'code',
            title: 'Stage 1: the fish stock under steady fishing',
            code: `r, K, q = 0.5, 2000.0, 0.004
E = 40                                    # workers fishing
N, dt = K, 0.1                            # an untouched sea
for year in range(1, 41):
    for i in range(10):
        N += (r * N * (1 - N / K) - q * E * N) * dt
    if year in [1, 5, 10, 40]:
        print(f'year {year:>2}: stock {N:7.1f} t, catch {q * E * N:.1f} t/yr')
print(f'formula: stock {K * (1 - q * E / r):.1f} t')`,
            output: `year  1: stock  1755.7 t, catch 280.9 t/yr
year  5: stock  1440.8 t, catch 230.5 t/yr
year 10: stock  1373.6 t, catch 219.8 t/yr
year 40: stock  1360.0 t, catch 217.6 t/yr
formula: stock 1360.0 t`,
            explain: [
              'Fishing at a fixed effort takes a fixed fraction qE = 0.16 of the stock, like the fraction rule of unit 17, so the stock settles where growth equals the catch.',
              'Setting rN(1 − N ÷ K) = qEN gives the steady stock N* = K(1 − qE ÷ r) = 1360 t, and the long-run catch is qE × N* = 217.6 t a year.',
            ],
          },
          { t: 'p', text: 'So in the long run E fishers catch qEK(1 − qE ÷ r) tonnes a year, and the other 100 − E workers grow 30√(100 − E). Adding these gives the long-run food F(E), a function of one whole number from 0 to 100, which a grid search can check completely.' },
          {
            t: 'code',
            title: 'Stage 2: long-run food for every split',
            code: `import math
from bedrock import plot, show

r, K, q, W = 0.5, 2000.0, 0.004, 100

def fish(E):
    return q * E * K * (1 - q * E / r)

def farm(L):
    return 30 * math.sqrt(L)

Es = list(range(W + 1))
food = [fish(E) + farm(W - E) for E in Es]
best = max(Es, key=lambda E: fish(E) + farm(W - E))
print(f'best: {best} fish, {W - best} farm, {food[best]:.1f} t of food')
print(f'all farm: {food[0]:.1f} t; all fish: {food[W]:.1f} t')
plot(Es, [fish(E) for E in Es], label='fish')
plot(Es, [farm(W - E) for E in Es], label='farm')
plot(Es, food, label='total')
show(title='Long-run food per year', xlabel='workers fishing',
     ylabel='tonnes')`,
            output: `best: 46 fish, 54 farm, 453.0 t of food
all farm: 300.0 t; all fish: 160.0 t`,
            explain: [
              'The best whole-number split is 46 fishers and 54 farmers, giving 453.0 t of food a year, against 300 t if everyone farms and only 160 t if everyone fishes.',
              'The fish curve is a parabola that peaks at E = r ÷ (2q) = 62.5 fishers. Beyond that, extra fishers catch *less* in the long run, because they keep the stock too small to grow.',
            ],
          },
          { t: 'p', text: 'Why 46? At the best split the last fisher and the last farmer must add the same food, the **equal-marginal rule** again, so dF/dE = 0. Differentiating gives qK(1 − 2qE ÷ r) − 15 ÷ √(100 − E): the marginal catch of a fisher minus the marginal crop of a farmer. It is positive for few fishers and negative for many, so bisection finds where it crosses zero.' },
          {
            t: 'code',
            title: 'Stage 3: the exact best split',
            code: `import math

r, K, q, W = 0.5, 2000.0, 0.004, 100

def marginal_gap(E):
    fisher = q * K * (1 - 2 * q * E / r)      # d(fish)/dE
    farmer = 15 / math.sqrt(W - E)            # d(farm)/dL
    return fisher - farmer

lo, hi = 1.0, 99.0
for step in range(40):
    mid = (lo + hi) / 2
    if marginal_gap(mid) > 0:
        lo = mid                  # fishing still adds more: more fishers
    else:
        hi = mid
E = (lo + hi) / 2
print(f'best E = {E:.2f} fishers')
print(f'last fisher adds {q * K * (1 - 2 * q * E / r):.3f} t, '
      f'last farmer adds {15 / math.sqrt(W - E):.3f} t')`,
            output: `best E = 46.48 fishers
last fisher adds 2.050 t, last farmer adds 2.050 t`,
            explain: [
              'The exact optimum is 46.48 fishers, so 46 is the best whole number, agreeing with the grid search.',
              'At that point each extra worker adds about 2.05 t of food a year, whichever job they take. If the two were unequal, moving a worker to the better job would increase the total.',
            ],
          },
          { t: 'p', text: '**The temptation.** The sea starts untouched at 2000 t. With many fishers the first catches are huge, which can make overfishing look clever. Compare 46 fishers with 80 over 30 years.' },
          {
            t: 'code',
            title: 'Stage 4: quick gains against lasting food',
            code: `import math

r, K, q, W = 0.5, 2000.0, 0.004, 100
for E in [46, 80]:
    N, total, catches = K, 0.0, []
    for year in range(30):
        caught = 0.0
        for i in range(10):
            c = q * E * N
            N += (r * N * (1 - N / K) - c) * 0.1
            caught += c * 0.1
        catches.append(caught)
        total += caught + 30 * math.sqrt(W - E)
    print(f'E = {E}: fish in year 1 {catches[0]:.0f} t, '
          f'year 30 {catches[-1]:.0f} t, '
          f'average food {total / 30:.1f} t/yr')`,
            output: `E = 46: fish in year 1 342 t, year 30 233 t, average food 464.2 t/yr
E = 80: fish in year 1 564 t, year 30 231 t, average food 407.7 t/yr`,
            explain: [
              'With 80 fishers the first year’s catch is 564 t, but it shrinks to 231 t as the stock falls: by year 30 it is slightly less than the 233 t that 46 fishers land, and far fewer people are farming.',
              'Over 30 years the 46-fisher island eats about 464 t a year against 408 t. Judging a policy by its first years, rather than its steady state, is a classic mistake.',
            ],
          },
        ],
        exercises: [
          {
            task: 'How many fishers give the largest long-run catch, and how big is it? Print E = r ÷ (2q) and the catch qEK(1 − qE ÷ r), each to 1 decimal place, in the form `E = 10.0 fishers, catch 100.0 t` (with your own numbers).',
            starter: `r, K, q = 0.5, 2000.0, 0.004
# the fish parabola peaks at E = r / (2 * q)`,
            hint: 'Work out `E = r / (2 * q)` first, then `catch = q * E * K * (1 - q * E / r)`.',
            solution: `r, K, q = 0.5, 2000.0, 0.004
E = r / (2 * q)
catch = q * E * K * (1 - q * E / r)
print(f'E = {E:.1f} fishers, catch {catch:.1f} t')`,
            output: `E = 62.5 fishers, catch 250.0 t`,
          },
          {
            task: 'A neighbouring island has the same sea and 100 workers but twice the farmland, so L farmers grow 30√(2L) tonnes. Grid search over whole numbers of fishers and print the best split and its food in the form `best: 50 fish, 50 farm, 500.0 t` (with your own numbers).',
            starter: `import math

r, K, q, W = 0.5, 2000.0, 0.004, 100

def fish(E):
    return q * E * K * (1 - q * E / r)

def farm(L):
    return 30 * math.sqrt(2 * L)

# try every E from 0 to W`,
            hint: '`best = max(range(W + 1), key=lambda E: fish(E) + farm(W - E))` does the whole search.',
            solution: `import math

r, K, q, W = 0.5, 2000.0, 0.004, 100

def fish(E):
    return q * E * K * (1 - q * E / r)

def farm(L):
    return 30 * math.sqrt(2 * L)

best = max(range(W + 1), key=lambda E: fish(E) + farm(W - E))
total = fish(best) + farm(W - best)
print(f'best: {best} fish, {W - best} farm, {total:.1f} t')`,
            output: `best: 41 fish, 59 farm, 546.3 t`,
          },
        ],
      },
      {
        id: 'capstone-kepler-data',
        title: 'Project: Kepler’s third law from planet data',
        summary: 'Rediscover the law linking a planet’s distance and its year, using residuals, a log–log fit, predictions and a bootstrap, and then use it to find the mass of the Sun.',
        blocks: [
          { t: 'p', text: '**The brief.** In 1619 Johannes Kepler found, after years of work on Tycho Brahe’s observations, a rule linking how far a planet is from the Sun with how long its year lasts. You have the modern values: the semi-major axis a in astronomical units and the period T in years for the eight planets. The job is to find the rule from the data, test it, predict with it, put an error bar on it, and connect it to the physics of unit 15. The tools are charts (unit 9), least squares and residuals (unit 12), and Monte Carlo (unit 11).' },
          {
            t: 'code',
            title: 'Stage 1: look, then try a straight line',
            code: `import numpy as np
from bedrock import scatter, show

a = np.array([0.387, 0.723, 1.000, 1.524, 5.203, 9.537, 19.191, 30.069])
T = np.array([0.241, 0.615, 1.000, 1.881, 11.862, 29.457, 84.011, 164.79])

m, c = np.polyfit(a, T, 1)
fit = m * a + c
r2 = 1 - np.sum((T - fit)**2) / np.sum((T - T.mean())**2)
print(f'straight line: T = {m:.2f} a + ({c:.2f}), R^2 = {r2:.3f}')
print('residuals:', ', '.join(f'{e:.1f}' for e in T - fit))
scatter(a, T, label='planets')
show(title='Distance and period', xlabel='a (AU)', ylabel='T (years)')`,
            output: `straight line: T = 5.38 a + (-8.79), R^2 = 0.976
residuals: 7.0, 5.5, 4.4, 2.5, -7.4, -13.1, -10.5, 11.7`,
            explain: [
              'R² = 0.976 looks impressive, but R² alone can mislead. The residuals tell the truth: positive, then negative, then positive again. That curved pattern means a straight line is the wrong shape.',
              'The line even predicts a negative period, −8.8 years, for a planet very close to the Sun, which is impossible.',
            ],
          },
          { t: 'p', text: 'The scatter curves upwards, so try a **power law** T = C × a^m. Taking logarithms turns it into ln T = ln C + m × ln a, a straight line in ln a. Its gradient is the power m (see **exponentials and logarithms** in the Learn tab).' },
          {
            t: 'code',
            title: 'Stage 2: the log–log fit, and two predictions',
            code: `import numpy as np
from bedrock import scatter, plot, show

a = np.array([0.387, 0.723, 1.000, 1.524, 5.203, 9.537, 19.191, 30.069])
T = np.array([0.241, 0.615, 1.000, 1.881, 11.862, 29.457, 84.011, 164.79])
x, y = np.log(a), np.log(T)
m, c = np.polyfit(x, y, 1)
fit = m * x + c
r2 = 1 - np.sum((y - fit)**2) / np.sum((y - y.mean())**2)
print(f'power m = {m:.4f}, C = {np.exp(c):.4f}, R^2 = {r2:.8f}')
print(f'largest residual: {np.abs(y - fit).max():.5f}')
scatter(x, y, label='planets')
plot(x, fit, label='least-squares line')
show(title='Log-log', xlabel='ln a', ylabel='ln T')

# two bodies that were not in the data
for name, a1, T1 in [('Ceres', 2.767, 4.60), ('Halley', 17.83, 75.3)]:
    print(f'{name:>6}: predicted {a1**1.5:.2f} years, observed {T1:.2f}')`,
            output: `power m = 1.4997, C = 1.0003, R^2 = 0.99999998
largest residual: 0.00052
 Ceres: predicted 4.60 years, observed 4.60
Halley: predicted 75.29 years, observed 75.30`,
            explain: [
              'The gradient is 1.4997 and C is 1.0003, so the law is T = a^1.5, or T² = a³: **Kepler’s third law**.',
              'The largest residual in ln T is 0.0005, which means every planet fits to within about 0.05%. The tiny misses come mostly from rounding in the data.',
              'Ceres, a dwarf planet in the asteroid belt, and Halley’s Comet were not used in the fit, so they are real tests. Ceres matches to the two decimal places shown, and the comet, on a long thin ellipse, to within a few days. The law comes from the Sun’s gravity, so it holds for anything orbiting the Sun.',
            ],
          },
          { t: 'p', text: 'How sure are we that the power is 1.5? A **bootstrap** answers this by Monte Carlo. Pick 8 planets at random *with replacement*, refit, and repeat thousands of times. The spread of the refitted powers shows how much the answer depends on which data we happened to have.' },
          {
            t: 'code',
            title: 'Stage 3: a bootstrap error bar',
            code: `import numpy as np

a = np.array([0.387, 0.723, 1.000, 1.524, 5.203, 9.537, 19.191, 30.069])
T = np.array([0.241, 0.615, 1.000, 1.881, 11.862, 29.457, 84.011, 164.79])
x, y = np.log(a), np.log(T)
rng = np.random.default_rng(1)
powers = []
for trial in range(2000):
    pick = rng.integers(0, 8, 8)          # 8 planets, repeats allowed
    if len(set(pick.tolist())) > 1:       # need two different planets
        powers.append(np.polyfit(x[pick], y[pick], 1)[0])
powers = np.array(powers)
print(f'power = {powers.mean():.4f} +/- {powers.std():.4f}')`,
            output: `power = 1.4997 +/- 0.0001`,
            explain: [
              'The power is 1.4997 ± 0.0001: extremely close to 1.5. With only eight planets, rounded to three or four figures, a bootstrap error bar is a rough guide only, but a rule this sharp is a strong hint of an exact law underneath.',
            ],
          },
          { t: 'p', text: 'Newton explained the law. For a circular orbit, gravity supplies the centripetal force, so GM ÷ r² = v² ÷ r with v = 2πr ÷ T, which gives T² = (4π² ÷ GM) × r³. The same holds for ellipses, using a. In AU and years that constant is 1, which is why unit 15 used GM = 4π². In metres and seconds the law lets us **weigh the Sun**.' },
          {
            t: 'code',
            title: 'Stage 4: the mass of the Sun',
            code: `import math

AU = 1.496e11            # metres
year = 3.156e7           # seconds
G = 6.674e-11            # gravitational constant, SI units
GM = 4 * math.pi**2 * AU**3 / year**2     # from T^2 = a^3 in AU, years
print(f'GM of the Sun = {GM:.3e} m^3/s^2')
print(f'mass of the Sun = {GM / G:.3e} kg')`,
            output: `GM of the Sun = 1.327e+20 m^3/s^2
mass of the Sun = 1.988e+30 kg`,
            explain: [
              'With a = 1 AU and T = 1 year, 4π²a³ ÷ T² gives GM, and dividing by G gives about 1.99 × 10³⁰ kg, roughly 330 000 Earths. Planet data, a fitted line and Newton’s law together have weighed a star.',
            ],
          },
        ],
        exercises: [
          {
            task: 'Jupiter’s four largest moons have orbit sizes a = 421.7, 671.0, 1070.4 and 1882.7 thousand km and periods T = 1.769, 3.551, 7.155 and 16.689 days. Fit ln T against ln a and print the power to 4 decimal places as `power = 1.0000`. Then, with a in metres and T in seconds, average GM = 4π²a³ ÷ T² over the moons, divide by G = 6.674e-11 and print Jupiter’s mass as `Jupiter: 1.00e+27 kg` (with your own numbers).',
            starter: `import math
import numpy as np

a = np.array([421.7, 671.0, 1070.4, 1882.7])     # thousand km
T = np.array([1.769, 3.551, 7.155, 16.689])      # days
G = 6.674e-11
# 1. polyfit on the logs
# 2. a_m = a * 1e6 (metres), T_s = T * 86400 (seconds)`,
            hint: '`m, c = np.polyfit(np.log(a), np.log(T), 1)` gives the power. For the mass, `GM = (4 * math.pi**2 * a_m**3 / T_s**2).mean()`, then format `GM / G` with `:.2e`.',
            solution: `import math
import numpy as np

a = np.array([421.7, 671.0, 1070.4, 1882.7])
T = np.array([1.769, 3.551, 7.155, 16.689])
G = 6.674e-11
m, c = np.polyfit(np.log(a), np.log(T), 1)
print(f'power = {m:.4f}')
a_m = a * 1e6
T_s = T * 86400
GM = (4 * math.pi**2 * a_m**3 / T_s**2).mean()
print(f'Jupiter: {GM / G:.2e} kg')`,
            output: `power = 1.5001
Jupiter: 1.90e+27 kg`,
          },
          {
            task: 'An asteroid takes 6.0 years to orbit the Sun. Rearrange T = a^1.5 to find its distance and print it to 2 decimal places in the form `a = 1.00 AU` (with your own number).',
            starter: `T = 6.0
# T = a ** 1.5, so a = T ** (1 / 1.5)`,
            hint: 'Raising both sides to the power 2/3 undoes the power 3/2.',
            solution: `T = 6.0
a = T ** (1 / 1.5)
print(f'a = {a:.2f} AU')`,
            output: `a = 3.30 AU`,
          },
        ],
      },
    ],
  },
];
