import { useMemo, useState } from 'react';
import { BY_ID } from '../data/concepts';
import { makeItem, makeRng } from '../data/items';
import { Question } from '../components/Question';
import { BackIcon } from '../components/Icons';
import { applyReview, reviewPool } from '../engine/mastery';
import type { AppState } from '../engine/types';

// Weekly checkup: up to 8 items, interleaved across concepts so each one
// makes you choose the method, not repeat the last one.
export function Review({ state }: { state: AppState }) {
  const band = state.profile?.band ?? 'climber';
  const rng = useMemo(() => makeRng(), []);
  const plan = useMemo(() => {
    const pool = reviewPool(state);
    const order: string[] = [];
    const shuffled = [...pool].sort(() => rng() - 0.5);
    for (let k = 0; order.length < Math.min(8, Math.max(pool.length, pool.length ? 4 : 0)); k++) order.push(shuffled[k % shuffled.length]);
    return order.map((id) => makeItem(id, rng));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<{ id: string; ok: boolean; sure: boolean }[]>([]);

  if (!plan.length) {
    return (
      <div className="container" style={{ maxWidth: 760 }}>
        <a className="back" href="#home"><BackIcon /> Map</a>
        <div className="card stack"><h2>Nothing to review yet</h2><p className="muted">Finish the placement check or make a concept solid, and it will start showing up here in mixed sets.</p><a className="btn primary" href="#home">Back to the map</a></div>
      </div>
    );
  }

  if (idx >= plan.length) {
    const right = results.filter((r) => r.ok).length;
    return (
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="card stack">
          <div className="eyebrow">Weekly checkup done</div>
          <h2>{right} of {results.length} right</h2>
          <ul className="steps" style={{ listStyle: 'none', paddingLeft: 0 }}>
            {results.map((r, i) => (
              <li key={i} className="row" style={{ justifyContent: 'space-between' }}>
                <span>{BY_ID[r.id].name}</span>
                <span className={`pill ${r.ok && r.sure ? 'solid' : r.ok ? 'amber' : 'flag'}`}>{r.ok && r.sure ? 'Solid' : r.ok ? 'Right, unsure' : 'Needs a look'}</span>
              </li>
            ))}
          </ul>
          <p className="small muted">Solid answers push the next review further away. Anything shaky comes back sooner.</p>
          <a className="btn primary" href="#home">Back to the map</a>
        </div>
      </div>
    );
  }

  const item = plan[idx];
  return (
    <div className="container" style={{ maxWidth: 900 }}>
      <div className="topbar">
        <a className="back" href="#home"><BackIcon /> Map</a>
        <div className="grow">
          <div className="small muted"><strong style={{ color: 'var(--ink)' }}>Weekly checkup</strong> · {idx + 1} of {plan.length} · mixed topics</div>
          <div className="bar" style={{ marginTop: 6 }}><span style={{ width: `${(idx / plan.length) * 100}%` }} /></div>
        </div>
      </div>
      <div className="card" style={{ padding: 28 }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>{BY_ID[item.conceptId].name}</div>
        <Question key={idx} item={item} mode="review" band={band} onDone={(r) => {
          applyReview(item.conceptId, r.correct, r.conf, r.misc);
          setResults([...results, { id: item.conceptId, ok: r.correct, sure: r.conf === 'sure' }]);
          setIdx(idx + 1);
        }} />
      </div>
    </div>
  );
}
