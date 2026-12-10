import type { GraphPlot, Visual } from '../../data/lessons';
import { GATE_H, GATE_RULE, GateWithWires, gateOut, gateRows, IN_Y, OUT_X, type GateName } from './Gates';

// Diagrams for the Learn pages. All colours come from the theme tokens, so they work in light and dark.
const INK = 'var(--ink)', INK2 = 'var(--ink-2)', BRAND = 'var(--brand)', AMBER = 'var(--amber)', FLAG = 'var(--flag)', GRID = 'var(--grid)', SOFT = 'var(--brand-soft)';
const txt = (size = 12, fill = INK2, weight = 400) => ({ fill, fontSize: size, fontWeight: weight });
const mathFont = { fontFamily: 'var(--font-display)' };

export function VisualView({ v, label }: { v: Visual; label: string }) {
  return <figure className="visual" role="img" aria-label={describe(v, label)}>{render(v)}</figure>;
}

/** Computing diagrams say what they show, so a screen reader gets the numbers too. */
function describe(v: Visual, label: string) {
  if (v.kind === 'bits') {
    const { digits, places, total } = bitInfo(v.bits);
    const on = places.filter((_, i) => digits[i] === '1');
    const sum = v.label?.includes(`= ${total}`) ? '' : `; ${on.length > 1 ? on.join(' + ') + ' = ' : ''}${total}`;
    return `${label}: ${v.label ? v.label + ', ' : ''}the bits ${v.bits} under place values ${places.join(', ')}${sum}`;
  }
  if (v.kind === 'gate') {
    const rows = gateRows(v.gate).map(([a, b]) => (v.gate === 'NOT' ? `A ${a} gives ${gateOut(v.gate, a, b)}` : `A ${a}, B ${b} gives ${gateOut(v.gate, a, b)}`));
    return `${label}: the ${v.gate} gate symbol and its truth table. The output is ${GATE_RULE[v.gate]}. ${rows.join('; ')}.`;
  }
  return label;
}

function render(v: Visual) {
  switch (v.kind) {
    case 'placevalue': return <PlaceValue n={v.number} />;
    case 'numberline': return <NumberLine {...v} />;
    case 'bars': return <Bars rows={v.rows} />;
    case 'balance': return <Balance left={v.left} right={v.right} />;
    case 'area': return <AreaGrid w={v.w} h={v.h} shape={v.shape} />;
    case 'triangle': return <Triangle {...v} />;
    case 'blocks': return <Blocks groups={v.groups} />;
    case 'graph': return <Graph plot={v.plot} />;
    case 'vectors': return <Vectors {...v} />;
    case 'argand': return <Argand points={v.points} />;
    case 'matrix': return <Matrix m={v.m} eigen={v.eigen} />;
    case 'bits': return <BitRow bits={v.bits} caption={v.label} />;
    case 'gate': return <GateFigure gate={v.gate} />;
  }
}

/* ---------- Computing: bits and gates ---------- */
function bitInfo(bits: string) {
  const digits = bits.replace(/[^01]/g, '').split('');
  const n = digits.length;
  const places = digits.map((_, i) => 2 ** (n - 1 - i));
  const total = digits.reduce((acc, d, i) => acc + (d === '1' ? places[i] : 0), 0);
  return { digits, places, total };
}

function BitRow({ bits, caption }: { bits: string; caption?: string }) {
  const { digits, places, total } = bitInfo(bits);
  // A space in the string splits nibbles: leave a small gap before that cell.
  const gapBefore = new Set<number>();
  { let k = 0; for (const ch of bits) { if (ch === ' ') gapBefore.add(k); else if (ch === '0' || ch === '1') k++; } }
  const cw = 42, gap = 10;
  const xs: number[] = [];
  { let x = 0; digits.forEach((_, i) => { if (gapBefore.has(i) && i > 0) x += gap; xs.push(x); x += cw; }); }
  const inner = (xs[xs.length - 1] ?? 0) + cw;
  const width = Math.max(inner + 8, 300), x0 = (width - inner) / 2;
  const on = places.filter((_, i) => digits[i] === '1');
  const sum = on.length > 1 ? `${on.join(' + ')} = ${total}` : String(total);
  return (
    <svg viewBox={`0 0 ${width} ${caption ? 142 : 124}`} width="100%" style={{ maxWidth: Math.max(width, 360) }}>
      <g transform={`translate(${x0} 0)`}>
        {digits.map((d, i) => (
          <g key={i}>
            <text x={xs[i] + cw / 2} y={20} textAnchor="middle" style={txt(places[i] >= 100 ? 11 : 12, INK2, 600)}>{places[i]}</text>
            <rect x={xs[i] + 2} y={28} width={cw - 4} height={46} rx={7} style={{ fill: d === '1' ? BRAND : 'var(--surface)', stroke: d === '1' ? BRAND : 'var(--line)', strokeWidth: 1.5 }} />
            <text x={xs[i] + cw / 2} y={60} textAnchor="middle" style={{ ...txt(24, d === '1' ? 'var(--brand-ink)' : INK2, 700), ...mathFont }}>{d}</text>
          </g>
        ))}
      </g>
      <text x={width / 2} y={102} textAnchor="middle" style={{ ...txt(15, INK, 700), ...mathFont }}>{sum}</text>
      {digits.length > 1 && <text x={width / 2} y={120} textAnchor="middle" style={txt(11)}>each place is worth 2 times the place to its right</text>}
      {caption && <text x={width / 2} y={138} textAnchor="middle" style={txt(12, 'var(--brand-text)', 700)}>{caption}</text>}
    </svg>
  );
}

