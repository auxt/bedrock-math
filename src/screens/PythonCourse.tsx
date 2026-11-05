import { useEffect, useState } from 'react';
import { COURSE, type CourseLesson, type CourseUnit } from '../data/course';
import { BackIcon } from '../components/Icons';
import { CodeText, EditorKeysHelp, PythonWindow, usePyStatus } from '../components/python/PythonWindow';
import { isHosted } from '../engine/runtime';
import { update } from '../engine/store';
import type { AppState } from '../engine/types';
import '../components/deep/deep.css';
import './python-course.css';

const LEVELS: { key: CourseUnit['level']; title: string; blurb: string }[] = [
  { key: 'basics', title: 'Basics', blurb: 'Your first programs: printing, variables, decisions, loops and functions.' },
  { key: 'intermediate', title: 'Intermediate', blurb: 'The tools for maths: lists, the math module, NumPy and charts.' },
  { key: 'modelling', title: 'Modelling', blurb: 'Numerical methods, then models from physics, engineering and economics.' }
];

const FLAT: { unit: CourseUnit; unitNo: number; lesson: CourseLesson }[] = COURSE.flatMap((unit, u) => unit.lessons.map((lesson) => ({ unit, unitNo: u + 1, lesson })));

function markDone(key: string, points = 0) {
  update((d) => {
    const done = new Set(d.pythonDone ?? []);
    if (done.has(key)) return;
    done.add(key);
    d.pythonDone = [...done];
    d.points += points;
  });
}

const lessonDone = (done: Set<string>, l: CourseLesson) => done.has(l.id);

function StatusNote() {
  const s = usePyStatus();
  if (s.phase === 'unavailable') return <p className="small py-unavail">{s.detail} Python runs in the Bedrock web app on a computer, iPad or phone.</p>;
  if (s.phase === 'starting') return <p className="small muted">{s.detail}</p>;
  if (s.phase === 'ready' || s.phase === 'running') return <p className="small muted">Python is running on this device{s.source === 'local' ? ', and works offline' : ''}.</p>;
  return <p className="small muted">Python runs right here, on this device{isHosted() ? '' : '. The first run downloads it once (about 16 MB); after that it works offline'}.</p>;
}

