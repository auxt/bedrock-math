// The explanation ("Learn") page for one concept. Text may use two tiny bits of markup:
//   **bold** for key words, and `formula` for maths written in a formula style (e.g. `a² + b² = c²`).
// Write maths with Unicode (× ÷ − ² ³ √ π θ ≤ ≥ ≈), never LaTeX.

export type GraphPlot =
  | 'line'            // y = 2x + 1: gradient and intercept marked
  | 'through-origin'  // y = kx: direct proportion
  | 'two-lines'       // two straight lines crossing: simultaneous equations
  | 'parabola'        // y = x² − 2x − 3: roots and turning point marked
  | 'exp-vs-linear'   // doubling vs adding the same amount
  | 'log'             // y = 2ˣ and y = log₂ x mirrored in y = x
  | 'tangent'         // curve with a tangent line: gradient at a point
  | 'area-under'      // area under y = x² shaded between two x values
  | 'decay'           // exponential decay towards a level (cooling)
  | 'oscillation'     // x = A cos(ωt), with a damped version
  | 'normal'          // bell curve with the 68% and 95% bands
  | 'scatter-line'    // scatter points with a line of best fit
  | 'newton'          // a curve with tangent steps homing in on a root
  | 'taylor'          // sin x with its first Taylor polynomials
  | 'shift'           // y = f(x), y = f(x) + a and y = f(x − a)
  | 'contour'         // contour lines of a surface with a slice direction
  | 'constraint';     // contours touching a constraint line (constrained optimisation)

export type Visual =
  | { kind: 'placevalue'; number: string }                                   // e.g. '3.472' or '4050'
  | { kind: 'numberline'; from: number; to: number; step: number; points?: { at: number; label?: string }[]; jumps?: { from: number; to: number; label?: string }[] }
  | { kind: 'bars'; rows: { parts: number; shaded: number; label?: string }[] } // fraction bars, all the same total width
  | { kind: 'balance'; left: string; right: string }                          // e.g. left '2x + 3', right '11'
  | { kind: 'area'; w: number; h: number; shape: 'rectangle' | 'triangle' }   // unit-square grid, w and h ≤ 12
  | { kind: 'triangle'; a: string; b: string; c: string; angle?: string }      // right-angled: a = upright side, b = base, c = hypotenuse, angle (if any) between b and c
  | { kind: 'blocks'; groups: { count: number; label: string; tone: 'brand' | 'amber' | 'flag' | 'fog' }[] } // up to 100 squares in total, drawn in a grid
  | { kind: 'graph'; plot: GraphPlot }
  | { kind: 'vectors'; a: [number, number]; b?: [number, number]; sum?: boolean; angle?: boolean } // components between −5 and 5
  | { kind: 'argand'; points: { re: number; im: number; label: string }[] }   // complex numbers, values between −5 and 5
  | { kind: 'matrix'; m: [[number, number], [number, number]]; eigen?: boolean } // unit square before and after; eigen marks directions that stay on their line
  | { kind: 'bits'; bits: string; label?: string }                        // a row of bit cells under their place values (128 … 1); bits like '01001101' (1–8 bits), a space splits nibbles
  | { kind: 'gate'; gate: 'AND' | 'OR' | 'NOT' | 'XOR' | 'NAND' | 'NOR' }; // a logic-gate symbol beside its truth table

export interface LessonContent {
  big: string;                                   // the big idea in one or two plain sentences
  visual?: Visual;                               // one diagram shown beside the big idea
  sections: { title: string; body: string[] }[]; // 2–4 short sections; each body item is a paragraph or a step
  example: { question: string; steps: string[]; answer: string }; // one fully worked example
  watch: { mistake: string; fix: string; misc?: string }[];       // 1–3 common mistakes; misc = an id from MISCONCEPTIONS if one fits
  words: [string, string][];                     // 2–5 key words: [term, plain meaning]
  think: string;                                 // one question to think about before practising (no answer given)
}
