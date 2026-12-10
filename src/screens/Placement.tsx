import { useMemo, useState } from 'react';
import { BY_ID, CONCEPTS } from '../data/concepts';
import { makeItem, makeRng } from '../data/items';
import { Question } from '../components/Question';
import { TerrainMap, Legend } from '../components/TerrainMap';
import { answer, MAX_QUESTIONS, nextConcept, startDiagnostic, type DiagState } from '../engine/diagnostic';
import { offTrack, statusOf } from '../engine/graph';
import { getState, update } from '../engine/store';
import type { AppState } from '../engine/types';
import { BackIcon } from '../components/Icons';

const DAY = 86400000;

export function Placement({ state, onlyNew = false }: { state: AppState; onlyNew?: boolean }) {
  const band = state.profile?.band ?? 'climber';
  // Fixed at the start: once the check finishes the new concepts have records, and the summary must still list them.
  // Off-track degree concepts are left out when a track is chosen.
  const [only] = useState(() => (onlyNew ? CONCEPTS.filter((c) => !state.concepts[c.id] && !offTrack(state, c.id)).map((c) => c.id) : undefined));
  const known = Object.fromEntries(Object.entries(state.concepts).map(([k, r]) => [k, r.p]));
  const begin = () => startDiagnostic(band, only, known);
  const rng = useMemo(() => makeRng(), []);
  const [diag, setDiag] = useState<DiagState>(begin);
  const [current, setCurrent] = useState<string | null>(() => nextConcept(begin()));
  const [finished, setFinished] = useState(false);
  const item = useMemo(() => (current ? makeItem(current, rng) : null), [current, diag.asked.length]); // eslint-disable-line react-hooks/exhaustive-deps

  function finish(d: DiagState) {
    update((s) => {
      for (const c of CONCEPTS) {
        if (!(c.id in d.p)) continue;
        const p = d.p[c.id];
        s.concepts[c.id] = { p, misconceptions: d.flags[c.id] ?? [], attempts: 0, interval: p >= 0.6 ? 2 : undefined, nextReview: p >= 0.6 ? Date.now() + 2 * DAY : undefined };
      }
      s.diagnosticDone = true;
      s.points += 20;
    });
    setFinished(true);
  }

  if (finished) {
    const s = getState();
    const by = (st: string) => CONCEPTS.filter((c) => (!only || only.includes(c.id)) && statusOf(s, c.id) === st);
    const flagged = by('flagged'), cracked = by('cracked'), solid = by('solid'), ready = by('ready');
    return (
      <div className="container">
        <div><div className="eyebrow">Placement check done</div><h1 style={{ marginTop: 4 }}>Here’s your map</h1></div>
        <div className="two">
          <div className="card stack"><div className="mapwrap"><TerrainMap state={s} selected={null} onSelect={(id) => { location.hash = `learn-${id}`; }} /></div><Legend /></div>
          <div className="stack">
            <div className="card"><strong>{solid.length} solid</strong><p className="small muted" style={{ marginTop: 4 }}>{solid.map((c) => c.name).join(', ') || 'None yet: that’s fine, we start at the bedrock.'}</p></div>
            {flagged.length > 0 && <div className="card flag"><strong>{flagged.length} flagged</strong><p className="small" style={{ marginTop: 4 }}>{flagged.map((c) => c.name).join(', ')}. You were sure about an answer that shows a common mix-up. These are quick to fix.</p></div>}
            {cracked.length > 0 && <div className="card amber"><strong>{cracked.length} cracked</strong><p className="small" style={{ marginTop: 4 }}>{cracked.map((c) => c.name).join(', ')}. Right, but not sure yet.</p></div>}
            {ready.length > 0 && <div className="card"><strong>Ready to learn</strong><p className="small muted" style={{ marginTop: 4 }}>{ready.map((c) => c.name).join(', ')}</p></div>}
            <a className="btn primary" href="#home">Go to my map</a>
          </div>
        </div>
      </div>
    );
  }

  if (!current || !item) {
    return <div className="container"><button type="button" className="btn primary" onClick={() => finish(diag)}>See my map</button></div>;
  }

  return (
    <div className="container" style={{ maxWidth: 900 }}>
      <div className="topbar">
        <a className="back" href="#home"><BackIcon /> Save and exit</a>
        <div className="grow">
          <div className="row small muted" style={{ justifyContent: 'space-between' }}>
            <span><strong style={{ color: 'var(--ink)' }}>{onlyNew ? 'Placing new concepts' : 'Placement check'}</strong> · question {diag.asked.length + 1} of up to {Math.min(MAX_QUESTIONS, Object.keys(diag.p).length)}</span>
            <span>No timer. This builds your map, not a score.</span>
          </div>
          <div className="bar" style={{ marginTop: 6 }}><span style={{ width: `${(diag.asked.length / Math.min(MAX_QUESTIONS, Object.keys(diag.p).length)) * 100}%` }} /></div>
        </div>
      </div>
      <div className="card" style={{ padding: 28 }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>{BY_ID[current].name}</div>
        <Question key={`${current}-${diag.asked.length}`} item={item} mode="diagnostic" band={band}
          onDone={(r) => {
            const nd = answer(diag, current, r.correct, r.conf, r.misc);
            update((s) => { s.log.push({ t: Date.now(), c: current, ok: r.correct }); s.points += 2; });
            setDiag(nd);
            const nx = nextConcept(nd);
            if (!nx) finish(nd); else setCurrent(nx);
          }} />
      </div>
    </div>
  );
}
