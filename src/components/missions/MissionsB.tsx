import { useEffect, useState } from 'react';
import { fmt } from '../../data/gen-utils';
import type { Item } from '../../engine/types';
import { MissionShell } from './MissionShell';
import { fnPath, niceMax, Plot, round, ticks } from './Plot';
import type { MP } from './MissionsA';

const g = (conceptId: string, prompt: string, correct: string, wrongs: [string, string | undefined][], steps: string[], nudge: string): Item => ({
  conceptId, prompt, steps, nudge, context: 'Generalise it',
  options: [{ label: correct, correct: true }, ...wrongs.map(([label, misc]) => ({ label, correct: false, misc }))]
});

/* ---------- Biggest pen (differentiation) ---------- */
const PEN_GEN = g('diff', 'A pen uses a wall for one side and a fixed length of fence for the other three. In the biggest pen, the side along the wall is…',
  'Twice the width',
  [['Equal to the width: a square is best', undefined], ['Half the width', undefined], ['The whole length of the fence', undefined]],
  ['With fence F and width x: area A = x(F − 2x) = Fx − 2x²', 'The biggest area is where the slope is zero: dA/dx = F − 4x = 0', 'So x = F ÷ 4, and the side along the wall is F − 2x = F ÷ 2', 'F ÷ 2 is twice F ÷ 4: the long side is twice the width'],
  'Write the area in terms of the width, then find where its slope is zero.');