function GateFigure({ gate }: { gate: GateName }) {
  const rows = gateRows(gate);
  const one = gate === 'NOT';
  // Symbol on the left (wires from x 26 to the output), truth table on the right.
  const gx = 52, gy = 40, lead = 26, tx = gx + OUT_X[gate] + lead + 34;
  const cols = one ? ['A', 'Q'] : ['A', 'B', 'Q'];
  const cw = 30, rh = 22, ty = 22;
  const width = tx + cols.length * cw + 10;
  return (
    <svg viewBox={`0 0 ${width} 140`} width="100%" style={{ maxWidth: Math.round(width * 1.5) }}>
      <g transform={`translate(${gx} ${gy})`}>
        <GateWithWires gate={gate} lead={lead} />
        {IN_Y(gate).map((y, i) => <text key={i} x={-lead - 6} y={y + 5} textAnchor="end" style={{ ...txt(14, INK, 700), ...mathFont }}>{i ? 'B' : 'A'}</text>)}
        <text x={OUT_X[gate] + lead + 6} y={24 + 5} style={{ ...txt(14, INK, 700), ...mathFont }}>Q</text>
        <text x={OUT_X[gate] / 2 - 2} y={GATE_H + 26} textAnchor="middle" style={{ ...txt(14, 'var(--brand-text)', 700), ...mathFont }}>{gate}</text>
      </g>
      <g transform={`translate(${tx} ${ty})`}>
        <rect x={-4} y={-16} width={cols.length * cw + 8} height={rh * (rows.length + 1) + 6} rx={6} style={{ fill: 'var(--surface)', stroke: 'var(--line)' }} />
        {cols.map((c, j) => <text key={c} x={j * cw + cw / 2} y={0} textAnchor="middle" style={{ ...txt(13, c === 'Q' ? 'var(--brand-text)' : INK2, 700), ...mathFont }}>{c}</text>)}
        <line x1={0} y1={7} x2={cols.length * cw} y2={7} style={{ stroke: 'var(--line)', strokeWidth: 1.5 }} />
        <line x1={(cols.length - 1) * cw} y1={-14} x2={(cols.length - 1) * cw} y2={rh * rows.length + 8} style={{ stroke: 'var(--line)', strokeWidth: 1.5 }} />
        {rows.map(([a, b], i) => {
          const q = gateOut(gate, a, b);
          const vals = one ? [a, q] : [a, b, q];
          return vals.map((v, j) => <text key={`${i}-${j}`} x={j * cw + cw / 2} y={rh * (i + 1) + 2} textAnchor="middle" style={{ ...txt(14, j === vals.length - 1 ? (q ? BRAND : INK2) : INK, j === vals.length - 1 ? 700 : 500), ...mathFont }}>{v}</text>);
        })}
      </g>
    </svg>
  );
}

function PlaceValue({ n }: { n: string }) {
  const [whole, frac = ''] = n.split('.');
  const W = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'];
  const F = ['tenths', 'hundredths', 'thousandths', 'ten-thousandths'];
  const cols = [...whole.split('').map((d, i) => ({ d, name: W[whole.length - 1 - i] ?? '' })), ...(frac ? [{ d: '.', name: '' }] : []), ...frac.split('').filter(Boolean).map((d, i) => ({ d, name: F[i] ?? '' }))];
  const cw = 58, width = Math.max(cols.length * cw, 290), x0 = (width - cols.length * cw) / 2; // wide enough for the caption
  return (
    <svg viewBox={`0 0 ${width} 120`} width="100%" style={{ maxWidth: width }}>
      <g transform={`translate(${x0} 0)`}>
      {cols.map((c, i) => c.d === '.'
        ? <text key={i} x={i * cw + cw / 2} y={74} textAnchor="middle" style={{ ...txt(40, INK, 700), ...mathFont }}>.</text>
        : (
          <g key={i}>
            <rect x={i * cw + 3} y={36} width={cw - 6} height={56} rx={8} style={{ fill: c.name.includes('th') && !c.name.startsWith('thousands') ? SOFT : 'var(--surface-2)', stroke: 'var(--line)' }} />
            <text x={i * cw + cw / 2} y={76} textAnchor="middle" style={{ ...txt(30, INK, 700), ...mathFont }}>{c.d}</text>
            <text x={i * cw + cw / 2} y={26} textAnchor="middle" style={txt(c.name.length > 10 ? 8.5 : 10)}>{c.name}</text>
          </g>
        ))}
      </g>
      <text x={width / 2} y={114} textAnchor="middle" style={txt(11)}>each place is worth 10 times the place to its right</text>
    </svg>
  );
}

