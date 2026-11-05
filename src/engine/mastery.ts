import { BY_ID } from '../data/concepts';
import { ancestors, freshRecord, rec } from './graph';
import { update } from './store';
import type { AppState, Confidence } from './types';

const DAY = 86400000;

export interface CheckAnswer { correct: boolean; conf: Confidence; misc?: string }

export type CheckOutcome = 'solid' | 'cracked' | 'failed';

// Mastery check: 3 fresh items with a confidence tap.
export function applyMasteryCheck(id: string, answers: CheckAnswer[]): CheckOutcome {
  const right = answers.filter((a) => a.correct).length;
  const allSure = answers.every((a) => a.conf === 'sure');
  const confidentWrong = answers.filter((a) => !a.correct && a.conf === 'sure' && a.misc).map((a) => a.misc as string);
  let outcome: CheckOutcome;
  if (right === answers.length && allSure) outcome = 'solid';
  else if (right >= answers.length - 1 && confidentWrong.length === 0) outcome = 'cracked';
  else outcome = 'failed';
  update((d) => {
    const r = d.concepts[id] ?? freshRecord();
    r.attempts += 1;
    if (outcome === 'solid') {
      r.p = 0.95; r.misconceptions = []; r.interval = 3; r.nextReview = Date.now() + 3 * DAY;
      if (!d.solidThisWeek.includes(id)) d.solidThisWeek.push(id);
      for (const a of ancestors(id)) { const ar = d.concepts[a] ?? freshRecord(); ar.p = Math.max(ar.p, 0.85); d.concepts[a] = ar; }
    } else if (outcome === 'cracked') {
      r.p = 0.75; r.interval = 1; r.nextReview = Date.now() + DAY;
      r.misconceptions = [];
    } else {
      r.p = 0.3;
      r.misconceptions = Array.from(new Set([...r.misconceptions, ...confidentWrong]));
    }
    d.concepts[id] = r;
    d.points += 10 + right * 5;
  });
  return outcome;
}

// Root-cause tracer: prerequisites to probe, deepest (lowest tier) first,
// skipping ones already secure.
export function tracerQueue(s: AppState, id: string): string[] {
  return ancestors(id)
    .filter((a) => rec(s, a).p < 0.95)
    .sort((a, b) => BY_ID[a].tier - BY_ID[b].tier);
}

export function applyTracerResult(brokenId: string | null, probed: { id: string; correct: boolean }[]) {
  update((d) => {
    for (const pr of probed) {
      const r = d.concepts[pr.id] ?? freshRecord();
      r.p = pr.correct ? Math.max(r.p, 0.8) : 0.35;
      d.concepts[pr.id] = r;
    }
    if (brokenId) {
      const r = d.concepts[brokenId] ?? freshRecord();
      r.p = Math.min(r.p, 0.35);
      d.concepts[brokenId] = r;
    }
  });
}

// Spaced review: anything solid or cracked whose review date has passed.
export function dueForReview(s: AppState, now = Date.now()): string[] {
  return Object.entries(s.concepts)
    .filter(([, r]) => r.p >= 0.6 && r.nextReview !== undefined && r.nextReview <= now)
    .map(([id]) => id);
}

export function reviewPool(s: AppState): string[] {
  const due = dueForReview(s);
  if (due.length) return due;
  return Object.entries(s.concepts).filter(([, r]) => r.p >= 0.6).map(([id]) => id);
}

export function applyReview(id: string, correct: boolean, conf: Confidence, misc?: string) {
  update((d) => {
    const r = d.concepts[id] ?? freshRecord();
    if (correct && conf === 'sure') {
      r.interval = Math.min(60, Math.round((r.interval ?? 1) * 2.5));
      r.p = Math.min(0.97, r.p + 0.05);
    } else if (correct) {
      r.interval = Math.max(1, r.interval ?? 1);
      r.p = Math.min(r.p, 0.8);
    } else {
      r.interval = 1;
      r.p = 0.62;
      if (misc && conf === 'sure') r.misconceptions = Array.from(new Set([...r.misconceptions, misc]));
    }
    r.nextReview = Date.now() + (r.interval ?? 1) * DAY;
    d.concepts[id] = r;
    d.points += correct ? 4 : 2;
    d.log.push({ t: Date.now(), c: id, ok: correct });
  });
}
