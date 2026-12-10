import { CONCEPTS } from '../data/concepts';
import { TRACK_LABEL } from '../engine/graph';
import { update } from '../engine/store';
import type { AppState, Track, TrackChoice } from '../engine/types';

const CHOICES: { id: TrackChoice; label: string; sub: string }[] = [
  { id: 'physics', label: 'Physics', sub: 'Oscillations, series, vectors in 3D' },
  { id: 'economics', label: 'Economics', sub: 'Optimising with limits, trends in data' },
  { id: 'engineering', label: 'Engineering', sub: 'Numerical methods, vibrations, design limits' },
  { id: 'computing', label: 'Computing', sub: 'State machines, neural networks, graphics and data' },
  { id: 'all', label: 'All tracks', sub: 'Keep every degree topic on' }
];

/** Chips to choose a degree track (Tier 7). Writes profile.track, or calls onChange when used before a profile exists. */
export function TrackPicker({ state, labelId = 'track-label', value, onChange }: {
  state?: AppState; labelId?: string; value?: TrackChoice; onChange?: (t: TrackChoice) => void;
}) {
  const current = onChange ? value : state?.profile?.track;
  const choose = (t: TrackChoice) => (onChange ? onChange(t) : update((d) => { if (d.profile) d.profile.track = t; }));
  const tier7 = CONCEPTS.filter((c) => c.tier === 7);
  const inTrack = current && current !== 'all' ? tier7.filter((c) => c.tracks?.includes(current as Track)) : tier7;
  return (
    <div className="stack" style={{ gap: 8 }}>
      <div className="row" role="group" aria-labelledby={labelId}>
        {CHOICES.map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={current === c.id} title={c.sub}
            onClick={() => choose(c.id)}>{c.label}</button>
        ))}
      </div>
      {current && (
        <p className="small muted">
          {current === 'all' ? 'All degree topics' : `${TRACK_LABEL[current as Track]} track`}: {inTrack.map((c) => c.name).join(', ')}.
          {current !== 'all' && ' Other tracks stay on the map, dimmed, if you want to explore them.'}
        </p>
      )}
    </div>
  );
}
