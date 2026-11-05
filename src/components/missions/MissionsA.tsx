import { useState } from 'react';
import { fmt } from '../../data/gen-utils';
import type { Band, Item } from '../../engine/types';
import { MissionShell } from './MissionShell';
import { fnPath, Plot, round, ticks } from './Plot';

export interface MP { band: Band; onDone: (reflection: string) => void }

const big = (n: number) => Math.round(n).toLocaleString('en-GB');
const kFmt = (v: number) => (v >= 1000 ? `${fmt(v / 1000)}k` : fmt(v));
const g = (conceptId: string, prompt: string, correct: string, wrongs: [string, string | undefined][], steps: string[], nudge: string): Item => ({
  conceptId, prompt, steps, nudge, context: 'Generalise it',
  options: [{ label: correct, correct: true }, ...wrongs.map(([label, misc]) => ({ label, correct: false, misc }))]
});

/* ---------- Shortcut (Pythagoras) ---------- */
const SHORTCUT_GEN = g('pythag', 'Two parks both take 180 m to walk round two sides. Which shape gives the biggest shortcut compared with the walk?',
  'A square park, 90 m by 90 m',
  [['A long thin park, 170 m by 10 m', undefined], ['Both the same: the walk is the same', undefined], ['It depends which corner you start from', undefined]],
  ['Square: across = √(90² + 90²) ≈ 127.3 m, so you save about 52.7 m', 'Long and thin: across = √(170² + 10²) ≈ 170.3 m, so you save only about 9.7 m',
    'The closer the park is to a square, the more the diagonal cuts the corner', 'For a square you save about 29% of the walk, the most possible'],
  'Use Pythagoras to find the straight-across distance for each shape, then compare.');

export function Shortcut({ band, onDone }: MP) {
  const [L, setL] = useState(120);
  const [W, setW] = useState(50);
  const walk = L + W, diag = Math.hypot(L, W), saved = walk - diag;
  const s = 2.2, ox = 50, oy = 296;
  const x1 = ox + L * s, y1 = oy - W * s;
  return (
    <MissionShell band={band} onDone={onDone} eyebrow="Mission · getting around" title="Cut across the park?"
      intro="You need to get to the far corner of a rectangular park. The path goes round the edge, but you could walk straight across the grass."
      sliders={[
        { id: 'len', label: `Park length: ${L} m`, min: 20, max: 200, step: 10, value: L, onChange: setL },
        { id: 'wid', label: `Park width: ${W} m`, min: 20, max: 120, step: 10, value: W, onChange: setW }
      ]}
      chart={(rev) => (
        <svg viewBox="0 0 560 320" width="100%" role="img"
          aria-label={`Park ${L} m by ${W} m seen from above. Round the edge is ${walk} m${rev ? `; straight across is ${round(diag)} m, saving ${round(saved)} m` : '; the straight-across distance is hidden until you predict'}.`}>
          <rect x={ox} y={y1} width={L * s} height={W * s} rx={6} style={{ fill: 'color-mix(in srgb, var(--brand) 14%, var(--surface))', stroke: 'var(--line)', strokeWidth: 2 }} />
          <polyline points={`${ox},${oy} ${x1},${oy} ${x1},${y1}`} style={{ fill: 'none', stroke: 'var(--amber)', strokeWidth: 5, strokeDasharray: '10 6', strokeLinecap: 'round' }} />
          <line x1={ox} y1={oy} x2={x1} y2={y1} style={{ stroke: rev ? 'var(--ink)' : 'var(--ink-3)', strokeWidth: rev ? 4 : 2, strokeDasharray: rev ? undefined : '3 6' }} />
          <circle cx={ox} cy={oy} r={8} style={{ fill: 'var(--brand)' }} />
          <circle cx={x1} cy={y1} r={8} style={{ fill: 'var(--flag)' }} />
          <text x={ox - 8} y={oy + 22} style={{ fill: 'var(--ink-2)', fontSize: 16 }}>you</text>
          <text x={x1 - 10} y={y1 - 14} textAnchor="end" style={{ fill: 'var(--ink-2)', fontSize: 16 }}>far corner</text>
          <text x={(ox + x1) / 2} y={oy + 22} textAnchor="middle" style={{ fill: 'var(--amber-text)', fontSize: 18, fontWeight: 700 }}>{L} m</text>
          <text x={x1 + 8} y={(oy + y1) / 2 + 4} style={{ fill: 'var(--amber-text)', fontSize: 18, fontWeight: 700 }}>{W} m</text>
          <text x={(ox + x1) / 2 - 10} y={(oy + y1) / 2 - 10} textAnchor="end" style={{ fill: 'var(--ink)', fontSize: 19, fontWeight: 700 }}>{rev ? `${fmt(round(diag))} m` : '?'}</text>
        </svg>
      )}
      readout={(rev) => (
        <>
          <span>Round the edge: {L} + {W} = {walk} m</span>
          {rev && <span>Straight across: √({L}² + {W}²) = {fmt(round(diag))} m</span>}
        </>
      )}
      predict={{ kind: 'number', prompt: 'how many metres do you save by cutting straight across?', unit: 'm', truth: () => saved, relTol: 0.1, absTol: 3, dp: 1 }}
      reveal={() => (
        <p>You save <strong>{fmt(round(saved))} m</strong>, which is {Math.round((saved / walk) * 100)}% of the walk round the edge. The two sides and the diagonal make a right-angled triangle, so across² = {L}² + {W}² = {big(L * L + W * W)}.</p>
      )}
      explore="Keep the walk at 180 m and change the shape: try 160 by 20, then 90 by 90. When is the saving biggest compared with the walk?"
      generalise={SHORTCUT_GEN} reflectPlaceholder="On the way to the shops there’s a field that…" />
  );
}