function NumberLine({ from, to, step, points = [], jumps = [] }: { from: number; to: number; step: number; points?: { at: number; label?: string }[]; jumps?: { from: number; to: number; label?: string }[] }) {
  const X = (v: number) => 20 + ((v - from) / (to - from)) * 300;
  const ticks: number[] = [];
  for (let v = from; v <= to + 1e-9; v += step) ticks.push(+v.toFixed(6));
  const show = (v: number) => String(+v.toFixed(3)).replace('-', '−');
  const labelEvery = ticks.length > 12 ? Math.ceil(ticks.length / 11) : 1;
  return (
    <svg viewBox="0 0 340 130" width="100%" style={{ maxWidth: 420 }}>
      <line x1={14} y1={80} x2={326} y2={80} style={{ stroke: INK, strokeWidth: 2 }} />
      {ticks.map((t, i) => (
        <g key={t}>
          <line x1={X(t)} y1={74} x2={X(t)} y2={86} style={{ stroke: INK2 }} />
          {i % labelEvery === 0 && <text x={X(t)} y={102} textAnchor="middle" style={txt(10)}>{show(t)}</text>}
        </g>
      ))}
      {jumps.map((j, i) => {
        const x1 = X(j.from), x2 = X(j.to), mid = (x1 + x2) / 2;
        return (
          <g key={i}>
            <path d={`M ${x1} 74 Q ${mid} ${30} ${x2} 74`} style={{ fill: 'none', stroke: AMBER, strokeWidth: 3 }} />
            <path d={`M ${x2} 74 l ${x2 > x1 ? -8 : 8} -6 M ${x2} 74 l ${x2 > x1 ? -3 : 3} -10`} style={{ stroke: AMBER, strokeWidth: 3, fill: 'none' }} />
            {j.label && <text x={mid} y={40} textAnchor="middle" style={txt(12, 'var(--amber-text)', 700)}>{j.label}</text>}
          </g>
        );
      })}
      {points.map((p, i) => p.label && !/^[−\d.]+$/.test(p.label)
        ? (
          <g key={i}>
            <path d={`M ${X(p.at)} 80 l -7 -14 h 14 z`} style={{ fill: AMBER }} />
            <text x={X(p.at)} y={58} textAnchor="middle" style={txt(12, 'var(--amber-text)', 700)}>{p.label}</text>
          </g>
        ) : (
          <g key={i}>
            <circle cx={X(p.at)} cy={80} r={6} style={{ fill: BRAND }} />
            {p.label && <text x={X(p.at)} y={66} textAnchor="middle" style={txt(12, 'var(--brand-text)', 700)}>{p.label}</text>}
          </g>
        ))}
    </svg>
  );
}

function Bars({ rows }: { rows: { parts: number; shaded: number; label?: string }[] }) {
  const w = 220, rh = 30, gap = 12, lx = 236;
  return (
    <svg viewBox={`0 0 340 ${rows.length * (rh + gap) + 4}`} width="100%" style={{ maxWidth: 440 }}>
      {rows.map((r, i) => (
        <g key={i} transform={`translate(4 ${i * (rh + gap) + 2})`}>
          {Array.from({ length: r.parts }, (_, k) => (
            <rect key={k} x={(k * w) / r.parts} y={0} width={w / r.parts} height={rh} style={{ fill: k < r.shaded ? BRAND : 'var(--surface-2)', stroke: 'var(--surface)', strokeWidth: 2 }} />
          ))}
          <rect x={0} y={0} width={w} height={rh} rx={3} style={{ fill: 'none', stroke: INK2 }} />
          {r.label && <text x={lx} y={rh / 2 + 5} style={{ ...txt(13, INK, 700), ...mathFont }}>{r.label}</text>}
        </g>
      ))}
    </svg>
  );
}

function Balance({ left, right }: { left: string; right: string }) {
  const fs = (s: string) => (s.length > 11 ? 13 : s.length > 7 ? 15 : 19);
  return (
    <svg viewBox="0 0 340 170" width="100%" style={{ maxWidth: 400 }}>
      <path d="M 170 150 L 150 165 H 190 Z" style={{ fill: INK2 }} />
      <line x1={170} y1={150} x2={170} y2={52} style={{ stroke: INK2, strokeWidth: 4 }} />
      <line x1={50} y1={52} x2={290} y2={52} style={{ stroke: INK, strokeWidth: 4, strokeLinecap: 'round' }} />
      <circle cx={170} cy={52} r={6} style={{ fill: INK }} />
      {[[80, left], [260, right]].map(([x, s]) => (
        <g key={String(x)}>
          <line x1={Number(x) - 30} y1={52} x2={Number(x) - 44} y2={100} style={{ stroke: INK2 }} />
          <line x1={Number(x) + 30} y1={52} x2={Number(x) + 44} y2={100} style={{ stroke: INK2 }} />
          <path d={`M ${Number(x) - 62} 100 H ${Number(x) + 62} L ${Number(x) + 50} 118 H ${Number(x) - 50} Z`} style={{ fill: SOFT, stroke: BRAND, strokeWidth: 2 }} />
          <text x={Number(x)} y={92} textAnchor="middle" style={{ ...txt(fs(String(s)), INK, 700), ...mathFont }}>{String(s)}</text>
        </g>
      ))}
      <text x={170} y={30} textAnchor="middle" style={{ ...txt(22, INK, 700), ...mathFont }}>=</text>
    </svg>
  );
}

function AreaGrid({ w, h, shape }: { w: number; h: number; shape: 'rectangle' | 'triangle' }) {
  const s = Math.min(26, 250 / Math.max(w, h)), ox = shape === 'triangle' ? 74 : 30, oy = 14;
  return (
    <svg viewBox={`0 0 ${ox + w * s + 30} ${oy + h * s + 40}`} width="100%" style={{ maxWidth: 360 }}>
      {Array.from({ length: w * h }, (_, k) => {
        const i = k % w, j = Math.floor(k / w);
        return <rect key={k} x={ox + i * s} y={oy + j * s} width={s} height={s} style={{ fill: shape === 'rectangle' ? SOFT : 'var(--surface-2)', stroke: shape === 'rectangle' ? 'color-mix(in srgb, var(--brand) 45%, transparent)' : GRID, strokeWidth: 1.2 }} />;
      })}
      {shape === 'triangle'
        ? <path d={`M ${ox} ${oy + h * s} H ${ox + w * s} L ${ox + w * s * 0.35} ${oy} Z`} style={{ fill: 'color-mix(in srgb, var(--brand) 35%, transparent)', stroke: BRAND, strokeWidth: 2.5 }} />
        : <rect x={ox} y={oy} width={w * s} height={h * s} style={{ fill: 'none', stroke: BRAND, strokeWidth: 2.5 }} />}
      {shape === 'triangle' && <line x1={ox + w * s * 0.35} y1={oy} x2={ox + w * s * 0.35} y2={oy + h * s} style={{ stroke: INK2, strokeDasharray: '4 3' }} />}
      <text x={ox + (w * s) / 2} y={oy + h * s + 22} textAnchor="middle" style={txt(12, INK, 700)}>{shape === 'triangle' ? `base ${w}` : w}</text>
      <text x={ox - 10} y={oy + (h * s) / 2 + 4} textAnchor="end" style={txt(12, INK, 700)}>{shape === 'triangle' ? `height ${h}` : h}</text>
    </svg>
  );
}

