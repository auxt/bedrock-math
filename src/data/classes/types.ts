import type { Visual } from '../lessons/types';

// Classes: university-style courses (Calculus, Matrix algebra, Economic models), each built up from the basics.
// Text markup: **bold** for key words, and backticks for a formula or inline code (`f′(x) = 2x`, `np.linalg.solve`).
// Maths is written in Unicode (× ÷ − ² ³ √ π θ ≤ ≥ ≈ ∫ ∂ Σ Δ ∞ → ′), never LaTeX.

/** A static chart drawn from points worked out in advance (for example with numpy). */
export interface ChartData {
  title?: string;
  xlabel?: string;
  ylabel?: string;
  series: { kind: 'line' | 'scatter'; x: number[]; y: number[]; label?: string; dashed?: boolean }[]; // ≤ 6 series, ≤ 120 points each
  marks?: { x: number; y: number; label: string }[]; // labelled points, e.g. the equilibrium E
}

export type ClassBlock =
  | { t: 'p'; text: string }                                                          // a paragraph
  | { t: 'note'; text: string }                                                       // a key point in a highlighted box
  | { t: 'box'; kind: 'definition' | 'theorem' | 'rule' | 'method' | 'model'; title: string; text: string[] } // a definition, theorem, rule, step-by-step method or model statement
  | { t: 'example'; title: string; question: string; steps: string[]; answer: string } // a worked example, revealed step by step
  | { t: 'check'; q: string; a: string }                                               // a quick question; the answer is revealed on tap
  | { t: 'visual'; v: Visual }                                                         // one of the fixed Learn-page diagrams
  | { t: 'chart'; chart: ChartData }                                                   // a chart from precomputed points
  | { t: 'table'; caption?: string; head: string[]; rows: string[][] }               // a small table, e.g. a truth table (≤ 8 columns, ≤ 20 rows); cells may use **bold** and backticks
  | { t: 'matrix'; label?: string; rows: string[][]; aug?: number }                    // a matrix shown in brackets; label e.g. 'A =', aug = column index where an augmented bar goes
  | { t: 'code'; title?: string; code: string; output: string; explain?: string[] };   // runnable Python; output is checked automatically

/** A Python exercise: checked by running the learner's code and comparing what it prints with `output`. */
export interface ClassExercise {
  task: string;       // what to write, including the exact print format
  starter: string;    // runnable code the learner starts from (must not crash)
  hint: string;
  solution: string;   // a correct, runnable answer
  output: string;     // what the solution prints
}

/** A pen-and-paper problem with a worked answer (revealed on tap). */
export interface Practice { q: string; a: string }

export interface ClassLesson {
  id: string;            // kebab-case, unique across all classes, starting with the class prefix: calc-, la-, econ- or cs-
  title: string;
  summary: string;       // one sentence: what you can do after it
  blocks: ClassBlock[];
  practice: Practice[];  // 2–4 problems to do by hand
  exercises: ClassExercise[]; // 2–3 Python exercises
}

export interface ClassUnit {
  id: string;
  title: string;
  summary: string;
  lessons: ClassLesson[];
}

export interface ClassCourse {
  id: 'calculus' | 'linalg' | 'econ' | 'cs';
  title: string;
  subtitle: string;
  summary: string;
  units: ClassUnit[];
}
