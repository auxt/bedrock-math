import { BY_ID, CONCEPTS } from '../data/concepts';
import { ancestors, descendants } from './graph';
import type { Band, Confidence } from './types';

// Placement as a search over the knowledge graph (after ALEKS / Math Academy):
// ask where the estimate is most uncertain, push passes down to prerequisites
// and fails up to the concepts that depend on them.

export interface DiagState {
  p: Record<string, number>;
  asked: string[];
  flags: Record<string, string[]>;
}

const START_TIER: Record<Band, number> = { explorer: 0, climber: 1, studio: 4 };
export const MAX_QUESTIONS = 16;

// `only` limits the check to some concepts (e.g. ones added after the first placement);
// `known` holds mastery estimates already on the learner's map.
export function startDiagnostic(band: Band, only?: string[], known: Record<string, number> = {}): DiagState {
  const t0 = START_TIER[band];
  const p: Record<string, number> = {};
  const ids = only ?? CONCEPTS.map((c) => c.id);
  for (const id of ids) {
    const c = BY_ID[id];
    if (only) {
      const prereqsSecure = c.prereqs.every((q) => (known[q] ?? 0) >= 0.85);
      p[id] = prereqsSecure ? 0.55 : 0.42;
    } else {
      // Prior: concepts below the learner's starting tier are a little more likely known.
      p[id] = c.tier < t0 ? 0.62 : c.tier === t0 ? 0.5 : 0.4;
    }
  }
  return { p, asked: [], flags: {} };
}

export function nextConcept(d: DiagState): string | null {
  if (d.asked.length >= MAX_QUESTIONS) return null;
  let best: string | null = null;
  let bestScore = -Infinity;
  for (const c of CONCEPTS) {
    if (!(c.id in d.p)) continue;
    const p = d.p[c.id];
    if (d.asked.includes(c.id) || p <= 0.25 || p >= 0.8) continue;
    const reach = [...ancestors(c.id), ...descendants(c.id)].filter((x) => x in d.p && d.p[x] > 0.25 && d.p[x] < 0.8).length;
    const score = -Math.abs(p - 0.5) * 4 + reach * 0.15 - c.tier * 0.05;
    if (score > bestScore) { bestScore = score; best = c.id; }
  }
  return best;
}

export function answer(d: DiagState, id: string, correct: boolean, conf: Confidence, misc?: string): DiagState {
  const p = { ...d.p };
  const flags = { ...d.flags };
  if (correct) {
    p[id] = conf === 'sure' ? 0.95 : 0.72;
    for (const a of ancestors(id)) if (a in p) p[a] = Math.max(p[a], conf === 'sure' ? 0.88 : 0.75);
  } else {
    p[id] = 0.12;
    for (const x of descendants(id)) if (x in p) p[x] = Math.min(p[x], 0.2);
    if (misc && conf === 'sure') flags[id] = [...(flags[id] ?? []), misc];
  }
  return { p, asked: [...d.asked, id], flags };
}
