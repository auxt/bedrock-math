// Access to the claude.ai artifact runtime (sample = Claude, downloads, db + user = sync).
// Outside claude.ai (the offline file or a dev server) there is no window.claude and every capability is absent.

/* eslint-disable @typescript-eslint/no-explicit-any */
type Use = (name: string) => Promise<any>;

export const isHosted = (): boolean => typeof (window as any).claude?.use === 'function';

const cache = new Map<string, Promise<any>>();

/** Resolve a runtime capability, or null when this view can't run it. Never throws. */
export function capability<T = any>(name: string): Promise<T | null> {
  if (!isHosted()) return Promise.resolve(null);
  if (!cache.has(name)) {
    const use: Use = (window as any).claude.use.bind((window as any).claude);
    const p = Promise.race([
      use(name).catch(() => null),
      new Promise((res) => setTimeout(() => res(null), 12000))
    ]);
    cache.set(name, p);
  }
  return cache.get(name) as Promise<T | null>;
}

export interface SampleFn {
  (input: string | { role: 'user' | 'assistant'; content: string }[], opts?: {
    onText?: (x: { text: string; delta: string }) => void; signal?: AbortSignal; cache?: boolean; modelTier?: 'quick' | 'default' | 'complex';
  }): Promise<{ text: string; truncated: boolean }>;
}

export interface DownloadsNs { save(req: { filename: string; data: string | Blob | ArrayBuffer }): Promise<{ status: string }> }