function Triangle({ a, b, c, angle }: { a: string; b: string; c: string; angle?: string }) {
  const A = [50, 160], B = [270, 160], C = [270, 30]; // right angle at B
  return (
    <svg viewBox="0 0 340 200" width="100%" style={{ maxWidth: 380 }}>
      <path d={`M ${A} L ${B} L ${C} Z`} style={{ fill: SOFT, stroke: BRAND, strokeWidth: 3, strokeLinejoin: 'round' }} />
      <path d={`M ${B[0] - 16} ${B[1]} v -16 h 16`} style={{ fill: 'none', stroke: INK2, strokeWidth: 1.5 }} />
      {angle && <><path d={`M ${A[0] + 42} ${A[1]} A 42 42 0 0 0 ${A[0] + 37} ${A[1] - 21}`} style={{ fill: 'none', stroke: AMBER, strokeWidth: 2.5 }} /><text x={A[0] + 52} y={A[1] - 10} style={{ ...txt(16, 'var(--amber-text)', 700), ...mathFont }}>{angle}</text></>}
      <text x={(A[0] + B[0]) / 2} y={186} textAnchor="middle" style={{ ...txt(16, INK, 700), ...mathFont }}>{b}</text>
      <text x={B[0] + 12} y={(B[1] + C[1]) / 2 + 5} style={{ ...txt(16, INK, 700), ...mathFont }}>{a}</text>
      <text x={(A[0] + C[0]) / 2 - 14} y={(A[1] + C[1]) / 2 - 8} textAnchor="end" style={{ ...txt(16, INK, 700), ...mathFont }}>{c}</text>
    </svg>
  );
}

function Blocks({ groups }: { groups: { count: number; label: string; tone: 'brand' | 'amber' | 'flag' | 'fog' }[] }) {
  const total = groups.reduce((s, g) => s + g.count, 0);
  const cols = total > 20 ? 10 : Math.min(total, 10);
  const rowsN = Math.ceil(total / cols);
  const s = total > 20 ? 20 : 30;
  const fill = { brand: BRAND, amber: AMBER, flag: FLAG, fog: 'var(--fog)' };
  const cells: { tone: keyof typeof fill }[] = groups.flatMap((g) => Array.from({ length: g.count }, () => ({ tone: g.tone })));
  const gridH = rowsN * s;
  return (
    <div className="stack" style={{ gap: 8 }}>
      <svg viewBox={`0 0 ${cols * s + 4} ${gridH + 4}`} width="100%" style={{ maxWidth: cols * s * 1.3 }}>
        {cells.map((c, k) => <rect key={k} x={2 + (k % cols) * s} y={2 + Math.floor(k / cols) * s} width={s - 3} height={s - 3} rx={3} style={{ fill: fill[c.tone] }} />)}
      </svg>
      <div className="row small" style={{ gap: 12 }}>
        {groups.map((g) => <span key={g.label} className="row" style={{ gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: fill[g.tone], display: 'inline-block' }} />{g.label}</span>)}
      </div>
    </div>
  );
}

// ---------- graphs ----------
type Fn = (x: number) => number;
interface Frame { x0: number; x1: number; y0: number; y1: number }
const GW = 320, GH = 220, PAD = 28;
const mk = (f: Frame) => ({ X: (x: number) => PAD + ((x - f.x0) / (f.x1 - f.x0)) * (GW - PAD - 10), Y: (y: number) => GH - PAD - ((y - f.y0) / (f.y1 - f.y0)) * (GH - PAD - 10) });
function path(fn: Fn, f: Frame, from = f.x0, to = f.x1, n = 120) {
  const { X, Y } = mk(f);
  let d = '';
  for (let i = 0; i <= n; i++) {
    const x = from + ((to - from) * i) / n, y = fn(x);
    if (!Number.isFinite(y) || y < f.y0 - (f.y1 - f.y0) || y > f.y1 + (f.y1 - f.y0)) continue;
    d += `${d ? 'L' : 'M'} ${X(x).toFixed(1)} ${Y(Math.max(f.y0 - 1, Math.min(f.y1 + 1, y))).toFixed(1)} `;
  }
  return d;
}
function Axes({ f, xl = 'x', yl = 'y', ticks = true }: { f: Frame; xl?: string; yl?: string; ticks?: boolean }) {
  const { X, Y } = mk(f);
  const ax = Math.max(f.y0, Math.min(f.y1, 0)), ay = Math.max(f.x0, Math.min(f.x1, 0));
  return (
    <g>
      <defs><clipPath id="gclip"><rect x={PAD} y={10} width={GW - PAD - 10} height={GH - PAD - 10} /></clipPath></defs>
      <line x1={PAD} y1={Y(ax)} x2={GW - 8} y2={Y(ax)} style={{ stroke: INK2, strokeWidth: 1.5 }} />
      <line x1={X(ay)} y1={GH - PAD + 2} x2={X(ay)} y2={8} style={{ stroke: INK2, strokeWidth: 1.5 }} />
      <text x={GW - 10} y={Y(ax) - 6} textAnchor="end" style={txt(11)}>{xl}</text>
      <text x={X(ay) + 6} y={16} style={txt(11)}>{yl}</text>
      {ticks && <text x={X(ay) - 4} y={Y(ax) + 13} textAnchor="end" style={txt(10)}>0</text>}
    </g>
  );
}
const Curve = ({ d, color = BRAND, w = 3, dash }: { d: string; color?: string; w?: number; dash?: string }) => <path d={d} clipPath="url(#gclip)" style={{ fill: 'none', stroke: color, strokeWidth: w, strokeDasharray: dash, strokeLinejoin: 'round', strokeLinecap: 'round' }} />;
const Dot = ({ x, y, f, label, dx = 6, dy = -8, color = INK }: { x: number; y: number; f: Frame; label?: string; dx?: number; dy?: number; color?: string }) => {
  const { X, Y } = mk(f);
  return <g><circle cx={X(x)} cy={Y(y)} r={4.5} style={{ fill: 'var(--surface)', stroke: color, strokeWidth: 2.5 }} />{label && <text x={X(x) + dx} y={Y(y) + dy} textAnchor={dx < 0 ? 'end' : 'start'} style={{ ...txt(11, INK, 700), ...mathFont }}>{label}</text>}</g>;
};
const Label = ({ x, y, f, children, color = INK, anchor = 'start' }: { x: number; y: number; f: Frame; children: string; color?: string; anchor?: 'start' | 'middle' | 'end' }) => {
  const { X, Y } = mk(f);
  return <text x={X(x)} y={Y(y)} textAnchor={anchor} style={{ ...txt(11, color, 700), ...mathFont }}>{children}</text>;
};

