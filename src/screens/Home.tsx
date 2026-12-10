import { useState } from 'react';
import { BY_ID, CONCEPTS, MISCONCEPTIONS, STRAND_LABEL } from '../data/concepts';
import { TerrainMap, Legend } from '../components/TerrainMap';
import { TrackPicker } from '../components/TrackPicker';
import { needsTrackChoice, offTrack, rec, statusOf, STATUS_WORD, suggestions, TRACK_LABEL } from '../engine/graph';
import { dueForReview } from '../engine/mastery';
import type { AppState, MissionId } from '../engine/types';

const MISSION_NAME: Record<MissionId, string> = {
  bikebus: 'bike or bus', shortcut: 'cut across the park', doubling: 'doubling or adding', arc: 'over the branch', detector: 'trust the beep',
  pen: 'the biggest pen', scooter: 'scooter ride', cocoa: 'cooling cocoa', spring: 'bouncing spring'
};

const KIND: Record<string, { label: string; cls: string }> = {
  fix: { label: 'Fix a flag', cls: 'pill flag' },
  crack: { label: 'Firm up a crack', cls: 'pill amber' },
  new: { label: 'New climb', cls: 'pill brand' }
};

const TIER_NAME = ['the bedrock', 'Tier 1', 'Tier 2', 'Tier 3', 'Tier 4', 'A-level', 'university year 1', 'the degree tracks'];
const listWords = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/** One plain sentence saying where the unplaced concepts sit on the map. */
function describeUnplaced(cs: { name: string; tier: number }[]): string {
  if (cs.length <= 3) return `${listWords(cs.map((c) => c.name))}.`;
  const tiers = [...new Set(cs.map((c) => c.tier))].sort((a, b) => a - b).map((t) => TIER_NAME[t] ?? `Tier ${t}`);
  return tiers.length === 1 ? `They’re all in ${tiers[0]}.` : `They span ${listWords(tiers)}.`;
}