export function Pen({ band, onDone }: MP) {
  const [F, setF] = useState(40);
  const [x, setX] = useState(6);
  const w = Math.min(x, F / 2 - 1);
  const len = F - 2 * w;
  const A = (t: number) => t * (F - 2 * t);
  const best = F / 4, maxA = (F * F) / 8;
  const slope = F - 4 * w;
  const ymax = niceMax(maxA * 1.1);
  const changeF = (v: number) => { setF(v); setX((cur) => Math.min(cur, v / 2 - 1)); };
  // top-view drawing scale: the longest possible side is F (≤ 100 m)
  const s = 400 / F;
  return (
    <MissionShell band={band} onDone={onDone} eyebrow="Mission · design" title="The biggest pen"
      intro={`You have ${F} m of fence to make a rectangular run for some rabbits against a garden wall. The wall is one side, so the fence makes the other three. Which shape gives them the most room?`}
      sliders={[
        { id: 'fence', label: `Fence: ${F} m`, min: 20, max: 100, step: 10, value: F, onChange: changeF },
        { id: 'width', label: `Width (the two sides touching the wall): ${fmt(w)} m`, min: 1, max: F / 2 - 1, step: 0.5, value: w, onChange: setX, lockedUntilPredict: true }
      ]}
      chart={(rev) => {
        const pw = rev ? len * s : 0.75 * F * s, ph = rev ? w * s : 0.125 * F * s;
        const px = 230 - pw / 2, py = 26, vh = py + ph + 34;
        return (
          <div className="stack">
            <svg viewBox={`0 0 500 ${vh}`} width="100%" role="img" style={{ maxHeight: 240 }}
              aria-label={rev ? `Top view: pen ${fmt(w)} m wide and ${fmt(len)} m along the wall, area ${fmt(round(A(w)))} square metres.` : 'Top view of a pen against a wall, with width and length marked.'}>
              <rect x={20} y={14} width={420} height={12} style={{ fill: 'var(--ink-3)' }} />
              <text x={448} y={25} style={{ fill: 'var(--ink-2)', fontSize: 14, fontWeight: 700 }}>wall</text>
              <rect x={px} y={py} width={pw} height={Math.max(ph, 2)} style={{ fill: 'color-mix(in srgb, var(--brand) 16%, var(--surface))' }} />
              <polyline points={`${px},${py} ${px},${py + ph} ${px + pw},${py + ph} ${px + pw},${py}`} style={{ fill: 'none', stroke: 'var(--amber)', strokeWidth: 4, strokeLinejoin: 'round' }} />
              <text x={px - 8} y={py + ph / 2 + 5} textAnchor="end" style={{ fill: 'var(--amber-text)', fontSize: 15, fontWeight: 700 }}>{rev ? `${fmt(w)} m` : 'width'}</text>
              <text x={230} y={py + ph + 22} textAnchor="middle" style={{ fill: 'var(--amber-text)', fontSize: 15, fontWeight: 700 }}>{rev ? `${fmt(len)} m` : `${F} − 2 × width`}</text>
              {rev && ph > 18 && <text x={230} y={py + ph / 2 + 5} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 15, fontWeight: 700 }}>{fmt(round(A(w)))} m²</text>}
            </svg>
            {rev ? (
              <Plot x={[0, F / 2]} y={[0, ymax]} xTicks={ticks(0, F / 2, F / 10)} yTicks={ticks(0, ymax, ymax / 4)} xLabel="width (m)" yLabel="area (m²)" height={240}
                label={`Area against width: a hill with its top at width ${fmt(best)} m and area ${fmt(maxA)} square metres. Your width ${fmt(w)} m gives ${fmt(round(A(w)))} square metres; the slope there is ${fmt(slope)}.`}>
                {(sx, sy) => (
                  <>
                    <path d={fnPath(A, 0, F / 2, sx, sy)} style={{ fill: 'none', stroke: 'var(--brand)', strokeWidth: 3.5 }} />
                    <line x1={sx(best)} y1={sy(0)} x2={sx(best)} y2={sy(maxA)} style={{ stroke: 'var(--ink-3)', strokeDasharray: '4 4' }} />
                    <line x1={sx(w - F / 12)} y1={sy(A(w) - (slope * F) / 12)} x2={sx(w + F / 12)} y2={sy(A(w) + (slope * F) / 12)} style={{ stroke: 'var(--flag)', strokeWidth: 2.5 }} />
                    <circle cx={sx(w)} cy={sy(A(w))} r={6} style={{ fill: 'var(--ink)' }} />
                  </>
                )}
              </Plot>
            ) : (
              <p className="small muted">The area-against-width graph appears once you’ve predicted. Then you can slide the width yourself.</p>
            )}
          </div>
        );
      }}
      readout={(rev) => (
        <>
          <span>Area = width × ({F} − 2 × width)</span>
          {rev && <span>Width {fmt(w)} m → area {fmt(round(A(w)))} m² · slope here {fmt(slope)} m² per m</span>}
        </>
      )}
      predict={{ kind: 'number', prompt: `with ${F} m of fence, how wide should the pen be for the biggest area?`, unit: 'm', truth: () => best, relTol: 0.1, absTol: 0.5, dp: 1 }}
      reveal={() => (
        <p>The best pen is <strong>{fmt(best)} m wide</strong> and {fmt(F / 2)} m along the wall, giving {fmt(maxA)} m². At the top of the hill the slope is zero: dA/dx = {F} − 4x = 0, so x = {fmt(best)}. The red line is the slope where you are now.</p>
      )}
      explore="Slide the width and watch the slope shrink to zero at the top. Change the fence: is the best pen always twice as long as it is wide?"
      generalise={PEN_GEN} reflectPlaceholder="If I was laying out a vegetable bed against a fence…" />
  );
}

/* ---------- Scooter ride (integration as area) ---------- */
const UP = 6, DOWN = 4;
const SCOOTER_GEN = g('integ', 'On a speed–time graph, how do you find the distance travelled?',
  'Find the area under the graph',
  [['Read off the speed at the end', 'integ-height'], ['Find the slope of the graph', undefined], ['Multiply the top speed by the total time', undefined]],
  ['In a tiny slice of time, distance = speed × time: a thin strip under the graph', 'Adding all the strips gives the area under the graph', 'That area is the integral of speed with respect to time'],
  'Think of one second at a time: how far do you go in it?');

