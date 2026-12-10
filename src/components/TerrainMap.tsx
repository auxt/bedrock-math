import { BY_ID, CONCEPTS } from '../data/concepts';
import { SHORT } from '../data/lessons/short';
import { offTrack, statusOf, STATUS_WORD, TRACK_LABEL } from '../engine/graph';
import type { AppState, Status } from '../engine/types';

// The terrain map: one rounded rectangle per concept, in tier rows (bedrock at the bottom) and strand columns.
const W = 92, H = 58, GX = 6, GY = 8, GROUP = 14, LEFT = 74, TOP = 30;
const TIER_LABEL = ['Bedrock', 'Age 11–12', 'Age 12–13', 'Age 13–14', 'Age 14–16', 'A-level', 'University', 'Degree tracks'];
const MAX_TIER = Math.max(...CONCEPTS.map((c) => c.tier));
const STRANDS: { name: string; cols: number[] }[] = [
  { name: 'Number', cols: [0, 1] }, { name: 'Rate and change', cols: [2, 3] }, { name: 'Algebra', cols: [4, 5] },
  { name: 'Geometry', cols: [6, 7] }, { name: 'Data', cols: [8, 9] }, { name: 'Computing', cols: [10, 11] }
];

// Computing (cols 10-11) sits on the right with a faintly tinted background so it reads as its own column.
// Only columns that hold a concept get space, so the map stays as compact as the concepts allow.
const USED = [...new Set(CONCEPTS.map((c) => c.col))].sort((a, b) => a - b);
const GROUPS = STRANDS.map((s) => ({ ...s, cols: s.cols.filter((c) => USED.includes(c)) })).filter((s) => s.cols.length);
const COL_X = new Map<number, number>();
{
  let x = LEFT;
  GROUPS.forEach((g, gi) => {
    if (gi) x += GROUP;
    g.cols.forEach((c, ci) => { if (ci) x += GX; COL_X.set(c, x); x += W; });
  });
}
const WIDTH = Math.max(...COL_X.values()) + W + 4;
const HEIGHT = TOP + (MAX_TIER + 1) * (H + GY) + 2;
const rowY = (tier: number) => TOP + (MAX_TIER - tier) * (H + GY);

const FILL: Record<Status | 'later', { fill: string; ink: string; mark: string; dash?: boolean }> = {
  solid: { fill: 'var(--brand)', ink: 'var(--brand-ink)', mark: '' },
  cracked: { fill: 'var(--amber)', ink: '#3D2400', mark: '' },
  flagged: { fill: 'var(--flag)', ink: '#FFFFFF', mark: '!' },
  ready: { fill: 'var(--brand-soft)', ink: 'var(--brand-text)', mark: '+', dash: true },
  fog: { fill: 'var(--fog)', ink: 'var(--fog-ink)', mark: '' },
  later: { fill: 'var(--fog)', ink: 'var(--fog-ink)', mark: '' }
};