/* ---------- Doubling vs adding (exponential growth) ---------- */
const DOUBLING_GEN = g('expgrowth', 'Plan A adds 1 000 000 views every day. Plan B starts with 1 view and doubles every day. What happens?',
  'Plan B still overtakes, around day 25',
  [['Plan A stays ahead for ever', 'linear-growth'], ['They get closer but never meet', undefined], ['Plan B only wins if it starts bigger', undefined]],
  ['Plan A adds the same amount each day: 1 000 000 × day', 'Plan B multiplies by 2 each day: 2^day', 'Day 24: 2²⁴ ≈ 16.8 million against 24 million', 'Day 25: 2²⁵ ≈ 33.6 million against 25 million: B is ahead and pulls away', 'Repeated multiplying always beats repeated adding in the end'],
  'Try day 20, day 24 and day 25 for both plans.');

export function crossDay(add: number, start: number): number {
  for (let n = 1; n <= 200; n++) if (start * 2 ** n > add * n) return n;
  return 200;
}

export function Doubling({ band, onDone }: MP) {
  const [add, setAdd] = useState(500);
  const [start, setStart] = useState(5);
  const A = (n: number) => add * n, B = (n: number) => start * 2 ** n;
  const day = crossDay(add, start);
  const ymax = add * 20;
  return (
    <MissionShell band={band} onDone={onDone} eyebrow="Mission · going viral" title="Doubling or adding?"
      intro="Two ways a video could pick up views. Plan A gets the same number of new views every day. Plan B starts tiny, but its total doubles every day."
      sliders={[
        { id: 'add', label: `Plan A: +${big(add)} views a day`, min: 100, max: 2000, step: 100, value: add, onChange: setAdd },
        { id: 'start', label: `Plan B: starts at ${start} view${start === 1 ? '' : 's'}, then doubles`, min: 1, max: 50, step: 1, value: start, onChange: setStart }
      ]}
      chart={(rev) => (
        <Plot x={[0, 20]} y={[0, ymax]} xTicks={ticks(0, 20, 2)} yTicks={ticks(0, ymax, ymax / 4)} xLabel="day" yLabel="total views" tickFmt={kFmt}
          label={`Plan A rises by ${big(add)} views a day${rev ? `; plan B doubles from ${start} and overtakes on day ${day}` : '; plan B is hidden until you predict'}.`}>
          {(sx, sy) => (
            <>
              <path d={fnPath(A, 0, 20, sx, sy, 20)} style={{ fill: 'none', stroke: 'var(--amber)', strokeWidth: 3.5 }} />
              {rev && <path d={fnPath(B, 0, 20, sx, sy, 200)} style={{ fill: 'none', stroke: 'var(--brand)', strokeWidth: 3.5 }} />}
              {rev && Array.from({ length: 21 }, (_, n) => n).filter((n) => B(n) <= ymax * 1.05).map((n) => <circle key={n} cx={sx(n)} cy={sy(B(n))} r={3.5} style={{ fill: 'var(--brand)' }} />)}
              {rev && day <= 20 && <line x1={sx(day)} y1={sy(0)} x2={sx(day)} y2={sy(ymax)} style={{ stroke: 'var(--ink-3)', strokeDasharray: '4 4' }} />}
              <text x={sx(19.6)} y={sy(A(20)) + 18} textAnchor="end" style={{ fill: 'var(--amber-text)', fontSize: 12, fontWeight: 700 }}>Plan A</text>
              {rev && day <= 20 && <text x={sx(day) - 6} y={sy(ymax) + 14} textAnchor="end" style={{ fill: 'var(--brand-text)', fontSize: 12, fontWeight: 700 }}>Plan B ahead from day {day}</text>}
            </>
          )}
        </Plot>
      )}
      readout={() => (
        <>
          <span>Plan A: views = {big(add)} × day</span>
          <span>Plan B: views = {start} × 2<sup>day</sup></span>
        </>
      )}
      predict={{ kind: 'number', prompt: 'on which day does plan B overtake plan A?', unit: '', truth: () => day, absTol: 1, relTol: 0, dp: 0, say: (v) => `day ${fmt(v)}` }}
      reveal={() => (
        <p>Plan B overtakes on <strong>day {day}</strong>: {big(B(day))} views against {big(A(day))}. By day 20 plan B has {big(B(20))} and plan A {big(A(20))}. Adding grows by the same amount each day; doubling grows by more every day.</p>
      )}
      explore="Make plan A as big as it goes and plan B as small as it goes. Can plan A hold on until day 20?"
      generalise={DOUBLING_GEN} reflectPlaceholder="A rumour at school spreads when each person tells two more…" />
  );
}

