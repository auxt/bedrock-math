import { useState } from 'react';
import { TrackPicker } from '../components/TrackPicker';
import { update } from '../engine/store';
import type { Band, Interest, TrackChoice } from '../engine/types';

const BANDS: { id: Band; title: string; sub: string }[] = [
  { id: 'explorer', title: 'Age 10–12', sub: 'Explorer' },
  { id: 'climber', title: 'Age 13–16', sub: 'Climber' },
  { id: 'studio', title: '17 and up', sub: 'Studio' }
];
const INTERESTS: { id: Interest; label: string }[] = [
  { id: 'travel', label: 'Getting around' }, { id: 'sport', label: 'Sport' }, { id: 'music', label: 'Music' },
  { id: 'gaming', label: 'Gaming' }, { id: 'nature', label: 'Nature' }, { id: 'food', label: 'Cooking' }
];

export function Onboarding() {
  const [name, setName] = useState('');
  const [band, setBand] = useState<Band>('climber');
  const [interests, setInterests] = useState<Interest[]>(['travel', 'sport']);
  const [track, setTrack] = useState<TrackChoice | undefined>(undefined);
  const toggle = (i: Interest) => setInterests((xs) => (xs.includes(i) ? xs.filter((x) => x !== i) : [...xs, i]));
  function start() {
    update((d) => { d.profile = { name: name.trim(), band, interests, ...(band === 'studio' && track ? { track } : {}) }; });
    location.hash = 'placement';
  }
  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <div className="stack" style={{ gap: 8 }}>
        <div className="eyebrow">Bedrock Math</div>
        <h1>Build the bedrock, then climb.</h1>
        <p className="muted">A short placement check finds what you already own and what needs fixing. Then every concept is something you explore, practise and use in a real situation.</p>
      </div>
      <form className="card stack" style={{ gap: 20 }} onSubmit={(e) => { e.preventDefault(); start(); }}>
        <label className="field" htmlFor="ob-name">First name (optional)
          <input id="ob-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Maya" autoComplete="off" />
        </label>
        <div className="stack" style={{ gap: 8 }}>
          <div style={{ fontWeight: 700 }} id="band-label">How old are you?</div>
          <div className="row" role="group" aria-labelledby="band-label">
            {BANDS.map((b) => (
              <button key={b.id} type="button" className="chip" aria-pressed={band === b.id} onClick={() => setBand(b.id)}>{b.title} · {b.sub}</button>
            ))}
          </div>
          <p className="small muted">This sets where the placement check starts and how the app looks. You can change it later.</p>
        </div>
        <div className="stack" style={{ gap: 8 }}>
          <div style={{ fontWeight: 700 }} id="int-label">What are you into? Real-world problems will use these.</div>
          <div className="row" role="group" aria-labelledby="int-label">
            {INTERESTS.map((i) => <button key={i.id} type="button" className="chip" aria-pressed={interests.includes(i.id)} onClick={() => toggle(i.id)}>{i.label}</button>)}
          </div>
        </div>
        {band === 'studio' && (
          <div className="stack" style={{ gap: 8 }}>
            <div style={{ fontWeight: 700 }} id="ob-track">Heading for a degree? Pick a track (optional)</div>
            <TrackPicker labelId="ob-track" value={track} onChange={setTrack} />
            <p className="small muted">It focuses the top of your map on physics, economics, engineering or computing topics. You can change it later.</p>
          </div>
        )}
        <div className="row">
          <button type="submit" className="btn primary">Start the placement check</button>
          <span className="small muted">About 15 minutes · no timer · progress stays on this device</span>
        </div>
      </form>
      <div className="card row" style={{ justifyContent: 'space-between' }}>
        <div className="grow"><strong>Already using Bedrock on another device?</strong><p className="small muted" style={{ marginTop: 4 }}>Bring your profile file or progress code and carry on where you left off.</p></div>
        <a className="btn" href="#me-bring">Bring my progress</a>
      </div>
    </div>
  );
}
