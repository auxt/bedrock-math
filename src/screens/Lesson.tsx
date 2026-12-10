import { useMemo, useState } from 'react';
import { BY_ID } from '../data/concepts';
import { makeItem, makeRealItem, makeRng } from '../data/items';
import { Question, type QResult } from '../components/Question';
import { BalanceScale, BitSwitches, DerivativeZoom, DroneLaunch, FractionBars, LogicGates, NumberLineZoom, RiemannSum, Scaler } from '../components/Interactives';
import { MissionBikeBus } from '../components/MissionBikeBus';
import { Mission } from '../components/missions';
import { BackIcon } from '../components/Icons';
import { LearnCard } from '../components/learn/LearnCard';
import { DeepLinks } from './Topics';
import { LESSONS } from '../data/lessons';
import { applyMasteryCheck, applyTracerResult, tracerQueue, type CheckAnswer, type CheckOutcome } from '../engine/mastery';
import { getState, update } from '../engine/store';
import type { AppState, Item } from '../engine/types';

type Stage = 'learn' | 'explore' | 'worked' | 'faded' | 'solo1' | 'solo2' | 'mission' | 'check' | 'result' | 'tracer' | 'traced';

function logAttempt(conceptId: string, r: QResult) {
  update((d) => {
    d.log.push({ t: Date.now(), c: conceptId, ok: r.correct });
    d.points += 2 + (r.tries > 1 ? 5 : 0);
    const rec = d.concepts[conceptId];
    if (rec) rec.attempts += 1;
  });
}

export function Lesson({ state, id }: { state: AppState; id: string }) {
  const [round, setRound] = useState(0);
  return <LessonRun key={`${id}-${round}`} state={state} id={id} onRestart={() => setRound((r) => r + 1)} />;
}

