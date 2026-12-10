import type { Interest, Item } from '../engine/types';
import { byInterest, fmt, gcd, int, makeRng, mk, pick, shuffle, type Gen, type Rng } from './gen-utils';
import { ADVANCED } from './items-advanced';
import { CS_GEN } from './computing';
import { TRACK } from './items-track';

export { fmt, makeRng };
export type { Rng };

const FRAC_WORD: Record<string, string> = { '0.5': 'half', '0.25': 'a quarter', '0.1': 'a tenth', '0.75': 'three quarters' };

export const GENERATORS: Record<string, Gen> = {
  pv: {
    gen(r) {
      const w = int(r, 1, 9);
      const ds = shuffle(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      const p = int(r, 1, 3);
      const d = ds[p - 1];
      const num = `${w}.${ds.join('')}`;
      const val = (k: number) => fmt(d / 10 ** k);
      const place = ['tenths', 'hundredths', 'thousandths'][p - 1];
      return mk(r, 'pv', `What is the ${d} worth in ${num}?`, val(p),
        [[val(p === 1 ? 2 : 1), 'place-value'], [val(p === 3 ? 2 : 3), 'place-value'], [String(d), 'place-value']],
        [`${num} = ${w} + ${ds[0]} tenths + ${ds[1]} hundredths + ${ds[2]} thousandths`,
          `The ${d} sits in the ${place} place`, `So it is worth ${val(p)}`],
        'Name the places after the point: tenths, hundredths, thousandths.');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'sport' as Interest, s: 'A 100 m sprint was timed at 10.47 seconds. What is the 7 worth?' },
        { tag: 'nature' as Interest, s: 'A rain gauge reads 12.47 mm. What is the 7 worth?' },
        { tag: 'travel' as Interest, s: 'A bus route is 12.47 km long. What is the 7 worth?' }
      ], interests);
      return mk(r, 'pv', t.s, '0.07', [['0.7', 'place-value'], ['7', 'place-value'], ['0.007', 'place-value']],
        ['After the point come tenths, then hundredths', 'The 7 is the second digit after the point: hundredths', 'So it is worth 0.07'],
        'Which place is the 7 in, counting from the point?', 'Real world');
    }
  },
  dec: {
    gen(r) {
      const t = int(r, 3, 8);
      const a = int(r, 5, 9);
      const b = int(r, 1, 9);
      const c = int(r, 5, 9);
      const correct = `0.${t}`;
      return mk(r, 'dec', 'Which number is the largest?', correct,
        [[`0.${t - 1}${a}`, 'longer-larger'], [`0.${t - 1}${c}${b}`, 'longer-larger'], [`0.${t - 2}${a}${c}${b}`, 'longer-larger']],
        [`Write them all with three places: 0.${t}00, 0.${t - 1}${a}0, …`, `Compare the tenths first: ${t} tenths is the most`, `So 0.${t} is the largest, even though it is the shortest`],
        'Compare the tenths digit first, then the hundredths.');
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'sport' as Interest, s: 'Two swimmers finish in 58.4 s and 58.39 s. Who was faster?', a: 'The 58.39 s swimmer', b: 'The 58.4 s swimmer' },
        { tag: 'travel' as Interest, s: 'Two routes are 2.4 km and 2.35 km. Which is shorter?', a: 'The 2.35 km route', b: 'The 2.4 km route' },
        { tag: 'food' as Interest, s: 'Two bottles hold 1.5 litres and 1.45 litres. Which holds less?', a: 'The 1.45 litre bottle', b: 'The 1.5 litre bottle' }
      ], interests);
      return mk(r, 'dec', t.s, t.a, [[t.b, 'longer-larger'], ['They are the same', 'longer-larger'], ['You can’t tell', undefined]],
        ['Give both numbers the same number of places', 'Compare tenths, then hundredths', `${t.a} wins`],
        'Add a zero so both have two decimal places.', 'Real world');
    }
  },
  mult: {
    gen(r) {
      const a = int(r, 3, 12);
      const b = int(r, 3, 12);
      return mk(r, 'mult', `${a} × ${b} = ?`, String(a * b),
        [[String(a * b + b), 'skip-count'], [String(a + b), 'add-instead'], [String(a * b - a), 'skip-count']],
        [`${a} × ${b} means ${a} groups of ${b}`, `${a} × ${b - 1} = ${a * (b - 1)}, then one more ${a}`, `${a * (b - 1)} + ${a} = ${a * b}`],
        'Use a fact you already know and adjust by one group.');
    },
    real(r, interests) {
      const a = int(r, 6, 12);
      const b = int(r, 8, 15);
      const t = byInterest(r, [
        { tag: 'sport' as Interest, s: `A stand has ${a} rows of ${b} seats. How many seats?` },
        { tag: 'music' as Interest, s: `A choir stands in ${a} rows of ${b}. How many singers?` },
        { tag: 'gaming' as Interest, s: `A game map is a grid of ${a} by ${b} tiles. How many tiles?` }
      ], interests);
      return mk(r, 'mult', t.s, String(a * b), [[String(a + b), 'add-instead'], [String(a * b + a), 'skip-count'], [String(a * (b - 1)), 'skip-count']],
        [`${a} rows of ${b} is ${a} × ${b}`, `= ${a * b}`], 'Rows times how many in each row.', 'Real world');
    }
  },
  eq0: {
    gen(r) {
      const a = int(r, 3, 9);
      const b = int(r, 2, 9);
      const c = int(r, 1, a + b - 1);
      return mk(r, 'eq0', `Which number goes in the box?   ${a} + ${b} = ☐ + ${c}`, String(a + b - c),
        [[String(a + b), 'equals-answer'], [String(a + b + c), 'equals-answer'], [String(c), undefined]],
        ['Both sides must balance', `Left side: ${a} + ${b} = ${a + b}`, `So ☐ + ${c} must also make ${a + b}`, `☐ = ${a + b - c}`],
        'Work out the left side first. What must the right side add up to?');
    },
    real(r) {
      const a = int(r, 4, 9), b = int(r, 3, 8), c = int(r, 2, a);
      return mk(r, 'eq0', `A balance holds ${a} kg and ${b} kg on the left. On the right is a ${c} kg weight and a mystery box. It balances. How heavy is the box?`,
        `${a + b - c} kg`, [[`${a + b} kg`, 'equals-answer'], [`${a + b + c} kg`, 'equals-answer'], [`${c} kg`, undefined]],
        [`Left side: ${a + b} kg`, `Right side must also be ${a + b} kg`, `Box = ${a + b} − ${c} = ${a + b - c} kg`],
        'Both pans weigh the same.', 'Real world');
    }
  },
  neg: {
    gen(r) {
      const a = -int(r, 2, 9);
      const b = int(r, 2, 12);
      return mk(r, 'neg', `${fmt(a)} + ${b} = ?`, fmt(a + b),
        [[fmt(-(a + b)), 'sign-error'], [fmt(-a + b), 'ignore-sign'], [fmt(a - b), 'sign-error']],
        [`Start at ${fmt(a)} on the number line`, `Adding ${b} moves ${b} steps right`, `You land on ${fmt(a + b)}`],
        'Picture a number line. Which way does adding move you?');
    },
    real(r) {
      const a = -int(r, 3, 8), b = int(r, 4, 12);
      return mk(r, 'neg', `It is ${fmt(a)} °C at 7 am and warms up by ${b} degrees by noon. What is the temperature at noon?`,
        `${fmt(a + b)} °C`, [[`${fmt(-(a + b))} °C`, 'sign-error'], [`${-a + b} °C`, 'ignore-sign'], [`${fmt(a - b)} °C`, 'sign-error']],
        [`Start at ${fmt(a)}`, `Warming up moves up ${b}`, `${fmt(a)} + ${b} = ${fmt(a + b)}`], 'Warming moves up the thermometer.', 'Real world');
    }
  },
  multdec: {
    gen(r) {
      const f = pick(r, [0.5, 0.25, 0.1, 0.75]);
      const n = pick(r, f === 0.1 ? [30, 50, 70, 120] : [8, 12, 16, 20, 24, 40]);
      return mk(r, 'multdec', `${n} × ${f} = ?`, fmt(n * f),
        [[fmt(n / f), 'mult-bigger'], [fmt(n + f), 'add-instead'], [fmt(n * f * 10), 'place-value']],
        [`× ${f} means ${FRAC_WORD[String(f)]} of ${n}`, `${FRAC_WORD[String(f)]} of ${n} is ${fmt(n * f)}`, 'Multiplying by a number below 1 gives a smaller answer'],
        `Is ${f} more or less than 1? So should the answer be bigger or smaller than ${n}?`);
    },
    real(r) {
      const g = pick(r, [400, 600, 800]);
      return mk(r, 'multdec', `A recipe for 12 people uses ${g} g of pasta. You cook for 6 people, so you multiply by 0.5. How much pasta?`,
        `${g / 2} g`, [[`${g * 2} g`, 'mult-bigger'], [`${g + 0.5} g`, 'add-instead'], [`${g - 6} g`, undefined]],
        ['× 0.5 means half', `Half of ${g} is ${g / 2}`], 'Fewer people means less pasta.', 'Real world');
    }
  },
  frac: {
    gen(r) {
      const a = int(r, 2, 6);
      const b = a + int(r, 1, 5);
      return mk(r, 'frac', `Which is bigger: 1/${a} or 1/${b}?`, `1/${a}`,
        [[`1/${b}`, 'denominator-bigger'], ['They are equal', 'whole-number'], ['You can’t compare them', 'whole-number']],
        [`1/${a} is one of ${a} equal parts`, `1/${b} is one of ${b} equal parts: more parts, so smaller ones`, `So 1/${a} is bigger`],
        'Imagine sharing one bar between more people. Do the pieces get bigger or smaller?', undefined, true);
    },
    real(r, interests) {
      const t = byInterest(r, [
        { tag: 'food' as Interest, s: 'One pizza is shared by 3 friends, another identical pizza by 4. Where are the slices bigger?', a: 'With 3 friends', b: 'With 4 friends' },
        { tag: 'music' as Interest, s: 'Which note is longer: a third of a bar or a quarter of a bar?', a: 'A third of a bar', b: 'A quarter of a bar' },
        { tag: 'sport' as Interest, s: 'A relay team splits a track into 3 equal legs, another into 4. Whose legs are longer?', a: 'The 3-leg team', b: 'The 4-leg team' }
      ], interests);
      return mk(r, 'frac', t.s, t.a, [[t.b, 'denominator-bigger'], ['They are the same', 'whole-number']],
        ['Fewer equal parts means each part is bigger'], 'Fewer people sharing means more each.', 'Real world', true);
    }
  },
  equiv: {
    gen(r) {
      const [a, b] = pick(r, [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [1, 4]] as const);
      const k = int(r, 2, 4);
      return mk(r, 'equiv', `Which fraction is equal to ${a}/${b}?`, `${a * k}/${b * k}`,
        [[`${a + k}/${b + k}`, 'add-same'], [`${a}/${b * k}`, 'one-part'], [`${a * k}/${b}`, 'one-part']],
        ['Multiply the top and the bottom by the same number', `${a} × ${k} = ${a * k} and ${b} × ${k} = ${b * k}`, `So ${a}/${b} = ${a * k}/${b * k}`],
        'What did the bottom get multiplied by? Do the same to the top.');
    },
    real(r) {
      return mk(r, 'equiv', 'A recipe needs 2/3 of a cup of flour, but your cup is marked in sixths. How many sixths do you need?',
        '4/6', [['5/6', 'add-same'], ['2/6', 'one-part'], ['3/6', undefined]],
        ['3 × 2 = 6, so multiply the top by 2 as well', '2/3 = 4/6'], 'Thirds to sixths: each third splits into two.', 'Real world');
    }
  },
  expr: {
    gen(r) {
      if (r() < 0.5) {
        const k = int(r, 2, 4);
        return mk(r, 'expr', `Which is larger: ${k}n or n + ${k}?`, 'It depends on n',
          [[`${k}n`, 'letter-object'], [`n + ${k}`, 'letter-object'], ['They are always equal', 'letter-object']],
          [`Try n = 1: ${k}n = ${k}, n + ${k} = ${1 + k}`, `Try n = 5: ${k}n = ${5 * k}, n + ${k} = ${5 + k}`, 'The winner changes, so it depends on n'],
          'Try two different numbers for n.');
      }
      const v = int(r, 2, 9), a = int(r, 2, 5), b = int(r, 1, 9);
      return mk(r, 'expr', `If n = ${v}, what is ${a}n + ${b}?`, String(a * v + b),
        [[String(Number(`${a}${v}`) + b), 'letter-concat'], [String(a + v + b), 'letter-object'], [String(a * (v + b)), 'wrong-inverse']],
        [`${a}n means ${a} × n`, `${a} × ${v} = ${a * v}`, `${a * v} + ${b} = ${a * v + b}`],
        `What does ${a}n mean? There is a hidden ×.`);
    },
    real(r, interests) {
      const n = int(r, 4, 9);
      const t = byInterest(r, [
        { tag: 'sport' as Interest, s: `Each team has n players. Three teams plus 2 referees is 3n + 2 people. If n = ${n}, how many people?` },
        { tag: 'gaming' as Interest, s: `Each level gives n coins. Three levels plus a 2-coin bonus is 3n + 2. If n = ${n}, how many coins?` }
      ], interests);
      return mk(r, 'expr', t.s, String(3 * n + 2), [[String(Number(`3${n}`) + 2), 'letter-concat'], [String(3 + n + 2), 'letter-object'], [String(3 * (n + 2)), undefined]],
        ['3n means 3 × n', `3 × ${n} + 2 = ${3 * n + 2}`], '3n means three lots of n.', 'Real world');
    }
  },
  pct: {
    gen(r) {
      if (r() < 0.5) {
        const p = pick(r, [10, 20, 25, 50, 75, 30]);
        const n = pick(r, [40, 60, 80, 120, 200, 300]);
        const ans = (p * n) / 100;
        return mk(r, 'pct', `What is ${p}% of ${n}?`, fmt(ans),
          [[fmt(n - ans), 'percent-of'], [String(p), 'percent-of'], [fmt(ans * 10), 'place-value']],
          p === 10
            ? ['10% means 10 out of every 100, so divide by 10', `${n} ÷ 10 = ${fmt(ans)}`]
            : [`10% of ${n} is ${n / 10}`, `${p}% is ${fmt(p / 10)} lots of that`, `${fmt(p / 10)} × ${n / 10} = ${fmt(ans)}`],
          'Find 10% first by dividing by 10.');
      }
      const p1 = pick(r, [20, 30, 50]);
      const p2 = pick(r, [10, 20, 50]);
      const lost = 100 - ((100 - p1) * (100 - p2)) / 100;
      return mk(r, 'pct', `A phone loses ${p1}% of its charge, then ${p2}% of what is left. What percent has it lost in total?`, `${fmt(lost)}%`,
        [[`${p1 + p2}%`, 'percent-add'], [`${Math.abs(p1 - p2)}%`, undefined], [`${100 - p1 - p2}%`, 'percent-add']],
        [`Start at 100%. After losing ${p1}%: ${100 - p1}% left`, `${p2}% of ${100 - p1} is ${fmt(((100 - p1) * p2) / 100)}`, `Left: ${fmt(100 - lost)}%, so ${fmt(lost)}% lost`],
        'The second loss is a percentage of what is left, not of 100.');
    },
    real(r) {
      return mk(r, 'pct', 'A town of 20 000 people grows by 10% one year and 10% the next. How many people now?', '24 200',
        [['24 000', 'percent-add'], ['22 000', undefined], ['40 000', 'percent-of']],
        ['Year 1: 10% of 20 000 = 2 000 → 22 000', 'Year 2: 10% of 22 000 = 2 200 → 24 200'],
        'The second 10% is of the new, bigger number.', 'Real world');
    }
  },
  fadd: {
    gen(r) {
      const [a, b, c, d] = pick(r, [[1, 2, 1, 3], [1, 3, 1, 4], [1, 2, 1, 4], [1, 4, 1, 6], [2, 3, 1, 4], [1, 2, 1, 5]] as const);
      const L = (b * d) / gcd(b, d);
      const top = (a * L) / b + (c * L) / d;
      const g = gcd(top, L);
      return mk(r, 'fadd', `${a}/${b} + ${c}/${d} = ?`, `${top / g}/${L / g}`,
        [[`${a + c}/${b + d}`, 'add-tops-bottoms'], [`${a * c}/${b * d}`, 'add-tops-bottoms'], [`${a + c}/${b * d}`, 'one-part']],
        [`Make the bottoms match: ${b} and ${d} both go into ${L}`, `${a}/${b} = ${(a * L) / b}/${L} and ${c}/${d} = ${(c * L) / d}/${L}`, `Add the tops: ${top}/${L}${g > 1 ? ` = ${top / g}/${L / g}` : ''}`],
        'You can only add pieces of the same size. What size do both fit into?');
    },
    real(r) {
      return mk(r, 'fadd', 'You walk 1/2 km to the bus stop, then 1/3 km from the bus to school. How far do you walk?', '5/6 km',
        [['2/5 km', 'add-tops-bottoms'], ['1/6 km', 'add-tops-bottoms'], ['2/6 km', 'one-part']],
        ['Halves and thirds both fit into sixths', '1/2 = 3/6 and 1/3 = 2/6', '3/6 + 2/6 = 5/6 km'], 'Turn both into sixths.', 'Real world');
    }
  },
  ratio: {
    gen(r) {
      const a = int(r, 2, 4);
      const b = a + int(r, 1, 3);
      const k = int(r, 2, 5);
      return mk(r, 'ratio', `Paint is mixed ${a} parts blue to ${b} parts white. With ${a * k} parts blue, how much white keeps the same shade?`, String(b * k),
        [[String(b + a * k - a), 'additive-ratio'], [String(a * k), undefined], [String(b * k + a), undefined]],
        [`Blue went from ${a} to ${a * k}: that is × ${k}`, `Do the same to white: ${b} × ${k}`, `= ${b * k} parts white`],
        'How many times bigger did the blue get?');
    },
    real(r) {
      const k = int(r, 2, 4);
      return mk(r, 'ratio', `Squash is 1 part juice to 4 parts water. A big jug uses ${k} parts juice. How much water?`, `${4 * k} parts`,
        [[`${4 + k - 1} parts`, 'additive-ratio'], [`${k} parts`, undefined], [`${4 * k + 1} parts`, undefined]],
        [`Juice × ${k}`, `So water × ${k}: 4 × ${k} = ${4 * k}`], 'Same strength means the same multiplier for both.', 'Real world');
    }
  },
  lineq: {
    gen(r) {
      const a = int(r, 2, 6), x = int(r, 2, 9), b = int(r, 1, 12);
      const c = a * x + b;
      return mk(r, 'lineq', `Solve ${a}x + ${b} = ${c}`, `x = ${x}`,
        [[`x = ${fmt((c + b) / a)}`, 'inverse-sign'], [`x = ${c - b - a}`, 'wrong-inverse'], [`x = ${(c - b) * a}`, 'wrong-inverse'], [`x = ${c - b}`, undefined], [`x = ${x + 1}`, undefined]],
        [`Undo + ${b}: subtract ${b} from both sides → ${a}x = ${c - b}`, `Undo × ${a}: divide both sides by ${a} → x = ${x}`, `Check: ${a} × ${x} + ${b} = ${c} ✓`],
        'What was done to x last? Undo that first, on both sides.');
    },
    real(r) {
      const s = int(r, 3, 8), g = int(r, 2, 4), w = int(r, 4, 9);
      return mk(r, 'lineq', `A seedling is ${s} cm tall and grows ${g} cm a week. After how many weeks is it ${s + g * w} cm?`, `${w} weeks`,
        [[`${fmt((s + g * w + s) / g)} weeks`, 'inverse-sign'], [`${s + g * w - s - g} weeks`, 'wrong-inverse'], [`${g * w} weeks`, undefined]],
        [`${g}w + ${s} = ${s + g * w}`, `Subtract ${s}: ${g}w = ${g * w}`, `Divide by ${g}: w = ${w}`], 'Write it as an equation first.', 'Real world');
    }
  },
  lingraph: {
    gen(r) {
      if (r() < 0.5) {
        const m = pick(r, [2, 3, 4, 0.5]);
        const b = int(r, 1, 6);
        return mk(r, 'lingraph', `A drone starts ${b} m up and climbs ${fmt(m)} m for every step across. Which rule gives its height y after x steps?`, `y = ${fmt(m)}x + ${b}`,
          [[`y = ${b}x + ${fmt(m)}`, 'slope-intercept-swap'], [`y = ${fmt(m)}x`, 'ignore-start'], [`y = x + ${b}`, 'ignore-slope']],
          [`The climb per step multiplies x: ${fmt(m)}x`, `The starting height is added: + ${b}`, `y = ${fmt(m)}x + ${b}`],
          'Which number changes with every step, and which stays from the start?');
      }
      const m = int(r, 2, 5), b = int(r, 1, 6), k = int(r, 2, 6);
      return mk(r, 'lingraph', `For y = ${m}x + ${b}, what is y when x = ${k}?`, String(m * k + b),
        [[String(m + k + b), 'letter-object'], [String(m * (k + b)), 'wrong-inverse'], [String(m * k), 'ignore-start']],
        [`Replace x with ${k}: ${m} × ${k} + ${b}`, `${m * k} + ${b} = ${m * k + b}`], 'Swap x for the number, then multiply before adding.');
    },
    real(r) {
      const a = int(r, 3, 5);
      return mk(r, 'lingraph', `Cycling takes ${a} minutes per km. Which rule gives the time t in minutes for d km?`, `t = ${a}d`,
        [[`t = d + ${a}`, 'ignore-slope'], [`t = d ÷ ${a}`, undefined], [`t = ${a}`, 'ignore-slope']],
        [`Each km adds ${a} minutes`, `So d km takes ${a} × d minutes`], 'What happens to the time for each extra km?', 'Real world');
    }
  }
};

Object.assign(GENERATORS, ADVANCED, TRACK, CS_GEN);

export function makeItem(conceptId: string, r: Rng): Item {
  return GENERATORS[conceptId].gen(r);
}
export function makeRealItem(conceptId: string, r: Rng, interests: Interest[]): Item {
  return GENERATORS[conceptId].real(r, interests);
}
