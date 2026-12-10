import { Fragment, useEffect, useState } from 'react';
import { CLASSES, type ChartData, type ClassBlock, type ClassCourse, type ClassExercise, type ClassLesson, type ClassUnit } from '../data/classes';
import { BackIcon } from '../components/Icons';
import { BY_ID } from '../data/concepts';
import { MAP_LINKS } from '../data/classes/links';
import { VisualView } from '../components/learn/Visuals';
import { PyChart } from '../components/python/PyChart';
import { CodeText, EditorKeysHelp, PythonWindow } from '../components/python/PythonWindow';
import { update } from '../engine/store';
import type { AppState } from '../engine/types';
import '../components/learn/learn.css';
import '../components/deep/deep.css';
import './python-course.css';
import './classes.css';

type Flat = { course: ClassCourse; unit: ClassUnit; unitNo: number; lesson: ClassLesson; index: number };
const FLAT: Record<string, Flat[]> = Object.fromEntries(CLASSES.map((course) => [course.id, course.units.flatMap((unit, u) => unit.lessons.map((lesson) => ({ course, unit, unitNo: u + 1, lesson, index: 0 })))
  .map((x, i) => ({ ...x, index: i }))]));
const BY_LESSON: Record<string, Flat> = Object.fromEntries(Object.values(FLAT).flat().map((x) => [x.lesson.id, x]));

function markDone(key: string, points = 0) {
  update((d) => {
    const done = new Set(d.classDone ?? []);
    if (done.has(key)) return;
    done.add(key);
    d.classDone = [...done];
    d.points += points;
  });
}

