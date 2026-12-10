import { useEffect, useState } from 'react';
import { fmt } from '../data/items';
import { GATE_NAMES, GATE_RULE, GateWithWires, gateOut, gateRows, IN_Y, OUT_X, type GateName } from './learn/Gates';

type Done = { onDone: () => void; onPredict?: () => void };

function Frame({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="stack" style={{ gap: 14 }}>
      <div>
        <div className="eyebrow">Explore</div>
        <h2 style={{ marginTop: 4 }}>{title}</h2>
        <p className="muted" style={{ marginTop: 4 }}>{sub}</p>
      </div>
      {children}
    </div>
  );
}

/* ---------- Zoomable number line (place value, comparing decimals) ---------- */
export function NumberLineZoom({ targets, onDone, onPredict }: Done & { targets: number[] }) {
  const [i, setI] = useState(0);
  const [guess, setGuess] = useState(0.5);
  const [revealed, setRevealed] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [close, setClose] = useState(0);
  const v = targets[i];
  const lo = zoom ? Math.min(0.9, Math.floor(v * 10 + 1e-9) / 10) : 0;
  const span = zoom ? 0.1 : 1;
  const X = (t: number) => 30 + ((t - lo) / span) * 540;
  const inView = (t: number) => t >= lo - 1e-9 && t <= lo + span + 1e-9;
  const ticks = Array.from({ length: 11 }, (_, k) => lo + (k * span) / 10);
  const err = Math.abs(guess - v);
  const last = i === targets.length - 1;
  return (
    <Frame title="Zoom in on the number line" sub="Drag the marker to where you think the number lives, then reveal and zoom in to check.">
      <div className="card stack">
        <p className="prompt">Where is <span style={{ color: 'var(--brand-text)' }}>{fmt(v)}</span>?</p>
        <svg viewBox="0 0 600 120" width="100%" role="img" aria-label={`Number line from ${fmt(lo)} to ${fmt(lo + span)}`}>
          <line x1="30" y1="60" x2="570" y2="60" style={{ stroke: 'var(--ink)', strokeWidth: 3 }} />
          {ticks.map((t, k) => (
            <g key={k}>
              <line x1={X(t)} y1={k % 5 === 0 ? 46 : 52} x2={X(t)} y2={k % 5 === 0 ? 74 : 68} style={{ stroke: 'var(--ink-2)', strokeWidth: 1.5 }} />
              {k % 5 === 0 && <text x={X(t)} y={96} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 14 }}>{fmt(t)}</text>}
            </g>
          ))}
          {inView(guess) && <g><circle cx={X(guess)} cy={60} r={9} style={{ fill: 'var(--amber)' }} /><text x={X(guess)} y={34} textAnchor="middle" style={{ fill: 'var(--amber-text)', fontSize: 13, fontWeight: 700 }}>your guess</text></g>}
          {revealed && inView(v) && <g><rect x={X(v) - 3} y={40} width={6} height={40} rx={2} style={{ fill: 'var(--brand)' }} /><text x={X(v)} y={114} textAnchor="middle" style={{ fill: 'var(--brand-text)', fontSize: 14, fontWeight: 700 }}>{fmt(v)}</text></g>}
        </svg>
        {!revealed && (
          <label className="field">Your guess
            <input id="nl-guess" type="range" min={0} max={1} step={0.005} value={guess} onChange={(e) => setGuess(Number(e.target.value))} aria-valuetext="marker position" />
          </label>
        )}
        <div className="row">
          {!revealed && <button type="button" className="btn dark" onClick={() => { setRevealed(true); onPredict?.(); if (err <= 0.05) setClose((c) => c + 1); }}>Reveal</button>}
          {revealed && <button type="button" className="btn" onClick={() => setZoom((z) => !z)}>{zoom ? 'Zoom out' : 'Zoom in ×10'}</button>}
          {revealed && !last && <button type="button" className="btn primary" onClick={() => { setI(i + 1); setRevealed(false); setZoom(false); setGuess(0.5); }}>Next number</button>}
          {revealed && last && <button type="button" className="btn primary" onClick={onDone}>On to practice</button>}
        </div>
        {revealed && (
          <div className={`feedback ${err <= 0.05 ? 'good' : 'crack'}`} role="status">
            {err <= 0.05 ? <strong>Close! </strong> : <strong>Off by about {fmt(Math.round(err * 100) / 100)}. </strong>}
            {fmt(v)} has {String(v).split('.')[1]?.length ?? 0} decimal places, but what matters is the tenths digit first. Zoom in to see the hundredths.
          </div>
        )}
        <p className="small muted">{close} of {i + (revealed ? 1 : 0)} guesses within 0.05</p>
      </div>
    </Frame>
  );
}

/* ---------- Recipe scaler (multiplying by numbers below 1) ---------- */
export function Scaler({ onDone, onPredict }: Done) {
  const rounds = [0.5, 1.5, 0.25, 0.75];
  const [i, setI] = useState(0);
  const [pred, setPred] = useState<'more' | 'less' | null>(null);
  const base = 400;
  const f = rounds[i];
  const result = base * f;
  const truth = f > 1 ? 'more' : 'less';
  return (
    <Frame title="Recipe scaler" sub="A recipe uses 400 g of pasta. Predict, then scale it.">
      <div className="card stack">
        <p className="prompt">400 g × {f}: more or less than 400 g?</p>
        <div className="row">
          {(['more', 'less'] as const).map((p) => (
            <button key={p} type="button" className="chip" aria-pressed={pred === p} disabled={pred !== null} onClick={() => { setPred(p); onPredict?.(); }}>{p === 'more' ? 'More' : 'Less'}</button>
          ))}
        </div>
        <div className="stack" style={{ gap: 6 }} aria-hidden={pred === null}>
          <div className="small muted">Original 400 g</div>
          <div className="bar" style={{ height: 22 }}><span style={{ width: `${(base / 800) * 100}%`, background: 'var(--ink-3)' }} /></div>
          <div className="small muted">Scaled × {f}</div>
          <div className="bar" style={{ height: 22 }}><span style={{ width: pred ? `${(result / 800) * 100}%` : '0%', transition: 'width 400ms ease' }} /></div>
        </div>
        {pred && (
          <div className={`feedback ${pred === truth ? 'good' : 'flag'}`} role="status">
            <strong>400 × {f} = {fmt(result)} g.</strong>{' '}
            {f < 1 ? `Multiplying by ${f} takes part of it, so you get less.` : `${f} is more than 1, so you get more.`}
            {pred !== truth && ' Multiplying does not always make bigger.'}
          </div>
        )}
        <div className="row">
          {pred && i < rounds.length - 1 && <button type="button" className="btn primary" onClick={() => { setI(i + 1); setPred(null); }}>Next amount</button>}
          {pred && i === rounds.length - 1 && <button type="button" className="btn primary" onClick={onDone}>On to practice</button>}
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Fraction bars (compare, equivalent, add) ---------- */
function Bar({ n, d, color = 'var(--brand)', label }: { n: number; d: number; color?: string; label: string }) {
  return (
    <div className="stack" style={{ gap: 4 }}>
      <div className="small muted">{label}</div>
      <div role="img" aria-label={`${n} of ${d} parts shaded`} style={{ display: 'flex', height: 40, border: '2px solid var(--ink)', borderRadius: 8, overflow: 'hidden' }}>
        {Array.from({ length: d }, (_, k) => (
          <div key={k} style={{ flex: 1, background: k < n ? color : 'var(--surface)', borderLeft: k ? '1.5px solid var(--ink)' : 'none' }} />
        ))}
      </div>
    </div>
  );
}

function FracLine({ points }: { points: { v: number; label: string; color: string }[] }) {
  const X = (v: number) => 20 + v * 560;
  return (
    <svg viewBox="0 0 600 70" width="100%" role="img" aria-label="Fractions on a number line from 0 to 1">
      <line x1="20" y1="30" x2="580" y2="30" style={{ stroke: 'var(--ink)', strokeWidth: 2.5 }} />
      {[0, 0.5, 1].map((t) => <g key={t}><line x1={X(t)} y1={20} x2={X(t)} y2={40} style={{ stroke: 'var(--ink-2)', strokeWidth: 1.5 }} /><text x={X(t)} y={62} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 13 }}>{t === 0.5 ? '½' : t}</text></g>)}
      {points.map((p, k) => <g key={k}><circle cx={X(p.v)} cy={30} r={8} style={{ fill: p.color }} /><text x={X(p.v)} y={12} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 13, fontWeight: 700 }}>{p.label}</text></g>)}
    </svg>
  );
}

