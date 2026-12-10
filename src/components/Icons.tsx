const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };

export const MapIcon = () => <svg viewBox="0 0 24 24" {...base}><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>;
export const ReviewIcon = () => <svg viewBox="0 0 24 24" {...base}><path d="M12 7v5l3 2" /><circle cx="12" cy="12" r="9" /></svg>;
export const ParentIcon = () => <svg viewBox="0 0 24 24" {...base}><circle cx="9" cy="8" r="3" /><path d="M3 19c0-3 3-5 6-5s6 2 6 5" /><circle cx="17" cy="9" r="2.5" /><path d="M16 14c3 0 5 2 5 4.5" /></svg>;
export const MeIcon = () => <svg viewBox="0 0 24 24" {...base}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>;
export const BackIcon = () => <svg viewBox="0 0 24 24" width="18" height="18" {...base} strokeWidth={2}><path d="M15 6l-6 6 6 6" /></svg>;
export const LearnIcon = () => <svg viewBox="0 0 24 24" {...base}><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5z" /><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5-.7 1.5-1.5z" /></svg>;
export const CodeIcon = () => <svg viewBox="0 0 24 24" {...base}><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M7 10l3 2.5L7 15" /><path d="M12.5 15H17" /></svg>;
export const ClassIcon = () => <svg viewBox="0 0 24 24" {...base}><path d="M2.5 9L12 4.5 21.5 9 12 13.5z" /><path d="M6.5 11v4.2c0 1.6 2.5 3.3 5.5 3.3s5.5-1.7 5.5-3.3V11" /><path d="M21.5 9v5.5" /></svg>;