/** Text with **bold** and backticks: Python-looking spans as code, everything else as a formula. */
const looksLikeCode = (s: string) => /^[\x20-\x7E]+$/.test(s) && /\bnp\.|\bdef |\bimport |\bprint\(|\brange\(|\blen\(|_|==|\[\]|\bfor .* in |[a-z]\.[a-z]{2,}\(|\b(True|False|None)\b/.test(s);
/** Lesson ids written in the text (e.g. econ-is-lm-equilibrium) become links showing the lesson's title. */
function LessonLinks({ text }: { text: string }) {
  const parts = text.split(/\b((?:calc|la|econ|cs)-[a-z0-9]+(?:-[a-z0-9]+)*)\b/g);
  return <>{parts.map((p, i) => i % 2 && BY_LESSON[p]
    ? <a key={i} className="cls-ref" href={`#class/${p}`}>{BY_LESSON[p].lesson.title}</a>
    : <Fragment key={i}>{p}</Fragment>)}</>;
}
export function ClassText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return <>{parts.map((p, i) => p.startsWith('**') && p.length > 4 ? <strong key={i}><LessonLinks text={p.slice(2, -2)} /></strong>
    : p.startsWith('`') && p.length > 1 ? (BY_LESSON[p.slice(1, -1)] ? <LessonLinks key={i} text={p.slice(1, -1)} /> : looksLikeCode(p.slice(1, -1)) ? <code key={i} className="py-inline">{p.slice(1, -1)}</code> : <span key={i} className="formula">{p.slice(1, -1)}</span>)
    : <LessonLinks key={i} text={p} />)}</>;
}

function Steps({ steps, done }: { steps: string[]; done: JSX.Element }) {
  const [n, setN] = useState(0);
  return (
    <>
      {n > 0 && <ol className="steps">{steps.slice(0, n).map((s, i) => <li key={i}><ClassText text={s} /></li>)}</ol>}
      {n >= steps.length ? done : (
        <div className="row">
          <button type="button" className="btn deep-next" onClick={() => setN((x) => x + 1)}>{n === 0 ? 'Show the first step' : 'Next step'}</button>
          <button type="button" className="btn ghost deep-all" onClick={() => setN(steps.length)}>Show all</button>
        </div>
      )}
    </>
  );
}

function Reveal({ label, q, a, kind }: { label: string; q: string; a: string; kind: 'check' | 'practice' }) {
  const [open, setOpen] = useState(false);
  return (
    <section className={`card stack ${kind === 'check' ? 'amber deep-check' : 'cls-practice'}`}>
      <div className="eyebrow">{label}</div>
      <p><ClassText text={q} /></p>
      {open
        ? <div className="feedback good cls-answer">{a.split('\n').filter(Boolean).map((line, i) => <p key={i}><ClassText text={line} /></p>)}</div>
        : <div className="row"><button type="button" className="btn" onClick={() => setOpen(true)}>{kind === 'check' ? 'Show the answer' : 'Show the worked answer'}</button><span className="small muted">Have a go first, on paper.</span></div>}
    </section>
  );
}

const BOX_LABEL = { definition: 'Definition', theorem: 'Theorem', rule: 'Rule', method: 'Method', model: 'Model' } as const;

function MatrixView({ label, rows, aug }: { label?: string; rows: string[][]; aug?: number }) {
  const cols = rows[0]?.length ?? 0;
  const desc = `${label ? label + ' ' : ''}matrix with ${rows.length} rows and ${cols} columns: ${rows.map((r) => r.join(', ')).join('; ')}`;
  return (
    <figure className="cls-matrix" role="img" aria-label={desc}>
      {label && <span className="cls-matrix-label">{label}</span>}
      <span className="cls-brackets" style={{ gridTemplateColumns: `repeat(${cols}, auto)` }}>
        {rows.flatMap((r, i) => r.map((c, j) => <span key={`${i}-${j}`} className={`cls-cell${aug !== undefined && j === aug ? ' aug' : ''}`}>{c}</span>))}
      </span>
    </figure>
  );
}

function ChartView({ chart, index }: { chart: ChartData; index: number }) {
  return <PyChart index={index} spec={{ title: chart.title ?? null, xlabel: chart.xlabel ?? null, ylabel: chart.ylabel ?? null, marks: chart.marks, series: chart.series.map((s) => ({ kind: s.kind, x: s.x, y: s.y, label: s.label ?? null, dashed: s.dashed })) }} />;
}

function Block({ b, i, lesson }: { b: ClassBlock; i: number; lesson: ClassLesson }) {
  switch (b.t) {
    case 'p': return <p className="deep-p"><ClassText text={b.text} /></p>;
    case 'note': return <aside className="deep-note"><ClassText text={b.text} /></aside>;
    case 'box': return (
      <section className={`cls-box ${b.kind}`} aria-label={`${BOX_LABEL[b.kind]}: ${b.title}`}>
        <div className="cls-box-head"><span className="cls-box-kind">{BOX_LABEL[b.kind]}</span><strong>{b.title}</strong></div>
        {b.text.map((t, k) => <p key={k}><ClassText text={t} /></p>)}
      </section>
    );
    case 'example': return (
      <section className="card stack learn-example deep-example">
        <div className="eyebrow">Worked example · {b.title}</div>
        <p className="deep-q"><ClassText text={b.question} /></p>
        <Steps steps={b.steps} done={<p className="feedback good"><strong>Answer:</strong> <ClassText text={b.answer} /></p>} />
      </section>
    );
    case 'check': return <Reveal kind="check" label="Check yourself" q={b.q} a={b.a} />;
    case 'visual': return <VisualView v={b.v} label={`Diagram for ${lesson.title}`} />;
    case 'chart': return <ChartView chart={b.chart} index={i} />;
    case 'matrix': return <MatrixView label={b.label} rows={b.rows} aug={b.aug} />;
    case 'table': return (
      <figure className="cls-table-wrap">
        {b.caption && <figcaption className="small muted"><ClassText text={b.caption} /></figcaption>}
        <table className="cls-table">
          <thead><tr>{b.head.map((h, k) => <th key={k} scope="col"><ClassText text={h} /></th>)}</tr></thead>
          <tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}><ClassText text={c} /></td>)}</tr>)}</tbody>
        </table>
      </figure>
    );
    case 'code': return (
      <div className="stack py-codeblock">
        {b.title && <h3>{b.title}</h3>}
        <PythonWindow code={b.code} expected={b.output} label={b.title ?? `${lesson.title}, example ${i + 1}`} />
        {b.explain && b.explain.length > 0 && <ul className="deep-explain py-text">{b.explain.map((t, j) => <li key={j}><CodeText text={t} /></li>)}</ul>}
      </div>
    );
    default: return null;
  }
}

function Progress({ done, total }: { done: number; total: number }) {
  return <div className="bar" role="img" aria-label={`${done} of ${total} lessons finished`}><span style={{ width: `${total ? (100 * done) / total : 0}%` }} /></div>;
}

