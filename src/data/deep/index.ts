import { DEEP_1 } from './batch1';
import { DEEP_2 } from './batch2';
import { DEEP_3 } from './batch3';
import { DEEP_4 } from './batch4';
import { DEEP_5 } from './batch5';
import { DEEP_6 } from './batch6';
import { DEEP_7 } from './batch7';
import { DEEP_8 } from './batch8';
import { DEEP_9 } from './batch9';
import { DEEP_10 } from './batch10';
import { DEEP_11 } from './batch11';
import type { TopicDeep } from './types';

export const DEEP: Record<string, TopicDeep> = { ...DEEP_1, ...DEEP_2, ...DEEP_3, ...DEEP_4, ...DEEP_5, ...DEEP_6, ...DEEP_7, ...DEEP_8, ...DEEP_9, ...DEEP_10, ...DEEP_11 };
export type { TopicDeep, Lecture, Scenario, PyExample, DeepBlock, Field } from './types';
