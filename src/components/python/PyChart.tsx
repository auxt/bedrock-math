import { useEffect, useRef, useState } from 'react';
import type { ChartSeries, ChartSpec } from '../../engine/python';

// Draws a chart made by Python's bedrock.show(): lines, points and bars, in the app's theme colours.
const L = 62, R = 18, T = 14, B = 48;
const COLOURS = ['var(--py-c1)', 'var(--py-c2)', 'var(--py-c3)', 'var(--py-c4)', 'var(--py-c5)', 'var(--py-c6)'];

function nice(lo: number, hi: number, n = 5) {
  if (!(hi > lo)) { const d = Math.abs(lo) > 1e-9 ? Math.abs(lo) * 0.1 : 1; lo -= d; hi += d; }
  const raw = (hi - lo) / n;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const f = raw / mag;
  const step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag;
  const start = Math.floor(lo / step + 1e-9) * step, end = Math.ceil(hi / step - 1e-9) * step;
  const ticks: number[] = [];
  for (let v = start; v <= end + step * 1e-6; v += step) ticks.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  return { lo: start, hi: end, ticks, step };
}

export function fmtTick(v: number, step = 1): string {
  if (v === 0) return '0';
  const a = Math.abs(v);
  let s: string;
  if (a >= 1e6 || a < 1e-4) {
    const [m, e] = v.toExponential(Math.max(0, Math.min(3, Math.round(-Math.log10(step / 10 ** Math.floor(Math.log10(a))))))).split('e');
    s = `${m.replace(/\.?0+$/, '')}e${Number(e)}`;
  } else {
    const d = Math.max(0, Math.min(6, -Math.floor(Math.log10(step) + 1e-9)));
    s = v.toFixed(d);
  }
  return s.replace(/^-/, '−');
}

