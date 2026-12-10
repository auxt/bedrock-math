import { LESSONS_A } from './tier0-2';
import { LESSONS_B } from './tier3-5';
import { LESSONS_C } from './tier6-7';
import { CS_LESSONS } from '../computing';
import type { LessonContent } from './types';

export const LESSONS: Record<string, LessonContent> = { ...LESSONS_A, ...LESSONS_B, ...LESSONS_C, ...CS_LESSONS };
export { SHORT } from './short';
export type { LessonContent, Visual, GraphPlot } from './types';
