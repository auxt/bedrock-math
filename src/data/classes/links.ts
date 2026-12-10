// Links between map tiles and class lessons, both ways.
// Every computing tile points into the Computer science class; maths tiles link only where a lesson clearly continues the topic.
// scripts/check-map.ts checks that every id here exists.

export const CLASS_LINKS: Record<string, string[]> = {
  // Computing column → Computer science class
  bits: ['cs-binary'],
  bytes: ['cs-binary', 'cs-text-images-sound'],
  binarith: ['cs-binary-arithmetic'],
  logic: ['cs-boolean-logic'],
  gates: ['cs-logic-gates', 'cs-adders-alu'],
  cpu: ['cs-cpu', 'cs-adders-alu', 'cs-machine-code'],
  errors: ['cs-error-detection'],
  algo: ['cs-complexity', 'cs-software-engineering'],
  searchsort: ['cs-search-sort'],
  bigo: ['cs-complexity', 'cs-complexity-theory'],
  graphs: ['cs-graphs'],
  ciphers: ['cs-classical-ciphers', 'cs-symmetric-crypto'],
  hashing: ['cs-hashing'],
  pubkey: ['cs-public-key'],
  automata: ['cs-automata', 'cs-computability'],
  neural: ['cs-machine-learning'],
  // Maths tiles → Calculus and Matrix algebra classes
  funcs: ['calc-functions'],
  diff: ['calc-rates', 'calc-derivative-definition', 'calc-standard-derivatives'],
  integ: ['calc-antiderivatives', 'calc-definite-integrals'],
  odes: ['calc-first-order-odes'],
  newton: ['calc-approximation'],
  series: ['calc-taylor'],
  partial: ['calc-partial-derivatives'],
  shm: ['calc-second-order-odes'],
  lagrange: ['calc-lagrange'],
  vectors: ['la-vectors-basics'],
  dotcross: ['la-dot-product'],
  simeq: ['la-linear-systems'],
  matrices: ['la-transformations', 'la-matrix-operations'],
  eigen: ['la-eigenvalues', 'la-diagonalisation'],
  regression: ['la-least-squares']
};

/** Class lesson id → the map tiles that link to it. */
export const MAP_LINKS: Record<string, string[]> = {};
for (const [concept, lessons] of Object.entries(CLASS_LINKS)) for (const l of lessons) (MAP_LINKS[l] ??= []).push(concept);