function Graph({ plot }: { plot: GraphPlot }) {
  return <svg viewBox={`0 0 ${GW} ${GH}`} width="100%" style={{ maxWidth: 420 }}>{graphBody(plot)}</svg>;
}

function graphBody(plot: GraphPlot) {
  switch (plot) {
    case 'line': {
      const f = { x0: -3, x1: 4, y0: -4, y1: 9 };
      const { X, Y } = mk(f);
      return <><Axes f={f} /><Curve d={path((x) => 2 * x + 1, f)} />
        <path d={`M ${X(1)} ${Y(3)} H ${X(2)} V ${Y(5)}`} style={{ fill: 'none', stroke: AMBER, strokeWidth: 2.5 }} />
        <Label x={1.25} y={2.1} f={f} color="var(--amber-text)">across 1</Label><Label x={2.1} y={4} f={f} color="var(--amber-text)">up 2</Label>
        <Dot x={0} y={1} f={f} label="(0, 1)" dx={-6} /><Label x={-2.8} y={8} f={f}>y = 2x + 1</Label></>;
    }
    case 'through-origin': {
      const f = { x0: -0.5, x1: 5, y0: -1, y1: 12 };
      return <><Axes f={f} /><Curve d={path((x) => 2 * x, f, 0)} /><Curve d={path((x) => 2 * x + 2, f, 0)} color="var(--fog-ink)" w={2} dash="5 4" />
        <Dot x={0} y={0} f={f} label="(0, 0)" dy={14} /><Dot x={2} y={4} f={f} label="(2, 4)" dy={14} /><Dot x={4} y={8} f={f} label="(4, 8)" dy={14} />
        <Label x={3.3} y={11} f={f}>y = kx</Label><Label x={0.3} y={11} f={f} color="var(--fog-ink)">not through 0</Label></>;
    }
    case 'two-lines': {
      const f = { x0: -1, x1: 11, y0: -3, y1: 11 };
      return <><Axes f={f} /><Curve d={path((x) => 10 - x, f)} /><Curve d={path((x) => x - 2, f)} color={AMBER} />
        <Dot x={6} y={4} f={f} label="(6, 4)" dx={8} dy={4} /><Label x={1.6} y={10.2} f={f} color="var(--brand-text)">x + y = 10</Label><Label x={7.2} y={7.6} f={f} color="var(--amber-text)">x − y = 2</Label></>;
    }
    case 'parabola': {
      const f = { x0: -3, x1: 5, y0: -6.5, y1: 8 };
      return <><Axes f={f} /><Curve d={path((x) => x * x - 2 * x - 3, f)} />
        <Dot x={-1} y={0} f={f} label="−1" dx={-6} dy={-8} /><Dot x={3} y={0} f={f} label="3" dy={-8} /><Dot x={1} y={-4} f={f} label="(1, −4)" dx={-18} dy={20} color={AMBER} />
        <Label x={2.7} y={7} f={f}>y = x² − 2x − 3</Label></>;
    }
    case 'exp-vs-linear': {
      const f = { x0: 0, x1: 8.5, y0: 0, y1: 120 };
      return <><Axes f={f} xl="steps" yl="amount" /><Curve d={path((x) => Math.pow(2, x), f)} color={FLAG} /><Curve d={path((x) => 10 * x + 10, f)} />
        <Label x={8.3} y={56} f={f} anchor="end" color="var(--brand-text)">add 10 each step</Label><Label x={5.3} y={112} f={f} color="var(--flag-text)">double each step</Label></>;
    }
    case 'log': {
      const f = { x0: -2, x1: 6, y0: -2.5, y1: 6 };
      return <><Axes f={f} /><Curve d={path((x) => x, f)} color="var(--fog-ink)" w={1.5} dash="5 4" /><Curve d={path((x) => Math.pow(2, x), f)} color={AMBER} /><Curve d={path((x) => Math.log2(x), f, 0.05)} />
        <Dot x={0} y={1} f={f} label="(0, 1)" dx={-6} /><Dot x={1} y={0} f={f} label="(1, 0)" dy={16} />
        <Label x={1.6} y={5.4} f={f} color="var(--amber-text)">y = 2ˣ</Label><Label x={3.6} y={1.2} f={f} color="var(--brand-text)">y = log₂ x</Label><Label x={4.4} y={3.3} f={f} color="var(--fog-ink)">y = x</Label></>;
    }
    case 'tangent': {
      const f = { x0: -0.5, x1: 4.5, y0: -2, y1: 18 };
      return <><Axes f={f} /><Curve d={path((x) => x * x, f)} /><Curve d={path((x) => 6 * x - 9, f, 1.2, 4.5)} color={AMBER} w={2.5} />
        <Dot x={3} y={9} f={f} label="(3, 9)" dx={-8} dy={-6} /><Label x={0.2} y={16} f={f}>y = x²</Label><Label x={4.4} y={3} f={f} anchor="end" color="var(--amber-text)">tangent: gradient 6</Label></>;
    }
    case 'area-under': {
      const f = { x0: -0.3, x1: 3.6, y0: -1, y1: 11 };
      const { X, Y } = mk(f);
      const fill = path((x) => x * x, f, 1, 3, 40);
      return <><Axes f={f} /><path d={`${fill} L ${X(3)} ${Y(0)} L ${X(1)} ${Y(0)} Z`} style={{ fill: 'color-mix(in srgb, var(--brand) 30%, transparent)' }} />
        <Curve d={path((x) => x * x, f)} /><Label x={1} y={-0.8} f={f} anchor="middle">1</Label><Label x={3} y={-0.8} f={f} anchor="middle">3</Label>
        <Label x={0.1} y={9.5} f={f}>y = x²</Label><Label x={2.1} y={1.5} f={f} anchor="middle" color="var(--brand-text)">area</Label></>;
    }
    case 'decay': {
      const f = { x0: 0, x1: 60, y0: 0, y1: 100 };
      return <><Axes f={f} xl="time" yl="temperature" ticks={false} /><Curve d={path(() => 20, f)} color="var(--fog-ink)" w={1.5} dash="5 4" /><Curve d={path((t) => 20 + 70 * Math.exp(-0.06 * t), f)} color={FLAG} />
        <Label x={2} y={12} f={f} color="var(--fog-ink)">room temperature</Label><Label x={7} y={80} f={f} color="var(--flag-text)">falls fast, then levels off</Label></>;
    }
    case 'oscillation': {
      const f = { x0: 0, x1: 12.6, y0: -1.3, y1: 1.4 };
      return <><Axes f={f} xl="time" yl="x" ticks={false} /><Curve d={path((t) => Math.cos(2 * t), f, 0, 12.6, 240)} color="var(--fog-ink)" w={1.5} />
        <Curve d={path((t) => Math.exp(-0.18 * t), f)} color={AMBER} w={1.5} dash="4 4" /><Curve d={path((t) => -Math.exp(-0.18 * t), f)} color={AMBER} w={1.5} dash="4 4" />
        <Curve d={path((t) => Math.exp(-0.18 * t) * Math.cos(2 * t), f, 0, 12.6, 240)} /><Label x={6.5} y={1.25} f={f} color="var(--fog-ink)">no friction</Label><Label x={7} y={-0.62} f={f} color="var(--brand-text)">damped</Label></>;
    }
    case 'normal': {
      const f = { x0: -3.6, x1: 3.6, y0: 0, y1: 0.46 };
      const { X, Y } = mk(f);
      const pdf = (x: number) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
      const band = (a: number, b: number) => `${path(pdf, f, a, b, 60)} L ${X(b)} ${Y(0)} L ${X(a)} ${Y(0)} Z`;
      return <><Axes f={f} xl="" yl="" ticks={false} /><path d={band(-2, 2)} style={{ fill: 'color-mix(in srgb, var(--brand) 18%, transparent)' }} /><path d={band(-1, 1)} style={{ fill: 'color-mix(in srgb, var(--brand) 38%, transparent)' }} />
        <Curve d={path(pdf, f)} />
        {[-2, -1, 0, 1, 2].map((k) => <text key={k} x={X(k)} y={GH - 12} textAnchor="middle" style={txt(10)}>{k === 0 ? 'μ' : `${k > 0 ? '+' : '−'}${Math.abs(k) === 1 ? '' : '2'}σ`}</text>)}
        <Label x={0} y={0.2} f={f} anchor="middle" color="var(--brand-ink)">68%</Label><Label x={-1.5} y={0.05} f={f} anchor="middle" color="var(--brand-text)">95%</Label></>;
    }
    case 'scatter-line': {
      const f = { x0: 0, x1: 10, y0: 0, y1: 10 };
      const pts = [[1, 2.1], [2, 2.4], [3, 3.6], [4, 3.9], [5, 5.2], [6, 5.1], [7, 6.6], [8, 6.9], [9, 8.2], [1.5, 1.6], [6.5, 6.4], [8.5, 7.3]];
      const { X, Y } = mk(f);
      return <><Axes f={f} ticks={false} />{pts.map(([x, y], i) => <circle key={i} cx={X(x)} cy={Y(y)} r={4} style={{ fill: BRAND }} />)}<Curve d={path((x) => 0.75 * x + 1.15, f, 0.3, 9.8)} color={AMBER} w={2.5} /><Label x={0.4} y={9.2} f={f} color="var(--amber-text)">line of best fit</Label></>;
    }
    case 'newton': {
      const f = { x0: 0, x1: 3.4, y0: -3, y1: 8 };
      const g = (x: number) => x * x - 2;
      const xs = [3, 11 / 6, 1.4621];
      const { X, Y } = mk(f);
      return <><Axes f={f} ticks={false} /><Curve d={path(g, f)} />
        {xs.slice(0, 2).map((x0, i) => {
          const x1 = xs[i + 1], m = 2 * x0;
          return <g key={i}><line x1={X(x0)} y1={Y(0)} x2={X(x0)} y2={Y(g(x0))} style={{ stroke: INK2, strokeDasharray: '3 3' }} /><Curve d={path((x) => g(x0) + m * (x - x0), f, x1 - 0.15, x0 + 0.1)} color={AMBER} w={2} /><Dot x={x1} y={0} f={f} label={`x${'₁₂'[i]}`} dy={16} dx={-4} color={AMBER} /></g>;
        })}
        <Dot x={3} y={0} f={f} label="x₀" dy={16} dx={-4} /><Label x={0.15} y={7} f={f}>y = x² − 2</Label><Label x={1.15} y={-2.4} f={f} color="var(--brand-text)">root √2</Label></>;
    }
    case 'taylor': {
      const f = { x0: -3.6, x1: 3.6, y0: -2, y1: 2 };
      return <><Axes f={f} ticks={false} /><Curve d={path((x) => x, f)} color="var(--fog-ink)" w={1.5} dash="5 4" /><Curve d={path((x) => x - x ** 3 / 6, f)} color={AMBER} w={2} /><Curve d={path((x) => x - x ** 3 / 6 + x ** 5 / 120, f)} color={FLAG} w={2} /><Curve d={path(Math.sin, f)} />
        <Label x={-3.4} y={1.7} f={f} color="var(--brand-text)">sin x</Label><Label x={1.3} y={1.75} f={f} color="var(--fog-ink)">x</Label><Label x={-3.4} y={-1.3} f={f} color="var(--amber-text)">x − x³/6</Label><Label x={1.3} y={-1.75} f={f} color="var(--flag-text)">+ x⁵/120</Label></>;
    }
    case 'shift': {
      const f = { x0: -3, x1: 6, y0: -3.2, y1: 9 };
      const { X, Y } = mk(f);
      const leg: [string, string, string][] = [['f(x)', BRAND, 'var(--brand-text)'], ['f(x) + 3: up 3', AMBER, 'var(--amber-text)'], ['f(x − 3): right 3', FLAG, 'var(--flag-text)']];
      let lx = X(-2.9);
      return <><Axes f={f} /><Curve d={path((x) => x * x, f)} /><Curve d={path((x) => x * x + 3, f)} color={AMBER} w={2.5} /><Curve d={path((x) => (x - 3) ** 2, f)} color={FLAG} w={2.5} />
        {leg.map(([t, c, tc]) => { const x = lx; lx += 22 + t.length * 6.2; return <g key={t}><line x1={x} y1={Y(-2.3)} x2={x + 14} y2={Y(-2.3)} style={{ stroke: c, strokeWidth: 3 }} /><text x={x + 18} y={Y(-2.3) + 4} style={{ ...txt(10.5, tc, 700), ...mathFont }}>{t}</text></g>; })}</>;
    }
    case 'contour': {
      const f = { x0: -4, x1: 4, y0: -3, y1: 3 };
      const { X, Y } = mk(f);
      return <><Axes f={f} xl="x" yl="y" ticks={false} />
        {[0.8, 1.6, 2.4, 3.2].map((r, i) => <ellipse key={r} cx={X(0)} cy={Y(0)} rx={X(r) - X(0)} ry={(Y(0) - Y(r / Math.SQRT2))} style={{ fill: 'none', stroke: i % 2 ? AMBER : BRAND, strokeWidth: 2 }} />)}
        <line x1={X(-3.6)} y1={Y(1)} x2={X(3.6)} y2={Y(1)} style={{ stroke: FLAG, strokeWidth: 2.5, strokeDasharray: '6 4' }} />
        <Label x={-3.8} y={2.7} f={f} color="var(--flag-text)">slice: y held fixed</Label><Label x={1.3} y={-2.6} f={f} color="var(--brand-text)">contours of f(x, y)</Label></>;
    }
    case 'constraint': {
      const f = { x0: 0, x1: 9, y0: 0, y1: 9 };
      return <><Axes f={f} ticks={false} />{[7, 16, 25].map((c, i) => <Curve key={c} d={path((x) => c / x, f, 0.4)} color={i === 1 ? BRAND : 'var(--fog-ink)'} w={i === 1 ? 2.5 : 1.5} />)}
        <Curve d={path((x) => 8 - x, f)} color={FLAG} w={2.5} /><Dot x={4} y={4} f={f} label="best point" dx={8} dy={-6} />
        <Label x={6.2} y={1.2} f={f} color="var(--flag-text)">limit</Label><Label x={5.6} y={5.2} f={f} color="var(--fog-ink)">more output</Label></>;
    }
  }
}