export function Scooter({ band, onDone }: MP) {
  const [v, setV] = useState(5);
  const [c, setC] = useState(20);
  const total = UP + c + DOWN;
  const a1 = 0.5 * UP * v, a2 = v * c, a3 = 0.5 * DOWN * v, d = a1 + a2 + a3;
  return (
    <MissionShell band={band} onDone={onDone} eyebrow="Mission · getting around" title="How far did the scooter go?"
      intro={`An e-scooter speeds up for ${UP} seconds, cruises, then brakes for ${DOWN} seconds. Its speedometer gives speed, not distance. Can you get the distance from the graph?`}
      sliders={[
        { id: 'v', label: `Cruising speed: ${fmt(v)} m/s`, min: 2, max: 8, step: 0.5, value: v, onChange: setV },
        { id: 'c', label: `Cruising time: ${c} s`, min: 5, max: 60, step: 5, value: c, onChange: setC }
      ]}
      chart={(rev) => (
        <Plot x={[0, 70]} y={[0, 9]} xTicks={ticks(0, 70, 10)} yTicks={ticks(0, 9, 1)} xLabel="time (s)" yLabel="speed (m/s)"
          label={`Speed against time: up to ${fmt(v)} m/s in ${UP} s, cruising for ${c} s, braking for ${DOWN} s${rev ? `. The area underneath is ${fmt(d)} m` : ''}.`}>
          {(sx, sy) => (
            <>
              {rev && (
                <>
                  <polygon points={`${sx(0)},${sy(0)} ${sx(UP)},${sy(v)} ${sx(UP)},${sy(0)}`} style={{ fill: 'color-mix(in srgb, var(--amber) 45%, transparent)' }} />
                  <rect x={sx(UP)} y={sy(v)} width={sx(UP + c) - sx(UP)} height={sy(0) - sy(v)} style={{ fill: 'color-mix(in srgb, var(--brand) 28%, transparent)' }} />
                  <polygon points={`${sx(UP + c)},${sy(0)} ${sx(UP + c)},${sy(v)} ${sx(total)},${sy(0)}`} style={{ fill: 'color-mix(in srgb, var(--amber) 45%, transparent)' }} />
                  <text x={sx(UP + c / 2)} y={sy(v / 2) + 5} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 13, fontWeight: 700 }}>{fmt(a2)} m</text>
                </>
              )}
              <polyline points={[[0, 0], [UP, v], [UP + c, v], [total, 0], [70, 0]].map(([t, s]) => `${sx(t)},${sy(s)}`).join(' ')} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 3.5, strokeLinejoin: 'round' }} />
            </>
          )}
        </Plot>
      )}
      readout={(rev) => rev
        ? <><span>Speeding up ½ × {UP} × {fmt(v)} = {fmt(a1)} m · cruising {fmt(v)} × {c} = {fmt(a2)} m · braking ½ × {DOWN} × {fmt(v)} = {fmt(a3)} m</span><span>Distance = {fmt(d)} m</span></>
        : <span>Total time {total} s, top speed {fmt(v)} m/s</span>}
      predict={{ kind: 'number', prompt: 'how far does the ride go?', unit: 'm', truth: () => d, relTol: 0.1, dp: 0 }}
      reveal={() => (
        <p>The distance is the <strong>area under the speed–time graph</strong>: two triangles and a rectangle, {fmt(a1)} + {fmt(a2)} + {fmt(a3)} = <strong>{fmt(d)} m</strong>. Each second you travel “speed × 1 s”, a thin strip under the line; adding the strips is integrating.</p>
      )}
      explore="Double the cruising time: does the distance double? Why not quite?"
      generalise={SCOOTER_GEN} reflectPlaceholder="A runner’s watch could work out distance from speed by…" />
  );
}