export function TerrainMap({ state, selected, onSelect }: { state: AppState; selected: string | null; onSelect: (id: string) => void }) {
  // Draw tiers top to bottom and, within a tier, left to right, so keyboard order follows reading order.
  const order = [...CONCEPTS].sort((a, b) => b.tier - a.tier || a.col - b.col);
  return (
    <svg className="terrain" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" role="group" aria-label="Your terrain map of concepts" style={{ maxWidth: WIDTH, display: 'block' }}>
      {GROUPS.map((g) => {
        const x0 = COL_X.get(g.cols[0])!, x1 = COL_X.get(g.cols[g.cols.length - 1])! + W;
        return (
          <g key={g.name} aria-hidden="true">
            <rect className={`strand-bg${g.name === 'Computing' ? ' computing' : ''}`} x={x0 - 4} y={TOP - 4} width={x1 - x0 + 8} height={HEIGHT - TOP} rx={12} />
            <text x={(x0 + x1) / 2} y={18} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 12.5, fontWeight: 700 }}>{g.name}</text>
          </g>
        );
      })}
      {TIER_LABEL.slice(0, MAX_TIER + 1).map((t, tier) => (
        <g key={t} aria-hidden="true">
          <text x={0} y={rowY(tier) + H / 2 - 2} style={{ fill: 'var(--ink-2)', fontSize: 12.5, fontWeight: tier === 0 ? 700 : 600 }}>{`Tier ${tier}`}</text>
          <text x={0} y={rowY(tier) + H / 2 + 13} style={{ fill: 'var(--fog-ink)', fontSize: 11 }}>{t}</text>
        </g>
      ))}
      {order.map((c) => {
        const id = c.id;
        const x = COL_X.get(c.col)!, y = rowY(c.tier);
        const st = statusOf(state, id);
        const off = offTrack(state, id);
        const look = FILL[st];
        const sel = selected === id;
        const trackNote = c.tracks ? ` · ${off ? 'Other track' : 'Track'}: ${c.tracks.map((t) => TRACK_LABEL[t]).join(', ')}` : '';
        const label = `${c.name}: ${STATUS_WORD[st]}${trackNote}`;
        return (
          <g key={id} className="tile" data-id={id} transform={`translate(${x} ${y})`} role="button" tabIndex={0} aria-label={label} aria-pressed={sel}
            style={{ cursor: 'pointer', opacity: off && !sel ? 0.4 : 1 }} onClick={() => onSelect(id)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); } }}>
            <title>{label}</title>
            <rect width={W} height={H} rx={10} style={{ fill: look.fill, stroke: sel ? 'var(--ink)' : look.dash ? 'var(--brand)' : 'var(--line)', strokeWidth: sel ? 3 : look.dash ? 1.6 : 1, strokeDasharray: look.dash && !sel ? '5 4' : undefined }} />
            <TileLabel id={id} ink={st === 'fog' ? 'var(--ink-2)' : look.ink} badge={!!look.mark} />
            {look.mark && (
              <g aria-hidden="true">
                <circle cx={W - 10} cy={10} r={7.5} style={{ fill: st === 'flagged' ? '#FFFFFF' : 'var(--brand)' }} />
                <text x={W - 10} y={14} textAnchor="middle" style={{ fill: st === 'flagged' ? 'var(--flag)' : 'var(--brand-ink)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11.5 }}>{look.mark}</text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function TileLabel({ id, ink, badge = false }: { id: string; ink: string; badge?: boolean }) {
  const lines = (SHORT[id] ?? BY_ID[id].name).split('\n');
  const longest = Math.max(...lines.map((l) => l.length));
  const size = longest <= 9 ? 14 : longest <= 11 ? 12.5 : 11.5;
  // A long first line would touch the corner badge (+ or !), so nudge two-line labels down a little when there is one.
  const y0 = H / 2 + size * 0.36 - (lines.length > 1 ? size * 0.56 : 0) + (badge && lines.length > 1 && lines[0].length >= 8 ? 2.5 : 0);
  return (
    <text x={W / 2} y={y0} textAnchor="middle" aria-hidden="true" style={{ fill: ink, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: size, letterSpacing: '-0.01em', pointerEvents: 'none' }}>
      {lines.map((l, i) => <tspan key={i} x={W / 2} dy={i ? size * 1.12 : 0}>{l}</tspan>)}
    </text>
  );
}

export function Legend() {
  const items: [Status, string][] = [['solid', 'Solid'], ['ready', 'Ready to learn'], ['cracked', 'Cracked: right but unsure'], ['flagged', 'Flagged misconception'], ['fog', 'In the fog']];
  return (
    <div className="row small muted" style={{ gap: 16 }}>
      {items.map(([s, l]) => (
        <span key={s} className="row" style={{ gap: 6 }}>
          <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true"><rect x="1" y="1" width="20" height="12" rx="3" style={{ fill: FILL[s].fill, stroke: FILL[s].dash ? 'var(--brand)' : 'var(--line)', strokeWidth: 1.2, strokeDasharray: FILL[s].dash ? '3 2' : undefined }} /></svg>
          {l}
        </span>
      ))}
    </div>
  );
}
