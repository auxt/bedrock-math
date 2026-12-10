import { useState } from 'react';
import { BY_ID, CONCEPTS, STRAND_LABEL } from '../data/concepts';
import { LESSONS } from '../data/lessons';
import { BackIcon } from '../components/Icons';
import { LearnCard } from '../components/learn/LearnCard';
import { ClassLinks, classLinkGroups } from '../components/ClassLinks';
import { Lectures, PythonTab, RealLife } from '../components/deep/DeepViews';
import { DEEP, type TopicDeep } from '../data/deep';
import { offTrack, statusOf, STATUS_WORD, TRACK_LABEL } from '../engine/graph';
import type { AppState, Status } from '../engine/types';
import '../components/learn/learn.css';

const TIER_NAME = ['Bedrock', 'Age 11–12', 'Age 12–13', 'Age 13–14', 'Age 14–16', 'A-level', 'University year 1', 'Degree tracks'];
const PILL: Record<Status, string> = { solid: 'pill solid', cracked: 'pill amber', flagged: 'pill flag', ready: 'pill brand', fog: 'pill' };

const hasLine = (d: TopicDeep) => [d.lectures.length && `${d.lectures.length} lectures`, d.scenarios.length && `${d.scenarios.length} real-life`, d.python.examples.length && 'Python'].filter(Boolean).join(' · ');

export type ExplainTab = 'overview' | 'lectures' | 'real-life' | 'python';

/** Every concept's explanation, like the contents page of a textbook. */
export function Topics({ state }: { state: AppState }) {
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const tiers = [...new Set(CONCEPTS.map((c) => c.tier))].sort((a, b) => a - b);
  const match = (id: string) => !needle || BY_ID[id].name.toLowerCase().includes(needle) || LESSONS[id]?.big.toLowerCase().includes(needle)
    || !!DEEP[id]?.lectures.some((l) => l.title.toLowerCase().includes(needle)) || !!DEEP[id]?.scenarios.some((x) => x.title.toLowerCase().includes(needle));
  return (
    <div className="container">
      <div className="stack" style={{ gap: 6 }}>
        <h1>Learn</h1>
        <p className="muted">Every concept explained in plain words, with a picture and a worked example, then a lecture series, real-life examples and Python to try (computing topics lead into the Computer science class instead). Read any of them, any time; nothing here counts as a test.</p>
        <p className="small"><a href="#python">New to coding? The Python course</a> goes from <code className="py-inline">print("Hello World!")</code> to modelling in physics, engineering and economics.</p>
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
                    {DEEP[c.id] && <span className="small muted has">{hasLine(DEEP[c.id])}</span>}
                    {!DEEP[c.id] && classLinkGroups(c.id).map((g) => <span key={g.courseTitle} className="small muted has">{g.courseTitle} class · {g.lessons.length} lesson{g.lessons.length === 1 ? '' : 's'}</span>)}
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

export function Explain({ state, id, tab = 'overview', sub }: { state: AppState; id: string; tab?: ExplainTab; sub?: string }) {
  const c = BY_ID[id];
  const band = state.profile?.band ?? 'climber';
  const st = statusOf(state, id);
  const pre = c.prereqs.map((p) => BY_ID[p]);
  const deep = DEEP[id];
  const tabs: { key: ExplainTab; label: string; count?: number }[] = [{ key: 'overview', label: 'Overview' }];
  if (deep?.lectures.length) tabs.push({ key: 'lectures', label: 'Lectures', count: deep.lectures.length });
  if (deep?.scenarios.length) tabs.push({ key: 'real-life', label: 'Real life', count: deep.scenarios.length });
  if (deep?.python.examples.length) tabs.push({ key: 'python', label: 'Python', count: deep.python.examples.length });
  const show = tabs.some((t) => t.key === tab) ? tab : 'overview';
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
      {show !== 'overview' && <h1 className="explain-title">{c.name}</h1>}
      {tabs.length > 1 && (
        <nav className="tabs" aria-label={`${c.name}: sections`}>
          {tabs.map((t) => <a key={t.key} href={t.key === 'overview' ? `#explain-${id}` : `#explain-${id}/${t.key}`} aria-current={t.key === show ? 'page' : undefined}>{t.label}{t.count ? <span className="count">{t.count}</span> : null}</a>)}
        </nav>
      )}
      {show === 'overview' && <LearnCard id={id} band={band} onStart={() => { location.hash = deep?.lectures.length ? `explain-${id}/lectures` : `learn-${id}`; }} startLabel={deep?.lectures.length ? 'Next: the lecture series' : 'Start the lesson'} />}
      {show === 'overview' && <ClassLinks id={id} />}
      {show === 'lectures' && deep && <Lectures id={id} name={c.name} deep={deep} at={(Number(sub) || 1) - 1} />}
      {show === 'real-life' && deep && <RealLife id={id} deep={deep} />}
      {show === 'python' && deep && <PythonTab deep={deep} />}
    </div>
  );
}

/** Links from a lesson's Learn step to the topic's deeper pages and, where there is one, the matching class lessons. */
export function DeepLinks({ id }: { id: string }) {
  const d = DEEP[id];
  const cls = classLinkGroups(id).length > 0;
  if (!d && !cls) return null;
  return (
    <>
      {d && (
        <nav className="card stack deep-links-card" aria-label="Go deeper">
          <h3>Go deeper</h3>
          <div className="deep-links">
            {d.lectures.length > 0 && <a className="btn" href={`#explain-${id}/lectures`}>Lecture series ({d.lectures.length})</a>}
            {d.scenarios.length > 0 && <a className="btn" href={`#explain-${id}/real-life`}>Real-life examples ({d.scenarios.length})</a>}
            {d.python.examples.length > 0 && <a className="btn" href={`#explain-${id}/python`}>Try it in Python</a>}
          </div>
        </nav>
      )}
      {cls && <ClassLinks id={id} />}
    </>
  );
}