/* ---------- Throwing arc (quadratics) ---------- */
const BRANCH = 8;
const ARC_GEN = g('quad', 'You throw a ball straight up. If you double the launch speed, the height it rises above your hand is…',
  '4 times as much',
  [['Twice as much', undefined], ['The same', undefined], ['8 times as much', undefined]],
  ['The ball stops rising when its upward speed reaches zero: t = v ÷ 9.8', 'Put that into h = v·t − 4.9t²: the rise is v² ÷ 19.6', 'Double the speed: (2v)² = 4v², so the rise is 4 times as much'],
  'Find the time at the top first, then the height there.');

export function Arc({ band, onDone }: MP) {
  const [v, setV] = useState(10);
  const [h0, setH0] = useState(1.5);
  const h = (t: number) => h0 + v * t - 4.9 * t * t;
  const tPeak = v / 9.8, peak = h0 + (v * v) / 19.6, tLand = (v + Math.sqrt(v * v + 19.6 * h0)) / 9.8;
  const clears = peak >= BRANCH;
  return (
    <MissionShell band={band} onDone={onDone} eyebrow="Mission · sport" title="Over the branch?"
      intro={`Your friend’s ball is stuck on a branch ${BRANCH} m up. You throw yours straight up to knock it down. Will it get that high?`}
      sliders={[
        { id: 'v', label: `Launch speed: ${fmt(v)} m/s`, min: 5, max: 20, step: 0.5, value: v, onChange: setV },
        { id: 'h0', label: `Height of your hand: ${fmt(h0)} m`, min: 0, max: 3, step: 0.1, value: h0, onChange: setH0 }
      ]}
      chart={(rev) => (
        <Plot x={[0, 4.5]} y={[0, 25]} xTicks={ticks(0, 4.5, 0.5)} yTicks={ticks(0, 25, 5)} xLabel="time (s)" yLabel="height (m)"
          label={`Height against time for a ball thrown up at ${fmt(v)} m/s from ${fmt(h0)} m${rev ? `; it peaks at ${fmt(round(peak))} m after ${fmt(round(tPeak, 2))} s and lands after ${fmt(round(tLand, 2))} s` : ''}. The branch is at ${BRANCH} m.`}>
          {(sx, sy) => (
            <>
              <line x1={sx(0)} y1={sy(BRANCH)} x2={sx(4.5)} y2={sy(BRANCH)} style={{ stroke: 'var(--flag)', strokeWidth: 2.5, strokeDasharray: '8 5' }} />
              <text x={sx(4.45)} y={sy(BRANCH) - 6} textAnchor="end" style={{ fill: 'var(--flag-text)', fontSize: 12, fontWeight: 700 }}>branch at {BRANCH} m</text>
              <circle cx={sx(0)} cy={sy(h0)} r={6} style={{ fill: 'var(--brand)' }} />
              {rev && (
                <>
                  <path d={fnPath(h, 0, tLand, sx, sy)} style={{ fill: 'none', stroke: 'var(--brand)', strokeWidth: 3.5 }} />
                  <line x1={sx(tPeak)} y1={sy(0)} x2={sx(tPeak)} y2={sy(peak)} style={{ stroke: 'var(--ink-3)', strokeDasharray: '4 4' }} />
                  <circle cx={sx(tPeak)} cy={sy(peak)} r={6} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2.5 }} />
                  <text x={sx(tPeak) + 10} y={sy(peak) - 8} style={{ fill: 'var(--ink)', fontSize: 12, fontWeight: 700 }}>top: {fmt(round(peak))} m</text>
                  {tLand <= 4.5 && <circle cx={sx(tLand)} cy={sy(0)} r={5} style={{ fill: 'var(--ink)' }} />}
                </>
              )}
            </>
          )}
        </Plot>
      )}
      readout={(rev) => (
        <>
          <span>h = {fmt(h0)} + {fmt(v)}t − 4.9t²</span>
          {rev && <span>Top {fmt(round(peak))} m after {fmt(round(tPeak, 2))} s · lands after {fmt(round(tLand, 2))} s</span>}
          <span className="small muted">This shows height against time, not the path across the ground.</span>
        </>
      )}
      predict={{ kind: 'number', prompt: 'how high does the ball get, in metres above the ground?', unit: 'm', truth: () => peak, relTol: 0.1, dp: 1 }}
      reveal={() => (
        <p>The top is where the ball stops going up: t = {fmt(v)} ÷ 9.8 ≈ {fmt(round(tPeak, 2))} s. There h ≈ <strong>{fmt(round(peak))} m</strong>, so it {clears ? 'clears the branch' : `falls ${fmt(round(BRANCH - peak))} m short of the branch`}. It lands when h = 0, after about {fmt(round(tLand, 2))} s: that’s a root of the quadratic.</p>
      )}
      explore={`Find the slowest throw that reaches the ${BRANCH} m branch. Then double that speed: how much higher does it rise above your hand?`}
      generalise={ARC_GEN} reflectPlaceholder="In basketball, a higher shot…" />
  );
}

