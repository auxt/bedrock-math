import { useEffect, useState } from 'react';

// Settings that belong to THIS device only. They are never put in a profile file, progress code or sync,
// so an API key or a local Ollama address never leaves the browser it was typed into.
const KEY = 'bedrock-math-device';

export type TutorProvider = 'off' | 'claude-app' | 'claude-api' | 'ollama';
export type TutorDepth = 'fast' | 'thorough';

export interface TutorSettings {
  provider: TutorProvider;
  claudeKey: string;
  claudeModel: string;
  ollamaUrl: string;
  ollamaModel: string;
  depth: TutorDepth;
  pinHash?: string; // optional grown-up PIN that locks these settings
}

export interface DeviceSettings {
  tutor: TutorSettings;
  sync: { enabled: boolean; lastSync?: number; lastError?: string };
  lastExport?: number;
  undo?: { t: number; json: string }; // the state before the last import, so it can be undone
}

export const DEFAULT_TUTOR: TutorSettings = {
  provider: 'off',
  claudeKey: '',
  claudeModel: 'claude-sonnet-5-5',
  ollamaUrl: 'http://localhost:11434',
  ollamaModel: '',
  depth: 'fast'
};

function load(): DeviceSettings {
  const base: DeviceSettings = { tutor: { ...DEFAULT_TUTOR }, sync: { enabled: false } };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return base;
    const s = JSON.parse(raw) as Partial<DeviceSettings>;
    return { ...base, ...s, tutor: { ...DEFAULT_TUTOR, ...(s.tutor ?? {}) }, sync: { ...base.sync, ...(s.sync ?? {}) } };
  } catch {
    return base;
  }
}

let current = load();
const listeners = new Set<(d: DeviceSettings) => void>();

export function getDevice(): DeviceSettings { return current; }

export function updateDevice(fn: (d: DeviceSettings) => void) {
  const next: DeviceSettings = JSON.parse(JSON.stringify(current));
  fn(next);
  current = next;
  try { localStorage.setItem(KEY, JSON.stringify(current)); } catch { /* storage unavailable: keep in memory */ }
  listeners.forEach((l) => l(current));
}

export function useDevice(): DeviceSettings {
  const [d, set] = useState(current);
  useEffect(() => {
    listeners.add(set);
    return () => { listeners.delete(set); };
  }, []);
  return d;
}

export async function hashPin(pin: string): Promise<string> {
  const data = new TextEncoder().encode(`bedrock:${pin}`);
  try {
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    // crypto.subtle needs a secure context; fall back to a simple (non-cryptographic) hash
    let h = 2166136261;
    for (const b of data) { h ^= b; h = Math.imul(h, 16777619); }
    return `f${(h >>> 0).toString(16)}`;
  }
}