function LessonRun({ state, id, onRestart }: { state: AppState; id: string; onRestart: () => void }) {
  const concept = BY_ID[id];
  const band = state.profile?.band ?? 'climber';
  const interests = state.profile?.interests ?? [];
  const rng = useMemo(() => makeRng(), [id]);
  const items = useMemo(() => {
    const fresh = (): Item => makeItem(id, rng);
    const uniq: Item[] = [];
    let guard = 0;
    while (uniq.length < 7 && guard++ < 60) {
      const it = fresh();
      if (!uniq.some((u) => u.prompt === it.prompt)) uniq.push(it);
    }
    while (uniq.length < 7) uniq.push(fresh());
    return { worked: uniq[0], faded: uniq[1], solo1: uniq[2], solo2: uniq[3], check: uniq.slice(4, 7), real: makeRealItem(id, rng, interests) };
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  // Every lesson starts by explaining the idea; a learner can jump to any step from the tracker.
  const [stage, setStage] = useState<Stage>(LESSONS[id] ? 'learn' : concept.explore !== 'none' ? 'explore' : 'worked');
  const [checkIdx, setCheckIdx] = useState(0);
  const [answers, setAnswers] = useState<CheckAnswer[]>([]);
  const [outcome, setOutcome] = useState<CheckOutcome | null>(null);
  const [reflection, setReflection] = useState('');
  const [realDone, setRealDone] = useState(false);
  const [tracer, setTracer] = useState<{ queue: string[]; idx: number; probed: { id: string; correct: boolean }[]; item: Item | null; broken: string | null }>({ queue: [], idx: 0, probed: [], item: null, broken: null });

  const predict = () => update((d) => { d.points += 5; });
  const phases = ['Learn', 'Explore', 'Practise', 'Mission', 'Check'];
  const phaseOf: Record<Stage, number> = { learn: 0, explore: 1, worked: 2, faded: 2, solo1: 2, solo2: 2, mission: 3, check: 4, result: 4, tracer: 4, traced: 4 };
  const hasExplore = concept.explore !== 'none';
  function goTo(phase: number) {
    window.scrollTo(0, 0);
    if (phase === 0) setStage('learn');
    else if (phase === 1) setStage(hasExplore ? 'explore' : 'worked');
    else if (phase === 2) setStage('worked');
    else if (phase === 3) { setRealDone(false); setStage('mission'); }
    else { setCheckIdx(0); setAnswers([]); setOutcome(null); setStage('check'); }
  }

  function saveReflection(text: string) {
    if (!text) return;
    update((d) => { d.reflections.push({ conceptId: id, text, t: Date.now() }); d.points += 10; });
  }

  function onCheck(r: QResult) {
    const next = [...answers, { correct: r.correct, conf: r.conf, misc: r.misc }];
    setAnswers(next);
    update((d) => { d.log.push({ t: Date.now(), c: id, ok: r.correct }); });
    if (next.length < items.check.length) { setCheckIdx(checkIdx + 1); return; }
    const out = applyMasteryCheck(id, next);
    setOutcome(out);
    setStage('result');
  }

  function startTracer() {
    const queue = tracerQueue(getState(), id);
    if (!queue.length) { setTracer({ queue, idx: 0, probed: [], item: null, broken: null }); setStage('traced'); return; }
    setTracer({ queue, idx: 0, probed: [], item: makeItem(queue[0], rng), broken: null });
    setStage('tracer');
  }

  function onTrace(r: QResult) {
    const cur = tracer.queue[tracer.idx];
    const probed = [...tracer.probed, { id: cur, correct: r.correct }];
    if (!r.correct) {
      applyTracerResult(cur, probed);
      setTracer({ ...tracer, probed, broken: cur, item: null });
      setStage('traced');
      return;
    }
    const idx = tracer.idx + 1;
    if (idx >= tracer.queue.length) {
      applyTracerResult(null, probed);
      setTracer({ ...tracer, probed, idx, item: null, broken: null });
      setStage('traced');
      return;
    }
    setTracer({ ...tracer, probed, idx, item: makeItem(tracer.queue[idx], rng) });
  }

  const explore = () => {
    const done = () => setStage('worked');
    switch (concept.explore) {
      case 'numberline': return <NumberLineZoom targets={id === 'pv' ? [0.07, 0.5, 0.125] : [0.3, 0.25, 0.7, 0.45]} onDone={done} onPredict={predict} />;
      case 'scaler': return <Scaler onDone={done} onPredict={predict} />;
      case 'fractionbars': return <FractionBars mode={id === 'frac' ? 'compare' : id === 'equiv' ? 'equiv' : 'add'} onDone={done} onPredict={predict} />;
      case 'balance': return <BalanceScale mode={id === 'eq0' ? 'box' : 'solve'} onDone={done} onPredict={predict} />;
      case 'drone': return <DroneLaunch onDone={done} onPredict={predict} />;
      case 'zoom': return <DerivativeZoom onDone={done} onPredict={predict} />;
      case 'riemann': return <RiemannSum onDone={done} onPredict={predict} />;
      case 'bits': return <BitSwitches onDone={done} onPredict={predict} />;
      case 'gates': return <LogicGates mode={id === 'gates' ? 'circuits' : 'logic'} onDone={done} onPredict={predict} />;
      default: return null;
    }
  };

  return (
    <div className="container">
      <div className="topbar">
        <a className="back" href="#home"><BackIcon /> Map</a>
        <div className="small muted grow">Tier {concept.tier} · <strong style={{ color: 'var(--ink)' }}>{concept.name}</strong></div>
        <ol className="tracker" aria-label="Lesson steps">
          {phases.map((p, i) => (
            <li key={p}>
              <button type="button" aria-current={phaseOf[stage] === i ? 'step' : undefined} className={phaseOf[stage] > i ? 'done' : ''}
                disabled={(i === 1 && !hasExplore) || (i === 0 && !LESSONS[id])} onClick={() => goTo(i)}
                title={i === 1 && !hasExplore ? 'This concept has no Explore step' : `Go to ${p}`}>
                {i + 1} {p}{i === 1 && !hasExplore ? ' (none)' : ''}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {stage === 'learn' && <LearnCard id={id} band={band} onStart={() => goTo(1)} startLabel={hasExplore ? 'Next: explore it' : 'Next: see it worked'} />}
      {stage === 'learn' && <DeepLinks id={id} />}

      {stage === 'explore' && explore()}

      {stage === 'worked' && (
        <div className="two">
          <div className="card stack">
            <div className="eyebrow">Worked example</div>
            <p className="prompt">{items.worked.prompt}</p>
            <ol className="steps">{items.worked.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
            <p><strong>Answer: {items.worked.options.find((o) => o.correct)?.label}</strong></p>
            <div className="row"><button type="button" className="btn primary" onClick={() => setStage('faded')}>Got it: my turn</button></div>
          </div>
          <div className="card stack">
            <h3>Why this matters</h3>
            <p className="muted">{concept.why}</p>
            <p className="small muted">Next you will get the same kind of problem with the last step left for you, then two on your own.</p>
          </div>
        </div>
      )}

      {stage === 'faded' && <div className="card"><Question key="faded" item={items.faded} mode="practise" band={band} fadedSteps={items.faded.steps.length - 1}
        onDone={(r) => { logAttempt(id, r); setStage('solo1'); }} /></div>}
      {stage === 'solo1' && <div className="card"><div className="eyebrow" style={{ marginBottom: 8 }}>On your own · 1 of 2</div><Question key="solo1" item={items.solo1} mode="practise" band={band}
        onDone={(r) => { logAttempt(id, r); setStage('solo2'); }} /></div>}
      {stage === 'solo2' && <div className="card"><div className="eyebrow" style={{ marginBottom: 8 }}>On your own · 2 of 2</div><Question key="solo2" item={items.solo2} mode="practise" band={band}
        onDone={(r) => { logAttempt(id, r); setStage('mission'); }} /></div>}

      {stage === 'mission' && (concept.mission === 'bikebus'
        ? <MissionBikeBus band={band} onDone={(t) => { saveReflection(t); setStage('check'); }} />
        : concept.mission
          ? <Mission id={concept.mission} band={band} onDone={(t) => { saveReflection(t); setStage('check'); }} />
          : (
          <div className="card stack">
            <div className="eyebrow">Mission · use it for real</div>
            {!realDone && <Question key="real" item={items.real} mode="practise" band={band} nextLabel="Continue" onDone={(r) => { logAttempt(id, r); setRealDone(true); }} />}
            {realDone && (
              <>
                <p className="muted">{concept.why}</p>
                <label className="field" htmlFor="why-text">Where could this help you or someone you know?</label>
                <textarea id="why-text" rows={2} value={reflection} onChange={(e) => setReflection(e.target.value)} placeholder="One sentence in your own words" />
                <div className="row"><button type="button" className="btn primary" onClick={() => { saveReflection(reflection.trim()); setStage('check'); }}>On to the mastery check</button></div>
              </>
            )}
          </div>
        ))}

      {stage === 'check' && (
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <div className="eyebrow">Mastery check · {checkIdx + 1} of {items.check.length}</div>
            <span className="small muted">Fresh questions. Tap how sure you are.</span>
          </div>
          <Question key={`check-${checkIdx}`} item={items.check[checkIdx]} mode="check" band={band} onDone={onCheck} />
        </div>
      )}

      {stage === 'result' && outcome && (
        <div className={`card stack ${outcome === 'solid' ? 'brand' : outcome === 'cracked' ? 'amber' : 'flag'}`}>
          {outcome === 'solid' && <><h2>Solid! {concept.name} is yours.</h2><p className="muted">It now shows as solid on your map. It will come back in a mixed review in 3 days so it stays that way.</p></>}
          {outcome === 'cracked' && <><h2>Nearly there: cracked, not solid yet.</h2><p className="muted">You got most of it, but not all with confidence. It comes back tomorrow in your weekly checkup.</p></>}
          {outcome === 'failed' && <><h2>Let’s find the root cause.</h2><p className="muted">When a concept won’t stick, the problem is usually underneath it. A few quick questions on the ideas this one is built on will find it.</p></>}
          <p className="small muted">{answers.filter((a) => a.correct).length} of {answers.length} correct · {answers.filter((a) => a.conf === 'sure').length} answered “Sure”</p>
          <div className="row">
            {outcome === 'failed' ? <button type="button" className="btn flag" onClick={startTracer}>Trace the root cause</button> : <a className="btn primary" href="#home">Back to the map</a>}
            {outcome !== 'solid' && outcome !== 'failed' && <a className="btn" href="#review">Do the checkup</a>}
          </div>
        </div>
      )}

      {stage === 'tracer' && tracer.item && (
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <div className="eyebrow">Root-cause tracer · checking “{BY_ID[tracer.queue[tracer.idx]].name}”</div>
            <span className="small muted">{tracer.idx + 1} of up to {tracer.queue.length}</span>
          </div>
          <Question key={`tr-${tracer.idx}`} item={tracer.item} mode="check" band={band} onDone={onTrace} />
        </div>
      )}

      {stage === 'traced' && (
        <div className="card stack">
          {tracer.broken ? (
            <>
              <span className="pill flag" style={{ alignSelf: 'flex-start' }}>Root cause found</span>
              <h2>Start with “{BY_ID[tracer.broken].name}”</h2>
              <p className="muted">{concept.name} is built on it. Fix this first and {concept.name.toLowerCase()} will be much easier next time.</p>
              <div className="row"><a className="btn flag" href={`#learn-${tracer.broken}`}>Repair {BY_ID[tracer.broken].name.toLowerCase()}</a><a className="btn" href="#home">Back to the map</a></div>
            </>
          ) : (
            <>
              <h2>Your foundations look fine.</h2>
              <p className="muted">The ideas underneath are secure, so this concept just needs another round of practice.</p>
              <div className="row"><button type="button" className="btn primary" onClick={onRestart}>Practise again</button><a className="btn" href="#home">Back to the map</a></div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
