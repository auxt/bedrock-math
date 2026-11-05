import { getDevice, updateDevice } from './device';
import { capability, isHosted } from './runtime';
import { getState, mergeStates, normalize, replaceState, subscribe } from './store';
import type { AppState } from './types';

// Optional sync through the claude.ai account that opens the page: one private document per person
// (data/users/<id>/ is private even from the artifact's owner). Off until someone turns it on.

/* eslint-disable @typescript-eslint/no-explicit-any */
type DocRef = { get(): Promise<{ exists: boolean; data(): any }>; set(d: Record<string, unknown>): Promise<void> };

export type SyncStatus = 'unavailable' | 'off' | 'syncing' | 'synced' | 'error';
let status: SyncStatus = 'off';
let message = '';
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
export const syncStatus = () => ({ status, message });
export function onSync(l: () => void) { listeners.add(l); return () => { listeners.delete(l); }; }

let ref: DocRef | null = null;
let lastPushed = '';
let pushTimer: number | undefined;
let busy = false;
let unsub: (() => void) | null = null;

async function docRef(): Promise<DocRef | null> {
  if (ref) return ref;
  const [db, user] = await Promise.all([capability<any>('db'), capability<any>('user')]);
  if (!db || !user) return null;
  const id = await user.id().catch(() => null);
  if (!id) return null;
  ref = db.collection(`data/users/${id}`).doc('bedrock-progress') as DocRef;
  return ref;
}

export async function syncAvailable(): Promise<boolean> {
  if (!isHosted()) return false;
  return !!(await docRef());
}

function set(s: SyncStatus, m = '') { status = s; message = m; emit(); }

const stable = (s: AppState) => JSON.stringify({ ...s, week: { ...s.week, minutes: Math.round(s.week.minutes) } });

async function pull() {
  const r = await docRef();
  if (!r) { set('unavailable'); return; }
  const snap = await r.get();
  if (!snap.exists) return;
  const body = snap.data() as { v?: number; json?: string } | undefined;
  if (!body?.json) return;
  let remote: AppState | null = null;
  try { remote = normalize(JSON.parse(body.json)); } catch { remote = null; }
  if (!remote) return;
  const merged = mergeStates(getState(), remote);
  if (stable(merged) !== stable(getState())) replaceState(merged);
  lastPushed = body.json;
}

async function push() {
  const r = await docRef();
  if (!r) return;
  const json = JSON.stringify(getState());
  if (json === lastPushed) return;
  await r.set({ v: 1, savedAt: getState().savedAt ?? Date.now(), json });
  lastPushed = json;
}

/** Pull, merge and push once. Safe to call often: it runs one round at a time. */
export async function syncNow(): Promise<void> {
  if (!getDevice().sync.enabled || busy) return;
  busy = true;
  set('syncing');
  try {
    await pull();
    await push();
    updateDevice((d) => { d.sync.lastSync = Date.now(); d.sync.lastError = undefined; });
    set('synced');
  } catch (e) {
    const code = (e as { code?: string })?.code ?? 'error';
    const m = code === 'invalid_argument'
      ? 'This account can view the page but not save to it. Ask the person who shared it for edit access, or use a profile file.'
      : code === 'quota_exceeded' ? 'The sync space is full. Use a profile file instead.' : 'Sync paused: it will try again when you come back to this tab.';
    updateDevice((d) => { d.sync.lastError = m; });
    set('error', m);
  } finally {
    busy = false;
  }
}

let pendingSince = 0;
function schedule() {
  window.clearTimeout(pushTimer);
  // Coalesce bursts of changes (answers, minutes ticking) into one write per pause,
  // but never wait more than a minute while someone is busy learning.
  const now = Date.now();
  if (!pendingSince) pendingSince = now;
  const wait = Math.max(0, Math.min(20000, pendingSince + 60000 - now));
  pushTimer = window.setTimeout(() => { pendingSince = 0; void syncNow(); }, wait);
}

function onVisible() {
  if (document.visibilityState === 'visible') void syncNow();
  else if (pushTimer) { window.clearTimeout(pushTimer); void syncNow(); }
}

export async function startSync() {
  if (!isHosted()) { set('unavailable'); return; }
  if (!getDevice().sync.enabled) { set((await syncAvailable()) ? 'off' : 'unavailable'); return; }
  if (!unsub) {
    unsub = subscribe(() => schedule());
    document.addEventListener('visibilitychange', onVisible);
  }
  await syncNow();
}

export async function setSyncEnabled(on: boolean) {
  updateDevice((d) => { d.sync.enabled = on; });
  if (on) await startSync();
  else {
    unsub?.(); unsub = null;
    document.removeEventListener('visibilitychange', onVisible);
    window.clearTimeout(pushTimer);
    set('off');
  }
}
