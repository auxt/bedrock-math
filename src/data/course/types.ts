// The Python course: from print("Hello World!") to mathematical modelling in physics, engineering and economics.
// Text markup: **bold**, and `code` for inline code. No money, prices or anything commercial in examples.

export type CourseBlock =
  | { t: 'p'; text: string }
  | { t: 'note'; text: string }
  | { t: 'code'; title?: string; code: string; output: string; explain?: string[]; stdin?: string }; // runnable; output is checked automatically; stdin feeds input()

export interface Exercise {
  task: string;       // what to write
  starter: string;    // code the learner starts from (runnable, may be incomplete but must not crash)
  hint: string;
  solution: string;   // a correct, runnable answer
  output: string;     // what the solution prints (checked automatically)
  stdin?: string;
}

export interface CourseLesson {
  id: string;         // kebab-case, unique across the course, e.g. 'hello-world'
  title: string;
  summary: string;    // one sentence
  blocks: CourseBlock[];
  exercises: Exercise[]; // 1–3
}

export interface CourseUnit {
  id: string;
  title: string;
  level: 'basics' | 'intermediate' | 'modelling';
  summary: string;
  lessons: CourseLesson[];
}
