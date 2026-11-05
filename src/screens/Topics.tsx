import { useState } from 'react';
import { BY_ID, CONCEPTS, STRAND_LABEL } from '../data/concepts';
import { LESSONS } from '../data/lessons';
import { BackIcon } from '../components/Icons';
import { LearnCard } from '../components/learn/LearnCard';
import { offTrack, statusOf, STATUS_WORD, TRACK_LABEL } from '../engine/graph';
import type { AppState, Status } from '../engine/types';
import '../components/learn/learn.css';

const TIER_NAME = ['Bedrock', 'Age 11–12', 'Age 12–13', 'Age 13–14', 'Age 14–16', 'A-level', 'University year 1', 'Degree tracks'];
const PILL: Record<Status, string> = { solid: 'pill solid', cracked: 'pill amber', flagged: 'pill flag', ready: 'pill brand', fog: 'pill' };

/** Every concept's explanation, like the contents page of a textbook. */
export function Topics({ state }: { state: AppState }) {
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const tiers = [...new Set(CONCEPTS.map((c) => c.tier))].sort((a, b) => a - b);
  const match = (id: string) => !needle || BY_ID[id].name.toLowerCase().includes(needle) || LESSONS[id]?.big.toLowerCase().includes(needle);
  return (
    <div className="container">
      <div className="stack" style={{ gap: 6 }}>
        <h1>Learn</h1>
        <p className="muted">Every concept explained in plain words, with a picture and a worked example. Read any of them, any time; nothing here counts as a test.</p>
      </div>
      <label className="field" htmlFor="topic-search" style={{ maxWidth: 420 }}>Find a topic
        <input id="topic-search" type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. fractions, gradient, vectors" autoComplete="off" />
      </label>
      {tiers.map((t) => {
        const list = CONCEPTS.filter((c) => c.tier === t && match(c.id));
        if (!list.length) return null;
        return (
          <section key={t} className="stack" aria-labelledby={`tier-${t}`}>
            <h2 id={`tier-${t}`}>Tier {t} · {TIER_NAME[t]}</h2>
            <div className="topic-tier">
              {list.map((c) => {
                const st = state.concepts[c.id] ? statusOf(state, c.id) : null;
                const off = offTrack(state, c.id);
                return (
                  <a key={c.id} className="topic" href={`#explain-${c.id}`} style={off ? { opacity: 0.55 } : undefined}>
                    <span className="small muted">{STRAND_LABEL[c.strand]}{c.tracks ? ` · ${c.tracks.map((x) => TRACK_LABEL[x]).join(', ')}` : ''}</span>
                    <span className="name">{c.name}</span>
                    {st ? <span className={PILL[st]} style={{ alignSelf: 'flex-start' }}>{STATUS_WORD[st]}</span> : <span className="small muted">Not placed yet</span>}
                  </a>
                );
              })}
            </div>
          </section>
        );
      })}
      {needle && !CONCEPTS.some((c) => match(c.id)) && <p className="muted">No topic matches “{q}”.</p>}
    </div>
  );
}

export function Explain({ state, id }: { state: AppState; id: string }) {
  const c = BY_ID[id];
  const band = state.profile?.band ?? 'climber';
  const st = statusOf(state, id);
  const pre = c.prereqs.map((p) => BY_ID[p]);
  return (
    <div className="container">
      <div className="topbar">
        <a className="back" href="#topics"><BackIcon /> All topics</a>
        <span className="small muted grow">Tier {c.tier} · {STRAND_LABEL[c.strand]}</span>
        <a className="btn primary" href={`#learn-${id}`}>{st === 'solid' ? 'Practise again' : st === 'fog' ? 'Try the lesson anyway' : 'Start the lesson'}</a>
      </div>
      {pre.length > 0 && (
        <p className="small muted">Builds on: {pre.map((p, i) => <span key={p.id}>{i ? ', ' : ''}<a href={`#explain-${p.id}`}>{p.name}</a></span>)}</p>
      )}
      <LearnCard id={id} band={band} onStart={() => { location.hash = `learn-${id}`; }} startLabel="Start the lesson" />
    </div>
  );
}