/* ---------- Rare-card detector (conditional probability) ---------- */
const DETECTOR_GEN = g('condprob', 'A scanner stays exactly as accurate, but the cards it hunts for become much rarer. When it beeps now, the card is…',
  'Less likely to be rare than before',
  [['Just as likely to be rare: the scanner hasn’t changed', 'base-rate'], ['More likely to be rare than before', undefined], ['Certainly rare', undefined]],
  ['False alarms come from the common cards, and now there are even more of them', 'Real beeps come from the rare cards, and now there are fewer', 'So a bigger share of all the beeps are false alarms', 'How rare something is matters as much as how accurate the test is'],
  'Count it out of 1 000 cards, before and after.');

export function detectorCounts(base: number, hit: number, fa: number) {
  const rare = Math.round((1000 * base) / 100);
  const caught = Math.round((rare * hit) / 100);
  const common = 1000 - rare;
  const falses = Math.round((common * fa) / 100);
  const beeps = caught + falses;
  return { rare, caught, missed: rare - caught, common, falses, beeps, p: beeps ? caught / beeps : 0 };
}

export function Detector({ band, onDone }: MP) {
  const [base, setBase] = useState(2);
  const [hit, setHit] = useState(95);
  const [fa, setFa] = useState(5);
  const c = detectorCounts(base, hit, fa);
  const cols = 40, cell = 13;
  const kind = (i: number, rev: boolean) => {
    if (i < c.caught) return 'var(--brand)';
    if (i < c.rare) return rev ? 'color-mix(in srgb, var(--brand) 40%, var(--surface))' : 'var(--brand)';
    if (i < c.rare + c.falses) return rev ? 'var(--amber)' : 'var(--fog)';
    return 'var(--fog)';
  };
  return (
    <MissionShell band={band} onDone={onDone} eyebrow="Mission · collecting" title="Can you trust the beep?"
      intro="A card scanner beeps when it thinks a card is a rare one. It’s good, but not perfect: it misses a few rare cards and sometimes beeps at common ones."
      sliders={[
        { id: 'base', label: `Rare cards: ${fmt(base)}% of all cards`, min: 0.5, max: 20, step: 0.5, value: base, onChange: setBase },
        { id: 'hit', label: `Scanner catches ${hit}% of rare cards`, min: 50, max: 100, step: 1, value: hit, onChange: setHit },
        { id: 'fa', label: `False alarms: beeps at ${fa}% of common cards`, min: 1, max: 20, step: 1, value: fa, onChange: setFa }
      ]}
      chart={(rev) => (
        <>
          <svg viewBox={`0 0 ${cols * cell} ${25 * cell}`} width="100%" role="img"
            aria-label={`1 000 cards: ${c.rare} rare and ${c.common} common${rev ? `. The scanner beeps for ${c.caught} rare cards and ${c.falses} common ones` : ''}.`}>
            {Array.from({ length: 1000 }, (_, i) => (
              <rect key={i} x={(i % cols) * cell + 1} y={Math.floor(i / cols) * cell + 1} width={cell - 2} height={cell - 2} rx={2} style={{ fill: kind(i, rev) }} />
            ))}
          </svg>
          <div className="mission-key">
            <span><i style={{ background: 'var(--brand)' }} />{rev ? `Rare, beeps (${c.caught})` : `Rare (${c.rare})`}</span>
            {rev && <span><i style={{ background: 'color-mix(in srgb, var(--brand) 40%, var(--surface))' }} />Rare, missed ({c.missed})</span>}
            {rev && <span><i style={{ background: 'var(--amber)' }} />Common, beeps by mistake ({c.falses})</span>}
            <span><i style={{ background: 'var(--fog)' }} />{rev ? `Common, quiet (${c.common - c.falses})` : `Common (${c.common})`}</span>
          </div>
        </>
      )}
      readout={(rev) => rev
        ? <><span>Beeps: {c.caught} + {c.falses} = {c.beeps}</span><span>Really rare: {c.caught} of {c.beeps} = {Math.round(c.p * 100)}%</span></>
        : <span>Each square is one card: 1 000 in total.</span>}
      predict={{ kind: 'number', prompt: 'a card makes it beep. What is the chance it really is rare?', unit: '%', truth: () => c.p * 100, absTol: 8, relTol: 0.15, dp: 0 }}
      reveal={() => (
        <p>Out of 1 000 cards, {c.rare} are rare. The scanner beeps for {c.caught} of them, but also for {c.falses} of the {big(c.common)} common ones. So of {c.beeps} beeps only {c.caught} are rare: <strong>{Math.round(c.p * 100)}%</strong>. The common cards are so many that their few mistakes outnumber the real finds.</p>
      )}
      explore="Make rare cards rarer (0.5%) and watch the amber false alarms take over. Then lower the false alarms: which slider helps most?"
      generalise={DETECTOR_GEN} reflectPlaceholder="When an app says my photo has a cat in it…" />
  );
}
