import type { Band, MissionId } from '../../engine/types';
import { Arc, Detector, Doubling, Shortcut } from './MissionsA';
import { Cocoa, Pen, Scooter, Spring } from './MissionsB';

/** Full interactive missions for Tiers 3–7 (bikebus has its own component). */
export function Mission({ id, band, onDone }: { id: Exclude<MissionId, 'bikebus'>; band: Band; onDone: (reflection: string) => void }) {
  switch (id) {
    case 'shortcut': return <Shortcut band={band} onDone={onDone} />;
    case 'doubling': return <Doubling band={band} onDone={onDone} />;
    case 'arc': return <Arc band={band} onDone={onDone} />;
    case 'detector': return <Detector band={band} onDone={onDone} />;
    case 'pen': return <Pen band={band} onDone={onDone} />;
    case 'scooter': return <Scooter band={band} onDone={onDone} />;
    case 'cocoa': return <Cocoa band={band} onDone={onDone} />;
    case 'spring': return <Spring band={band} onDone={onDone} />;
    default: return null;
  }
}
