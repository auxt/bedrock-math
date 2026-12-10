export type Strand = 'number' | 'rate' | 'algebra' | 'geometry' | 'data' | 'computing';
export type ExploreKind = 'numberline' | 'fractionbars' | 'balance' | 'drone' | 'scaler' | 'zoom' | 'riemann' | 'bits' | 'gates' | 'none';
export type Band = 'explorer' | 'climber' | 'studio';
export type Interest = 'travel' | 'sport' | 'music' | 'gaming' | 'nature' | 'food';
export type Confidence = 'sure' | 'think' | 'guess';
export type Track = 'physics' | 'economics' | 'engineering' | 'computing';
export type TrackChoice = Track | 'all';
// Full interactive missions. bikebus lives in components/MissionBikeBus.tsx, the rest in components/missions/.
export type MissionId = 'bikebus' | 'shortcut' | 'doubling' | 'arc' | 'detector' | 'pen' | 'scooter' | 'cocoa' | 'spring';

export interface Concept {
  id: string;
  name: string;
  strand: Strand;
  tier: number;
  col: number; // column 0-11 on the terrain map (two per strand; Computing is 10-11)
  prereqs: string[];
  explore: ExploreKind;
  mission?: MissionId;
  tracks?: Track[]; // Tier 7 degree-track concepts: which tracks they belong to
  why: string; // where it shows up in real life, plain words
}

export interface Option {
  label: string;
  correct: boolean;
  misc?: string; // misconception id this wrong answer reveals
}

export interface Item {
  conceptId: string;
  prompt: string;
  options: Option[];
  steps: string[]; // worked solution, one line per step
  nudge: string;
  context?: string; // real-world framing label
}

export type Status = 'solid' | 'cracked' | 'flagged' | 'ready' | 'fog';

export interface ConceptRecord {
  p: number; // estimated mastery 0-1
  misconceptions: string[];
  nextReview?: number; // epoch ms
  interval?: number; // days
  attempts: number;
  updated?: number; // epoch ms of the last change, stamped by store.update (used to merge devices)
}

export interface Reflection {
  conceptId: string;
  text: string;
  t: number;
}

export interface AppState {
  version: 1;
  profile: { name: string; band: Band; interests: Interest[]; track?: TrackChoice } | null;
  diagnosticDone: boolean;
  concepts: Record<string, ConceptRecord>;
  week: { key: string; minutes: number; goal: number };
  points: number;
  solidThisWeek: string[];
  reflections: Reflection[];
  log: { t: number; c: string; ok: boolean }[];
  tutorLog?: TutorLogEntry[]; // questions asked to the AI tutor (shown in the parent view)
  pythonDone?: string[]; // Python course: finished lessons ('hello-world') and exercises ('hello-world/1')
  classDone?: string[];  // Classes: finished lessons ('calc-limits') and exercises ('calc-limits/1')
  savedAt?: number; // epoch ms of the last change on any device
}

export interface TutorLogEntry { t: number; c: string; q: string; provider: string }
