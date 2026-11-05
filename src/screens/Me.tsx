import { useEffect, useState } from 'react';
import { BackIcon } from '../components/Icons';
import { TrackPicker } from '../components/TrackPicker';
import { Transfer } from '../components/Transfer';
import { TutorSettings } from '../components/TutorSettings';
import { resetAll, update } from '../engine/store';
import type { AppState, Band } from '../engine/types';

const BANDS: { id: Band; label: string }[] = [{ id: 'explorer', label: '10–12 · Explorer' }, { id: 'climber', label: '13–16 · Climber' }, { id: 'studio', label: '17+ · Studio' }];

export function Me({ state, section }: { state: AppState; section?: string }) {
  const [confirmReset, setConfirmReset] = useState(false);
  const profile = state.profile;
  useEffect(() => {
    if (!section) return;
    const t = window.setTimeout(() => document.getElementById(`me-${section}`)?.scrollIntoView({ block: 'start' }), 50);
    return () => window.clearTimeout(t);
  }, [section]);
  return (
    <div className="container" style={{ maxWidth: 820 }}>
      <a className="back" href="#home"><BackIcon /> Back to the map</a>
      <h1>You and your progress</h1>
      <nav className="row small" aria-label="On this page">
        <a href="#me-tutor">AI tutor</a><a href="#me-move">Move to another device</a><a href="#me-bring">Bring progress here</a><a href="#me-reports">Reports</a>
      </nav>
      {profile && (
        <div className="card stack">
          <label className="field" htmlFor="me-name">First name
            <input id="me-name" type="text" value={profile.name} onChange={(e) => update((d) => { if (d.profile) d.profile.name = e.target.value; })} />
          </label>
          <div className="stack" style={{ gap: 8 }}>
            <strong id="me-band">Age band and look</strong>
            <div className="row" role="group" aria-labelledby="me-band">{BANDS.map((b) => <button key={b.id} type="button" className="chip" aria-pressed={profile.band === b.id} onClick={() => update((d) => { if (d.profile) d.profile.band = b.id; })}>{b.label}</button>)}</div>
          </div>
          <div className="stack" style={{ gap: 8 }}>
            <strong id="me-goal">Weekly goal</strong>
            <div className="row" role="group" aria-labelledby="me-goal">{[30, 45, 60, 90].map((g) => <button key={g} type="button" className="chip" aria-pressed={state.week.goal === g} onClick={() => update((d) => { d.week.goal = g; })}>{g} min</button>)}</div>
          </div>
          <div className="stack" style={{ gap: 8 }}>
            <strong id="me-track">Degree track (Tier 7)</strong>
            <TrackPicker state={state} labelId="me-track" />
          </div>
        </div>
      )}
      <TutorSettings />
      <Transfer state={state} />
      <div className="card stack">
        <h2>Start over</h2>
        {!confirmReset
          ? <div className="row"><button type="button" className="btn" onClick={() => setConfirmReset(true)}>Reset all progress</button><span className="small muted">Tip: download your profile first.</span></div>
          : <div className="row"><span>This deletes your map and points in this browser.</span><button type="button" className="btn flag" onClick={() => { resetAll(); location.hash = 'start'; }}>Yes, reset</button><button type="button" className="btn ghost" onClick={() => setConfirmReset(false)}>Cancel</button></div>}
      </div>
    </div>
  );
}