export function Home({ state }: { state: AppState }) {
  const sugg = suggestions(state);
  const unplaced = CONCEPTS.filter((c) => !state.concepts[c.id] && !offTrack(state, c.id));
  const askTrack = state.diagnosticDone && needsTrackChoice(state);
  const [trackCard] = useState(askTrack); // keep the card (with its summary) on screen after a choice is made
  const newReady = sugg.filter((x) => x.kind === 'new');
  const topTier = newReady.reduce((m, x) => Math.max(m, BY_ID[x.id].tier), -1);
  let picks = sugg.slice(0, 3);
  const climb = newReady.find((x) => BY_ID[x.id].tier === topTier);
  if (climb && !picks.some((x) => x.id === climb.id)) picks = [...picks.slice(0, 2), climb];
  const [selected, setSelected] = useState<string | null>(sugg[0]?.id ?? null);
  const name = state.profile?.name;
  const studio = state.profile?.band === 'studio';
  const counts = CONCEPTS.filter((c) => !offTrack(state, c.id)).reduce((acc, c) => { const s = statusOf(state, c.id); acc[s] = (acc[s] ?? 0) + 1; return acc; }, {} as Record<string, number>);
  const due = dueForReview(state).length;
  const mins = Math.round(state.week.minutes);
  const pct = Math.min(1, state.week.minutes / state.week.goal);
  const sel = selected ? BY_ID[selected] : null;
  const selStatus = selected ? statusOf(state, selected) : null;

  return (
    <div className="container">
      <header className="topbar">
        <div className="grow">
          <h1>{name ? `Hi ${name}, ready to climb?` : 'Ready to climb?'}</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            {state.diagnosticDone
              ? `${counts.solid ?? 0} solid · ${(counts.cracked ?? 0) + (counts.flagged ?? 0)} to firm up · ${counts.ready ?? 0} ready to learn`
              : 'Start with the placement check so your map shows what you already own.'}
          </p>
        </div>
        <a className="btn" href="#review">{due ? `Weekly checkup · ${due} due` : 'Weekly checkup'}</a>
        <div className="card row" style={{ padding: '8px 16px 8px 8px', gap: 12 }}>
          <svg width="56" height="56" viewBox="0 0 60 60" role="img" aria-label={`${mins} of ${state.week.goal} minutes this week`}>
            <circle cx="30" cy="30" r="24" style={{ fill: 'none', stroke: 'var(--fog)', strokeWidth: 7 }} />
            <circle cx="30" cy="30" r="24" transform="rotate(-90 30 30)" style={{ fill: 'none', stroke: 'var(--brand)', strokeWidth: 7, strokeLinecap: 'round', strokeDasharray: `${pct * 150.8} 150.8` }} />
          </svg>
          <div><div className="num" style={{ fontWeight: 700, fontSize: '1.2rem' }}>{mins} / {state.week.goal} min</div><div className="small muted">This week · any days count</div></div>
        </div>
        {!studio && <div className="card" style={{ padding: '10px 16px', background: 'var(--amber-soft)' }}><div className="num" style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--amber-text)' }}>{state.points}</div><div className="small" style={{ color: 'var(--amber-text)' }}>Brain points · effort and strategy</div></div>}
      </header>

      {!state.diagnosticDone && (
        <div className="card night row" style={{ justifyContent: 'space-between' }}>
          <div className="grow"><h2>Find your bedrock in about 15 minutes</h2><p className="muted" style={{ marginTop: 4 }}>Up to 16 questions. Tap how sure you are after each one. Nothing counts against you.</p></div>
          <a className="btn primary" href="#placement">Start placement check</a>
        </div>
      )}

      {state.diagnosticDone && unplaced.length > 0 && (
        <div className="card brand row" style={{ justifyContent: 'space-between' }}>
          <div className="grow">
            <h2>{unplaced.length === 1 ? '1 new concept is on your map' : `${unplaced.length} new concepts are on your map`}</h2>
            <p className="muted" style={{ marginTop: 4 }}>{describeUnplaced(unplaced)} A short check places {unplaced.length === 1 ? 'it' : 'them'} so you can skip what you already know.</p>
          </div>
          <a className="btn primary" href="#placement-new">Place them</a>
        </div>
      )}

      {(askTrack || trackCard) && (
        <div className="card stack" aria-labelledby="home-track">
          <div><h2 id="home-track">Choose your degree track</h2>
            <p className="muted" style={{ marginTop: 4 }}>You’ve reached the university core. Tier 7 has topics for physics, economics, engineering and computing. Pick one to focus your suggestions; you can change it any time on the Me page.</p></div>
          <TrackPicker state={state} labelId="home-track" />
        </div>
      )}

      <div className="two home-two">
        <section className="card stack" aria-label="Terrain map">
          <div className="row" style={{ alignItems: 'baseline' }}><h2>Your terrain</h2><span className="small muted">Bedrock at the bottom. Tap a topic.</span></div>
          <div className="mapwrap"><TerrainMap state={state} selected={selected} onSelect={setSelected} /></div>
          <Legend />
          {sel && selStatus && (
            <div className={`card ${selStatus === 'flagged' ? 'flag' : ''}`} style={{ background: 'var(--surface-2)' }}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div className="grow">
                  <div className="small muted">{STRAND_LABEL[sel.strand]} · Tier {sel.tier}{sel.tracks ? ` · ${offTrack(state, sel.id) ? 'Other track' : 'Degree track'}: ${sel.tracks.map((t) => TRACK_LABEL[t]).join(', ')}` : ''}</div>
                  <h3 style={{ marginTop: 2 }}>{sel.name}</h3>
                </div>
                <span className={`pill ${selStatus === 'solid' ? 'solid' : selStatus === 'flagged' ? 'flag' : selStatus === 'cracked' ? 'amber' : selStatus === 'ready' ? 'brand' : ''}`}>{STATUS_WORD[selStatus]}</span>
              </div>
              <p className="small" style={{ marginTop: 8 }}>{sel.why}</p>
              {rec(state, sel.id).misconceptions.map((m) => <p key={m} className="small" style={{ marginTop: 6, color: 'var(--flag-text)' }}><strong>{MISCONCEPTIONS[m].name}.</strong> {MISCONCEPTIONS[m].student}</p>)}
              <div className="row" style={{ marginTop: 12 }}>
                {selStatus === 'fog'
                  ? <span className="small muted">Unlocks after: {sel.prereqs.map((p) => BY_ID[p].name).join(', ')}</span>
                  : <a className={`btn ${selStatus === 'flagged' ? 'flag' : 'primary'}`} href={`#learn-${sel.id}`}>{selStatus === 'solid' ? 'Practise again' : selStatus === 'flagged' ? 'Fix it' : 'Start'}</a>}
                <a className="btn" href={`#explain-${sel.id}`}>Read the explanation</a>
              </div>
            </div>
          )}
        </section>

        <aside className="home-picks" aria-label="Next climbs">
          <div><h2>Pick your next climb</h2><p className="small muted" style={{ marginTop: 4 }}>Any of these counts toward your week.</p></div>
          {picks.map((s, i) => (
            <a key={s.id} href={`#learn-${s.id}`} className={`card ${i === 0 && s.kind === 'new' ? 'night' : ''}`} style={{ textDecoration: 'none', color: i === 0 && s.kind === 'new' ? 'var(--night-ink)' : 'var(--ink)', display: 'block' }}>
              <span className={KIND[s.kind].cls}>{KIND[s.kind].label} · Tier {BY_ID[s.id].tier}</span>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.15rem', marginTop: 8 }}>{BY_ID[s.id].name}</div>
              <div className="small muted" style={{ marginTop: 4 }}>
                Learn · {BY_ID[s.id].explore !== 'none' ? 'Explore · ' : ''}Practise · {BY_ID[s.id].mission ? `Mission: ${MISSION_NAME[BY_ID[s.id].mission!]}` : 'Real-world problem'} · Check
              </div>
            </a>
          ))}
          {!sugg.length && state.diagnosticDone && <div className="card">Everything in this prototype is solid. The weekly checkup keeps it that way.</div>}
          <a href="#parent" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <strong>Parent view</strong>
            <p className="small muted" style={{ marginTop: 4 }}>This week’s minutes, what’s solid, and one thing being fixed.</p>
          </a>
        </aside>
      </div>
    </div>
  );
}
