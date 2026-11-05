import { useState, type ReactNode } from 'react';
import { fmt } from '../../data/gen-utils';
import { update } from '../../engine/store';
import type { Band, Item } from '../../engine/types';
import { Question } from '../Question';
import './missions.css';

export interface MissionSlider {
  id: string;
  label: string; // full label including the current value, e.g. "Park length: 120 m"
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  lockedUntilPredict?: boolean; // hidden until the learner has made a prediction
  valueText?: string; // spoken value for screen readers when the number alone is unclear
}

export interface NumberPredict {
  kind: 'number';
  prompt: string;
  unit: string;
  truth: () => number;
  relTol?: number; // relative tolerance for "great estimate" (default 0.1)
  absTol?: number; // or absolute tolerance, whichever is kinder
  dp?: number; // decimal places to show the true answer with
  say?: (v: number) => string; // how to read a value aloud, e.g. v => `day ${v}`
}

export interface ChoicePredict {
  kind: 'choice';
  prompt: string;
  choices: { id: string; label: string }[];
  truth: () => string;
}

export interface ShellProps {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  sliders: MissionSlider[];
  chart: (revealed: boolean) => ReactNode;
  readout?: (revealed: boolean) => ReactNode;
  predict: NumberPredict | ChoicePredict;
  reveal: () => ReactNode; // live explanation once predicted (follows the sliders)
  explore: string; // nudge to keep moving the sliders after the reveal
  generalise: Item;
  reflectPlaceholder: string;
  band: Band;
  onDone: (reflection: string) => void;
}

type Guess = { value: string; truth: number | string; ok: boolean; close: boolean; err?: number; key: string };