export function FractionBars({ mode, onDone, onPredict }: Done & { mode: 'compare' | 'equiv' | 'add' }) {
  if (mode === 'compare') return <CompareFractions onDone={onDone} onPredict={onPredict} />;
  if (mode === 'equiv') return <EquivFractions onDone={onDone} onPredict={onPredict} />;
  return <AddFractions onDone={onDone} onPredict={onPredict} />;
}

function CompareFractions({ onDone, onPredict }: Done) {
  const rounds: [number, number][] = [[3, 5], [4, 8], [2, 6]];
  const [i, setI] = useState(0);
  const [pred, setPred] = useState<number | null>(null);
  const [a, b] = rounds[i];
  return (
    <Frame title="Share the bar" sub="Same bar, shared between different numbers of people. Predict which share is bigger.">
      <div className="card stack">
        <p className="prompt">Which is bigger: 1/{a} or 1/{b}?</p>
        <div className="row">
          {[a, b].map((x) => <button key={x} type="button" className="chip" aria-pressed={pred === x} disabled={pred !== null} onClick={() => { setPred(x); onPredict?.(); }}>1/{x}</button>)}
        </div>
        {pred !== null && (
          <>
            <Bar n={1} d={a} label={`1/${a}: one of ${a} parts`} />
            <Bar n={1} d={b} color="var(--amber)" label={`1/${b}: one of ${b} parts`} />
            <FracLine points={[{ v: 1 / a, label: `1/${a}`, color: 'var(--brand)' }, { v: 1 / b, label: `1/${b}`, color: 'var(--amber)' }]} />
            <div className={`feedback ${pred === a ? 'good' : 'flag'}`} role="status">
              <strong>1/{a} is bigger.</strong> More parts means smaller parts.{pred !== a && ' A bigger bottom number makes each piece smaller.'}
            </div>
            <div className="row">
              {i < rounds.length - 1 ? <button type="button" className="btn primary" onClick={() => { setI(i + 1); setPred(null); }}>Next pair</button>
                : <button type="button" className="btn primary" onClick={onDone}>On to practice</button>}
            </div>
          </>
        )}
      </div>
    </Frame>
  );
}

function EquivFractions({ onDone, onPredict }: Done) {
  const targets: [number, number][] = [[1, 2], [2, 3], [3, 4]];
  const [i, setI] = useState(0);
  const [d, setD] = useState(4);
  const [n, setN] = useState(1);
  const [a, b] = targets[i];
  const match = n * b === a * d && d !== b;
  useEffect(() => { if (match) onPredict?.(); }, [match]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Frame title="Build a matching fraction" sub={`Make a fraction the same size as ${a}/${b}, using different-sized parts.`}>
      <div className="card stack">
        <Bar n={a} d={b} label={`Target: ${a}/${b}`} color="var(--ink-3)" />
        <Bar n={Math.min(n, d)} d={d} label={`Yours: ${Math.min(n, d)}/${d}`} color={match ? 'var(--brand)' : 'var(--amber)'} />
        <div className="row" style={{ alignItems: 'flex-end' }}>
          <label className="field grow">Parts in the bar: {d}
            <input id="eq-d" type="range" min={2} max={12} value={d} onChange={(e) => { const v = Number(e.target.value); setD(v); setN((x) => Math.min(x, v)); }} />
          </label>
          <label className="field grow">Parts shaded: {Math.min(n, d)}
            <input id="eq-n" type="range" min={0} max={d} value={Math.min(n, d)} onChange={(e) => setN(Number(e.target.value))} />
          </label>
        </div>
        <FracLine points={[{ v: a / b, label: `${a}/${b}`, color: 'var(--ink-3)' }, { v: Math.min(n, d) / d, label: `${Math.min(n, d)}/${d}`, color: match ? 'var(--brand)' : 'var(--amber)' }]} />
        <div className={`feedback ${match ? 'good' : ''}`} role="status">
          {match ? <><strong>Match! {a}/{b} = {n}/{d}.</strong> Both top and bottom were multiplied by {d / b}.</> : 'Keep going: the two points need to land in the same place.'}
        </div>
        <div className="row">
          {match && i < targets.length - 1 && <button type="button" className="btn primary" onClick={() => { setI(i + 1); setD(4); setN(1); }}>Next target</button>}
          {match && i === targets.length - 1 && <button type="button" className="btn primary" onClick={onDone}>On to practice</button>}
          {!match && <button type="button" className="btn ghost" onClick={onDone}>Skip to practice</button>}
        </div>
      </div>
    </Frame>
  );
}

