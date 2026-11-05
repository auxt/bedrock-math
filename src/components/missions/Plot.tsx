import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { fmt } from '../../data/gen-utils';

export type Scale = (v: number) => number;

interface PlotProps {
  x: [number, number];
  y: [number, number];
  xTicks: number[];
  yTicks: number[];
  xLabel: string;
  yLabel: string;
  label: string; // aria-label summarising what the chart shows right now
  height?: number;
  children: (sx: Scale, sy: Scale) => ReactNode;
  tickFmt?: (v: number) => string;
}

export const PLOT_W = 560;
const L = 52, R = 16, T = 22, B = 42;

/** A responsive SVG chart with grid, axes and a clipped plotting area. */
/** Width of an element in CSS pixels, clamped so chart text stays near its real size on phones. */
export function useFitWidth(min = 340, max = PLOT_W) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(max);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const cw = entries[0]?.contentRect.width;
      if (cw) setW(Math.max(min, Math.min(max, Math.round(cw))));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [min, max]);
  return [ref, w] as const;
}

export function Plot({ x, y, xTicks, yTicks, xLabel, yLabel, label, height = 280, children, tickFmt = fmt }: PlotProps) {
  const clip = `clip${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [ref, W] = useFitWidth();
  const PLOT_W = W;
  const sx: Scale = (v) => L + ((v - x[0]) / (x[1] - x[0])) * (PLOT_W - L - R);
  const sy: Scale = (v) => height - B - ((v - y[0]) / (y[1] - y[0])) * (height - T - B);
  return (
    <div ref={ref} style={{ minWidth: 0 }}>
    <svg viewBox={`0 0 ${PLOT_W} ${height}`} width="100%" role="img" aria-label={label} style={{ display: 'block' }}>
      <defs><clipPath id={clip}><rect x={L} y={T - 4} width={PLOT_W - L - R} height={height - T - B + 4} /></clipPath></defs>
      {yTicks.map((t) => (
        <g key={`y${t}`}>
          <line x1={L} y1={sy(t)} x2={PLOT_W - R} y2={sy(t)} style={{ stroke: 'var(--grid)' }} />
          <text x={L - 8} y={sy(t) + 4} textAnchor="end" style={{ fill: 'var(--ink-2)', fontSize: 11 }}>{tickFmt(t)}</text>
        </g>
      ))}
      {xTicks.map((t) => <text key={`x${t}`} x={sx(t)} y={height - B + 18} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 11 }}>{tickFmt(t)}</text>)}
      <text x={(L + PLOT_W - R) / 2} y={height - 6} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 12 }}>{xLabel}</text>
      <text x={L} y={12} style={{ fill: 'var(--ink-2)', fontSize: 12 }}>{yLabel}</text>
      <line x1={L} y1={height - B} x2={PLOT_W - R} y2={height - B} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
      <line x1={L} y1={T - 4} x2={L} y2={height - B} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
      <g clipPath={`url(#${clip})`}>{children(sx, sy)}</g>
    </svg>
    </div>
  );
}

/** SVG path for y = f(x) between a and b. */
export function fnPath(f: (x: number) => number, a: number, b: number, sx: Scale, sy: Scale, n = 120): string {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const xv = a + ((b - a) * i) / n;
    const yv = f(xv);
    if (!Number.isFinite(yv)) continue;
    d += `${d ? 'L' : 'M'}${sx(xv).toFixed(1)} ${sy(yv).toFixed(1)}`;
  }
  return d;
}

/** Evenly spaced ticks from a to b. */
export const ticks = (a: number, b: number, step: number) => {
  const out: number[] = [];
  for (let v = a; v <= b + 1e-9; v += step) out.push(+v.toFixed(6));
  return out;
};

export const round = (n: number, dp = 1) => Math.round(n * 10 ** dp) / 10 ** dp;

/** A round axis maximum at or above v that splits into n tidy steps. */
export function niceMax(v: number, n = 4): number {
  const raw = v / n;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((x) => x >= raw) ?? 10 * mag;
  return step * n;
}
