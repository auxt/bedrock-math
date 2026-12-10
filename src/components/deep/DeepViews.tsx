import { useState } from 'react';
import type { DeepBlock, Field, TopicDeep } from '../../data/deep';
import { Rich, plain, useSpeech } from '../learn/LearnCard';
import { VisualView } from '../learn/Visuals';
import { CodeText, EditorKeysHelp, PythonWindow } from '../python/PythonWindow';
import './deep.css';

export const FIELD_LABEL: Record<Field, string> = {
  everyday: 'Everyday life', sport: 'Sport', nature: 'Nature', travel: 'Travel', music: 'Music', games: 'Games', cooking: 'Cooking',
  science: 'Science', health: 'Health', environment: 'Environment', physics: 'Physics', engineering: 'Engineering', economics: 'Economics',
  technology: 'Technology', art: 'Art and design'
};

/** Steps that appear one at a time, with "Show all". */
export function Reveal({ steps, done, start = 0, nextLabel = 'Next step' }: { steps: string[]; done: JSX.Element; start?: number; nextLabel?: string }) {
  const [n, setN] = useState(start);
  return (
    <>
      {n > 0 && <ol className="steps">{steps.slice(0, n).map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>}
      {n >= steps.length ? done : (
        <div className="row">
          <button type="button" className="btn deep-next" onClick={() => setN((x) => x + 1)}>{n === 0 ? 'Show the first step' : nextLabel}</button>
          <button type="button" className="btn ghost deep-all" onClick={() => setN(steps.length)}>Show all</button>
        </div>
      )}
    </>
  );
}

export function Check({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="card amber stack deep-check">
      <div className="eyebrow">Check yourself</div>
      <p><Rich text={q} /></p>
      {open ? <p className="feedback good"><Rich text={a} /></p> : <div className="row"><button type="button" className="btn" onClick={() => setOpen(true)}>Show the answer</button><span className="small muted">Have a go first, in your head or on paper.</span></div>}
    </section>
  );
}

function Block({ b, label }: { b: DeepBlock; label: string }) {
  switch (b.t) {
    case 'p': return <p className="deep-p"><Rich text={b.text} /></p>;
    case 'note': return <aside className="deep-note"><Rich text={b.text} /></aside>;
    case 'visual': return <VisualView v={b.v} label={label} />;
    case 'check': return <Check q={b.q} a={b.a} />;
    case 'example': return (
      <section className="card stack learn-example deep-example">
        <div className="eyebrow">Worked example · {b.title}</div>
        <p className="deep-q"><Rich text={b.question} /></p>
        <Reveal steps={b.steps} done={<p className="feedback good"><strong>Answer:</strong> <Rich text={b.answer} /></p>} />
      </section>
    );
    default: return null;
  }
}

const blockText = (b: DeepBlock) => b.t === 'p' || b.t === 'note' ? [b.text] : b.t === 'example' ? [`Worked example: ${b.title}.`, b.question, ...b.steps, `Answer: ${b.answer}`] : b.t === 'check' ? [`Check yourself: ${b.q}`] : [];

export function Lectures({ id, name, deep, at }: { id: string; name: string; deep: TopicDeep; at: number }) {
  const n = Math.min(Math.max(0, at), deep.lectures.length - 1);
  const L = deep.lectures[n];
  const { supported, speaking, speak } = useSpeech();
  const href = (k: number) => `#explain-${id}/lectures/${k + 1}`;
  return (
    <div className="deep-lectures">
      <nav className="deep-toc" aria-label="Lectures">
        <div className="eyebrow">Lecture series · {deep.lectures.length} lectures</div>
        <ol>{deep.lectures.map((x, k) => <li key={k}><a href={href(k)} aria-current={k === n ? 'page' : undefined}><span className="k">{k + 1}</span><span>{x.title.replace(/^Lecture \d+:\s*/, '')}</span></a></li>)}</ol>
      </nav>
      <article className="stack deep-lecture" key={n} aria-labelledby={`lec-${id}-${n}`}>
        <div className="stack" style={{ gap: 6 }}>
          <div className="eyebrow">{name} · lecture {n + 1} of {deep.lectures.length}</div>
          <h2 id={`lec-${id}-${n}`}>{L.title}</h2>
          <p className="muted">{L.summary}</p>
          {supported && <div className="row"><button type="button" className="btn" aria-pressed={speaking} onClick={() => speak(plain([L.title, ...L.blocks.flatMap(blockText)].join(' ')))}>{speaking ? 'Stop reading' : 'Read it to me'}</button></div>}
        </div>
        {L.blocks.map((b, i) => <Block key={`${n}-${i}`} b={b} label={`Diagram for ${L.title}`} />)}
        <div className="row deep-pager">
          {n > 0 ? <a className="btn" href={href(n - 1)}>Previous lecture</a> : <a className="btn ghost" href={`#explain-${id}`}>Back to the overview</a>}
          {n < deep.lectures.length - 1
            ? <a className="btn primary" href={href(n + 1)}>Next: lecture {n + 2}</a>
            : deep.scenarios.length ? <a className="btn primary" href={`#explain-${id}/real-life`}>Next: real-life examples</a> : null}
        </div>
      </article>
    </div>
  );
}

export function RealLife({ id, deep }: { id: string; deep: TopicDeep }) {
  return (
    <div className="stack deep-real">
      <p className="muted">Real situations worked through with real numbers. Read the setup, have a go yourself, then step through the working.</p>
      {deep.scenarios.map((s, i) => (
        <article key={i} className="card stack deep-scenario" aria-labelledby={`scn-${id}-${i}`}>
          <div className="row" style={{ gap: 8 }}><span className="pill brand">{FIELD_LABEL[s.field] ?? s.field}</span><span className="small muted">Example {i + 1} of {deep.scenarios.length}</span></div>
          <h3 id={`scn-${id}-${i}`}>{s.title}</h3>
          <p className="deep-p"><Rich text={s.setup} /></p>
          <Reveal steps={s.steps} done={<>
            <p className="feedback good"><strong>Result:</strong> <Rich text={s.result} /></p>
            <aside className="deep-note"><strong>Why it matters:</strong> <Rich text={s.insight} /></aside>
          </>} />
        </article>
      ))}
      {deep.python.examples.length > 0 && <div className="row"><a className="btn primary" href={`#explain-${id}/python`}>Next: try it in Python</a></div>}
    </div>
  );
}

export function PythonTab({ deep }: { deep: TopicDeep }) {
  return (
    <div className="stack deep-python">
      <EditorKeysHelp />
      <div className="card stack py-text">
        <p><CodeText text={deep.python.intro} /></p>
        <p className="small muted">Every box below is real Python running on this device. Change the code and press Run (or Ctrl/Cmd + Enter). New to Python? <a href="#python">The Python course</a> starts from <code className="py-inline">print("Hello World!")</code>.</p>
      </div>
      {deep.python.examples.map((ex, i) => (
        <article key={i} className="card stack deep-pyex">
          <div className="eyebrow">Python example {i + 1} of {deep.python.examples.length}</div>
          <h3>{ex.title}</h3>
          <ul className="deep-explain py-text">{ex.explain.map((t, k) => <li key={k}><CodeText text={t} /></li>)}</ul>
          <PythonWindow code={ex.code} expected={ex.output} label={ex.title} />
          <div className="stack" style={{ gap: 6 }}>
            <h4>Try this</h4>
            <ul className="deep-try py-text">{ex.tryThis.map((t, k) => <li key={k}><CodeText text={t} /></li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}
