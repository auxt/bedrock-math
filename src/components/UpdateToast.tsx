import { useEffect, useState } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
// In the installed (GitHub Pages) version a new release downloads in the background. This notice lets the
// learner switch to it when they choose, so nobody is pulled out of a lesson by a reload.
export function UpdateToast() {
  const [ready, setReady] = useState(() => !!(window as any).__bedrockUpdateReady);
  useEffect(() => {
    const on = () => setReady(true);
    window.addEventListener('bedrock-update', on);
    return () => window.removeEventListener('bedrock-update', on);
  }, []);
  if (!ready) return null;
  const reload = () => {
    const reg = (window as any).__bedrockSW as ServiceWorkerRegistration | undefined;
    (window as any).__bedrockReload = true;
    if (reg?.waiting) reg.waiting.postMessage('skip-waiting');
    else location.reload();
  };
  return (
    <div className="toast row" role="status" style={{ gap: 12 }}>
      <span>A new version of Bedrock is ready.</span>
      <button type="button" className="btn" style={{ minHeight: 40 }} onClick={reload}>Reload</button>
      <button type="button" className="btn ghost" style={{ minHeight: 40, color: 'inherit' }} onClick={() => setReady(false)}>Later</button>
    </div>
  );
}

/** True when running as an installed home-screen app. */
export const isInstalled = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || (navigator as any).standalone === true;