function AddFractions({ onDone, onPredict }: Done) {
  const sums: [number, number, number, number][] = [[1, 2, 1, 3], [1, 4, 1, 6]];
  const [i, setI] = useState(0);
  const [d, setD] = useState(4);
  const [a, b, c, e] = sums[i];
  const fits = d % b === 0 && d % e === 0;
  const n1 = (a * d) / b, n2 = (c * d) / e;
  useEffect(() => { if (fits) onPredict?.(); }, [fits]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Frame title="Cut to the same size" sub={`You can only add pieces of the same size. Find a number of parts that fits both ${a}/${b} and ${c}/${e}.`}>
      <div className="card stack">
        <Bar n={a} d={b} label={`${a}/${b}`} />
        <Bar n={c} d={e} color="var(--amber)" label={`${c}/${e}`} />
        <label className="field">Cut both bars into {d} equal parts
          <input id="add-d" type="range" min={2} max={12} value={d} onChange={(ev) => setD(Number(ev.target.value))} />
        </label>
        {fits ? (
          <>
            <div className="stack" style={{ gap: 4 }}>
              <div className="small muted">{a}/{b} + {c}/{e} = {n1}/{d} + {n2}/{d}</div>
              <div role="img" aria-label={`${n1 + n2} of ${d} parts`} style={{ display: 'flex', height: 40, border: '2px solid var(--ink)', borderRadius: 8, overflow: 'hidden' }}>
                {Array.from({ length: d }, (_, k) => <div key={k} style={{ flex: 1, background: k < n1 ? 'var(--brand)' : k < n1 + n2 ? 'var(--amber)' : 'var(--surface)', borderLeft: k ? '1.5px solid var(--ink)' : 'none' }} />)}
              </div>
            </div>
            <div className="feedback good" role="status"><strong>{n1}/{d} + {n2}/{d} = {n1 + n2}/{d}.</strong> Once the pieces are the same size, add the tops and keep the bottom.</div>
            <div className="row">
              {i < sums.length - 1 ? <button type="button" className="btn primary" onClick={() => { setI(i + 1); setD(4); }}>Next sum</button>
                : <button type="button" className="btn primary" onClick={onDone}>On to practice</button>}
            </div>
          </>
        ) : (
          <div className="feedback" role="status">{d % b !== 0 ? `${a}/${b} doesn’t split evenly into ${d} parts.` : `${c}/${e} doesn’t split evenly into ${d} parts.`} Try another number.</div>
        )}
      </div>
    </Frame>
  );
}

/* ---------- Balance scale (equals sign, two-step equations) ---------- */
function Scale({ tilt, left, right }: { tilt: number; left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div style={{ position: 'relative' }}>
      <svg viewBox="0 0 600 200" width="100%" role="img" aria-label={tilt === 0 ? 'The scale is level' : tilt > 0 ? 'The left side is heavier' : 'The right side is heavier'}>
        <path d="M300 60 L300 180" style={{ stroke: 'var(--ink)', strokeWidth: 6 }} />
        <path d="M250 186 L350 186" style={{ stroke: 'var(--ink)', strokeWidth: 6, strokeLinecap: 'round' }} />
        <g style={{ transform: `rotate(${-tilt}deg)`, transformOrigin: '300px 60px', transition: 'transform 500ms ease' }}>
          <line x1="70" y1="60" x2="530" y2="60" style={{ stroke: tilt === 0 ? 'var(--brand)' : 'var(--amber)', strokeWidth: 8, strokeLinecap: 'round' }} />
          <path d="M40 60 L100 60 L130 120 L10 120 Z" style={{ fill: 'var(--brand-soft)', stroke: 'var(--brand)', strokeWidth: 2 }} />
          <path d="M500 60 L560 60 L590 120 L470 120 Z" style={{ fill: 'var(--brand-soft)', stroke: 'var(--brand)', strokeWidth: 2 }} />
        </g>
        <circle cx="300" cy="60" r="10" style={{ fill: 'var(--ink)' }} />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 4 }}>
        <div className="card" style={{ flex: 1, padding: 12, textAlign: 'center' }}>{left}</div>
        <div className="card" style={{ flex: 1, padding: 12, textAlign: 'center' }}>{right}</div>
      </div>
    </div>
  );
}

export function BalanceScale({ mode, onDone, onPredict }: Done & { mode: 'box' | 'solve' }) {
  return mode === 'box' ? <BoxBalance onDone={onDone} onPredict={onPredict} /> : <SolveBalance onDone={onDone} onPredict={onPredict} />;
}

function BoxBalance({ onDone, onPredict }: Done) {
  const puzzles: [number, number, number][] = [[7, 5, 4], [6, 8, 9], [9, 3, 5]];
  const [i, setI] = useState(0);
  const [box, setBox] = useState(0);
  const [a, b, c] = puzzles[i];
  const diff = a + b - (box + c);
  const tilt = Math.max(-16, Math.min(16, diff * 2.5));
  useEffect(() => { if (diff === 0) onPredict?.(); }, [diff === 0]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Frame title="Balance the scale" sub="“=” means both sides weigh the same. Set the mystery box until the beam is level.">
      <div className="card stack">
        <p className="prompt num">{a} + {b} = ☐ + {c}</p>
        <Scale tilt={tilt} left={<span className="num" style={{ fontSize: 22, fontWeight: 700 }}>{a} + {b}</span>} right={<span className="num" style={{ fontSize: 22, fontWeight: 700 }}>☐ ({box}) + {c}</span>} />
        <label className="field">Mystery box: {box}
          <input id="box-val" type="range" min={0} max={20} value={box} onChange={(e) => setBox(Number(e.target.value))} />
        </label>
        <div className={`feedback ${diff === 0 ? 'good' : ''}`} role="status">
          {diff === 0 ? <><strong>Level!</strong> ☐ = {box}, because {a} + {b} = {a + b} and {box} + {c} = {a + b}.</> : diff > 0 ? 'The left side is heavier. Make the box heavier.' : 'The right side is heavier. Make the box lighter.'}
          {box === a + b && diff !== 0 && <> Careful: {a + b} is the answer to the left side, but the right side also has + {c}.</>}
        </div>
        <div className="row">
          {diff === 0 && i < puzzles.length - 1 && <button type="button" className="btn primary" onClick={() => { setI(i + 1); setBox(0); }}>Next puzzle</button>}
          {diff === 0 && i === puzzles.length - 1 && <button type="button" className="btn primary" onClick={onDone}>On to practice</button>}
        </div>
      </div>
    </Frame>
  );
}

