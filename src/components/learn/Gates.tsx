// Logic-gate symbols (the standard ANSI shapes), shared by the Learn-page diagrams and the gates explorer.
// Each body sits in a 48-high box with its back at x = 0; inputs enter at y = 12 and 36 (NOT: 24) and the output leaves at y = 24.

export type GateName = 'AND' | 'OR' | 'NOT' | 'XOR' | 'NAND' | 'NOR';
export const GATE_NAMES: GateName[] = ['AND', 'OR', 'NOT', 'XOR', 'NAND', 'NOR'];

export function gateOut(g: GateName, a: number, b: number): number {
  switch (g) {
    case 'AND': return a & b;
    case 'OR': return a | b;
    case 'NOT': return a ? 0 : 1;
    case 'XOR': return a ^ b;
    case 'NAND': return (a & b) ? 0 : 1;
    case 'NOR': return (a | b) ? 0 : 1;
  }
}

/** One-line rule in words, used in captions, labels and feedback. */
export const GATE_RULE: Record<GateName, string> = {
  AND: 'on only when both inputs are on',
  OR: 'on when at least one input is on',
  NOT: 'flips its input: on becomes off, off becomes on',
  XOR: 'on when exactly one input is on',
  NAND: 'off only when both inputs are on (NOT AND)',
  NOR: 'on only when both inputs are off (NOT OR)'
};

/** Input rows of a gate's truth table, in the usual order. */
export const gateRows = (g: GateName): [number, number][] => (g === 'NOT' ? [[0, 0], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]]);

export const GATE_H = 48;
export const IN_Y = (g: GateName): number[] => (g === 'NOT' ? [24] : [12, 36]);
/** x of the output tip (after the bubble, for gates that have one). */
export const OUT_X: Record<GateName, number> = { AND: 56, OR: 56, XOR: 56, NOT: 56, NAND: 66, NOR: 66 };
/** How far each input wire must reach to disappear under the body. */
const IN_REACH: Record<GateName, number> = { AND: 2, NAND: 2, NOT: 2, OR: 10, NOR: 10, XOR: 16 };

const AND_PATH = 'M0 0 H32 A24 24 0 0 1 32 48 H0 Z';
const OR_PATH = 'M0 0 Q30 0 56 24 Q30 48 0 48 Q14 24 0 0 Z';
const XOR_PATH = 'M7 0 Q34 0 56 24 Q34 48 7 48 Q21 24 7 0 Z';

/** The gate body alone, drawn at the origin. */
export function GateBody({ gate, fill = 'var(--surface)', stroke = 'var(--ink)', width = 2.2 }: { gate: GateName; fill?: string; stroke?: string; width?: number }) {
  const s = { fill, stroke, strokeWidth: width, strokeLinejoin: 'round' as const };
  const bubble = (cx: number) => <circle cx={cx} cy={24} r={5} style={s} />;
  switch (gate) {
    case 'AND': return <path d={AND_PATH} style={s} />;
    case 'NAND': return <g><path d={AND_PATH} style={s} />{bubble(61)}</g>;
    case 'OR': return <path d={OR_PATH} style={s} />;
    case 'NOR': return <g><path d={OR_PATH} style={s} />{bubble(61)}</g>;
    case 'XOR': return <g><path d="M0 0 Q14 24 0 48" style={{ ...s, fill: 'none' }} /><path d={XOR_PATH} style={s} /></g>;
    case 'NOT': return <g><path d="M0 2 L46 24 L0 46 Z" style={s} />{bubble(51)}</g>;
  }
}

/**
 * A gate with its wires: inputs come in from x = -lead, the output goes out to OUT_X + lead.
 * Pass a/b/q to colour live wires (on = brand, thick); leave them out for a plain diagram.
 */
export function GateWithWires({ gate, lead = 34, a, b, q, mystery = false }: { gate: GateName; lead?: number; a?: number; b?: number; q?: number; mystery?: boolean }) {
  const wire = (v: number | undefined) => (v === undefined
    ? { stroke: 'var(--ink)', strokeWidth: 2.2 }
    : { stroke: v ? 'var(--brand)' : 'var(--ink-3)', strokeWidth: v ? 4 : 2.2 });
  const ins = IN_Y(gate);
  const outX = mystery ? 60 : OUT_X[gate];
  const reach = mystery ? 2 : IN_REACH[gate];
  return (
    <g>
      {ins.map((y, i) => <line key={i} x1={-lead} y1={y} x2={reach} y2={y} style={{ ...wire(i ? b : a), strokeLinecap: 'round' }} />)}
      <line x1={outX - 1} y1={24} x2={outX + lead} y2={24} style={{ ...wire(q), strokeLinecap: 'round' }} />
      {mystery
        ? <g><rect x={0} y={-4} width={60} height={56} rx={8} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 2.2, strokeDasharray: '6 4' }} /><text x={30} y={34} textAnchor="middle" style={{ fill: 'var(--ink)', fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>?</text></g>
        : <GateBody gate={gate} />}
    </g>
  );
}
