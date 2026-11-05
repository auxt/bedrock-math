import { UNITS_A } from './basics';
import { UNITS_B } from './intermediate';
import { UNITS_C } from './methods';
import { UNITS_D } from './applications';
import type { CourseUnit } from './types';

export const COURSE: CourseUnit[] = [...UNITS_A, ...UNITS_B, ...UNITS_C, ...UNITS_D];
export type { CourseUnit, CourseLesson, CourseBlock, Exercise } from './types';
