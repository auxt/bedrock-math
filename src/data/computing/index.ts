import { GEN_DATA, LESSONS_DATA, MISC_DATA } from './data';
import { GEN_LOGIC, LESSONS_LOGIC, MISC_LOGIC } from './logic';
import { GEN_ALGO, LESSONS_ALGO, MISC_ALGO } from './algorithms';
import { GEN_SEC, LESSONS_SEC, MISC_SEC } from './security';
import { GEN_THEORY, LESSONS_THEORY, MISC_THEORY } from './theory';
import type { Gen } from '../gen-utils';
import type { LessonContent } from '../lessons/types';
import type { Misconception } from '../concepts';

// The Computing strand of the map: generators, Learn pages and misconceptions, one file per group of concepts.
export const CS_GEN: Record<string, Gen> = { ...GEN_DATA, ...GEN_LOGIC, ...GEN_ALGO, ...GEN_SEC, ...GEN_THEORY };
export const CS_LESSONS: Record<string, LessonContent> = { ...LESSONS_DATA, ...LESSONS_LOGIC, ...LESSONS_ALGO, ...LESSONS_SEC, ...LESSONS_THEORY };
export const CS_MISC: Record<string, Misconception> = { ...MISC_DATA, ...MISC_LOGIC, ...MISC_ALGO, ...MISC_SEC, ...MISC_THEORY };