export function PythonHome({ state }: { state: AppState }) {
  const done = new Set(state.pythonDone ?? []);
  const total = FLAT.length;
  const finished = FLAT.filter((x) => lessonDone(done, x.lesson)).length;
  const next = FLAT.find((x) => !lessonDone(done, x.lesson));
  return (
    <div className="container">
      <div className="stack" style={{ gap: 6 }}>
        <div className="eyebrow">Python course</div>
        <h1>Python, from Hello World to modelling</h1>
        <p className="muted">Start with <code className="py-inline">print("Hello World!")</code> and finish by building the models used in physics, engineering and economics. Every example runs here: read it, run it, change it, run it again.</p>
        <StatusNote />
      </div>
      {total > 0 ? (
        <div className="card stack py-progress">
          <div className="row"><strong className="grow">{finished} of {total} lessons finished</strong>{next && <a className="btn primary" href={`#python/${next.lesson.id}`}>{finished ? 'Carry on' : 'Start with lesson 1'}: {next.lesson.title}</a>}</div>
          <div className="bar" aria-hidden="true"><span style={{ width: `${total ? (100 * finished) / total : 0}%` }} /></div>
        </div>
      ) : <div className="card"><p>The course is being written. Come back soon.</p></div>}
      {LEVELS.map((lv) => {
        const units = COURSE.map((u, i) => ({ u, n: i + 1 })).filter((x) => x.u.level === lv.key);
        if (!units.length) return null;
        return (
          <section key={lv.key} className="stack" aria-labelledby={`lv-${lv.key}`}>
            <div className="stack" style={{ gap: 2 }}><h2 id={`lv-${lv.key}`}>{lv.title}</h2><p className="small muted">{lv.blurb}</p></div>
            <div className="py-units">
              {units.map(({ u, n }) => {
                const d = u.lessons.filter((l) => lessonDone(done, l)).length;
                return (
                  <article key={u.id} className="card stack py-unit">
                    <div className="py-unit-head"><span className="eyebrow">Unit {n}</span><span className="small muted">{d} of {u.lessons.length} done</span></div>
                    <h3>{u.title}</h3>
                    <p className="small muted"><CodeText text={u.summary} /></p>
                    <ol className="py-lessons">
                      {u.lessons.map((l) => <li key={l.id}><a href={`#python/${l.id}`} className={lessonDone(done, l) ? 'done' : undefined}><span className="tick" aria-hidden="true">{lessonDone(done, l) ? '✓' : ''}</span><span>{l.title}</span>{lessonDone(done, l) && <span className="sr"> (finished)</span>}</a></li>)}
                    </ol>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Exercise({ lessonId, k, n, ex, done }: { lessonId: string; k: number; n: number; ex: CourseLesson['exercises'][number]; done: boolean }) {
  const [hint, setHint] = useState(false);
  const [sol, setSol] = useState(false);
  return (
    <article className="card stack py-exercise">
      <div className="eyebrow">Exercise {k + 1} of {n}</div>
      <p className="py-text"><CodeText text={ex.task} /></p>
      <PythonWindow code={ex.starter} stdin={ex.stdin} expected={ex.output} mode="exercise" label={`Exercise ${k + 1}`} passed={done}
        onPass={() => markDone(`${lessonId}/${k + 1}`, 5)} />
      <div className="row">
        <button type="button" className="btn ghost" aria-expanded={hint} onClick={() => setHint((x) => !x)}>{hint ? 'Hide the hint' : 'Show a hint'}</button>
        <button type="button" className="btn ghost" aria-expanded={sol} onClick={() => setSol((x) => !x)}>{sol ? 'Hide the solution' : 'Show a solution'}</button>
      </div>
      {hint && <p className="hint-text py-text"><CodeText text={ex.hint} /></p>}
      {sol && <div className="stack"><p className="small muted">One way to do it. Yours can be different and still be right, as long as it prints the same thing.</p><PythonWindow code={ex.solution} stdin={ex.stdin} expected={ex.output} title="A solution" /></div>}
    </article>
  );
}

export function PythonLesson({ state, lessonId }: { state: AppState; lessonId: string }) {
  const i = FLAT.findIndex((x) => x.lesson.id === lessonId);
  const done = new Set(state.pythonDone ?? []);
  const exKeys = i >= 0 ? FLAT[i].lesson.exercises.map((_, k) => `${lessonId}/${k + 1}`) : [];
  const allDone = exKeys.length > 0 && exKeys.every((k) => done.has(k));
  useEffect(() => { if (allDone && !done.has(lessonId)) markDone(lessonId); }, [allDone]); // eslint-disable-line react-hooks/exhaustive-deps
  if (i < 0) return <div className="container"><a className="back" href="#python"><BackIcon /> Python course</a><p>That lesson isn’t in the course.</p></div>;
  const { unit, unitNo, lesson } = FLAT[i];
  const prev = FLAT[i - 1], next = FLAT[i + 1];
  const pos = unit.lessons.indexOf(lesson);
  return (
    <div className="container py-lesson">
      <EditorKeysHelp />
      <div className="topbar">
        <a className="back" href="#python"><BackIcon /> Python course</a>
        <span className="small muted grow">Unit {unitNo} · {unit.title} · lesson {pos + 1} of {unit.lessons.length}</span>
        {done.has(lesson.id) && <span className="pill solid">Finished</span>}
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>{lesson.title}</h1>
        <p className="muted"><CodeText text={lesson.summary} /></p>
      </div>
      <div className="stack py-blocks">
        {lesson.blocks.map((b, k) => {
          if (b.t === 'p') return <p key={k} className="deep-p py-text"><CodeText text={b.text} /></p>;
          if (b.t === 'note') return <aside key={k} className="deep-note py-text"><CodeText text={b.text} /></aside>;
          return (
            <div key={k} className="stack py-codeblock">
              {b.title && <h3>{b.title}</h3>}
              <PythonWindow code={b.code} stdin={b.stdin} expected={b.output} label={b.title ?? `${lesson.title}, example ${k + 1}`} />
              {b.explain && b.explain.length > 0 && <ul className="deep-explain py-text">{b.explain.map((t, j) => <li key={j}><CodeText text={t} /></li>)}</ul>}
            </div>
          );
        })}
      </div>
      {lesson.exercises.length > 0 && (
        <section className="stack" aria-labelledby="py-ex-title">
          <h2 id="py-ex-title">Your turn</h2>
          <p className="small muted">Write the code, then press <strong>Check my answer</strong>. It counts when your program prints exactly what the task asks for.</p>
          {lesson.exercises.map((ex, k) => <Exercise key={`${lesson.id}-${k}`} lessonId={lesson.id} k={k} n={lesson.exercises.length} ex={ex} done={done.has(`${lesson.id}/${k + 1}`)} />)}
        </section>
      )}
      <nav className="row deep-pager" aria-label="Lessons">
        {prev ? <a className="btn" href={`#python/${prev.lesson.id}`}>Previous: {prev.lesson.title}</a> : <a className="btn ghost" href="#python">All units</a>}
        {next ? <a className="btn primary" href={`#python/${next.lesson.id}`}>Next: {next.lesson.title}</a> : <a className="btn primary" href="#python">Back to the course</a>}
      </nav>
    </div>
  );
}
