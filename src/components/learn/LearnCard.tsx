import { Fragment, useEffect, useMemo, useState } from 'react';
import { BY_ID, MISCONCEPTIONS } from '../../data/concepts';
import { LESSONS } from '../../data/lessons';
import { useDevice } from '../../engine/device';
import type { Band, Item } from '../../engine/types';
import { TutorPanel } from '../TutorPanel';
import { VisualView } from './Visuals';
import './learn.css';

/** Renders the tiny markup used in lesson text: **bold** and `formula`. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return <>{parts.map((p, i) => p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('`') ? <span key={i} className="formula">{p.slice(1, -1)}</span> : <Fragment key={i}>{p}</Fragment>)}</>;
}

export const plain = (s: string) => s.replace(/\*\*|`/g, '').replace(/−/g, ' minus ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/²/g, ' squared').replace(/³/g, ' cubed').replace(/√/g, ' root ');

export function useSpeech() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => () => { if (supported) window.speechSynthesis.cancel(); }, [supported]);
  function speak(text: string) {
    if (!supported) return;
    const s = window.speechSynthesis;
    if (speaking) { s.cancel(); setSpeaking(false); return; }
    const u = new SpeechSynthesisUtterance(text);
    const voices = s.getVoices();
    u.voice = voices.find((v) => v.lang === 'en-GB') ?? voices.find((v) => v.lang.startsWith('en')) ?? null;
    u.lang = u.voice?.lang ?? 'en-GB';
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    s.cancel();
    s.speak(u);
    setSpeaking(true);
  }
  return { supported, speaking, speak };
}

export function LearnCard({ id, band, onStart, startLabel = 'Next: try it' }: { id: string; band: Band; onStart?: () => void; startLabel?: string }) {
  const concept = BY_ID[id];
  const L = LESSONS[id];
  const [shown, setShown] = useState(1);
  const [tutor, setTutor] = useState(false);
  const tutorOn = useDevice().tutor.provider !== 'off';
  const { supported, speaking, speak } = useSpeech();
  const item: Item | null = useMemo(() => L ? ({
    conceptId: id, prompt: `Learning the idea of ${concept.name}. Worked example: ${plain(L.example.question)}`,
    options: [{ label: plain(L.example.answer), correct: true }], steps: L.example.steps.map(plain), nudge: plain(L.big)
  }) : null, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!L) return null;
  const script = [concept.name + '.', L.big, ...L.sections.flatMap((s) => [s.title + '.', ...s.body]), 'Worked example.', L.example.question, ...L.example.steps, 'Answer: ' + L.example.answer].map(plain).join(' ');
  const exampleDone = shown > L.example.steps.length;

  return (
    <article className="learn stack" aria-labelledby={`learn-${id}-title`}>
      <div className="learn-head card">
        <div className="learn-big">
          <div className="eyebrow">Learn · the big idea</div>
          <h2 id={`learn-${id}-title`} style={{ marginTop: 4 }}>{concept.name}</h2>
          <p className="big-idea"><Rich text={L.big} /></p>
          <div className="row" style={{ marginTop: 4 }}>
            {supported && <button type="button" className="btn" onClick={() => speak(script)} aria-pressed={speaking}>{speaking ? 'Stop reading' : 'Read it to me'}</button>}
            {tutorOn && item && <button type="button" className="btn" onClick={() => setTutor((t) => !t)}>{tutor ? 'Hide the tutor' : 'Ask the AI tutor'}</button>}
          </div>
        </div>
        {L.visual && <VisualView v={L.visual} label={`Diagram for ${concept.name}`} />}
      </div>

      {tutor && item && <TutorPanel ctx={{ item, band, revealed: true, tried: [], picked: null }} onClose={() => setTutor(false)} chips={['Explain the big idea another way', 'Give me an everyday example', 'What should I learn first?']} />}

      <div className="learn-grid">
        <div className="stack">
          {L.sections.map((s) => (
            <section key={s.title} className="card stack learn-section">
              <h3>{s.title}</h3>
              {s.body.map((b, i) => <p key={i}><Rich text={b} /></p>)}
            </section>
          ))}
          <section className="card stack learn-example" aria-live="polite">
            <div className="eyebrow">Worked example</div>
            <p className="prompt" style={{ fontSize: '1.25rem' }}><Rich text={L.example.question} /></p>
            <ol className="steps">{L.example.steps.slice(0, shown).map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>
            {exampleDone
              ? <p className="feedback good"><strong>Answer:</strong> <Rich text={L.example.answer} /></p>
              : <div className="row"><button type="button" className="btn" onClick={() => setShown((n) => n + 1)}>Next step</button><button type="button" className="btn ghost" onClick={() => setShown(L.example.steps.length + 1)}>Show all</button></div>}
          </section>
        </div>
        <aside className="stack">
          <section className="card stack learn-watch">
            <h3>Watch out for</h3>
            {L.watch.map((w, i) => (
              <div key={i} className="stack" style={{ gap: 4 }}>
                <p><strong>{w.misc && MISCONCEPTIONS[w.misc] ? MISCONCEPTIONS[w.misc].name : 'A common mix-up'}:</strong> <Rich text={w.mistake} /></p>
                <p className="small muted"><Rich text={w.fix} /></p>
              </div>
            ))}
          </section>
          <section className="card stack">
            <h3>Key words</h3>
            <dl className="words">{L.words.map(([t, d]) => <Fragment key={t}><dt>{t}</dt><dd><Rich text={d} /></dd></Fragment>)}</dl>
          </section>
          <section className="card stack">
            <h3>Where it’s used</h3>
            <p className="small">{concept.why}</p>
          </section>
          <section className="card amber stack">
            <h3>Think about it</h3>
            <p className="small"><Rich text={L.think} /></p>
          </section>
        </aside>
      </div>
      {onStart && <div className="row learn-next"><button type="button" className="btn primary" onClick={onStart}>{startLabel}</button><span className="small muted">You can come back to this page any time from the steps at the top.</span></div>}
    </article>
  );
}