/* ---------- Cooling cocoa (differential equations) ---------- */
const T0 = 90, DRINK = 60;
const MUGS = [{ name: 'Paper cup', k: 0.08 }, { name: 'Ceramic mug', k: 0.05 }, { name: 'Insulated mug', k: 0.025 }];
const COCOA_GEN = g('odes', 'An insulated mug halves the cooling constant k. The wait until the cocoa cools to 60 °C…',
  'Doubles',
  [['Halves', undefined], ['Stays the same', undefined], ['Gets 4 times longer', undefined]],
  ['Solve 60 = room + (90 − room)e^(−kt) for t', 't = ln((90 − room) ÷ (60 − room)) ÷ k', 'The top part doesn’t depend on the mug, so halving k doubles t'],
  'Solve for t first, then see where k appears.');

export const cocoaWait = (room: number, k: number) => Math.log((T0 - room) / (DRINK - room)) / k;

export function Cocoa({ band, onDone }: MP) {
  const [room, setRoom] = useState(20);
  const [mug, setMug] = useState(1);
  const k = MUGS[mug].k;
  const T = (t: number) => room + (T0 - room) * Math.exp(-k * t);
  const wait = cocoaWait(room, k);
  return (
    <MissionShell band={band} onDone={onDone} eyebrow="Mission · kitchen science" title="When can I drink my cocoa?"
      intro={`Cocoa comes out at ${T0} °C, but it’s only nice to drink at ${DRINK} °C or below. It cools faster when it’s much hotter than the room: dT/dt = −k(T − room).`}
      sliders={[
        { id: 'room', label: `Room temperature: ${room} °C`, min: 10, max: 25, step: 1, value: room, onChange: setRoom },
        { id: 'mug', label: `Cup: ${MUGS[mug].name} (k = ${k} per minute)`, min: 0, max: 2, step: 1, value: mug, onChange: setMug, valueText: MUGS[mug].name }
      ]}
      chart={(rev) => (
        <Plot x={[0, 60]} y={[0, 100]} xTicks={ticks(0, 60, 10)} yTicks={ticks(0, 100, 20)} xLabel="time (minutes)" yLabel="temperature (°C)"
          label={`Cocoa cooling from ${T0} °C in ${mug === 2 ? 'an' : 'a'} ${MUGS[mug].name.toLowerCase()} in a ${room} °C room${rev ? `; it reaches ${DRINK} °C after ${fmt(round(wait))} minutes` : ''}.`}>
          {(sx, sy) => (
            <>
              <line x1={sx(0)} y1={sy(DRINK)} x2={sx(60)} y2={sy(DRINK)} style={{ stroke: 'var(--brand)', strokeWidth: 2.5, strokeDasharray: '8 5' }} />
              <text x={sx(59)} y={sy(DRINK) - 6} textAnchor="end" style={{ fill: 'var(--brand-text)', fontSize: 12, fontWeight: 700 }}>nice to drink: {DRINK} °C</text>
              <line x1={sx(0)} y1={sy(room)} x2={sx(60)} y2={sy(room)} style={{ stroke: 'var(--ink-3)', strokeDasharray: '3 5' }} />
              <text x={sx(59)} y={sy(room) - 6} textAnchor="end" style={{ fill: 'var(--ink-2)', fontSize: 12 }}>room {room} °C</text>
              <circle cx={sx(0)} cy={sy(T0)} r={6} style={{ fill: 'var(--flag)' }} />
              {rev && (
                <>
                  <path d={fnPath(T, 0, 60, sx, sy)} style={{ fill: 'none', stroke: 'var(--flag)', strokeWidth: 3.5 }} />
                  <line x1={sx(wait)} y1={sy(0)} x2={sx(wait)} y2={sy(DRINK)} style={{ stroke: 'var(--ink-3)', strokeDasharray: '4 4' }} />
                  <circle cx={sx(wait)} cy={sy(DRINK)} r={6} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2.5 }} />
                  <text x={sx(wait) + 8} y={sy(DRINK) + 20} style={{ fill: 'var(--ink)', fontSize: 12, fontWeight: 700 }}>{fmt(round(wait))} min</text>
                </>
              )}
            </>
          )}
        </Plot>
      )}
      readout={(rev) => (
        <>
          <span>T = {room} + {T0 - room}e<sup>−{k}t</sup></span>
          {rev && <span>Ready after {fmt(round(wait))} minutes</span>}
        </>
      )}
      predict={{ kind: 'number', prompt: `how many minutes until it cools to ${DRINK} °C?`, unit: 'min', truth: () => wait, relTol: 0.1, absTol: 1, dp: 1 }}
      reveal={() => (
        <p>It reaches {DRINK} °C after <strong>{fmt(round(wait))} minutes</strong>. Solving the differential equation gives T = room + (start − room)e^(−kt), so the curve drops steeply at first and flattens as it nears room temperature. Then t = ln({T0 - room} ÷ {DRINK - room}) ÷ {k}.</p>
      )}
      explore="Switch to the insulated mug: how does the wait change? What does a warmer room do?"
      generalise={COCOA_GEN} reflectPlaceholder="My bath water cools…" />
  );
}