function SolveBalance({ onDone, onPredict }: Done) {
  const eqs: [number, number, number][] = [[2, 3, 11], [3, 5, 20], [4, 1, 13]];
  const [i, setI] = useState(0);
  const [st, setSt] = useState({ xs: 2, ones: 3, right: 11, lopsided: false });
  const [a0] = eqs[i];
  const solved = st.xs === 1 && st.ones === 0 && !st.lopsided;
  const reset = (k: number) => setSt({ xs: eqs[k][0], ones: eqs[k][1], right: eqs[k][2], lopsided: false });
  useEffect(() => { if (solved) onPredict?.(); }, [solved]); // eslint-disable-line react-hooks/exhaustive-deps
  const cubes = (k: number) => <div className="row" style={{ gap: 4, justifyContent: 'center' }} aria-label={`${k} cubes`}>{Array.from({ length: Math.min(k, 24) }, (_, j) => <span key={j} style={{ width: 14, height: 14, borderRadius: 3, background: 'var(--amber)', display: 'inline-block' }} />)}</div>;
  const bags = (k: number) => <div className="row" style={{ gap: 6, justifyContent: 'center' }} aria-label={`${k} x bags`}>{Array.from({ length: k }, (_, j) => <span key={j} className="num" style={{ padding: '4px 10px', borderRadius: 8, background: 'var(--brand)', color: 'var(--brand-ink)', fontWeight: 700 }}>x</span>)}</div>;
  return (
    <Frame title="Solve it on the balance" sub="Get one x alone. Whatever you do to one side, do to the other.">
      <div className="card stack">
        <p className="prompt num">{st.xs > 1 ? st.xs : ''}x{st.ones ? ` + ${st.ones}` : ''} = {st.lopsided ? st.right : st.right}{st.lopsided ? '  (unbalanced!)' : ''}</p>
        <Scale tilt={st.lopsided ? -12 : 0} left={<div className="stack" style={{ gap: 6 }}>{bags(st.xs)}{cubes(st.ones)}</div>} right={cubes(st.right)} />
        <div className="row">
          <button type="button" className="btn" disabled={st.ones === 0 || st.lopsided || solved} onClick={() => setSt({ ...st, ones: st.ones - 1, right: st.right - 1 })}>Take 1 cube from both sides</button>
          <button type="button" className="btn ghost" disabled={st.ones === 0 || st.lopsided || solved} onClick={() => setSt({ ...st, ones: st.ones - 1, lopsided: true })}>Take 1 from the left only</button>
          <button type="button" className="btn" disabled={st.ones > 0 || st.xs === 1 || st.lopsided} onClick={() => setSt({ ...st, right: st.right / st.xs, xs: 1 })}>Share both sides into {st.xs} groups</button>
        </div>
        {st.lopsided && (
          <div className="feedback flag" role="status">
            <strong>The scale tipped.</strong> Taking from one side only breaks the balance. <button type="button" className="btn" style={{ marginLeft: 8, minHeight: 40 }} onClick={() => setSt({ ...st, ones: st.ones + 1, lopsided: false })}>Put it back</button>
          </div>
        )}
        {solved && <div className="feedback good" role="status"><strong>x = {st.right}.</strong> Check: {a0} × {st.right} + {eqs[i][1]} = {eqs[i][2]} ✓</div>}
        <div className="row">
          {solved && i < eqs.length - 1 && <button type="button" className="btn primary" onClick={() => { setI(i + 1); reset(i + 1); }}>Next equation</button>}
          {solved && i === eqs.length - 1 && <button type="button" className="btn primary" onClick={onDone}>On to practice</button>}
          {!solved && i > 0 && <button type="button" className="btn ghost" onClick={onDone}>Skip to practice</button>}
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Drone launch (linear graphs) ---------- */
export function DroneLaunch({ onDone, onPredict }: Done) {
  const [m, setM] = useState(1);
  const [b, setB] = useState(1);
  const [pred, setPred] = useState('');
  const [launched, setLaunched] = useState(false);
  const X = (x: number) => x * 70, Y = (y: number) => 392 - y * 28;
  const f = (x: number) => m * x + b;
  const rings: [number, number][] = [[2, 5], [4, 8], [6, 11]];
  const hits = rings.map(([rx, ry]) => Math.abs(f(rx) - ry) < 0.01);
  const nHits = hits.filter(Boolean).length;
  const pn = parseFloat(pred);
  const hasPred = !Number.isNaN(pn);
  let title = 'Lock in a prediction, then launch.';
  let body = 'The dashed arrow shows the first step of the climb. Where will the drone be by x = 6?';
  if (launched) {
    if (nHits === 3) { title = 'All three rings!'; body = 'y = 1.5x + 2 threads them: start at 2, climb 1.5 for every step across.'; }
    else if (m === 1.5) { const d = 2 - b; title = 'Right climb, wrong height.'; body = `Your path runs parallel to the rings: each one is ${fmt(Math.abs(d))} ${d > 0 ? 'above' : 'below'} you. Which slider shifts the whole line?`; }
    else if (b === 2) { title = 'Right launch height, wrong climb.'; body = `You rise ${fmt(m)} per step. Look at the rings: 2 across, 3 up.`; }
    else { title = `${nHits} of 3 rings.`; body = 'Compare neighbouring rings: how far up do they go for each step across?'; }
  }
  return (
    <Frame title="Drone launch" sub="Set the launch height and the climb per step to thread the drone through all three rings.">
      <div className="two">
        <div className="card stack" style={{ gap: 8 }}>
          <div className="row" style={{ justifyContent: 'space-between' }}><strong className="num">y = <span style={{ color: 'var(--brand-text)' }}>{fmt(m)}</span>x + <span style={{ color: 'var(--amber-text)' }}>{fmt(b)}</span></strong><span className="num" style={{ fontWeight: 700, color: nHits === 3 && launched ? 'var(--brand-text)' : 'var(--amber-text)' }}>{launched ? `${nHits} / 3 rings` : 'Ready'}</span></div>
          <svg viewBox="-34 -10 610 430" width="100%" role="img" aria-label={`Graph of y = ${fmt(m)}x + ${fmt(b)} with three rings`} style={{ overflow: 'hidden' }}>
            {Array.from({ length: 9 }, (_, k) => <line key={`v${k}`} x1={X(k)} y1={0} x2={X(k)} y2={392} style={{ stroke: 'var(--grid)' }} />)}
            {Array.from({ length: 15 }, (_, k) => <line key={`h${k}`} x1={0} y1={Y(k)} x2={560} y2={Y(k)} style={{ stroke: 'var(--grid)' }} />)}
            <line x1={0} y1={392} x2={560} y2={392} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
            <line x1={0} y1={0} x2={0} y2={392} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
            {Array.from({ length: 9 }, (_, k) => <text key={`xl${k}`} x={X(k)} y={410} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 12 }}>{k}</text>)}
            {[0, 2, 4, 6, 8, 10, 12, 14].map((k) => <text key={`yl${k}`} x={-8} y={Y(k) + 4} textAnchor="end" style={{ fill: 'var(--ink-2)', fontSize: 12 }}>{k}</text>)}
            <clipPath id="plot"><rect x={0} y={0} width={560} height={392} /></clipPath>
            <g clipPath="url(#plot)">
              <line x1={X(0)} y1={Y(b)} x2={X(1)} y2={Y(f(1))} style={{ stroke: 'var(--brand)', strokeWidth: 3, strokeDasharray: '6 6' }} />
              {launched && <line x1={X(0)} y1={Y(b)} x2={X(8)} y2={Y(f(8))} style={{ stroke: 'var(--brand)', strokeWidth: 4, strokeLinecap: 'round' }} />}
              {launched && <path d={`M${X(2)} ${Y(f(2))}H${X(4)}V${Y(f(4))}`} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.5, strokeDasharray: '4 3' }} />}
              {rings.map(([rx, ry], k) => <ellipse key={k} cx={X(rx)} cy={Y(ry)} rx={10} ry={22} style={{ fill: launched && hits[k] ? 'color-mix(in srgb, var(--brand) 35%, transparent)' : 'none', stroke: launched && hits[k] ? 'var(--brand)' : 'var(--amber)', strokeWidth: 4 }} />)}
              {hasPred && <line x1={X(6) - 18} y1={Y(pn)} x2={X(6) + 18} y2={Y(pn)} style={{ stroke: 'var(--amber-text)', strokeWidth: 3, strokeDasharray: '4 3' }} />}
              <g transform={`translate(${X(0) + 16} ${Y(b)})`}>
                <rect x={-12} y={-6} width={24} height={12} rx={4} style={{ fill: 'var(--ink)' }} />
                <ellipse cx={-14} cy={-10} rx={9} ry={3} style={{ fill: 'var(--ink-3)' }} />
                <ellipse cx={14} cy={-10} rx={9} ry={3} style={{ fill: 'var(--ink-3)' }} />
              </g>
            </g>
            {launched && <text x={X(3)} y={Y(f(2)) + 18} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 13 }}>across 2</text>}
            {launched && <text x={X(4) + 8} y={(Y(f(2)) + Y(f(4))) / 2 + 4} style={{ fill: 'var(--ink)', fontSize: 13 }}>up {fmt(2 * m)}</text>}
          </svg>
          <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
            <tbody>
              <tr><th scope="row" style={{ textAlign: 'left', padding: '4px 8px', color: 'var(--ink-2)' }}>x</th>{[0, 2, 4, 6, 8].map((x) => <td key={x} className="num" style={{ padding: '4px 10px', borderLeft: '1px solid var(--line)', textAlign: 'center' }}>{x}</td>)}</tr>
              <tr><th scope="row" style={{ textAlign: 'left', padding: '4px 8px', color: 'var(--ink-2)' }}>height</th>{[0, 2, 4, 6, 8].map((x) => <td key={x} className="num" style={{ padding: '4px 10px', borderLeft: '1px solid var(--line)', textAlign: 'center', fontWeight: 700 }}>{launched ? fmt(f(x)) : '?'}</td>)}</tr>
            </tbody>
          </table>
        </div>
        <div className="stack">
          <div className="card stack">
            <label className="field">Climb per step (m): <span className="num" style={{ color: 'var(--brand-text)' }}>{fmt(m)}</span>
              <input id="dr-m" type="range" min={-1} max={3} step={0.5} value={m} onChange={(e) => { setM(Number(e.target.value)); setLaunched(false); }} />
            </label>
            <label className="field">Launch height (b): <span className="num" style={{ color: 'var(--amber-text)' }}>{fmt(b)}</span>
              <input id="dr-b" type="range" min={0} max={8} step={1} value={b} onChange={(e) => { setB(Number(e.target.value)); setLaunched(false); }} />
            </label>
            <div className="card amber stack" style={{ padding: 14 }}>
              <label className="field" htmlFor="dr-pred">Predict first: at x = 6, how high is the drone?</label>
              <div className="row">
                <input id="dr-pred" type="number" value={pred} onChange={(e) => { setPred(e.target.value); setLaunched(false); }} style={{ width: 100 }} />
                <button type="button" className="btn dark grow" onClick={() => { setLaunched(true); onPredict?.(); }}>Launch</button>
              </div>
            </div>
          </div>
          <div className={`feedback ${launched ? (nHits === 3 ? 'good' : 'crack') : ''}`} role="status">
            <strong>{title}</strong> <span className="muted">{body}</span>
            {launched && hasPred && <p style={{ marginTop: 6, fontWeight: 700, color: 'var(--amber-text)' }}>{pn === f(6) ? `Your prediction (${fmt(pn)}) was spot on.` : `You predicted ${fmt(pn)}; the drone was at ${fmt(f(6))}.`}</p>}
          </div>
          <button type="button" className={`btn ${nHits === 3 && launched ? 'primary' : ''}`} onClick={onDone}>{nHits === 3 && launched ? 'On to practice' : 'Skip to practice'}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Zoom to the slope (differentiation) ---------- */
