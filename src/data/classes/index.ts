import { CALC_1 } from './calculus-1';
import { CALC_2 } from './calculus-2';
import { CALC_3 } from './calculus-3';
import { CALC_4 } from './calculus-4';
import { CALC_5 } from './calculus-5';
import { LA_1 } from './linalg-1';
import { LA_2 } from './linalg-2';
import { LA_3 } from './linalg-3';
import { ECON_1 } from './econ-1';
import { ECON_2 } from './econ-2';
import { ECON_3 } from './econ-3';
import { ECON_4 } from './econ-4';
import { ECON_5 } from './econ-5';
import { ECON_6 } from './econ-6';
import { CS_1 } from './cs-1';
import { CS_2 } from './cs-2';
import { CS_3 } from './cs-3';
import { CS_4 } from './cs-4';
import { CS_5 } from './cs-5';
import { CS_6 } from './cs-6';
import { CS_7 } from './cs-7';
import type { ClassCourse } from './types';

export const CLASSES: ClassCourse[] = [
  {
    id: 'calculus',
    title: 'Calculus',
    subtitle: 'From functions and limits to several variables',
    summary: 'Limits, derivatives and their rules, optimisation, integration, series, differential equations and calculus of several variables, each with Python.',
    units: [...CALC_1, ...CALC_2, ...CALC_3, ...CALC_4, ...CALC_5]
  },
  {
    id: 'linalg',
    title: 'Matrix algebra',
    subtitle: 'From vectors to eigenvalues',
    summary: 'Vectors, matrices, linear systems, determinants and inverses, vector spaces, least squares and eigenvalues, each with Python and NumPy.',
    units: [...LA_1, ...LA_2, ...LA_3]
  },
  {
    id: 'econ',
    title: 'Economic models',
    subtitle: 'From supply and demand to IS-LM and modern macro',
    summary: 'Markets and optimisation, national income, IS-LM, AD-AS, the open economy, dynamics, growth and New Keynesian models, built with calculus, matrices and Python.',
    units: [...ECON_1, ...ECON_2, ...ECON_3, ...ECON_4, ...ECON_5, ...ECON_6]
  },
  {
    id: 'cs',
    title: 'Computer science',
    subtitle: 'From bits and logic gates to cryptography and AI',
    summary: 'How computers represent information, logic gates and circuits, hardware and software, algorithms, networks, cryptography and the theory of computation, each built in Python.',
    units: [...CS_1, ...CS_2, ...CS_3, ...CS_4, ...CS_5, ...CS_6, ...CS_7]
  }
];

export const CLASS_PREFIX: Record<ClassCourse['id'], string> = { calculus: 'calc-', linalg: 'la-', econ: 'econ-', cs: 'cs-' };
export type { ClassCourse, ClassUnit, ClassLesson, ClassBlock, ClassExercise, Practice, ChartData } from './types';
