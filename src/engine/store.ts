import { useEffect, useState } from 'react';
import { BY_ID, MISCONCEPTIONS } from '../data/concepts';
import type { AppState, Band, ConceptRecord, Interest, TrackChoice } from './types';

const KEY = 'bedrock-math-v1';

export function weekKey(d = new Date()): string {
  // ISO week number, e.g. 2026-W45
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const w = Math.ceil(((t.getTime() - y.getTime()) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(w).padStart(2, '0')}`;
}

export function emptyState(): AppState {
  return {
    version: 1,
    profile: null,
    diagnosticDone: false,
    concepts: {},
    week: { key: weekKey(), minutes: 0, goal: 60 },
    points: 0,
    solidThisWeek: [],
    reflections: [],
    log: [],
    tutorLog: [],
    pythonDone: [],
    classDone: []
  };
}

const BANDS: Band[] = ['explorer', 'climber', 'studio'];
const INTERESTS: Interest[] = ['travel', 'sport', 'music', 'gaming', 'nature', 'food'];
const TRACKS: TrackChoice[] = ['physics', 'economics', 'engineering', 'computing', 'all'];
const num = (x: unknown, d = 0) => (typeof x === 'number' && Number.isFinite(x) ? x : d);
const str = (x: unknown, d = '') => (typeof x === 'string' ? x : d);
const arr = <T,>(x: unknown): T[] => (Array.isArray(x) ? (x as T[]) : []);
const PY_ID = /^[a-z0-9]+(-[a-z0-9]+)*(\/\d{1,2})?$/;

/**
 * Turn anything that claims to be a saved state (this device, a file, a code, another version of the app)
 * into a safe AppState: unknown concepts and misconceptions are dropped, numbers are clamped, missing parts filled.
 * Returns null when it is not a Bedrock state at all.
 */
export function normalize(raw: unknown): AppState | null {
  if (!raw || typeof raw !== 'object') return null;
  const s = raw as Record<string, unknown>;
  if (s.version !== 1 || !s.concepts || typeof s.concepts !== 'object') return null;
  const out = emptyState();
  const p = s.profile as Record<string, unknown> | null | undefined;
  if (p && typeof p === 'object') {
    const band = BANDS.includes(p.band as Band) ? (p.band as Band) : 'climber';
    const interests = arr<Interest>(p.interests).filter((i) => INTERESTS.includes(i));
    out.profile = { name: str(p.name).slice(0, 40), band, interests };
    if (TRACKS.includes(p.track as TrackChoice)) out.profile.track = p.track as TrackChoice;
  }
  out.diagnosticDone = !!s.diagnosticDone;
  for (const [id, r0] of Object.entries(s.concepts as Record<string, unknown>)) {
    if (!BY_ID[id] || !r0 || typeof r0 !== 'object') continue;
    const r = r0 as Record<string, unknown>;
    const rec: ConceptRecord = {
      p: Math.min(1, Math.max(0, num(r.p, 0.5))),
      misconceptions: arr<string>(r.misconceptions).filter((m) => typeof m === 'string' && !!MISCONCEPTIONS[m]),
      attempts: Math.max(0, Math.round(num(r.attempts)))
    };
    if (typeof r.nextReview === 'number') rec.nextReview = r.nextReview;
    if (typeof r.interval === 'number') rec.interval = r.interval;
    if (typeof r.updated === 'number') rec.updated = r.updated;
    out.concepts[id] = rec;
  }
  const w = s.week as Record<string, unknown> | undefined;
  if (w && typeof w === 'object') out.week = { key: str(w.key, weekKey()), minutes: Math.max(0, num(w.minutes)), goal: num(w.goal, 60) || 60 };
  out.points = Math.max(0, Math.round(num(s.points)));
  out.solidThisWeek = arr<string>(s.solidThisWeek).filter((id) => !!BY_ID[id]);
  out.reflections = arr<Record<string, unknown>>(s.reflections)
    .filter((x) => x && BY_ID[str(x.conceptId)] && typeof x.text === 'string')
    .map((x) => ({ conceptId: str(x.conceptId), text: str(x.text).slice(0, 600), t: num(x.t) }))
    .slice(-60);
  out.log = arr<Record<string, unknown>>(s.log)
    .filter((x) => x && BY_ID[str(x.c)])
    .map((x) => ({ t: num(x.t), c: str(x.c), ok: !!x.ok }))
    .slice(-300);
  out.tutorLog = arr<Record<string, unknown>>(s.tutorLog)
    .filter((x) => x && BY_ID[str(x.c)])
    .map((x) => ({ t: num(x.t), c: str(x.c), q: str(x.q).slice(0, 200), provider: str(x.provider) }))
    .slice(-100);
  out.pythonDone = [...new Set(arr<string>(s.pythonDone).filter((x) => typeof x === 'string' && PY_ID.test(x)))].slice(0, 600);
  out.classDone = [...new Set(arr<string>(s.classDone).filter((x) => typeof x === 'string' && PY_ID.test(x)))].slice(0, 800);
  if (typeof s.savedAt === 'number') out.savedAt = s.savedAt;
  return rollWeek(out);
}

function rollWeek(s: AppState): AppState {
  if (s.week.key !== weekKey()) {
    s.week = { key: weekKey(), minutes: 0, goal: s.week.goal };
    s.solidThisWeek = [];
  }
  return s;
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    return normalize(JSON.parse(raw)) ?? emptyState();
  } catch {
    return emptyState();
  }
}

function save(s: AppState) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage unavailable: keep in memory */ }
}

type Listener = (s: AppState) => void;
let current: AppState = load();
const listeners = new Set<Listener>();

export function getState(): AppState { return current; }

function commit(next: AppState) {
  current = next;
  save(current);
  listeners.forEach((l) => l(current));
}

export function update(fn: (draft: AppState) => void) {
  const next: AppState = JSON.parse(JSON.stringify(current));
  fn(next);
  next.log = next.log.slice(-300);
  next.reflections = next.reflections.slice(-60);
  next.tutorLog = (next.tutorLog ?? []).slice(-100);
  // Stamp what changed, so two devices can later be merged concept by concept.
  const now = Date.now();
  for (const [id, r] of Object.entries(next.concepts)) {
    const before = current.concepts[id];
    if (!before || before.p !== r.p || before.attempts !== r.attempts || before.nextReview !== r.nextReview
      || before.misconceptions.join() !== r.misconceptions.join()) r.updated = now;
  }
  next.savedAt = now;
  commit(next);
}

/** Replace everything on this device (used by import and by "undo import"). */
export function replaceState(s: AppState) {
  commit(rollWeek(JSON.parse(JSON.stringify(s))));
}

export function resetAll() {
  commit(emptyState());
}

/**
 * Merge two states without losing work done on either device:
 * each concept keeps whichever record changed most recently; logs and reflections are combined;
 * points keep the larger total (they were earned on overlapping history, so adding would double-count).
 */
export function mergeStates(a: AppState, b: AppState): AppState {
  const out: AppState = JSON.parse(JSON.stringify(a));
  const newer = (b.savedAt ?? 0) > (a.savedAt ?? 0);
  if (!out.profile || (newer && b.profile)) out.profile = b.profile ? { ...b.profile } : out.profile;
  out.diagnosticDone = a.diagnosticDone || b.diagnosticDone;
  for (const [id, rb] of Object.entries(b.concepts)) {
    const ra = out.concepts[id];
    if (!ra) { out.concepts[id] = { ...rb }; continue; }
    const ta = ra.updated ?? 0, tb = rb.updated ?? 0;
    const takeB = tb !== ta ? tb > ta : rb.attempts !== ra.attempts ? rb.attempts > ra.attempts : rb.p > ra.p;
    if (takeB) out.concepts[id] = { ...rb };
  }
  const key = <T,>(xs: T[], k: (x: T) => string) => { const seen = new Set<string>(); return xs.filter((x) => { const s = k(x); if (seen.has(s)) return false; seen.add(s); return true; }); };
  out.log = key([...a.log, ...b.log], (x) => `${x.t}|${x.c}|${x.ok}`).sort((x, y) => x.t - y.t).slice(-300);
  out.reflections = key([...a.reflections, ...b.reflections], (x) => `${x.t}|${x.conceptId}`).sort((x, y) => x.t - y.t).slice(-60);
  out.tutorLog = key([...(a.tutorLog ?? []), ...(b.tutorLog ?? [])], (x) => `${x.t}|${x.q}`).sort((x, y) => x.t - y.t).slice(-100);
  out.pythonDone = [...new Set([...(a.pythonDone ?? []), ...(b.pythonDone ?? [])])].slice(0, 600);
  out.classDone = [...new Set([...(a.classDone ?? []), ...(b.classDone ?? [])])].slice(0, 800);
  out.points = Math.max(a.points, b.points);
  if (a.week.key === b.week.key) {
    out.week = { key: a.week.key, minutes: Math.max(a.week.minutes, b.week.minutes), goal: newer ? b.week.goal : a.week.goal };
    out.solidThisWeek = [...new Set([...a.solidThisWeek, ...b.solidThisWeek])];
  } else if (b.week.key > a.week.key) {
    out.week = { ...b.week };
    out.solidThisWeek = [...b.solidThisWeek];
  }
  out.savedAt = Math.max(a.savedAt ?? 0, b.savedAt ?? 0) || undefined;
  return rollWeek(out);
}

/** Merge another device's state into this one and save. */
export function mergeIn(other: AppState) {
  commit(mergeStates(current, other));
}

export function useAppState(): AppState {
  const [s, set] = useState(current);
  useEffect(() => {
    listeners.add(set);
    return () => { listeners.delete(set); };
  }, []);
  return s;
}

export function subscribe(l: Listener): () => void {
  listeners.add(l);
  return () => { listeners.delete(l); };
}

export function addPoints(n: number) {
  update((d) => { d.points += n; });
}