/* ---------- Mass on a spring (second-order ODEs, simple harmonic motion) ---------- */
const AMP = 10; // cm
const SPRING_GEN = g('shm', 'Which change makes a spring bounce twice as fast (half the period)?',
  'A spring 4 times stiffer',
  [['A spring 2 times stiffer', undefined], ['Twice the mass', undefined], ['Half the mass', undefined]],
  ['The period is T = 2π√(m/k)', 'To halve T, √(m/k) must halve, so m/k must be divided by 4', 'Keep the mass and make k 4 times bigger (or use a quarter of the mass)'],
  'Write the period as a formula and see what happens to the square root.');

const usePrefersReducedMotion = () => {
  const [r, setR] = useState(false);
  useEffect(() => {
    try {
      const q = window.matchMedia('(prefers-reduced-motion: reduce)');
      setR(q.matches);
      const on = () => setR(q.matches);
      q.addEventListener?.('change', on);
      return () => q.removeEventListener?.('change', on);
    } catch { return undefined; }
  }, []);
  return r;
};

export function Spring({ band, onDone }: MP) {
  const [m, setM] = useState(0.5);
  const [k, setK] = useState(20);
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduce = usePrefersReducedMotion();
  const animate = playing && !reduce;
  useEffect(() => {
    if (!animate) return;
    let raf = 0, last = 0;
    const t0 = performance.now() - now * 1000;
    const tick = (ts: number) => {
      if (ts - last > 33) { last = ts; setNow(((ts - t0) / 1000) % 4); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animate]); // eslint-disable-line react-hooks/exhaustive-deps
  const w = Math.sqrt(k / m), period = (2 * Math.PI) / w, period4 = 2 * period;
  const x = (t: number) => AMP * Math.cos(w * t);
  const x4 = (t: number) => AMP * Math.cos((w / 2) * t);
  const pos = x(now);
  // spring drawing: ceiling at y=10, rest position of the mass top at y=150, 6 px per cm
  const massY = 150 + pos * 6;
  const coils = 12;
  const springPts = Array.from({ length: coils + 1 }, (_, i) => `${i === 0 || i === coils ? 80 : i % 2 ? 60 : 100},${16 + ((massY - 16) * i) / coils}`).join(' ');
  return (
    <MissionShell band={band} onDone={onDone} eyebrow="Mission · physics lab" title="Bouncing on a spring"
      intro="Hang a mass on a spring, pull it down and let go: it bounces up and down in a cosine wave. Engineers tune this for car suspension and phone vibration motors."
      sliders={[
        { id: 'k', label: `Spring stiffness k: ${k} N/m`, min: 5, max: 80, step: 5, value: k, onChange: setK },
        { id: 'm', label: `Mass: ${fmt(m)} kg`, min: 0.1, max: 2, step: 0.1, value: m, onChange: setM, lockedUntilPredict: true }
      ]}
      chart={(rev) => (
        <>
          <div className="mission-panels">
            <svg viewBox="0 0 160 260" width="100%" role="img" style={{ maxHeight: 260 }}
              aria-label={`A ${fmt(m)} kg mass on a spring of stiffness ${k} N/m, bouncing with a period of ${fmt(round(period, 2))} seconds.`}>
              <rect x={20} y={6} width={120} height={10} style={{ fill: 'var(--ink-3)' }} />
              <polyline points={springPts} style={{ fill: 'none', stroke: 'var(--ink-2)', strokeWidth: 3, strokeLinejoin: 'round' }} />
              <rect x={80 - 18 - m * 8} y={massY} width={36 + m * 16} height={30 + m * 6} rx={6} style={{ fill: 'var(--brand)' }} />
              <text x={80} y={massY + 20 + m * 3} textAnchor="middle" style={{ fill: 'var(--brand-ink)', fontSize: 12, fontWeight: 700 }}>{fmt(m)} kg</text>
              <line x1={10} y1={150} x2={150} y2={150} style={{ stroke: 'var(--ink-3)', strokeDasharray: '3 4' }} />
            </svg>
            <Plot x={[0, 4]} y={[-12, 12]} xTicks={ticks(0, 4, 1)} yTicks={[-10, -5, 0, 5, 10]} xLabel="time (s)" yLabel="position (cm)" height={260}
              label={`Position against time: a cosine wave with period ${fmt(round(period, 2))} s${rev ? `; with 4 times the mass the period would be ${fmt(round(period4, 2))} s` : ''}.`}>
              {(sx, sy) => (
                <>
                  <line x1={sx(0)} y1={sy(0)} x2={sx(4)} y2={sy(0)} style={{ stroke: 'var(--ink-3)' }} />
                  {rev && <path d={fnPath(x4, 0, 4, sx, sy, 240)} style={{ fill: 'none', stroke: 'var(--amber)', strokeWidth: 3, strokeDasharray: '7 5' }} />}
                  <path d={fnPath(x, 0, 4, sx, sy, 240)} style={{ fill: 'none', stroke: 'var(--brand)', strokeWidth: 3.5 }} />
                  {period <= 4 && <line x1={sx(period)} y1={sy(-12)} x2={sx(period)} y2={sy(12)} style={{ stroke: 'var(--ink-3)', strokeDasharray: '4 4' }} />}
                  <circle cx={sx(now)} cy={sy(pos)} r={6} style={{ fill: 'var(--ink)' }} />
                </>
              )}
            </Plot>
          </div>
          {!reduce && <div className="row"><button type="button" className="btn ghost" style={{ minHeight: 40 }} onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</button></div>}
        </>
      )}
      readout={(rev) => (
        <>
          <span>x = {AMP} cos({fmt(round(w, 2))}t) cm · ω = √(k ÷ m) = {fmt(round(w, 2))} per second</span>
          <span>Period T = 2π√(m ÷ k) = {fmt(round(period, 2))} s</span>
          {rev && <span style={{ color: 'var(--amber-text)' }}>With 4 × the mass ({fmt(round(4 * m, 1))} kg): T = {fmt(round(period4, 2))} s (dashed)</span>}
        </>
      )}
      predict={{ kind: 'choice', prompt: 'if you make the mass 4 times bigger, the time for one bounce (the period)…',
        choices: [{ id: 'x2', label: 'Doubles' }, { id: 'x4', label: 'Gets 4 times longer' }, { id: 'half', label: 'Halves' }, { id: 'same', label: 'Stays the same' }], truth: () => 'x2' }}
      reveal={() => (
        <p>The equation of motion is m·x″ = −k·x, solved by x = A cos(ωt) with ω = √(k ÷ m). So the period is T = 2π√(m ÷ k): 4 times the mass gives √4 = <strong>2 times the period</strong>, {fmt(round(period, 2))} s → {fmt(round(period4, 2))} s. A heavier mass is harder to get moving, but only by the square root.</p>
      )}
      explore="Now slide the mass and the stiffness: what do you have to do to the spring to get the period back to where it was?"
      generalise={SPRING_GEN} reflectPlaceholder="A trampoline with a heavier person on it…" />
  );
}
