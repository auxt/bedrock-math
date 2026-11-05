import { useState } from 'react';
import { fmt } from '../data/items';
import type { Band, Item } from '../engine/types';
import { Question } from './Question';

const BUS_PACE = 2.5; // minutes per km once the bus is moving

const GENERALISE: Item = {
  conceptId: 'lingraph',
  prompt: 'Bike: a minutes per km. Bus: w minutes to get going, then b per km. At what distance d do they tie?',
  options: [
    { label: 'd = w ÷ (a − b)', correct: true },
    { label: 'd = w × (a − b)', correct: false, misc: 'wrong-inverse' },
    { label: 'd = (a − b) ÷ w', correct: false, misc: 'wrong-inverse' },
    { label: 'd = w + a − b', correct: false, misc: 'add-instead' }
  ],
  steps: ['Bike time: a × d. Bus time: w + b × d', 'They tie when a × d = w + b × d', 'Subtract b × d: (a − b) × d = w', 'Divide: d = w ÷ (a − b)'],
  nudge: 'Write both times as rules, then set them equal.',
  context: 'Generalise it'
};

export function MissionBikeBus({ band, onDone }: { band: Band; onDone: (reflection: string) => void }) {
  const [dist, setDist] = useState(4);
  const [wait, setWait] = useState(10);
  const [pace, setPace] = useState(4);
  const [pred, setPred] = useState<'bike' | 'bus' | 'tie' | null>(null);
  const [stage, setStage] = useState<'model' | 'general' | 'reflect'>('model');
  const [text, setText] = useState('');
  const bike = pace * dist;
  const bus = wait + BUS_PACE * dist;
  const tie = wait / (pace - BUS_PACE);
  const truth = Math.abs(bike - bus) < 0.01 ? 'tie' : bike < bus ? 'bike' : 'bus';
  const X = (d: number) => 40 + d * 50, Y = (t: number) => 230 - t * 3.6;
  return (
    <div className="stack" style={{ gap: 16 }}>
      <div>
        <div className="eyebrow">Mission · getting around</div>
        <h2 style={{ marginTop: 4 }}>Bike or bus?</h2>
        <p className="muted" style={{ marginTop: 4 }}>The bike goes straight from your door. The bus is faster once it’s moving, but you have to walk to the stop and wait.</p>
      </div>
      {stage === 'model' && (
        <div className="two">
          <div className="card stack">
            <div className="row">
              <span className="pill">Bike: {fmt(pace)} min per km</span>
              <span className="pill amber">Bus: {wait} min to get going, then {BUS_PACE} min per km</span>
            </div>
            <svg viewBox="0 0 560 270" width="100%" role="img" aria-label={`Bike line and bus line; they meet at about ${fmt(Math.round(tie * 10) / 10)} km`}>
              {[0, 10, 20, 30, 40, 50, 60].map((t) => <g key={t}><line x1={40} y1={Y(t)} x2={540} y2={Y(t)} style={{ stroke: 'var(--grid)' }} /><text x={32} y={Y(t) + 4} textAnchor="end" style={{ fill: 'var(--ink-2)', fontSize: 11 }}>{t}</text></g>)}
              {[0, 2, 4, 6, 8, 10].map((d) => <text key={d} x={X(d)} y={248} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 11 }}>{d}</text>)}
              <text x={290} y={266} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 12 }}>distance to school (km)</text>
              <text x={44} y={14} style={{ fill: 'var(--ink-2)', fontSize: 12 }}>minutes</text>
              <line x1={40} y1={230} x2={540} y2={230} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
              <line x1={40} y1={20} x2={40} y2={230} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
              <line x1={X(dist)} y1={20} x2={X(dist)} y2={230} style={{ stroke: 'var(--brand)', strokeDasharray: '4 3' }} />
              <text x={X(dist) + 4} y={30} style={{ fill: 'var(--brand-text)', fontSize: 12 }}>your trip</text>
              {pred && (
                <>
                  <line x1={X(0)} y1={Y(0)} x2={X(10)} y2={Y(pace * 10)} style={{ stroke: 'var(--ink)', strokeWidth: 3.5 }} />
                  <line x1={X(0)} y1={Y(wait)} x2={X(10)} y2={Y(wait + BUS_PACE * 10)} style={{ stroke: 'var(--amber)', strokeWidth: 3.5 }} />
                  {tie > 0 && tie <= 10 && <circle cx={X(tie)} cy={Y(pace * tie)} r={6} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2.5 }} />}
                  <circle cx={X(dist)} cy={Y(bike)} r={5} style={{ fill: 'var(--ink)' }} />
                  <circle cx={X(dist)} cy={Y(bus)} r={5} style={{ fill: 'var(--amber)' }} />
                </>
              )}
            </svg>
            {pred && <p className="num" style={{ fontWeight: 700 }}>Bike: time = {fmt(pace)}d · Bus: time = {wait} + {BUS_PACE}d</p>}
          </div>
          <div className="stack">
            <div className="card stack">
              <label className="field">How far is school? {fmt(dist)} km
                <input id="m-dist" type="range" min={1} max={10} step={0.5} value={dist} onChange={(e) => setDist(Number(e.target.value))} />
              </label>
              <label className="field">Walk to the stop plus wait: {wait} min
                <input id="m-wait" type="range" min={5} max={15} step={1} value={wait} onChange={(e) => setWait(Number(e.target.value))} />
              </label>
              <label className="field">Your cycling pace: {fmt(pace)} min per km
                <input id="m-pace" type="range" min={3} max={6} step={0.5} value={pace} onChange={(e) => setPace(Number(e.target.value))} />
              </label>
            </div>
            {!pred ? (
              <div className="card amber stack">
                <strong>Predict first: for your trip, which is faster?</strong>
                <div className="row">
                  {(['bike', 'bus', 'tie'] as const).map((p) => <button key={p} type="button" className="chip" onClick={() => setPred(p)}>{p === 'bike' ? 'Bike' : p === 'bus' ? 'Bus' : 'About the same'}</button>)}
                </div>
              </div>
            ) : (
              <div className={`feedback ${pred === truth ? 'good' : 'crack'}`} role="status">
                <strong>{truth === 'bike' ? 'Bike wins' : truth === 'bus' ? 'Bus wins' : 'Dead heat'}: {fmt(bike)} min by bike, {fmt(bus)} min by bus.</strong>{' '}
                {tie > 0 && tie <= 10 ? `They tie at about ${fmt(Math.round(tie * 10) / 10)} km. Below that the bike wins; above it the bus does.` : 'With these numbers the bike wins at every distance on the chart.'}
                <p className="small muted" style={{ marginTop: 6 }}>Move the sliders: what happens to the tie point when the wait is only 5 minutes?</p>
              </div>
            )}
            {pred && <button type="button" className="btn primary" onClick={() => setStage('general')}>Generalise it</button>}
          </div>
        </div>
      )}
      {stage === 'general' && (
        <div className="card"><Question item={GENERALISE} mode="practise" band={band} onDone={() => setStage('reflect')} nextLabel="Last step" /></div>
      )}
      {stage === 'reflect' && (
        <div className="card stack">
          <label className="field" htmlFor="m-why">Where could this help you or someone you know?</label>
          <textarea id="m-why" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="My friend lives 8 km away, so…" />
          <p className="small muted">A sentence or two in your own words. It’s for you, and it helps the idea stick.</p>
          <div className="row"><button type="button" className="btn primary" onClick={() => onDone(text.trim())}>Finish Mission</button></div>
        </div>
      )}
    </div>
  );
}
