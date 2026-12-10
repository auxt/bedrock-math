import { BY_ID, MISCONCEPTIONS } from '../data/concepts';
import { BackIcon } from '../components/Icons';
import { classLessons, pyLessons } from '../engine/transfer';
import type { AppState } from '../engine/types';

export function Parent({ state }: { state: AppState }) {
  const name = state.profile?.name || 'Your child';
  const flags = Object.entries(state.concepts).flatMap(([id, r]) => (r.p < 0.85 ? r.misconceptions.map((m) => ({ id, m })) : []));
  const studied = Array.from(new Set(state.log.slice(-40).map((l) => l.c))).slice(-3);
  const focus = state.solidThisWeek.length ? state.solidThisWeek : studied;
  const lastReflection = state.reflections[state.reflections.length - 1];
  const mins = Math.round(state.week.minutes);
  const weekAgo = Date.now() - 7 * 86400000;
  const tutorWeek = (state.tutorLog ?? []).filter((x) => x.t >= weekAgo);
  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <a className="back" href="#home"><BackIcon /> Back to the map</a>
      <div className="card night stack">
        <div className="small muted">Bedrock weekly · parent view</div>
        <h1>{state.profile?.name ? `${state.profile.name}’s week in maths` : 'This week in maths'}</h1>
        <p className="small muted">{name} can see this page too.</p>
      </div>
      <div className="row" style={{ alignItems: 'stretch' }}>
        <div className="card grow"><div className="num" style={{ fontSize: '1.6rem', fontWeight: 700 }}>{mins}</div><div className="small muted">of {state.week.goal} minutes this week</div></div>
        <div className="card grow"><div className="num" style={{ fontSize: '1.6rem', fontWeight: 700 }}>{state.solidThisWeek.length}</div><div className="small muted">concepts made solid this week</div></div>
        <div className="card grow"><div className="num" style={{ fontSize: '1.6rem', fontWeight: 700 }}>{state.reflections.length}</div><div className="small muted">real-world reflections written</div></div>
        {pyLessons(state) > 0 && <div className="card grow"><div className="num" style={{ fontSize: '1.6rem', fontWeight: 700 }}>{pyLessons(state)}</div><div className="small muted">Python course lessons finished</div></div>}
        {classLessons(state) > 0 && <div className="card grow"><div className="num" style={{ fontSize: '1.6rem', fontWeight: 700 }}>{classLessons(state)}</div><div className="small muted">Class lessons finished</div></div>}
      </div>
      {state.solidThisWeek.length > 0 && (
        <div className="card"><div className="eyebrow">Now solid</div><ul style={{ margin: '8px 0 0', paddingLeft: 20 }}>{state.solidThisWeek.map((id) => <li key={id}>{BY_ID[id].name}</li>)}</ul></div>
      )}
      <div className="card amber">
        <div className="eyebrow" style={{ color: 'var(--amber-text)' }}>{flags.length ? 'Being fixed' : 'Nothing flagged'}</div>
        {flags.length
          ? flags.slice(0, 3).map((f) => <p key={f.id + f.m} style={{ marginTop: 6 }}>{name} {MISCONCEPTIONS[f.m].parent}. It is very common and quick to fix; a short repair lesson is on the map.</p>)
          : <p style={{ marginTop: 6 }}>No misconceptions are flagged right now.</p>}
      </div>
      {focus.length > 0 && (
        <div className="card">
          <div className="eyebrow">Why this week’s maths matters</div>
          {focus.map((id) => <p key={id} style={{ marginTop: 6 }}><strong>{BY_ID[id].name}:</strong> {BY_ID[id].why}</p>)}
        </div>
      )}
      <div className="card night">
        <div className="eyebrow" style={{ color: 'var(--night-2)' }}>Try at dinner</div>
        <p style={{ marginTop: 6 }}>
          {lastReflection
            ? `${name} wrote: “${lastReflection.text}” Ask them to explain it. No need to check the maths.`
            : `Ask ${name === 'Your child' ? 'them' : name} to explain one thing from this week that surprised them. No need to check the maths.`}
        </p>
      </div>
      <div className="card stack" style={{ gap: 6 }}>
        <div className="eyebrow">AI tutor this week</div>
        {tutorWeek.length
          ? <>
              <p>{name} asked the tutor {tutorWeek.length} question{tutorWeek.length === 1 ? '' : 's'}. Asking for help is a good strategy.</p>
              <ul style={{ margin: 0, paddingLeft: 20 }}>{tutorWeek.slice(-3).reverse().map((x) => <li key={x.t} className="small">{BY_ID[x.c]?.name}: “{x.q}”</li>)}</ul>
            </>
          : <p className="small muted">Not used this week. The tutor is set up (or switched off) in <a href="#me-tutor">Me → AI tutor</a>.</p>}
      </div>
      <div className="row">
        <a className="btn" href="#report">Printable report</a>
        <a className="btn ghost" href="#me-move">Move to another device</a>
      </div>
      <p className="small muted">No ads. Learning data stays on this device unless you move or sync it.</p>
    </div>
  );
}
