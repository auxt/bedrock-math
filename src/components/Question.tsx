import { useMemo, useState } from 'react';
import { MISCONCEPTIONS } from '../data/concepts';
import { useDevice } from '../engine/device';
import type { Band, Confidence, Item } from '../engine/types';
import { TutorPanel } from './TutorPanel';

export type QMode = 'diagnostic' | 'practise' | 'check' | 'review';

export interface QResult { correct: boolean; conf: Confidence; misc?: string; tries: number; hintsUsed: number }

interface Props {
  item: Item;
  mode: QMode;
  band: Band;
  fadedSteps?: number; // practise: show the first n worked steps above the options
  onDone: (r: QResult) => void;
  nextLabel?: string;
}

const LETTERS = ['A', 'B', 'C', 'D'];
const CONFS: { id: Confidence; label: string }[] = [
  { id: 'sure', label: 'Sure' }, { id: 'think', label: 'Think so' }, { id: 'guess', label: 'Guessing' }
];

const PRAISE: Record<Band, string> = { explorer: 'Clever thinking!', climber: 'Nice.', studio: 'Correct.' };

export function Question({ item, mode, band, fadedSteps, onDone, nextLabel = 'Next' }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const [conf, setConf] = useState<Confidence | null>(null);
  const [checked, setChecked] = useState(false);
  const [wrong, setWrong] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [hint, setHint] = useState(0);
  const [tutorOpen, setTutorOpen] = useState(false);
  const tutorOn = useDevice().tutor.provider !== 'off';
  const multiTry = mode === 'practise';
  const needsConf = !multiTry;
  const correctIndex = item.options.findIndex((o) => o.correct);
  const trapMisc = useMemo(() => item.options.find((o) => o.misc)?.misc, [item]);

  const ready = picked !== null && (!needsConf || conf !== null);
  const finished = multiTry ? solved : checked;
  const chosen = picked !== null ? item.options[picked] : null;

  function check() {
    if (picked === null) return;
    if (multiTry) {
      if (item.options[picked].correct) setSolved(true);
      else setWrong((w) => [...w, picked]);
    } else {
      setChecked(true);
    }
  }

  function done() {
    const firstWrong = multiTry ? (wrong.length ? item.options[wrong[0]] : undefined) : (chosen && !chosen.correct ? chosen : undefined);
    onDone({
      correct: multiTry ? wrong.length === 0 : !!chosen?.correct,
      conf: conf ?? 'think',
      misc: firstWrong?.misc,
      tries: wrong.length + 1,
      hintsUsed: hint
    });
  }

  const lastWrong = multiTry && wrong.length && !solved ? item.options[wrong[wrong.length - 1]] : null;
  // Tests stay tests: in placement, checks and reviews the tutor only opens once the answer is in.
  const tutorAvailable = tutorOn && (multiTry || checked);
  const revealed = multiTry ? solved || hint >= 4 : checked;
  const tried = multiTry ? wrong : checked && picked !== null && !item.options[picked].correct ? [picked] : [];

  return (
    <div className="stack" style={{ gap: 18 }}>
      {item.context && <span className="pill brand" style={{ alignSelf: 'flex-start' }}>{item.context}</span>}
      <p className="prompt" id="q-prompt">{item.prompt}</p>
      {fadedSteps !== undefined && fadedSteps > 0 && (
        <div className="card" style={{ background: 'var(--surface-2)' }}>
          <div className="eyebrow" style={{ marginBottom: 6 }}>Started for you</div>
          <ol className="steps">{item.steps.slice(0, fadedSteps).map((s, i) => <li key={i}>{s}</li>)}<li className="muted">Your turn: pick the answer.</li></ol>
        </div>
      )}
      <div className="options" role="group" aria-labelledby="q-prompt">
        {item.options.map((o, i) => {
          const isWrong = wrong.includes(i) || (checked && picked === i && !o.correct);
          const isRight = (solved && o.correct) || (checked && o.correct) || (hint >= 4 && o.correct);
          return (
            <button key={i} type="button" className={`option${isRight ? ' is-right' : ''}${isWrong ? ' is-wrong' : ''}`}
              aria-pressed={picked === i} disabled={finished || wrong.includes(i)} onClick={() => setPicked(i)}>
              <span className="letter">{LETTERS[i]}</span>
              <span className="label">{o.label}</span>
            </button>
          );
        })}
      </div>

      {needsConf && !checked && (
        <div className="stack" style={{ gap: 8 }}>
          <div style={{ fontWeight: 700 }} id="conf-label">How sure are you?</div>
          <div className="row" role="group" aria-labelledby="conf-label">
            {CONFS.map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={conf === c.id} onClick={() => setConf(c.id)}>{c.label}</button>
            ))}
          </div>
        </div>
      )}

      {lastWrong && (
        <div className="feedback flag" role="status">
          <strong>{lastWrong.misc ? MISCONCEPTIONS[lastWrong.misc].name + '.' : 'Not quite.'}</strong>{' '}
          {lastWrong.misc ? MISCONCEPTIONS[lastWrong.misc].student : 'Have another look, or climb the hint ladder.'}
        </div>
      )}

      {finished && <Feedback item={item} mode={mode} band={band} correct={multiTry ? true : !!chosen?.correct} conf={conf} misc={chosen && !chosen.correct ? chosen.misc : undefined} firstTry={wrong.length === 0} />}

      {multiTry && !solved && (
        <div className="card stack" style={{ gap: 10 }}>
          <h3>Hint ladder</h3>
          <div className="ladder">
            <button type="button" className="rung" onClick={() => setHint((h) => Math.max(h, 1))}><span className="n">1</span>Nudge</button>
            {hint >= 1 && <p className="hint-text">{item.nudge}</p>}
            <button type="button" className="rung" disabled={hint < 1} onClick={() => setHint((h) => Math.max(h, 2))}><span className="n">2</span>The trap people fall into</button>
            {hint >= 2 && <p className="hint-text">{trapMisc ? MISCONCEPTIONS[trapMisc].student : 'Check each option against the question one at a time.'}</p>}
            <button type="button" className="rung" disabled={hint < 2} onClick={() => setHint((h) => Math.max(h, 3))}><span className="n">3</span>Show the first steps</button>
            {hint >= 3 && <ol className="steps hint-text">{item.steps.slice(0, Math.max(1, item.steps.length - 1)).map((s, i) => <li key={i}>{s}</li>)}</ol>}
            <button type="button" className="rung" disabled={hint < 3 || wrong.length < 2} onClick={() => setHint(4)}>
              <span className="n">4</span>Full solution{wrong.length < 2 ? ' · after 2 tries' : ''}
            </button>
            {hint >= 4 && <ol className="steps hint-text">{item.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>}
          </div>
        </div>
      )}

      {tutorAvailable && (tutorOpen
        ? <TutorPanel ctx={{ item, band, revealed, tried, picked }} onClose={() => setTutorOpen(false)} />
        : <button type="button" className="btn tutor-open" onClick={() => setTutorOpen(true)}>{multiTry && !solved ? 'Ask the AI tutor' : 'Ask the AI tutor why'}</button>)}

      <div className="row">
        {!finished && <button type="button" className="btn dark" disabled={!ready} onClick={check}>Check</button>}
        {multiTry && !solved && hint >= 4 && (
          <button type="button" className="btn" onClick={() => { setPicked(correctIndex); setSolved(true); }}>I’ve read it, continue</button>
        )}
        {finished && <button type="button" className="btn primary" onClick={done} autoFocus>{nextLabel}</button>}
      </div>
    </div>
  );
}

