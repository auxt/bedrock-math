import type { Interest } from '../engine/types';
import { byInterest, fmt, gcd, int, mk, pick, ratioCoef, sup, term, type Gen } from './gen-utils';

// Generators for Geometry, Data and Tiers 3-6.
export const ADVANCED: Record<string, Gen> = {
  area: {
    gen(r) {
      if (r() < 0.5) {
        const a = int(r, 3, 12), b = int(r, 3, 12);
        return mk(r, 'area', `A rectangle is ${a} cm by ${b} cm. What is its area?`, `${a * b} cm²`,
          [[`${2 * (a + b)} cm²`, 'perimeter-area'], [`${a + b} cm²`, 'add-instead'], [`${(a * b) / 2} cm²`, 'forget-half'], [`${a * b + a} cm²`, undefined], [`${a * b - b} cm²`, undefined]],
          [`Area of a rectangle = length × width`, `${a} × ${b} = ${a * b}`, `So the area is ${a * b} cm²`],
          'How many 1 cm squares fit inside?');
      }
      const b = 2 * int(r, 2, 8), h = int(r, 3, 12);
      return mk(r, 'area', `A triangle has base ${b} cm and height ${h} cm. What is its area?`, `${(b * h) / 2} cm²`,
        [[`${b * h} cm²`, 'forget-half'], [`${b + h} cm²`, 'add-instead'], [`${2 * (b + h)} cm²`, 'perimeter-area'], [`${(b * h) / 2 + h} cm²`, undefined], [`${b * h * 2} cm²`, undefined]],
        ['A triangle is half the rectangle with the same base and height', `Rectangle: ${b} × ${h} = ${b * h}`, `Half of that: ${(b * h) / 2} cm²`],
        'Picture the rectangle around the triangle.');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'sport' as Interest, s: 'A five-a-side pitch is 40 m by 20 m. How many square metres of artificial grass are needed?', a: '800 m²', p: '120 m²' },
        { tag: 'nature' as Interest, s: 'A vegetable bed is 4 m by 3 m. What area needs compost?', a: '12 m²', p: '14 m²' },
        { tag: 'gaming' as Interest, s: 'A game room floor is 6 m by 5 m. How many 1 m² tiles cover it?', a: '30 m²', p: '22 m²' }
      ], interests);
      return mk(r, 'area', t.s, t.a, [[t.p, 'perimeter-area'], ['Not enough information', undefined]],
        ['Area = length × width'], 'Area means the squares inside, not the fence around it.', 'Real world');
    }
  },
  mean: {
    gen(r) {
      const m = int(r, 9, 15);
      const sc = int(r, 1, 2);
      const offs = [-4, -1, 0, 5].map((o) => o * sc);
      const vals = offs.map((o) => m + o);
      const sorted = [...vals].sort((a, b) => a - b);
      const median = (sorted[1] + sorted[2]) / 2;
      const sum = vals.reduce((a, b) => a + b, 0);
            return mk(r, 'mean', `Find the mean of ${vals.join(', ')}.`, fmt(m),
        [[fmt(median), 'mean-median'], [String(sum), 'sum-not-mean'], [fmt(sorted[3] - sorted[0]), undefined]],
        [`Add them: ${vals.join(' + ')} = ${sum}`, `There are 4 values, so share equally: ${sum} ÷ 4`, `Mean = ${fmt(m)}`],
        'Add them all up, then share equally.');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'sport' as Interest, s: 'A striker scores 2, 0, 3, 1 and 4 goals in five matches. What is the mean per match?' },
        { tag: 'gaming' as Interest, s: 'Your last five levels took 2, 0, 3, 1 and 4 retries. What is the mean number of retries?' },
        { tag: 'nature' as Interest, s: 'Rain on five days: 2, 0, 3, 1 and 4 mm. What is the mean daily rainfall?' }
      ], interests);
      return mk(r, 'mean', t.s, '2', [['10', 'sum-not-mean'], ['3', 'mean-median'], ['4', undefined]],
        ['Total: 2 + 0 + 3 + 1 + 4 = 10', '5 values: 10 ÷ 5 = 2'], 'Total first, then share between the five.', 'Real world');
    }
  },
  prob: {
    gen(r) {
      const red = int(r, 2, 7), blue = int(r, 2, 9);
      const n = red + blue;
      return mk(r, 'prob', `A bag has ${red} red and ${blue} blue counters. You pick one without looking. What is the probability it is red?`, `${red}/${n}`,
        [[`${red}/${blue}`, 'part-part'], [`${blue}/${n}`, undefined], [`1/${red}`, undefined]],
        [`Total counters: ${red} + ${blue} = ${n}`, `Red counters: ${red}`, `P(red) = ${red}/${n}`],
        'What is the total number of counters?');
    },
    real(r) {
      return mk(r, 'prob', 'A spinner has 8 equal sections and 3 of them are blue. What is the chance of landing on blue?', '3/8',
        [['3/5', 'part-part'], ['5/8', undefined], ['1/3', undefined]],
        ['8 equal sections in total', '3 are blue', 'P(blue) = 3/8'], 'Blue sections out of all sections.', 'Real world');
    }
  },
  sform: {
    gen(r) {
      const a = int(r, 12, 98) / 10;
      const k = int(r, 3, 7);
      const n = Math.round(a * 10 ** k);
      const pretty = n.toLocaleString('en-GB').replace(/,/g, ' ');
      return mk(r, 'sform', `Write ${pretty} in standard form.`, `${fmt(a)} × 10${sup(k)}`,
        [[`${fmt(a * 10)} × 10${sup(k - 1)}`, 'sf-not-between'], [`${fmt(a)} × 10${sup(k - 1)}`, 'sf-power'], [`${fmt(a)} × 10${sup(k + 1)}`, 'sf-power']],
        [`Put the point after the first digit: ${fmt(a)}`, `${fmt(a)} × 10${sup(k)} moves the point ${k} places right`, `So ${pretty} = ${fmt(a)} × 10${sup(k)}`],
        'The front number must be between 1 and 10. How many places does the point move?');
    },
    real(r) {
      return mk(r, 'sform', 'The Moon is about 384 000 km from Earth. Write this in standard form.', `3.84 × 10${sup(5)} km`,
        [[`3.84 × 10${sup(4)} km`, 'sf-power'], [`38.4 × 10${sup(4)} km`, 'sf-not-between'], [`3.84 × 10${sup(6)} km`, 'sf-power']],
        ['384 000 = 3.84 × 100 000', `100 000 = 10${sup(5)}`], 'Count the places from 3.84 back to 384 000.', 'Real world');
    }
  },
  pctchange: {
    gen(r) {
      const a = pick(r, [200, 400, 500, 800]);
      const p = pick(r, [10, 20, 25, 50, 75]);
      const b = Math.round((a * (100 + p)) / 100);
      return mk(r, 'pctchange', `A town’s population grows from ${a} to ${b}. What is the percentage increase?`, `${p}%`,
        [[`${fmt(Math.round(((b - a) / b) * 1000) / 10)}%`, 'wrong-base'], [`${b - a}%`, 'change-not-percent'], [`${100 + p}%`, undefined]],
        [`Change: ${b} − ${a} = ${b - a}`, `Compare with the original: ${b - a} ÷ ${a} = ${fmt(p / 100)}`, `× 100 = ${p}%`],
        'Divide the change by the starting amount.');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'nature' as Interest, s: 'A sunflower grows from 40 cm to 50 cm in a week. What is the percentage increase?' },
        { tag: 'sport' as Interest, s: 'Your longest run goes from 40 minutes to 50 minutes. What is the percentage increase?' }
      ], interests);
      return mk(r, 'pctchange', t.s, '25%', [['20%', 'wrong-base'], ['10%', 'change-not-percent'], ['125%', undefined]],
        ['Change: 10', '10 ÷ 40 = 0.25', '0.25 × 100 = 25%'], 'Compare the change with where it started.', 'Real world');
    }
  },
  proportion: {
    gen(r) {
      const k = pick(r, [2, 4, 5]), per = pick(r, [3, 4, 6]), m = pick(r, [6, 7, 9, 10]);
      return mk(r, 'proportion', `${k} pages take ${k * per} minutes to read. At the same speed, how long do ${m} pages take?`, `${m * per} minutes`,
        [[`${k * per + (m - k)} minutes`, 'additive-ratio'], [`${fmt((k * m) / per)} minutes`, undefined], [`${k * per * m} minutes`, undefined]],
        [`One page takes ${k * per} ÷ ${k} = ${per} minutes`, `${m} pages take ${m} × ${per}`, `= ${m * per} minutes`],
        'How long does one page take?');
    },
    real(r) {
      return mk(r, 'proportion', 'A smoothie recipe for 4 people uses 300 ml of milk. How much milk for 6 people?', '450 ml',
        [['302 ml', 'additive-ratio'], ['200 ml', undefined], ['1 800 ml', undefined]],
        ['One person: 300 ÷ 4 = 75 ml', '6 people: 6 × 75 = 450 ml'], 'Find the amount for one person first.', 'Real world');
    }
  },
  pythag: {
    gen(r) {
      const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]] as const);
      return mk(r, 'pythag', `A right-angled triangle has shorter sides ${a} cm and ${b} cm. How long is the hypotenuse?`, `${c} cm`,
        [[`${a + b} cm`, 'pythag-add'], [`${a * a + b * b} cm`, 'pythag-root'], [`${fmt(Math.round(Math.sqrt(b * b - a * a) * 10) / 10)} cm`, 'pythag-subtract']],
        [`a² + b² = c²`, `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}`, `c = √${c * c} = ${c} cm`],
        'Square the two shorter sides and add them.');
    },
    real(r) {
      return mk(r, 'pythag', 'A ladder reaches 8 m up a wall, and its foot is 6 m from the wall. How long is the ladder?', '10 m',
        [['14 m', 'pythag-add'], ['100 m', 'pythag-root'], ['5.3 m', 'pythag-subtract']],
        ['6² + 8² = 36 + 64 = 100', '√100 = 10 m'], 'The ladder is the hypotenuse.', 'Real world');
    }
  },
  indices: {
    gen(r) {
      const m = int(r, 2, 7), n = int(r, 2, 6);
      if (r() < 0.5) {
        return mk(r, 'indices', `Simplify x${sup(m)} × x${sup(n)}`, `x${sup(m + n)}`,
          [[`x${sup(m * n)}`, 'index-multiply'], [`2x${sup(m + n)}`, undefined], [`x${sup(Math.abs(m - n))}`, undefined]],
          [`x${sup(m)} is ${m} x’s multiplied, x${sup(n)} is ${n} more`, `That is ${m + n} x’s multiplied together`, `x${sup(m)} × x${sup(n)} = x${sup(m + n)}`],
          'Write out how many x’s are multiplied in total.');
      }
      const big = m + n;
      return mk(r, 'indices', `Simplify x${sup(big)} ÷ x${sup(n)}`, `x${sup(m)}`,
        [[`x${sup(big * n)}`, 'index-multiply'], [`x${sup(big + n)}`, undefined], ...(big % n === 0 && big / n !== m ? [[`x${sup(big / n)}`, 'index-multiply'] as [string, string]] : [])],
        [`Dividing cancels ${n} of the x’s`, `${big} − ${n} = ${m}`, `x${sup(big)} ÷ x${sup(n)} = x${sup(m)}`],
        'How many x’s are left after cancelling?');
    },
    real(r) {
      return mk(r, 'indices', `A square screen is 2${sup(10)} pixels wide and 2${sup(10)} pixels tall. How many pixels, as a power of 2?`, `2${sup(20)}`,
        [[`2${sup(100)}`, 'index-multiply'], [`4${sup(10)} only`, undefined], [`2${sup(11)}`, undefined]],
        [`Pixels = 2${sup(10)} × 2${sup(10)}`, 'Same base: add the powers', `= 2${sup(20)}`], 'Multiplying the same base: add the powers.', 'Real world');
    }
  },
  expgrowth: {
    gen(r) {
      const a = pick(r, [100, 200, 500, 1000]);
      const p = pick(r, [10, 20, 50]);
      const n = int(r, 2, 3);
      const f = 1 + p / 100;
      const val = a * f ** n;
      return mk(r, 'expgrowth', `A colony of ${a} bacteria grows by ${p}% every hour. How many after ${n} hours?`, fmt(Math.round(val)),
        [[fmt(a + (a * p * n) / 100), 'linear-growth'], [fmt(a * (p / 100) ** n), 'growth-factor'], [fmt(a + p * n), 'add-instead'], [fmt(a * f * n), 'linear-growth'], [fmt(Math.round(a * f ** (n + 1))), undefined]],
        [`Growing by ${p}% means × ${fmt(f)} each hour`, `${a} × ${fmt(f)}${sup(n)}`, `= ${fmt(Math.round(val))}`],
        `What do you multiply by to grow by ${p}%?`);
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'gaming' as Interest, s: 'A game clip gets 100 views on day 0, and each day views triple. How many views on day 4?' },
        { tag: 'music' as Interest, s: 'A new song gets 100 plays on day 0, and plays triple every day. How many plays on day 4?' }
      ], interests);
      return mk(r, 'expgrowth', t.s, '8 100', [['1 200', 'linear-growth'], ['1 300', 'linear-growth'], ['400', undefined]],
        ['Each day: × 3', `100 × 3${sup(4)} = 100 × 81`, '= 8 100'], 'Tripling is multiplying by 3 each day.', 'Real world');
    }
  },
  quad: {
    gen(r) {
      const a = int(r, 1, 6), b = int(r, 1, 6);
      if (r() < 0.4) {
        return mk(r, 'quad', `Expand (x + ${a})²`, `x² + ${2 * a}x + ${a * a}`,
          [[`x² + ${a * a}`, 'linear-everything'], [`x² + ${a}x + ${a * a}`, 'expand-miss'], [`2x + ${2 * a}`, undefined]],
          [`(x + ${a})² = (x + ${a})(x + ${a})`, `x × x + x × ${a} + ${a} × x + ${a} × ${a}`, `= x² + ${2 * a}x + ${a * a}`],
          'Write it as two brackets multiplied.');
      }
      return mk(r, 'quad', `Expand (x + ${a})(x + ${b})`, `x² + ${a + b}x + ${a * b}`,
        [[`x² + ${a * b}`, 'expand-miss'], [`x² + ${a * b}x + ${a + b}`, undefined], [`2x + ${a + b}`, undefined]],
        [`x × x = x²`, `x × ${b} + ${a} × x = ${a + b}x`, `${a} × ${b} = ${a * b}`, `Together: x² + ${a + b}x + ${a * b}`],
        'Four multiplications: each term in the first bracket times each in the second.');
    },
    real(r) {
      return mk(r, 'quad', 'A square garden has side x m. A 2 m path goes all the way round, so the new side is x + 4. What is the new total area?', 'x² + 8x + 16',
        [['x² + 16', 'linear-everything'], ['x² + 4x + 16', 'expand-miss'], ['4x + 16', undefined]],
        ['(x + 4)(x + 4)', 'x² + 4x + 4x + 16', '= x² + 8x + 16'], 'Draw the square split into four pieces.', 'Real world');
    }
  },
  simeq: {
    gen(r) {
      const x = int(r, 3, 12), y = int(r, 1, x - 1);
      const s = x + y, d = x - y;
      return mk(r, 'simeq', `Solve: x + y = ${s} and x − y = ${d}`, `x = ${x}, y = ${y}`,
        [[`x = ${y}, y = ${x}`, 'swap-values'], [`x = ${x + 1}, y = ${y - 1}`, 'one-equation'], [`x = ${s}, y = ${d}`, undefined]],
        [`Add the equations: 2x = ${s + d}`, `x = ${x}`, `Then y = ${s} − ${x} = ${y}`, `Check: ${x} − ${y} = ${d} ✓`],
        'What happens to y if you add the two equations?');
    },
    real(r) {
      return mk(r, 'simeq', 'Two numbers add up to 20 and differ by 6. What are they?', '13 and 7',
        [['12 and 8', 'one-equation'], ['14 and 6', 'one-equation'], ['10 and 10', undefined]],
        ['x + y = 20 and x − y = 6', 'Add: 2x = 26, so x = 13', 'y = 7'], 'Both facts must be true at once.', 'Real world');
    }
  },
  trig: {
    gen(r) {
      const h = pick(r, [8, 10, 12, 20]);
      const ang = pick(r, [30, 60]);
      const opp = h * Math.sin((ang * Math.PI) / 180);
      const adj = h * Math.cos((ang * Math.PI) / 180);
      const tan = h * Math.tan((ang * Math.PI) / 180);
      const r1 = (v: number) => fmt(Math.round(v * 10) / 10);
      return mk(r, 'trig', `A right-angled triangle has hypotenuse ${h} cm and an angle of ${ang}°. How long is the side opposite that angle?`, `${r1(opp)} cm`,
        [[`${r1(adj)} cm`, 'trig-ratio'], [`${r1(h / Math.sin((ang * Math.PI) / 180))} cm`, 'trig-flip'], [`${r1(tan)} cm`, 'trig-ratio']],
        ['Opposite and hypotenuse: use sin', `sin ${ang}° = opposite ÷ ${h}`, `opposite = ${h} × sin ${ang}° = ${r1(opp)} cm`],
        'Label the sides from the angle first. Which ratio uses opposite and hypotenuse?');
    },
    real(r) {
      return mk(r, 'trig', 'You stand 20 m from a building and look up at 45° to the top. How much higher than your eyes is the top?', '20 m',
        [['14.1 m', 'trig-ratio'], ['28.3 m', 'trig-ratio'], ['45 m', undefined]],
        ['You know the adjacent side (20 m) and want the opposite: use tan', 'tan 45° = 1', 'height = 20 × 1 = 20 m'], 'Which ratio links opposite and adjacent?', 'Real world');
    }
  },
  logs: {
    gen(r) {
      const b = pick(r, [2, 3, 10]);
      const k = b === 10 ? int(r, 2, 4) : int(r, 2, 5);
      const v = b ** k;
      const sub = (n: number) => String(n).split('').map((ch) => '₀₁₂₃₄₅₆₇₈₉'[Number(ch)]).join('');
      return mk(r, 'logs', `What is log${sub(b)} ${v}?`, String(k),
        [[String(v / b), 'log-divide'], [String(k + 1), undefined], [String(v * b), undefined]],
        [`log${sub(b)} ${v} asks: ${b} to what power gives ${v}?`, `${b}${sup(k)} = ${v}`, `So log${sub(b)} ${v} = ${k}`],
        `Keep multiplying ${b} by itself until you reach ${v}. How many times?`);
    },
    real(r) {
      return mk(r, 'logs', 'Sound level in bels is log₁₀ of how many times more intense a sound is. A sound 1 000 times more intense is how many bels louder?', '3',
        [['100', 'log-divide'], ['1 000', undefined], ['30', undefined]],
        ['log₁₀ 1 000 asks: 10 to what power gives 1 000?', `10${sup(3)} = 1 000`, 'So 3 bels (30 decibels)'], 'Count the zeros.', 'Real world');
    }
  },
  diff: {
    gen(r) {
      if (r() < 0.35) {
        const k = int(r, 1, 6);
        return mk(r, 'diff', `What is the slope of y = x² at x = ${k}?`, String(2 * k),
          [[String(k * k), 'diff-value'], [String(k), 'diff-forget-n'], [String(2 * k * k), undefined], [String(2 * k + 1), undefined], [String(k + 2), undefined]],
          ['The slope of x² is 2x', `At x = ${k}: 2 × ${k}`, `= ${2 * k}`], 'Differentiate first, then put the number in.');
      }
      const a = int(r, 1, 6), n = int(r, 2, 5);
      return mk(r, 'diff', `Differentiate y = ${term(a, n)}`, `dy/dx = ${term(a * n, n - 1)}`,
        [[`dy/dx = ${term(a, n - 1)}`, 'diff-forget-n'], [`dy/dx = ${term(a * n, n + 1)}`, 'diff-power-up'], [`dy/dx = ${term(a * n, n)}`, 'diff-forget-n']],
        [`Bring the power down: ${n} × ${a} = ${a * n}`, `Lower the power by one: ${n} → ${n - 1}`, `dy/dx = ${term(a * n, n - 1)}`],
        'Multiply by the power, then take one off the power.');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'sport' as Interest, s: 'A ball’s height is h = 20t − 5t² metres after t seconds. How fast is it rising at t = 1 s?' },
        { tag: 'gaming' as Interest, s: 'In a game, a jump’s height is h = 20t − 5t² after t seconds. How fast is the character rising at t = 1 s?' }
      ], interests);
      return mk(r, 'diff', t.s, '10 m/s', [['15 m/s', 'diff-value'], ['20 m/s', undefined], ['0 m/s', undefined]],
        ['dh/dt = 20 − 10t', 'At t = 1: 20 − 10 = 10 m/s'], 'Speed is the slope of the height graph.', 'Real world');
    }
  },
  funcs: {
    gen(r) {
      const k = int(r, 1, 5);
      if (r() < 0.5) {
        return mk(r, 'funcs', `f(x) = x². What is f(x + ${k})?`, `x² + ${2 * k}x + ${k * k}`,
          [[`x² + ${k}`, 'fx-plus-a'], [`x² + ${k * k}`, 'linear-everything'], [`x + ${k}²`, undefined]],
          [`Replace every x with (x + ${k})`, `f(x + ${k}) = (x + ${k})²`, `= x² + ${2 * k}x + ${k * k}`],
          'Put the whole bracket where the x was.');
      }
      const a = int(r, 2, 5), b = int(r, 1, 9), v = int(r, 2, 6);
      return mk(r, 'funcs', `f(x) = ${a}x² + ${b}. What is f(${v})?`, String(a * v * v + b),
        [[String((a * v) ** 2 + b), undefined], [String(a * v + b), 'diff-forget-n'], [String(a * 2 * v + b), undefined]],
        [`Replace x with ${v}: ${a} × ${v}² + ${b}`, `${v}² = ${v * v}, × ${a} = ${a * v * v}`, `+ ${b} = ${a * v * v + b}`],
        'Square first, then multiply, then add.');
    },
    real(r) {
      return mk(r, 'funcs', 'A ball’s height after t seconds is h(t) = 20t − 5t². What is h(2)?', '20 m',
        [['30 m', undefined], ['40 m', undefined], ['0 m', undefined]],
        ['h(2) = 20 × 2 − 5 × 2²', '= 40 − 20 = 20 m'], 'Replace every t with 2.', 'Real world');
    }
  },
  vectors: {
    gen(r) {
      if (r() < 0.4) {
        const [a, b, c] = pick(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13]] as const);
        return mk(r, 'vectors', `How long is the vector (${a}, ${b})?`, String(c),
          [[String(a + b), 'pythag-add'], [String(a * a + b * b), 'pythag-root'], [String(b - a), undefined]],
          [`Length = √(${a}² + ${b}²)`, `= √${a * a + b * b}`, `= ${c}`], 'The vector is the hypotenuse of a right-angled triangle.');
      }
      const a1 = int(r, -4, 6), a2 = int(r, -4, 6), b1 = int(r, 1, 6), b2 = int(r, -3, 6);
      const v = (x: number, y: number) => `(${fmt(x)}, ${fmt(y)})`;
      return mk(r, 'vectors', `a = ${v(a1, a2)} and b = ${v(b1, b2)}. What is a + b?`, v(a1 + b1, a2 + b2),
        [[v(a1 + a2, b1 + b2), 'vector-components'], [v(a1 - b1, a2 - b2), 'sign-error'], [v(a1 * b1, a2 * b2), undefined]],
        ['Add the x-parts together and the y-parts together', `x: ${fmt(a1)} + ${fmt(b1)} = ${fmt(a1 + b1)}`, `y: ${fmt(a2)} + ${fmt(b2)} = ${fmt(a2 + b2)}`],
        'Pair up the first numbers, then the second numbers.');
    },
    real(r) {
      return mk(r, 'vectors', 'A drone flies 3 km east, then 4 km north. How far is it from where it started?', '5 km',
        [['7 km', 'pythag-add'], ['25 km', 'pythag-root'], ['1 km', undefined]],
        ['Displacement = (3, 4)', 'Length = √(9 + 16) = √25 = 5 km'], 'Draw the two legs and the straight line back.', 'Real world');
    }
  },
  condprob: {
    gen(r) {
      const total = pick(r, [30, 40, 60]);
      const group = pick(r, [10, 12, 15, 20].filter((g) => g < total));
      const both = pick(r, [2, 3, 4, 5].filter((b) => b < group));
      const g = gcd(both, group);
      return mk(r, 'condprob', `In a year group of ${total}, ${group} students play football. ${both} of the footballers also play chess. If a student plays football, what is the probability they play chess?`, `${both / g}/${group / g}`,
        [[`${both}/${total}`, 'wrong-denominator'], [`${group}/${total}`, undefined], [`${both}/${total - group}`, undefined]],
        ['"If a student plays football" means only look at the footballers', `There are ${group} footballers; ${both} play chess`, `P = ${both}/${group}${g > 1 ? ` = ${both / g}/${group / g}` : ''}`],
        'Which group are you choosing from?');
    },
    real(r) {
      return mk(r, 'condprob', '1 in 100 people have a condition. A test catches 90% of people who have it, and wrongly says “positive” for 10% of people who don’t. You test positive. About how likely is it that you have the condition?', 'About 8%',
        [['90%', 'base-rate'], ['10%', undefined], ['1%', undefined]],
        ['Imagine 1 000 people: 10 have it, 990 don’t', 'True positives: 90% of 10 = 9. False positives: 10% of 990 = 99', 'Positives: 108, of whom 9 have it: 9 ÷ 108 ≈ 8%'],
        'Count real people: how many positives are true, and how many false?', 'Real world');
    }
  },
  complex: {
    gen(r) {
      const a = int(r, 1, 6), b = int(r, 2, 6), c = int(r, 1, 6), d = int(r, 2, 6);
      if (r() < 0.4) {
        return mk(r, 'complex', `Add (${a} + ${b}i) + (${c} + ${d}i)`, `${a + c} + ${b + d}i`,
          [[`${a + b} + ${c + d}i`, 'vector-components'], [`${a * c} + ${b * d}i`, undefined], [`${a + b + c + d}i`, undefined], [`${a + c} + ${b * d}i`, undefined], [`${a + c + 1} + ${b + d}i`, undefined]],
          ['Add real parts and imaginary parts separately', `${a} + ${c} = ${a + c}`, `${b}i + ${d}i = ${b + d}i`],
          'Treat it like adding vectors: real with real, i with i.');
      }
      const re = a * c - b * d, im = a * d + b * c;
      const show = (x: number, y: number) => `${fmt(x)} + ${y}i`;
      return mk(r, 'complex', `Multiply (${a} + ${b}i)(${c} + ${d}i)`, show(re, im),
        [[show(a * c + b * d, im), 'i-squared'], [`${a * c} + ${b * d}i`, 'expand-miss'], [show(re, a * c + b * d), undefined], [show(re, a * d), undefined], [show(a * c, im), 'i-squared']],
        [`Expand: ${a * c} + ${a * d}i + ${b * c}i + ${b * d}i²`, `i² = −1, so ${b * d}i² = −${b * d}`, `= ${fmt(re)} + ${im}i`],
        'Expand like brackets, then replace i² with −1.');
    },
    real(r) {
      return mk(r, 'complex', 'In AC circuits, multiplying by i rotates a phasor by 90°. Two rotations of 90° turn it round to face the opposite way. So what is i × i?', '−1',
        [['1', 'i-squared'], ['i', undefined], ['2i', undefined]],
        ['Two 90° turns make 180°', 'Facing the opposite way is multiplying by −1', 'i² = −1'], 'What does a 180° turn do to a number line arrow?', 'Real world');
    }
  },
  integ: {
    gen(r) {
      if (r() < 0.35) {
        const k = int(r, 2, 6);
        return mk(r, 'integ', `What is the area under y = 2x from x = 0 to x = ${k}?`, String(k * k),
          [[String(2 * k), 'integ-height'], [String(k), undefined], [String(2 * k * k), 'integ-forget-divide']],
          ['The area under y = 2x is a triangle (or integrate: x²)', `Triangle: ½ × ${k} × ${2 * k}`, `= ${k * k}`],
          'Sketch it: what shape is the area?');
      }
      const n = int(r, 1, 4), a = r() < 0.6 ? (n + 1) * int(r, 1, 3) : int(r, 1, 5);
      const coef = ratioCoef(a, n + 1);
      return mk(r, 'integ', `Integrate ${term(a, n)} with respect to x`, `${term(coef, n + 1)} + C`,
        [[`${term(a * n, n - 1)} + C`, 'integ-differentiates'], [`${term(a, n + 1)} + C`, 'integ-forget-divide'], [`${term(ratioCoef(a, n + 2), n + 2)} + C`, undefined]],
        [`Raise the power by one: ${n} → ${n + 1}`, `Divide by the new power: ${a} ÷ ${n + 1} = ${coef.replace(/[()]/g, '')}`, `Add the constant: ${term(coef, n + 1)} + C`],
        'Integrating undoes differentiating: raise the power, then divide by it.');
    },
    real(r) {
      return mk(r, 'integ', 'A cyclist speeds up so that her speed is v = 2t m/s. How far does she travel from t = 0 to t = 5 s?', '25 m',
        [['10 m', 'integ-height'], ['50 m', 'integ-forget-divide'], ['5 m', undefined]],
        ['Distance = area under the speed–time graph', 'Triangle: ½ × 5 × 10 = 25 m (or ∫2t dt = t²)'], 'Distance is the area under the speed graph.', 'Real world');
    }
  },
  odes: {
    gen(r) {
      const k = pick(r, [2, 3, 0.5]);
      const A = pick(r, [2, 5, 10, 100]);
      return mk(r, 'odes', `Which function solves dy/dx = ${fmt(k)}y with y(0) = ${A}?`, `y = ${A}e^(${fmt(k)}x)`,
        [[`y = ${A} + ${fmt(k)}x`, 'linear-growth'], [`y = ${A}e^(−${fmt(k)}x)`, 'sign-error'], [`y = ${fmt(k)}e^(${A}x)`, undefined]],
        ['The rate of change is proportional to y itself: exponential growth', `Try y = Ae^(kx): dy/dx = k × Ae^(kx) = ky ✓`, `y(0) = ${A}, so y = ${A}e^(${fmt(k)}x)`],
        'Which function’s slope is always a multiple of its own value?');
    },
    real(r) {
      return mk(r, 'odes', 'Bacteria grow at a rate equal to 0.3 × their number per hour, starting from 100. Which model fits?', 'N = 100e^(0.3t)',
        [['N = 100 + 0.3t', 'linear-growth'], ['N = 100e^(−0.3t)', 'sign-error'], ['N = 0.3e^(100t)', undefined]],
        ['dN/dt = 0.3N: growth proportional to size', 'Solution: N = N₀e^(0.3t)', 'N₀ = 100'], 'More bacteria means faster growth.', 'Real world');
    }
  },
  matrices: {
    gen(r) {
      const a = int(r, 1, 5), b = int(r, 1, 5), d = int(r, 1, 5);
      let c = int(r, 1, 5);
      if (c === b) c = b === 5 ? 1 : b + 1;
      if (r() < 0.4) {
        return mk(r, 'matrices', `What is the determinant of [[${a}, ${b}], [${c}, ${d}]]?`, fmt(a * d - b * c),
          [[fmt(a * d + b * c), 'det-sign'], [fmt(a * b - c * d), 'matrix-transpose'], [fmt(b * c - a * d), 'det-sign'], [fmt(a + d), undefined], [fmt(a * d), undefined]],
          ['det = ad − bc', `= ${fmt(a)} × ${fmt(d)} − ${fmt(b)} × ${fmt(c)}`, `= ${fmt(a * d - b * c)}`],
          'Multiply down each diagonal, then subtract.');
      }
      const x = int(r, 1, 4), y = int(r, 1, 4);
      const v = (p: number, q: number) => `(${fmt(p)}, ${fmt(q)})`;
      return mk(r, 'matrices', `Multiply [[${a}, ${b}], [${c}, ${d}]] by the vector (${x}, ${y})`, v(a * x + b * y, c * x + d * y),
        [[v(a * x + c * y, b * x + d * y), 'matrix-transpose'], [v(a * x, d * y), undefined], [v(a * x + b * x, c * y + d * y), undefined], [v(a + b, c + d), undefined], [v(a * x + b * y + 1, c * x + d * y), undefined]],
        ['Each row times the vector', `Row 1: ${fmt(a)} × ${x} + ${fmt(b)} × ${y} = ${fmt(a * x + b * y)}`, `Row 2: ${fmt(c)} × ${x} + ${fmt(d)} × ${y} = ${fmt(c * x + d * y)}`],
        'Go across each row of the matrix, down the vector.');
    },
    real(r) {
      return mk(r, 'matrices', 'A game sprite at (2, 1) is rotated 90° anticlockwise by the matrix [[0, −1], [1, 0]]. Where does it end up?', '(−1, 2)',
        [['(1, −2)', 'matrix-transpose'], ['(−2, 1)', undefined], ['(2, −1)', undefined]],
        ['Row 1: 0 × 2 + (−1) × 1 = −1', 'Row 2: 1 × 2 + 0 × 1 = 2', 'New position (−1, 2)'], 'Each row of the matrix times the position.', 'Real world');
    }
  }
};