export function ClassesHome({ state }: { state: AppState }) {
  const done = new Set(state.classDone ?? []);
  return (
    <div className="container">
      <div className="stack" style={{ gap: 6 }}>
        <div className="eyebrow">Classes</div>
        <h1>University-style classes, from the basics up</h1>
        <p className="muted">Three full courses: Calculus, Matrix algebra and Economic models, all the way to IS-LM and modern macro. Every lesson builds the idea step by step, with worked examples, practice by hand, and Python you can run and change.</p>
      </div>
      <div className="cls-courses">
        {CLASSES.map((c) => {
          const flat = FLAT[c.id];
          const fin = flat.filter((x) => done.has(x.lesson.id)).length;
          const next = flat.find((x) => !done.has(x.lesson.id));
          return (
            <article key={c.id} className="card stack cls-course-card" aria-labelledby={`cc-${c.id}`}>
              <div className="eyebrow">Class</div>
              <h2 id={`cc-${c.id}`}>{c.title}</h2>
              <p className="cls-sub">{c.subtitle}</p>
              <p className="small muted">{c.summary}</p>
              {flat.length ? <>
                <p className="small"><strong>{c.units.length}</strong> units · <strong>{flat.length}</strong> lessons · {fin} finished</p>
                <Progress done={fin} total={flat.length} />
                <div className="row">
                  <a className="btn" href={`#classes/${c.id}`}>See the units</a>
                  {next && <a className="btn primary" href={`#class/${next.lesson.id}`}>{fin ? 'Carry on' : 'Start'}: {next.lesson.title}</a>}
                </div>
              </> : <p className="small muted">This class is being written. Come back soon.</p>}
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function ClassCoursePage({ state, courseId }: { state: AppState; courseId: string }) {
  const course = CLASSES.find((c) => c.id === courseId);
  if (!course) return <div className="container"><a className="back" href="#classes"><BackIcon /> All classes</a><p>That class doesn’t exist.</p></div>;
  const done = new Set(state.classDone ?? []);
  const flat = FLAT[course.id];
  const fin = flat.filter((x) => done.has(x.lesson.id)).length;
  const next = flat.find((x) => !done.has(x.lesson.id));
  return (
    <div className="container">
      <div className="topbar"><a className="back" href="#classes"><BackIcon /> All classes</a></div>
      <div className="stack" style={{ gap: 6 }}>
        <div className="eyebrow">Class</div>
        <h1>{course.title}</h1>
        <p className="cls-sub">{course.subtitle}</p>
        <p className="muted">{course.summary}</p>
      </div>
      {flat.length > 0 ? (
        <div className="card stack">
          <div className="row"><strong className="grow">{fin} of {flat.length} lessons finished</strong>{next && <a className="btn primary" href={`#class/${next.lesson.id}`}>{fin ? 'Carry on' : 'Start with lesson 1'}: {next.lesson.title}</a>}</div>
          <Progress done={fin} total={flat.length} />
        </div>
      ) : <div className="card"><p>This class is being written. Come back soon.</p></div>}
      <div className="py-units">
        {course.units.map((u, i) => {
          const d = u.lessons.filter((l) => done.has(l.id)).length;
          return (
            <article key={u.id} className="card stack py-unit">
              <div className="py-unit-head"><span className="eyebrow">Unit {i + 1}</span><span className="small muted">{d} of {u.lessons.length} done</span></div>
              <h3>{u.title}</h3>
              <p className="small muted"><ClassText text={u.summary} /></p>
              <ol className="py-lessons">
                {u.lessons.map((l) => <li key={l.id}><a href={`#class/${l.id}`} className={done.has(l.id) ? 'done' : undefined}><span className="tick" aria-hidden="true">{done.has(l.id) ? '✓' : ''}</span><span>{l.title}</span>{done.has(l.id) && <span className="sr"> (finished)</span>}</a></li>)}
              </ol>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Exercise({ lessonId, k, n, ex, done }: { lessonId: string; k: number; n: number; ex: ClassExercise; done: boolean }) {
  const [hint, setHint] = useState(false);
  const [sol, setSol] = useState(false);
  return (
    <article className="card stack py-exercise cls-exercise">
      <div className="eyebrow">Python exercise {k + 1} of {n}</div>
      <p className="py-text"><ClassText text={ex.task} /></p>
      <PythonWindow code={ex.starter} expected={ex.output} mode="exercise" label={`Exercise ${k + 1}`} passed={done} onPass={() => markDone(`${lessonId}/${k + 1}`, 5)} />
      <div className="row">
        <button type="button" className="btn ghost" aria-expanded={hint} onClick={() => setHint((x) => !x)}>{hint ? 'Hide the hint' : 'Show a hint'}</button>
        <button type="button" className="btn ghost" aria-expanded={sol} onClick={() => setSol((x) => !x)}>{sol ? 'Hide the solution' : 'Show a solution'}</button>
      </div>
      {hint && <p className="hint-text py-text"><ClassText text={ex.hint} /></p>}
      {sol && <div className="stack"><p className="small muted">One way to do it. Yours can be different and still be right, as long as it prints the same thing.</p><PythonWindow code={ex.solution} expected={ex.output} title="A solution" /></div>}
    </article>
  );
}

export function ClassLessonPage({ state, lessonId }: { state: AppState; lessonId: string }) {
  const at = BY_LESSON[lessonId];
  const done = new Set(state.classDone ?? []);
  const exKeys = at ? at.lesson.exercises.map((_, k) => `${lessonId}/${k + 1}`) : [];
  const allDone = exKeys.length > 0 && exKeys.every((k) => done.has(k));
  useEffect(() => { if (allDone && !done.has(lessonId)) markDone(lessonId); }, [allDone]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!at) return <div className="container"><a className="back" href="#classes"><BackIcon /> All classes</a><p>That lesson isn’t in the classes yet.</p></div>;
  const { course, unit, unitNo, lesson, index } = at;
  const flat = FLAT[course.id];
  const prev = flat[index - 1], next = flat[index + 1];
  const pos = unit.lessons.indexOf(lesson);
  return (
    <div className="container py-lesson class-lesson">
      <EditorKeysHelp />
      <div className="topbar">
        <a className="back" href={`#classes/${course.id}`}><BackIcon /> {course.title}</a>
        <span className="small muted grow">Unit {unitNo} · {unit.title} · lesson {pos + 1} of {unit.lessons.length}</span>
        {done.has(lesson.id) && <span className="pill solid">Finished</span>}
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>{lesson.title}</h1>
        <p className="muted"><ClassText text={lesson.summary} /></p>
        {MAP_LINKS[lesson.id] && (
          <p className="small cls-onmap">On the map: {MAP_LINKS[lesson.id].map((c, i) => <Fragment key={c}>{i ? ', ' : ''}<a href={`#explain-${c}`}>{BY_ID[c].name}</a></Fragment>)}</p>
        )}
      </div>
      <div className="stack py-blocks">
        {lesson.blocks.map((b, k) => <Block key={`${lesson.id}-${k}`} b={b} i={k} lesson={lesson} />)}
      </div>
      {lesson.practice.length > 0 && (
        <section className="stack" aria-labelledby="cls-practice-title">
          <h2 id="cls-practice-title">Practice by hand</h2>
          {lesson.practice.map((p, k) => <Reveal key={`${lesson.id}-p${k}`} kind="practice" label={`Problem ${k + 1} of ${lesson.practice.length}`} q={p.q} a={p.a} />)}
        </section>
      )}
      {lesson.exercises.length > 0 && (
        <section className="stack" aria-labelledby="cls-ex-title">
          <h2 id="cls-ex-title">Your turn in Python</h2>
          <p className="small muted">Write the code, then press <strong>Check my answer</strong>. It counts when your program prints exactly what the task asks for.</p>
          {lesson.exercises.map((ex, k) => <Exercise key={`${lesson.id}-${k}`} lessonId={lesson.id} k={k} n={lesson.exercises.length} ex={ex} done={done.has(`${lesson.id}/${k + 1}`)} />)}
        </section>
      )}
      <nav className="row deep-pager" aria-label="Lessons">
        {prev ? <a className="btn" href={`#class/${prev.lesson.id}`}>Previous: {prev.lesson.title}</a> : <a className="btn ghost" href={`#classes/${course.id}`}>All units</a>}
        {next ? <a className="btn primary" href={`#class/${next.lesson.id}`}>Next: {next.lesson.title}</a> : <a className="btn primary" href={`#classes/${course.id}`}>Back to the class</a>}
      </nav>
    </div>
  );
}