export function DerivativeZoom({ onDone, onPredict }: Done) {
  const f = (x: number) => x * x;
  const [x0, setX0] = useState(1);
  const [zoomIdx, setZoomIdx] = useState(0);
  const [pred, setPred] = useState('');
  const [measured, setMeasured] = useState(false);
  const zooms = [1, 2, 4, 8, 16];
  const zoom = zooms[zoomIdx];
  const w = 2 / zoom; // half-width of the window in x units
  const s = 250 / w; // px per unit (equal scaling)
  const X = (x: number) => 250 + (x - x0) * s;
  const Y = (y: number) => 160 - (y - f(x0)) * s;
  const pts = Array.from({ length: 121 }, (_, k) => x0 - w + (k / 120) * 2 * w).map((x) => `${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`).join(' ');
  const h = w / 2;
  const secant = (f(x0 + h) - f(x0 - h)) / (2 * h);
  const pn = parseFloat(pred);
  return (
    <Frame title="Zoom until the curve looks straight" sub="Zoom in on y = x² at a point. Up close every smooth curve looks like a straight line, and its slope is the derivative.">
      <div className="two">
        <div className="card stack">
          <svg viewBox="0 0 500 320" width="100%" role="img" aria-label={`Curve y = x squared around x = ${x0}, zoom ${zoom} times`}>
            <rect x="0" y="0" width="500" height="320" style={{ fill: 'var(--surface)' }} />
            <polyline points={pts} style={{ fill: 'none', stroke: 'var(--brand)', strokeWidth: 4 }} />
            <line x1={X(x0 - h)} y1={Y(f(x0 - h))} x2={X(x0 + h)} y2={Y(f(x0 + h))} style={{ stroke: 'var(--amber)', strokeWidth: 2, strokeDasharray: '6 4' }} />
            <circle cx={X(x0)} cy={Y(f(x0))} r={6} style={{ fill: 'var(--ink)' }} />
            <text x={12} y={22} style={{ fill: 'var(--ink-2)', fontSize: 14 }}>{`zoom ×${zoom} · window x = ${fmt(x0 - w)} to ${fmt(x0 + w)}`}</text>
          </svg>
          <div className="row" role="group" aria-label="Zoom level">
            {zooms.map((z, k) => <button key={z} type="button" className="chip" aria-pressed={zoomIdx === k} onClick={() => setZoomIdx(k)}>×{z}</button>)}
          </div>
          <p className="small muted">Dashed line: rise ÷ run across the window = <strong className="num">{fmt(Math.round(secant * 1000) / 1000)}</strong></p>
        </div>
        <div className="stack">
          <div className="card stack">
            <strong id="pt-label">Point on the curve</strong>
            <div className="row" role="group" aria-labelledby="pt-label">
              {[-1, 0.5, 1, 1.5, 2].map((v) => <button key={v} type="button" className="chip" aria-pressed={x0 === v} onClick={() => { setX0(v); setMeasured(false); setZoomIdx(0); }}>x = {fmt(v)}</button>)}
            </div>
            <div className="card amber stack" style={{ padding: 14 }}>
              <label className="field" htmlFor="dz-pred">Predict: what is the slope at x = {fmt(x0)}?</label>
              <div className="row">
                <input id="dz-pred" type="number" value={pred} onChange={(e) => setPred(e.target.value)} style={{ width: 100 }} />
                <button type="button" className="btn dark grow" onClick={() => { setZoomIdx(4); setMeasured(true); onPredict?.(); }}>Zoom all the way and measure</button>
              </div>
            </div>
          </div>
          {measured && (
            <div className="feedback good" role="status">
              <strong>Slope at x = {fmt(x0)} is {fmt(2 * x0)}.</strong> Up close the curve is a straight line with slope 2 × {fmt(x0)}. For y = x² the slope is always 2x.
              {!Number.isNaN(pn) && <p style={{ marginTop: 6, fontWeight: 700, color: 'var(--amber-text)' }}>{Math.abs(pn - 2 * x0) < 0.05 ? 'Your prediction was spot on.' : `You predicted ${fmt(pn)}.`}</p>}
            </div>
          )}
          <button type="button" className={`btn ${measured ? 'primary' : ''}`} onClick={onDone}>{measured ? 'On to practice' : 'Skip to practice'}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Rectangles under a curve (integration) ---------- */
export function RiemannSum({ onDone, onPredict }: Done) {
  const f = (x: number) => x * x;
  const [n, setN] = useState(3);
  const [pred, setPred] = useState('');
  const [revealed, setRevealed] = useState(false);
  const a = 0, b = 3, exact = 9;
  const dx = (b - a) / n;
  const X = (x: number) => 40 + (x / 3) * 440, Y = (y: number) => 270 - (y / 9) * 240;
  const rects = Array.from({ length: n }, (_, k) => { const x = a + k * dx; const hgt = f(x + dx / 2); return { x, hgt }; });
  const sum = rects.reduce((acc, r) => acc + r.hgt * dx, 0);
  const pts = Array.from({ length: 61 }, (_, k) => (k / 60) * 3).map((x) => `${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`).join(' ');
  const pn = parseFloat(pred);
  return (
    <Frame title="Fill the area with rectangles" sub="Estimate the area under y = x² from 0 to 3 with rectangles. More, thinner rectangles get closer to the exact area.">
      <div className="two">
        <div className="card stack">
          <svg viewBox="0 0 500 300" width="100%" role="img" aria-label={`${n} rectangles under y = x squared, total ${fmt(Math.round(sum * 100) / 100)}`}>
            {rects.map((r, k) => <rect key={k} x={X(r.x)} y={Y(r.hgt)} width={X(r.x + dx) - X(r.x)} height={270 - Y(r.hgt)} style={{ fill: 'color-mix(in srgb, var(--amber) 45%, transparent)', stroke: 'var(--amber-text)', strokeWidth: 1 }} />)}
            <polyline points={pts} style={{ fill: 'none', stroke: 'var(--brand)', strokeWidth: 3.5 }} />
            <line x1={40} y1={270} x2={490} y2={270} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
            <line x1={40} y1={20} x2={40} y2={270} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
            {[0, 1, 2, 3].map((t) => <text key={t} x={X(t)} y={290} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 13 }}>{t}</text>)}
            {[0, 3, 6, 9].map((t) => <text key={t} x={32} y={Y(t) + 4} textAnchor="end" style={{ fill: 'var(--ink-2)', fontSize: 13 }}>{t}</text>)}
          </svg>
          <label className="field">Rectangles: {n}
            <input id="rs-n" type="range" min={1} max={60} value={n} onChange={(e) => setN(Number(e.target.value))} />
          </label>
          <p className="num" style={{ fontWeight: 700 }}>Total of rectangles ≈ {fmt(Math.round(sum * 1000) / 1000)}</p>
        </div>
        <div className="stack">
          <div className="card amber stack">
            <label className="field" htmlFor="rs-pred">Predict the exact area before you slide all the way</label>
            <div className="row">
              <input id="rs-pred" type="number" value={pred} onChange={(e) => setPred(e.target.value)} style={{ width: 100 }} />
              <button type="button" className="btn dark grow" onClick={() => { setN(60); setRevealed(true); onPredict?.(); }}>Use 60 rectangles</button>
            </div>
          </div>
          {revealed && (
            <div className="feedback good" role="status">
              <strong>The exact area is {exact}.</strong> Integrating gives it directly: ∫₀³ x² dx = [x³/3]₀³ = 27/3 = 9. The rectangles approach 9 as they get thinner.
              {!Number.isNaN(pn) && <p style={{ marginTop: 6, fontWeight: 700, color: 'var(--amber-text)' }}>{Math.abs(pn - exact) < 0.5 ? 'Your prediction was spot on.' : `You predicted ${fmt(pn)}.`}</p>}
            </div>
          )}
          <button type="button" className={`btn ${revealed ? 'primary' : ''}`} onClick={onDone}>{revealed ? 'On to practice' : 'Skip to practice'}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Bit switches (binary) ---------- */
const PLACES = [128, 64, 32, 16, 8, 4, 2, 1];
const BIT_TASKS: { goal: number; title: string; ask: string; answer: number; explain: string }[] = [
  { goal: 13, title: 'Make 13', ask: 'Predict first: how many switches will be on when the total is 13?', answer: 3, explain: '13 = 8 + 4 + 1, so three switches are on: 0000 1101. Start from the biggest place that fits and work down.' },
  { goal: 200, title: 'Make 200', ask: 'Predict first: what is the biggest place value you will need for 200?', answer: 128, explain: '200 = 128 + 64 + 8, so 1100 1000. 128 fits into 200, leaving 72; 64 fits, leaving 8; then 8.' },
  { goal: 255, title: 'The biggest number', ask: 'Predict first: what is the biggest number 8 bits can hold?', answer: 255, explain: 'All eight switches on: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255, which is 2⁸ − 1. With 0 as well, 8 bits can show 256 different values.' }
];
const nibbles = (v: number) => { const s = v.toString(2).padStart(8, '0'); return `${s.slice(0, 4)} ${s.slice(4)}`; };

export function BitSwitches({ onDone, onPredict }: Done) {
  const [i, setI] = useState(0);
  const [value, setValue] = useState(0);
  const [pred, setPred] = useState('');
  const [locked, setLocked] = useState(false);
  const t = BIT_TASKS[i];
  const solved = locked && value === t.goal;
  const last = i === BIT_TASKS.length - 1;
  const allDone = solved && last;
  const on = PLACES.filter((p) => value & p);
  const pn = parseFloat(pred);
  const flip = (p: number) => setValue((v) => v ^ p);
  return (
    <Frame title="Flip the bits" sub="Each switch is one bit. A switch that is on adds its place value; the places double from right to left.">
      <div className="two">
        <div className="card stack">
          <p className="prompt">{t.title}</p>
          <div className="bits-row" role="group" aria-label="Eight bit switches, place values 128 down to 1">
            {PLACES.map((p) => (
              <div key={p} className="bit-col">
                <span className="small muted num">{p}</span>
                <button type="button" role="switch" className="bitswitch num" data-bit={p} aria-checked={(value & p) !== 0} aria-label={`${p}s bit`} disabled={!locked || solved} onClick={() => flip(p)}>{value & p ? 1 : 0}</button>
              </div>
            ))}
          </div>
          <div className="bits-total" role="status" aria-live="polite">
            <span className="num muted">{nibbles(value)}</span>
            <strong className="num">{on.length > 1 ? `${on.join(' + ')} = ` : ''}<span data-testid="bits-value">{value}</span></strong>
          </div>
          {!locked && <p className="small muted">Lock in a prediction first; then the switches unlock.</p>}
          {locked && !solved && (
            <p className="small muted">{value < t.goal ? `${value} is too small: switch on a bigger place that still fits.` : `${value} is too big: switch one off.`}</p>
          )}
          {locked && <div className="row"><button type="button" className="btn ghost" disabled={solved || value === 0} onClick={() => setValue(0)}>All off</button></div>}
        </div>
        <div className="stack">
          <div className="card amber stack" style={{ padding: 14 }}>
            <label className="field" htmlFor="bits-pred">{t.ask}</label>
            <div className="row">
              <input id="bits-pred" type="number" inputMode="numeric" value={pred} disabled={locked} onChange={(e) => setPred(e.target.value)} style={{ width: 100 }} />
              <button type="button" className="btn dark grow" disabled={locked} onClick={() => { setLocked(true); onPredict?.(); }}>Lock in and start flipping</button>
            </div>
          </div>
          {solved && (
            <div className="feedback good" role="status">
              <strong>{t.goal} = {nibbles(t.goal)}.</strong> {t.explain}
              {!Number.isNaN(pn) && <p style={{ marginTop: 6, fontWeight: 700, color: 'var(--amber-text)' }}>{pn === t.answer ? `Your prediction (${fmt(pn)}) was spot on.` : `You predicted ${fmt(pn)}; the answer is ${t.answer}.`}</p>}
            </div>
          )}
          {solved && !last && <button type="button" className="btn primary" onClick={() => { setI(i + 1); setValue(0); setPred(''); setLocked(false); }}>Next challenge</button>}
          <button type="button" className={`btn ${allDone ? 'primary' : 'ghost'}`} onClick={onDone}>{allDone ? 'On to practice' : 'Skip to practice'}</button>
          <p className="small muted">Challenge {i + 1} of {BIT_TASKS.length}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Logic gates (truth tables, prediction, mystery box) ---------- */
type GateTask =
  | { kind: 'fill'; gate: GateName; title: string; text: string }
  | { kind: 'predict'; answer: GateName; title: string; ask: string }
  | { kind: 'mystery'; secret: GateName; title: string };
const GATE_TASKS: Record<'logic' | 'circuits', GateTask[]> = {
  logic: [
    { kind: 'fill', gate: 'AND', title: 'Fill in the AND table', text: 'Pick AND, then switch A and B to try all four combinations. Each one you try fills a row of the truth table.' },
    { kind: 'predict', answer: 'XOR', title: 'Exactly one', ask: 'Predict: which gate is on only when exactly one input is on?' },
    { kind: 'predict', answer: 'NAND', title: 'Off only when both are on', ask: 'Predict: which gate is off only when both inputs are on?' }
  ],
  circuits: [
    { kind: 'predict', answer: 'XOR', title: 'Exactly one', ask: 'Predict: which gate is on only when exactly one input is on?' },
    { kind: 'mystery', secret: 'NOR', title: 'Mystery box 1' },
    { kind: 'mystery', secret: 'NAND', title: 'Mystery box 2' }
  ]
};

export function LogicGates({ mode, onDone, onPredict }: Done & { mode: 'logic' | 'circuits' }) {
  const tasks = GATE_TASKS[mode];
  const [i, setI] = useState(0);
  const [gate, setGate] = useState<GateName>('AND');
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [tried, setTried] = useState<Record<string, string[]>>({});
  const [pick, setPick] = useState<GateName | null>(null);
  const [locked, setLocked] = useState(false);
  const [wrong, setWrong] = useState<GateName | null>(null);
  const [right, setRight] = useState(false);
  const t = tasks[i];
  const mystery = t.kind === 'mystery';
  const shown: GateName = mystery ? t.secret : gate;
  const tableKey = mystery ? `mystery-${i}` : gate;
  const single = !mystery && gate === 'NOT';
  const bIn = single ? 0 : b;
  const q = gateOut(shown, a, bIn);
  const rowKey = `${a}${bIn}`;
  useEffect(() => {
    setTried((tr) => (tr[tableKey]?.includes(rowKey) ? tr : { ...tr, [tableKey]: [...(tr[tableKey] ?? []), rowKey] }));
  }, [tableKey, rowKey]);
  const full = (key: string, g: GateName) => gateRows(g).every(([x, y]) => tried[key]?.includes(`${x}${y}`));
  const done = t.kind === 'fill' ? full(t.gate, t.gate) : t.kind === 'predict' ? locked && full(t.answer, t.answer) : right;
  const last = i === tasks.length - 1;
  const allDone = done && last;
  const next = () => { setI(i + 1); setPick(null); setLocked(false); setWrong(null); setRight(false); setA(0); setB(0); };
  const rows = gateRows(shown);
  const seen = tried[tableKey] ?? [];
  return (
    <Frame title={mode === 'logic' ? 'Switch the inputs, watch the lamp' : 'Gates and mystery boxes'} sub="Each gate turns its inputs (on = 1, off = 0) into one output. A truth table lists the output for every combination of inputs.">
      <div className="two">
        <div className="card stack">
          <p className="prompt">{t.title}</p>
          <svg viewBox="0 0 340 120" width="100%" role="img" aria-label={`${mystery ? 'Mystery gate' : `${gate} gate`} with A ${a}${single ? '' : `, B ${b}`}: the lamp is ${q ? 'on' : 'off'}`} style={{ maxWidth: 460 }}>
            <g transform="translate(128 30)">
              <GateWithWires gate={shown} a={a} b={bIn} q={q} lead={64} mystery={mystery} />
              {(mystery ? [12, 36] : IN_Y(gate)).map((y, k) => <text key={k} x={-72} y={y + 5} textAnchor="end" style={{ fill: 'var(--ink)', fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700 }}>{k ? `B = ${b}` : `A = ${a}`}</text>)}
              {!mystery && <text x={OUT_X[gate] / 2} y={70} textAnchor="middle" style={{ fill: 'var(--brand-text)', fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700 }}>{gate}</text>}
              <g transform={`translate(${(mystery ? 60 : OUT_X[gate]) + 64 + 14} 24)`}>
                {q === 1 && <circle r={24} style={{ fill: 'color-mix(in srgb, var(--amber) 35%, transparent)' }} />}
                <circle r={15} style={{ fill: q ? 'var(--amber)' : 'var(--fog)', stroke: 'var(--ink)', strokeWidth: 2 }} />
                <text y={44} textAnchor="middle" style={{ fill: q ? 'var(--amber-text)' : 'var(--ink-2)', fontSize: 13, fontWeight: 700 }}>{q ? 'ON' : 'OFF'}</text>
              </g>
            </g>
          </svg>
          <div className="row" role="group" aria-label="Inputs">
            <button type="button" role="switch" className="chip" data-input="A" aria-checked={a === 1} aria-pressed={a === 1} onClick={() => setA(a ? 0 : 1)}>A is {a ? 'on (1)' : 'off (0)'}</button>
            {!single && <button type="button" role="switch" className="chip" data-input="B" aria-checked={b === 1} aria-pressed={b === 1} onClick={() => setB(b ? 0 : 1)}>B is {b ? 'on (1)' : 'off (0)'}</button>}
          </div>
          {!mystery && (
            <div className="stack" style={{ gap: 6 }}>
              <strong id="gate-pick" className="small">Gate</strong>
              <div className="row" role="group" aria-labelledby="gate-pick" style={{ gap: 8 }}>
                {GATE_NAMES.map((g) => <button key={g} type="button" className="chip" data-gate={g} aria-pressed={gate === g} onClick={() => setGate(g)}>{g}</button>)}
              </div>
              <p className="small muted">{gate}: {GATE_RULE[gate]}.</p>
            </div>
          )}
        </div>
        <div className="stack">
          <div className="card stack" style={{ padding: 14 }}>
            <strong className="small">{mystery ? 'Mystery box truth table' : `${gate} truth table`}</strong>
            <table className="truth" aria-label={mystery ? 'Mystery box truth table' : `${gate} truth table`}>
              <thead><tr><th scope="col">A</th>{!(rows.length === 2) && <th scope="col">B</th>}<th scope="col">Q</th></tr></thead>
              <tbody>
                {rows.map(([x, y]) => {
                  const k = `${x}${y}`;
                  const known = seen.includes(k);
                  return (
                    <tr key={k} className={k === rowKey ? 'now' : undefined}>
                      <td className="num">{x}</td>{rows.length !== 2 && <td className="num">{y}</td>}
                      <td className="num q" data-row={k}>{known ? gateOut(shown, x, y) : '?'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="small muted">{seen.length} of {rows.length} rows tried</p>
          </div>
          {t.kind === 'fill' && <p className="small">{t.text}</p>}
          {t.kind === 'predict' && (
            <div className="card amber stack" style={{ padding: 14 }}>
              <strong id={`gp-${i}`}>{t.ask}</strong>
              <div className="row" role="group" aria-labelledby={`gp-${i}`} style={{ gap: 8 }}>
                {GATE_NAMES.map((g) => <button key={g} type="button" className="chip" data-guess={g} aria-pressed={pick === g} disabled={locked} onClick={() => setPick(g)}>{g}</button>)}
              </div>
              <button type="button" className="btn dark" disabled={locked} onClick={() => { setLocked(true); onPredict?.(); }}>{pick ? 'Lock in' : 'Not sure: show me'}</button>
            </div>
          )}
          {t.kind === 'predict' && locked && (
            <div className={`feedback ${done ? 'good' : 'crack'}`} role="status">
              {done
                ? <><strong>Checked: {t.answer} is {GATE_RULE[t.answer]}.</strong>{pick && <p style={{ marginTop: 6, fontWeight: 700, color: 'var(--amber-text)' }}>{pick === t.answer ? 'Your prediction was spot on.' : `You predicted ${pick}.`}</p>}</>
                : <><strong>It is {t.answer}.</strong> Now check it: pick {t.answer} and try all {gateRows(t.answer).length} rows.</>}
            </div>
          )}
          {mystery && (
            <div className="card amber stack" style={{ padding: 14 }}>
              <strong id={`gm-${i}`}>Switch A and B to test the box. Which gate is inside?</strong>
              <div className="row" role="group" aria-labelledby={`gm-${i}`} style={{ gap: 8 }}>
                {GATE_NAMES.filter((g) => g !== 'NOT').map((g) => <button key={g} type="button" className="chip" data-guess={g} aria-pressed={pick === g} disabled={right} onClick={() => { setPick(g); setWrong(null); }}>{g}</button>)}
              </div>
              <button type="button" className="btn dark" disabled={!pick || right} onClick={() => { onPredict?.(); if (pick === t.secret) setRight(true); else setWrong(pick); }}>Check my answer</button>
            </div>
          )}
          {mystery && (right || wrong) && (
            <div className={`feedback ${right ? 'good' : 'crack'}`} role="status">
              {right
                ? <><strong>Yes, it is {t.secret}:</strong> {GATE_RULE[t.secret]}.</>
                : (() => {
                    const clash = gateRows(t.secret).find(([x, y]) => gateOut(t.secret, x, y) !== gateOut(wrong!, x, y))!;
                    const k = `${clash[0]}${clash[1]}`;
                    return <><strong>Not {wrong}.</strong> {seen.includes(k) ? `Look at A = ${clash[0]}, B = ${clash[1]}: the box gave ${gateOut(t.secret, clash[0], clash[1])}, but ${wrong} gives ${gateOut(wrong!, clash[0], clash[1])}.` : `Try A = ${clash[0]}, B = ${clash[1]} and compare.`}</>;
                  })()}
            </div>
          )}
          {done && !last && <button type="button" className="btn primary" onClick={next}>Next challenge</button>}
          <button type="button" className={`btn ${allDone ? 'primary' : 'ghost'}`} onClick={onDone}>{allDone ? 'On to practice' : 'Skip to practice'}</button>
          <p className="small muted">Challenge {i + 1} of {tasks.length}</p>
        </div>
      </div>
    </Frame>
  );
}
