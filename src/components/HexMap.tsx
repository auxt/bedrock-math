import { BY_ID, CONCEPTS } from '../data/concepts';
import { SHORT } from '../data/lessons/short';
import { offTrack, statusOf, STATUS_WORD, TRACK_LABEL } from '../engine/graph';
import type { AppState, Status } from '../engine/types';

// Hexes are big enough to carry the topic's short name.
const W = 80, H = 69, STEP = 60, GAP = 14, LEFT = 92, TOP = 26;
const TIER_LABEL = ['Bedrock', 'Age 11–12', 'Age 12–13', 'Age 13–14', 'Age 14–16', 'A-level', 'University', 'Degree tracks'];
const MAX_TIER = Math.max(...CONCEPTS.map((c) => c.tier));
const STRANDS = ['Number', 'Rate and change', 'Algebra', 'Geometry', 'Data'];

const FILL: Record<Status | 'later', { fill: string; ink: string; mark: string; dash?: boolean }> = {
  solid: { fill: 'var(--brand)', ink: 'var(--brand-ink)', mark: '' },
  cracked: { fill: 'var(--amber)', ink: '#3D2400', mark: '' },
  flagged: { fill: 'var(--flag)', ink: '#FFFFFF', mark: '!' },
  ready: { fill: 'var(--brand-soft)', ink: 'var(--brand-text)', mark: '+', dash: true },
  fog: { fill: 'var(--fog)', ink: 'var(--fog-ink)', mark: '' },
  later: { fill: 'var(--fog)', ink: 'var(--fog-ink)', mark: '' }
};

const hexPoints = `${W * 0.25},0 ${W * 0.75},0 ${W},${H / 2} ${W * 0.75},${H} ${W * 0.25},${H} 0,${H / 2}`;
const pos = (col: number, tier: number) => ({
  x: LEFT + col * STEP + Math.floor(col / 2) * GAP,
  y: TOP + (MAX_TIER - tier) * H + (col % 2 ? H / 2 : 0)
});

export function HexMap({ state, selected, onSelect }: { state: AppState; selected: string | null; onSelect: (id: string) => void }) {
  const byCell = new Map(CONCEPTS.map((c) => [`${c.col}-${c.tier}`, c.id]));
  const cells: JSX.Element[] = [];
  for (let tier = MAX_TIER; tier >= 0; tier--) {
    for (let col = 0; col < 10; col++) {
      const id = byCell.get(`${col}-${tier}`);
      const { x, y } = pos(col, tier);
      if (!id) {
        cells.push(<polygon key={`${col}-${tier}`} points={hexPoints} transform={`translate(${x} ${y})`} style={{ fill: 'var(--fog)', opacity: 0.5, stroke: 'var(--surface)', strokeWidth: 3 }} aria-hidden="true" />);
        continue;
      }
      const st = statusOf(state, id);
      const off = offTrack(state, id);
      const look = FILL[st];
      const tracks = BY_ID[id].tracks;
      const trackNote = tracks ? ` · ${off ? 'Other track' : 'Track'}: ${tracks.map((t) => TRACK_LABEL[t]).join(', ')}` : '';
      const label = `${BY_ID[id].name}: ${STATUS_WORD[st]}${trackNote}`;
      cells.push(
        <g key={id} transform={`translate(${x} ${y})`} role="button" tabIndex={0} aria-label={label} aria-pressed={selected === id}
          style={{ cursor: 'pointer', opacity: off && selected !== id ? 0.35 : 1 }} onClick={() => onSelect(id)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); } }}>
          <title>{label}</title>
          <polygon points={hexPoints} style={{ fill: look.fill, stroke: selected === id ? 'var(--ink)' : look.dash ? 'var(--brand)' : 'var(--surface)', strokeWidth: selected === id ? 3 : look.dash ? 1.5 : 3, strokeDasharray: look.dash && selected !== id ? '5 4' : undefined }} />
          <HexLabel id={id} ink={st === 'fog' ? 'var(--ink-2)' : look.ink} />
          {look.mark && (
            <g aria-hidden="true">
              <circle cx={W / 2} cy={11} r={8} style={{ fill: st === 'flagged' ? '#FFFFFF' : 'var(--brand)' }} />
              <text x={W / 2} y={15} textAnchor="middle" style={{ fill: st === 'flagged' ? 'var(--flag)' : 'var(--brand-ink)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12 }}>{look.mark}</text>
            </g>
          )}
        </g>
      );
    }
  }
  const width = LEFT + 9 * STEP + 4 * GAP + W + 8; // 734
  const height = TOP + MAX_TIER * H + H / 2 + H + 6;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="group" aria-label="Your terrain map of concepts" style={{ maxWidth: 820, display: 'block' }}>
      {STRANDS.map((s, i) => (
        <text key={s} x={LEFT + i * (2 * STEP + GAP) + (STEP + W) / 2} y={14} textAnchor="middle" style={{ fill: 'var(--ink-2)', fontSize: 12, fontWeight: 700 }}>{s}</text>
      ))}
      {TIER_LABEL.slice(0, MAX_TIER + 1).map((t, tier) => (
        <g key={t}>
          <text x={0} y={TOP + (MAX_TIER - tier) * H + H / 2 + 6} style={{ fill: 'var(--ink-2)', fontSize: 12, fontWeight: tier === 0 ? 700 : 400 }}>{`Tier ${tier}`}</text>
          <text x={0} y={TOP + (MAX_TIER - tier) * H + H / 2 + 21} style={{ fill: 'var(--fog-ink)', fontSize: 11 }}>{t}</text>
        </g>
      ))}
      {cells}
    </svg>
  );
}

function HexLabel({ id, ink }: { id: string; ink: string }) {
  const lines = (SHORT[id] ?? BY_ID[id].name).split('\n');
  const longest = Math.max(...lines.map((l) => l.length));
  const size = longest <= 8 ? 13 : longest <= 10 ? 12 : 11;
  const y0 = H / 2 + 4 + (lines.length > 1 ? -size * 0.55 : 0) + 3;
  return (
    <text x={W / 2} y={y0} textAnchor="middle" aria-hidden="true" style={{ fill: ink, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: size, letterSpacing: '-0.01em', pointerEvents: 'none' }}>
      {lines.map((l, i) => <tspan key={i} x={W / 2} dy={i ? size * 1.1 : 0}>{l}</tspan>)}
    </text>
  );
}

export function Legend() {
  const items: [Status, string][] = [['solid', 'Solid'], ['ready', 'Ready to learn'], ['cracked', 'Cracked: right but unsure'], ['flagged', 'Flagged misconception'], ['fog', 'In the fog']];
  return (
    <div className="row small muted" style={{ gap: 16 }}>
      {items.map(([s, l]) => (
        <span key={s} className="row" style={{ gap: 6 }}>
          <svg width="18" height="16" viewBox={`0 0 ${W} ${H}`} aria-hidden="true"><polygon points={hexPoints} style={{ fill: FILL[s].fill, stroke: FILL[s].dash ? 'var(--brand)' : 'none', strokeWidth: 4 }} /></svg>
          {l}
        </span>
      ))}
    </div>
  );
}