function Vectors({ a, b, sum, angle }: { a: [number, number]; b?: [number, number]; sum?: boolean; angle?: boolean }) {
  const f = { x0: -1, x1: 6, y0: -1, y1: 5 };
  const { X, Y } = mk(f);
  // side: 1 puts the label to the left of the direction of travel, −1 to the right
  const arrow = (x0: number, y0: number, x1: number, y1: number, color: string, lbl: string, side = 1) => {
    const ang = Math.atan2(Y(y1) - Y(y0), X(x1) - X(x0));
    const hx = X(x1), hy = Y(y1);
    const mx = (X(x0) + hx) / 2 + side * 16 * Math.sin(ang), my = (Y(y0) + hy) / 2 - side * 16 * Math.cos(ang);
    return <g><line x1={X(x0)} y1={Y(y0)} x2={hx - 8 * Math.cos(ang)} y2={hy - 8 * Math.sin(ang)} style={{ stroke: color, strokeWidth: 3 }} /><path d={`M ${hx} ${hy} L ${hx - 12 * Math.cos(ang - 0.4)} ${hy - 12 * Math.sin(ang - 0.4)} L ${hx - 12 * Math.cos(ang + 0.4)} ${hy - 12 * Math.sin(ang + 0.4)} Z`} style={{ fill: color }} /><text x={mx} y={my + 4} textAnchor="middle" style={{ ...txt(12, color, 700), ...mathFont }}>{lbl}</text></g>;
  };
  const fmt = (v: number[]) => `(${v.join(', ')})`;
  return (
    <svg viewBox={`0 0 ${GW} ${GH}`} width="100%" style={{ maxWidth: 420 }}>
      <Axes f={f} ticks={false} />
      {arrow(0, 0, a[0], a[1], BRAND, `a ${fmt(a)}`, -1)}
      {b && (sum ? arrow(a[0], a[1], a[0] + b[0], a[1] + b[1], AMBER, `b ${fmt(b)}`, -1) : arrow(0, 0, b[0], b[1], AMBER, `b ${fmt(b)}`, 1))}
      {b && sum && arrow(0, 0, a[0] + b[0], a[1] + b[1], FLAG, `a + b ${fmt([a[0] + b[0], a[1] + b[1]])}`, 1)}
      {b && angle && <path d={`M ${X(a[0] * 0.35)} ${Y(a[1] * 0.35)} Q ${X(0.9)} ${Y(0.9)} ${X(b[0] * 0.4)} ${Y(b[1] * 0.4)}`} style={{ fill: 'none', stroke: INK2, strokeWidth: 1.5 }} />}
      {b && angle && <text x={X(0.75)} y={Y(0.62)} style={{ ...txt(13, INK, 700), ...mathFont }}>θ</text>}
    </svg>
  );
}

