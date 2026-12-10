import { BY_ID, CONCEPTS } from '../data/concepts';
import type { AppState, ConceptRecord, Status, Track } from './types';

export const TRACK_LABEL: Record<Track, string> = { physics: 'Physics', economics: 'Economics', engineering: 'Engineering', computing: 'Computing' };

/** True for a degree-track concept outside the learner's chosen track (no track or 'all' = nothing is off-track). */
export function offTrack(s: AppState, id: string): boolean {
  const tracks = BY_ID[id]?.tracks;
  const t = s.profile?.track;
  return !!tracks && !!t && t !== 'all' && !tracks.includes(t);
}

/** Show the track picker once the learner reaches the university core (any Tier 6 concept cracked or better) and hasn't chosen. */
export function needsTrackChoice(s: AppState): boolean {
  if (s.profile?.track) return false;
  return CONCEPTS.some((c) => c.tier === 6 && rec(s, c.id).p >= 0.6);
}

export function ancestors(id: string): string[] {
  const out = new Set<string>();
  const walk = (c: string) => BY_ID[c].prereqs.forEach((p) => { if (!out.has(p)) { out.add(p); walk(p); } });
  walk(id);
  return [...out];
}

export function descendants(id: string): string[] {
  const out = new Set<string>();
  const walk = (c: string) => CONCEPTS.filter((x) => x.prereqs.includes(c)).forEach((x) => {
    if (!out.has(x.id)) { out.add(x.id); walk(x.id); }
  });
  walk(id);
  return [...out];
}

export const freshRecord = (p = 0.5): ConceptRecord => ({ p, misconceptions: [], attempts: 0 });

export function rec(s: AppState, id: string): ConceptRecord {
  return s.concepts[id] ?? freshRecord();
}

export function statusOf(s: AppState, id: string): Status {
  const r = rec(s, id);
  if (r.misconceptions.length && r.p < 0.85) return 'flagged';
  if (r.p >= 0.85) return 'solid';
  if (r.p >= 0.6) return 'cracked';
  const prereqsOk = BY_ID[id].prereqs.every((p) => rec(s, p).p >= 0.6);
  return prereqsOk ? 'ready' : 'fog';
}

export const STATUS_WORD: Record<Status, string> = {
  solid: 'Solid', cracked: 'Cracked: right but unsure', flagged: 'Flagged misconception', ready: 'Ready to learn', fog: 'In the fog'
};

// What to suggest next: fix flags first, then cracks, then the lowest ready concepts.
export function suggestions(s: AppState): { id: string; kind: 'fix' | 'crack' | 'new' }[] {
  const out: { id: string; kind: 'fix' | 'crack' | 'new' }[] = [];
  const byTier = [...CONCEPTS].filter((c) => !offTrack(s, c.id)).sort((a, b) => a.tier - b.tier);
  for (const c of byTier) if (statusOf(s, c.id) === 'flagged') out.push({ id: c.id, kind: 'fix' });
  for (const c of byTier) if (statusOf(s, c.id) === 'cracked') out.push({ id: c.id, kind: 'crack' });
  for (const c of byTier) if (statusOf(s, c.id) === 'ready') out.push({ id: c.id, kind: 'new' });
  return out;
}