/** The chart is drawn at the width it actually has, so text stays readable on a phone. */
function useWidth() {
  const ref = useRef<HTMLElement>(null);
  const [w, setW] = useState(640);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

export function PyChart({ spec, index = 0 }: { spec: ChartSpec; index?: number }) {
  const [ref, cw] = useWidth();
  const W = Math.max(300, Math.min(760, cw || 640)), H = Math.round(Math.max(230, Math.min(340, W * 0.56)));
  const bars = spec.series.filter((s) => s.kind === 'bar');
  const xy = spec.series.filter((s) => s.kind !== 'bar');
  const PW = W - L - R, PH = H - T - B;
  const marks = spec.marks ?? [];
  const allY = [...spec.series.flatMap((s) => s.y), ...marks.map((m) => m.y)];
  let ylo = Math.min(...allY), yhi = Math.max(...allY);
  if (bars.length) { ylo = Math.min(0, ylo); yhi = Math.max(0, yhi); }
  const ys = nice(ylo, yhi, H < 280 ? 4 : 5);
  const Y = (v: number) => T + PH - ((v - ys.lo) / (ys.hi - ys.lo)) * PH;
  const legend = spec.series.length > 1 || spec.series.some((s) => s.label);
  const titleId = `pychart-${index}-${Math.random().toString(36).slice(2, 8)}`;
  const desc = `${spec.title ?? 'Chart'}: ${spec.series.map((s) => `${s.label ?? s.kind} (${s.y.length} ${s.kind === 'bar' ? 'bars' : 'points'})`).join(', ')}`;

  let body: JSX.Element;
  let xAxis: JSX.Element;
  if (bars.length) {
    const cats = bars[0].labels ?? [];
    const band = PW / Math.max(1, cats.length);
    const inner = band * 0.78, bw = inner / bars.length;
    const step = Math.max(1, Math.ceil(cats.length / Math.max(1, Math.floor(PW / 46))));
    body = <g>{bars.map((s, si) => s.y.map((v, i) => {
      const x = L + i * band + (band - inner) / 2 + si * bw;
      const y0 = Y(0), y1 = Y(v);
      return <rect key={`${si}-${i}`} x={x} y={Math.min(y0, y1)} width={Math.max(1, bw - 2)} height={Math.max(0.5, Math.abs(y1 - y0))} rx={2} style={{ fill: COLOURS[spec.series.indexOf(s) % COLOURS.length] }}><title>{`${cats[i] ?? i}: ${v}`}</title></rect>;
    }))}</g>;
    xAxis = <g>{cats.map((c, i) => i % step === 0 && <text key={i} x={L + i * band + band / 2} y={T + PH + 18} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 12 }}>{c.length > 10 ? c.slice(0, 9) + '…' : c}</text>)}</g>;
  } else {
    const allX = [...xy.flatMap((s) => s.x ?? []), ...marks.map((m) => m.x)];
    const xs = nice(Math.min(...allX), Math.max(...allX), W < 480 ? 4 : 6);
    const X = (v: number) => L + ((v - xs.lo) / (xs.hi - xs.lo)) * PW;
    body = <g clipPath={`url(#${titleId}-clip)`}>{xy.map((s: ChartSeries) => {
      const c = COLOURS[spec.series.indexOf(s) % COLOURS.length];
      const pts = (s.x ?? []).map((x, i) => [X(x), Y(s.y[i])] as const);
      if (s.kind === 'scatter') return <g key={spec.series.indexOf(s)}>{pts.map(([a, b], i) => <circle key={i} cx={a} cy={b} r={pts.length > 300 ? 2 : 3.5} style={{ fill: c, fillOpacity: 0.85 }} />)}</g>;
      return <path key={spec.series.indexOf(s)} d={pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join(' ')} style={{ fill: 'none', stroke: c, strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round', strokeDasharray: s.dashed ? '7 6' : undefined }} />;
    })}
      {marks.map((m, i) => {
        const cx = X(m.x), cy = Y(m.y);
        const right = cx < L + PW * 0.72;
        return <g key={`m${i}`}>
          <circle cx={cx} cy={cy} r={5} style={{ fill: 'var(--ink)', stroke: 'var(--surface)', strokeWidth: 2 }} />
          <text x={cx + (right ? 9 : -9)} y={cy - 9} textAnchor={right ? 'start' : 'end'} style={{ fill: 'var(--ink)', fontSize: 13, fontWeight: 700, paintOrder: 'stroke', stroke: 'var(--surface)', strokeWidth: 4, strokeLinejoin: 'round' }}>{m.label}</text>
        </g>;
      })}
    </g>;
    xAxis = <g>
      {xs.ticks.map((t) => <g key={t}>
        <line x1={X(t)} x2={X(t)} y1={T} y2={T + PH} style={{ stroke: 'var(--grid)', strokeWidth: 1 }} />
        <text x={X(t)} y={T + PH + 18} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 12 }}>{fmtTick(t, xs.step)}</text>
      </g>)}
    </g>;
  }

  return (
    <figure className="pychart" aria-labelledby={titleId} ref={ref}>
      {spec.title && <figcaption className="pychart-title">{spec.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={desc}>
        <title id={titleId}>{desc}</title>
        <defs><clipPath id={`${titleId}-clip`}><rect x={L - 4} y={T - 4} width={PW + 8} height={PH + 8} /></clipPath></defs>
        {ys.ticks.map((t) => <g key={t}>
          <line x1={L} x2={L + PW} y1={Y(t)} y2={Y(t)} style={{ stroke: 'var(--grid)', strokeWidth: 1 }} />
          <text x={L - 8} y={Y(t) + 4} textAnchor="end" style={{ fill: 'var(--ink-2)', fontSize: 12 }}>{fmtTick(t, ys.step)}</text>
        </g>)}
        {xAxis}
        {ys.lo < 0 && ys.hi > 0 && <line x1={L} x2={L + PW} y1={Y(0)} y2={Y(0)} style={{ stroke: 'var(--ink-3)', strokeWidth: 1.2 }} />}
        <rect x={L} y={T} width={PW} height={PH} style={{ fill: 'none', stroke: 'var(--line)' }} />
        {body}
        {spec.xlabel && <text x={L + PW / 2} y={H - 8} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 13, fontWeight: 700 }}>{spec.xlabel}</text>}
        {spec.ylabel && <text transform={`translate(14 ${T + PH / 2}) rotate(-90)`} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 13, fontWeight: 700 }}>{spec.ylabel}</text>}
      </svg>
      {legend && <ul className="pychart-legend">{spec.series.map((s, i) => <li key={i}><span className={`key ${s.kind}${s.dashed ? ' dashed' : ''}`} style={s.dashed ? { borderColor: COLOURS[i % COLOURS.length] } : { background: COLOURS[i % COLOURS.length] }} />{s.label ?? `series ${i + 1}`}</li>)}</ul>}
    </figure>
  );
}