function Feedback({ item, mode, band, correct, conf, misc, firstTry }: {
  item: Item; mode: QMode; band: Band; correct: boolean; conf: Confidence | null; misc?: string; firstTry: boolean
}) {
  if (mode === 'practise') {
    return (
      <div className="feedback good pop" role="status">
        <strong>{firstTry ? PRAISE[band] : 'You got there.'}</strong>{' '}
        {firstTry ? 'Here is the reasoning, step by step:' : 'Sticking with it counts. Here is the full reasoning:'}
        <ol className="steps" style={{ marginTop: 8 }}>{item.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
      </div>
    );
  }
  const sure = conf === 'sure';
  if (correct && sure) return <div className="feedback good pop" role="status"><strong>Solid.</strong> Right, and you knew it. {item.steps[item.steps.length - 1]}</div>;
  if (correct) return <div className="feedback crack pop" role="status"><strong>Right, but cracked.</strong> You weren’t sure, so this will come back in a few days before it counts as solid.</div>;
  if (misc && sure) {
    const m = MISCONCEPTIONS[misc];
    return (
      <div className="feedback flag pop" role="status">
        <span className="pill flag">Interesting answer</span>
        <p style={{ marginTop: 8 }}><strong>{m.name}.</strong> {m.student}</p>
        <ol className="steps" style={{ marginTop: 8 }}>{item.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
        <p className="small muted" style={{ marginTop: 8 }}>Confident mistakes are the easiest to fix. This one is flagged on your map.</p>
      </div>
    );
  }
  return (
    <div className="feedback pop" role="status">
      <strong>{misc ? MISCONCEPTIONS[misc].name + '.' : 'Not this time.'}</strong> {misc ? MISCONCEPTIONS[misc].student : 'Here is how it works:'}
      <ol className="steps" style={{ marginTop: 8 }}>{item.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
    </div>
  );
}