function Argand({ points }: { points: { re: number; im: number; label: string }[] }) {
  const f = { x0: -4, x1: 4.5, y0: -1.5, y1: 4.2 };
  const { X, Y } = mk(f);
  return (
    <svg viewBox={`0 0 ${GW} ${GH}`} width="100%" style={{ maxWidth: 420 }}>
      <Axes f={f} xl="real" yl="imaginary" />
      {points.map((p, i) => (
        <g key={i}>
          <line x1={X(0)} y1={Y(0)} x2={X(p.re)} y2={Y(p.im)} style={{ stroke: [BRAND, AMBER, FLAG][i % 3], strokeWidth: 2.5 }} />
          <circle cx={X(p.re)} cy={Y(p.im)} r={5} style={{ fill: [BRAND, AMBER, FLAG][i % 3] }} />
          <text x={X(p.re) + (p.re < 0 ? -8 : 8)} y={Y(p.im) - 6} textAnchor={p.re < 0 ? 'end' : 'start'} style={{ ...txt(12, INK, 700), ...mathFont }}>{p.label}</text>
        </g>
      ))}
    </svg>
  );
}

function Matrix({ m, eigen }: { m: [[number, number], [number, number]]; eigen?: boolean }) {
  const [[a, b], [c, d]] = m;
  const pts = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const tf = ([x, y]: number[]) => [a * x + b * y, c * x + d * y];
  const all = [...pts, ...pts.map(tf)];
  const f = { x0: Math.min(-0.5, ...all.map((p) => p[0])) - 0.3, x1: Math.max(...all.map((p) => p[0])) + 0.6, y0: Math.min(-0.5, ...all.map((p) => p[1])) - 0.3, y1: Math.max(...all.map((p) => p[1])) + 0.6 };
  const { X, Y } = mk(f);
  const poly = (ps: number[][]) => ps.map(([x, y], i) => `${i ? 'L' : 'M'} ${X(x)} ${Y(y)}`).join(' ') + ' Z';
  // Real eigenvectors of a 2×2 matrix
  const tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
  const eig = eigen && disc >= 0 ? [(tr + Math.sqrt(disc)) / 2, (tr - Math.sqrt(disc)) / 2].map((l) => ({ l, v: Math.abs(b) > 1e-9 ? [b, l - a] : [l - d, c] })) : [];
  return (
    <svg viewBox={`0 0 ${GW} ${GH}`} width="100%" style={{ maxWidth: 420 }}>
      <Axes f={f} ticks={false} />
      {eig.map((e, i) => {
        const n = Math.hypot(e.v[0], e.v[1]) || 1, ux = e.v[0] / n, uy = e.v[1] / n;
        return <g key={i}><line x1={X(-ux * 6)} y1={Y(-uy * 6)} x2={X(ux * 6)} y2={Y(uy * 6)} clipPath="url(#gclip)" style={{ stroke: i ? FLAG : AMBER, strokeWidth: 1.5, strokeDasharray: '6 4' }} /><text x={X(ux * 1.6) + 6} y={Y(uy * 1.6) - 4} style={txt(11, i ? 'var(--flag-text)' : 'var(--amber-text)', 700)}>λ = {+e.l.toFixed(2)}</text></g>;
      })}
      <path d={poly(pts)} style={{ fill: 'var(--surface-2)', stroke: INK2, strokeWidth: 1.5 }} />
      <path d={poly(pts.map(tf))} style={{ fill: 'color-mix(in srgb, var(--brand) 25%, transparent)', stroke: BRAND, strokeWidth: 2.5 }} />
      <text x={GW - 12} y={22} textAnchor="end" style={{ ...txt(12, INK, 700), ...mathFont }}>[[{a}, {b}], [{c}, {d}]]</text>
      <text x={X(0.5)} y={Y(0.5) + 4} textAnchor="middle" style={txt(10)}>unit square</text>
    </svg>
  );
}
