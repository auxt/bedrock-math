import type { Visual } from '../lessons/types';

// Deep content for one topic: a lecture series, real-life scenarios and a Python tab.
// Text markup is the same as the Learn pages: **bold** and `formula`. In Python text (python.intro,
// examples[].explain, tryThis) backticks show inline code instead, e.g. `np.linspace(0, 1, 5)`.
// Unicode maths (× ÷ − ² √ π θ ≤ ≥ ≈), never LaTeX. No money, prices or anything commercial.

export type DeepBlock =
  | { t: 'p'; text: string }                                                        // a paragraph
  | { t: 'example'; title: string; question: string; steps: string[]; answer: string } // a worked example, revealed step by step
  | { t: 'note'; text: string }                                                     // a key point in a highlighted box
  | { t: 'check'; q: string; a: string }                                            // a quick question; the answer is revealed on tap
  | { t: 'visual'; v: Visual };                                                     // a diagram (same kinds as the Learn pages)

export interface Lecture {
  title: string;      // e.g. 'Lecture 2: Tenths, hundredths and thousandths'
  summary: string;    // one sentence: what you will be able to do after it
  blocks: DeepBlock[];
}

export type Field = 'everyday' | 'sport' | 'nature' | 'travel' | 'music' | 'games' | 'cooking' | 'science' | 'health'
  | 'environment' | 'physics' | 'engineering' | 'economics' | 'technology' | 'art';

export interface Scenario {
  title: string;      // e.g. 'Photo finish at the 100 m final'
  field: Field;
  setup: string;      // the situation, with the real numbers
  steps: string[];    // the working, one step per item, every number correct
  result: string;     // the answer in context
  insight: string;    // what this shows about the idea, or what goes wrong if you get it wrong
}

export interface PyExample {
  title: string;
  explain: string[];  // what the code does and how each part maps to the maths
  code: string;       // runs in Python 3.12+ with the standard library, numpy and the `bedrock` helper; under 5 s; no input(), files or network
  output: string;     // exactly what it prints (checked automatically); '' if it only draws a chart
  tryThis: string[];  // 2–3 small changes to experiment with
}

export interface TopicDeep {
  lectures: Lecture[];      // 3–4 lectures building from intuition to the full idea
  scenarios: Scenario[];    // 3–4 real-life scenarios, each worked in detail
  python: { intro: string; examples: PyExample[] }; // 2–3 runnable examples
}

/* The `bedrock` helper available to Python code in the app (draws a chart under the output):
     from bedrock import plot, scatter, bar, show
     plot(xs, ys, label='...')        # a line
     scatter(xs, ys, label='...')     # points
     bar(labels, values, label='...') # bars
     show(title='...', xlabel='...', ylabel='...')   # draw everything added since the last show()
*/