export function MissionShell(p: ShellProps) {
  const [stage, setStage] = useState<'model' | 'general' | 'reflect'>('model');
  const [input, setInput] = useState('');
  const [guess, setGuess] = useState<Guess | null>(null);
  const [scored, setScored] = useState(false);
  const [text, setText] = useState('');
  const revealed = guess !== null;
  // Settings the prediction depended on (sliders that were there before predicting)
  const settingsKey = p.sliders.filter((s) => !s.lockedUntilPredict).map((s) => s.value).join('|');
  const moved = guess !== null && guess.key !== settingsKey;
  const inputId = `mp-${p.eyebrow.length}-${p.title.length}`;

  function lockNumber() {
    const pr = p.predict as NumberPredict;
    const v = Number(input.replace(',', '.').replace('−', '-'));
    if (!input.trim() || !Number.isFinite(v)) return;
    const t = pr.truth();
    const err = t === 0 ? Math.abs(v) : Math.abs(v - t) / Math.abs(t);
    const absOk = pr.absTol !== undefined && Math.abs(v - t) <= pr.absTol;
    const ok = err <= (pr.relTol ?? 0.1) || absOk;
    setGuess({ value: fmt(v), truth: t, ok, close: !ok && err <= 0.25, err, key: settingsKey });
    award();
  }

  function lockChoice(id: string) {
    const t = (p.predict as ChoicePredict).truth();
    setGuess({ value: id, truth: t, ok: id === t, close: false, key: settingsKey });
    award();
  }

  function award() {
    if (scored) return;
    setScored(true);
    update((d) => { d.points += 5; });
  }

  const visibleSliders = p.sliders.filter((s) => !s.lockedUntilPredict || revealed);

  return (
    <div className="stack" style={{ gap: 16 }}>
      <div>
        <div className="eyebrow">{p.eyebrow}</div>
        <h2 style={{ marginTop: 4 }}>{p.title}</h2>
        <div className="muted" style={{ marginTop: 4 }}>{p.intro}</div>
      </div>
      {stage === 'model' && (
        <div className="two">
          <div className="card stack mission-chart">
            {p.chart(revealed)}
            {p.readout && <div className="num mission-readout">{p.readout(revealed)}</div>}
          </div>
          <div className="stack">
            {visibleSliders.length > 0 && (
              <div className="card stack">
                {visibleSliders.map((s) => (
                  <label key={s.id} className="field" htmlFor={`ms-${s.id}`}>{s.label}
                    <input id={`ms-${s.id}`} type="range" min={s.min} max={s.max} step={s.step} value={s.value}
                      aria-valuetext={s.valueText} onChange={(e) => s.onChange(Number(e.target.value))} />
                  </label>
                ))}
              </div>
            )}
            {!revealed ? (
              <div className="card amber stack">
                <strong id={`${inputId}-q`}>Predict first: {p.predict.prompt}</strong>
                {p.predict.kind === 'number' ? (
                  <form className="row" onSubmit={(e) => { e.preventDefault(); lockNumber(); }}>
                    <span className="mission-input">
                      <input id={inputId} type="text" inputMode="decimal" aria-labelledby={`${inputId}-q`} value={input}
                        onChange={(e) => setInput(e.target.value)} placeholder="Your guess" autoComplete="off" />
                      <span className="unit">{p.predict.unit}</span>
                    </span>
                    <button type="submit" className="btn dark" disabled={!input.trim() || !Number.isFinite(Number(input.replace(',', '.').replace('−', '-')))}>Lock it in</button>
                  </form>
                ) : (
                  <div className="row" role="group" aria-labelledby={`${inputId}-q`}>
                    {p.predict.choices.map((c) => <button key={c.id} type="button" className="chip" onClick={() => lockChoice(c.id)}>{c.label}</button>)}
                  </div>
                )}
                <p className="small" style={{ color: 'var(--amber-text)' }}>A guess is fine. Predicting first makes the answer stick, even when it’s off.</p>
              </div>
            ) : (
              <div className={`feedback ${guess.ok ? 'good' : 'crack'} pop`} role="status">
                {moved
                  ? <><strong>Exploring: the numbers below follow the sliders.</strong><p className="small muted" style={{ marginTop: 4 }}>Your prediction, for the earlier settings: {verdict(p.predict, guess).replace(' Here’s why:', '')}</p></>
                  : <strong>{verdict(p.predict, guess)}</strong>}
                <div style={{ marginTop: 6 }}>{p.reveal()}</div>
                <p className="small muted" style={{ marginTop: 8 }}>{p.explore}</p>
                <button type="button" className="btn ghost" style={{ marginTop: 8, minHeight: 40 }} onClick={() => { setGuess(null); setInput(''); }}>Try another prediction</button>
              </div>
            )}
            {revealed && <button type="button" className="btn primary" onClick={() => setStage('general')}>Generalise it</button>}
          </div>
        </div>
      )}
      {stage === 'general' && (
        <div className="card"><Question item={p.generalise} mode="practise" band={p.band} onDone={() => setStage('reflect')} nextLabel="Last step" /></div>
      )}
      {stage === 'reflect' && (
        <div className="card stack">
          <label className="field" htmlFor="m-why">Where could this help you or someone you know?</label>
          <textarea id="m-why" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder={p.reflectPlaceholder} />
          <p className="small muted">A sentence or two in your own words. It’s for you, and it helps the idea stick.</p>
          <div className="row"><button type="button" className="btn primary" onClick={() => p.onDone(text.trim())}>Finish Mission</button></div>
        </div>
      )}
    </div>
  );
}

function verdict(pr: NumberPredict | ChoicePredict, g: Guess): string {
  if (pr.kind === 'choice') {
    const said = pr.choices.find((c) => c.id === g.value)?.label ?? g.value;
    const real = pr.choices.find((c) => c.id === g.truth)?.label ?? String(g.truth);
    return g.ok ? `Spot on: it ${real.toLowerCase()}.` : `You said “${said}”. It actually ${real.toLowerCase()}.`;
  }
  const show = (v: number) => (pr.say ? pr.say(v) : `${fmt(+v.toFixed(pr.dp ?? 1))}${pr.unit === '%' ? '' : ' '}${pr.unit}`.trim());
  const t = show(g.truth as number);
  const mine = show(Number(g.value.replace('−', '-')));
  const pct = Math.round((g.err ?? 0) * 100);
  if (g.ok) return pct <= 1 ? `Spot on: ${t}.` : `Great estimate: within ${Math.max(pct, 1)}% of the real answer, ${t}.`;
  if (g.close) return `Close: you said ${mine}, the real answer is ${t} (off by ${pct}%).`;
  return `You said ${mine}. The real answer is ${t}. Here’s why:`;
}
