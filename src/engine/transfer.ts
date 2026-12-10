import qrcode from 'qrcode-generator';
import { BY_ID, CONCEPTS, MISCONCEPTIONS, STRAND_LABEL } from '../data/concepts';
import { statusOf, STATUS_WORD } from './graph';
import { capability, type DownloadsNs } from './runtime';
import { normalize } from './store';
import type { AppState } from './types';

// ---------- formats ----------
// 1. Profile file (.json): everything, human-readable, lossless. The best way to move or back up.
// 2. Progress code (BM1-…): compact and compressed, for copy-paste or a QR code. Keeps the map, points and
//    review schedule, but not the activity history or reflections.
// 3. Reports (CSV, Markdown, web page): for people and spreadsheets. Export only.
export const PROFILE_FORMAT = 'bedrock-math-profile';
const APP = 'Bedrock Math prototype';

export interface ProfileFile {
  format: typeof PROFILE_FORMAT;
  formatVersion: 1;
  exportedAt: string;
  app: string;
  learner: string;
  summary: Record<string, number>;
  note: string;
  state: AppState;
}

export function summaryOf(s: AppState) {
  const counts = { solid: 0, cracked: 0, flagged: 0, ready: 0, fog: 0 };
  for (const c of CONCEPTS) if (s.concepts[c.id]) counts[statusOf(s, c.id)] += 1;
  return { placed: Object.keys(s.concepts).length, ...counts, points: s.points };
}

export function profileJson(s: AppState): string {
  const file: ProfileFile = {
    format: PROFILE_FORMAT,
    formatVersion: 1,
    exportedAt: new Date().toISOString(),
    app: APP,
    learner: s.profile?.name ?? '',
    summary: summaryOf(s),
    note: 'Open Bedrock Math on any device, go to Me, and drop this file on "Bring progress here". AI tutor keys and settings are never included.',
    state: s
  };
  return JSON.stringify(file, null, 2);
}

export function fileName(s: AppState, kind: string, ext: string): string {
  const who = (s.profile?.name || 'learner').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'learner';
  const d = new Date();
  const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return `bedrock-${who}-${kind}-${day}.${ext}`;
}

// ---------- progress code ----------
const b64url = (bytes: Uint8Array) => {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const unb64url = (s: string) => {
  const t = s.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(t + '='.repeat((4 - (t.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};
const canCompress = () => typeof CompressionStream !== 'undefined' && typeof DecompressionStream !== 'undefined';
async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}
const MIN = 60000;
const mins = (ms?: number) => (ms ? Math.round(ms / MIN) : 0);

function compact(s: AppState) {
  return {
    v: 1,
    pr: s.profile ? [s.profile.name, s.profile.band, s.profile.interests, s.profile.track ?? ''] : null,
    d: s.diagnosticDone ? 1 : 0,
    c: Object.entries(s.concepts).map(([id, r]) => [id, Math.round(r.p * 100), r.misconceptions, mins(r.nextReview), r.interval ?? 0, r.attempts, mins(r.updated)]),
    w: [s.week.key, Math.round(s.week.minutes * 4) / 4, s.week.goal],
    pt: s.points,
    sw: s.solidThisWeek,
    sa: mins(s.savedAt),
    ...(s.pythonDone?.length ? { py: s.pythonDone } : {}),
    ...(s.classDone?.length ? { cl: s.classDone } : {})
  };
}

function expand(x: ReturnType<typeof compact>): unknown {
  const concepts: Record<string, unknown> = {};
  for (const [id, p, m, nr, iv, at, up] of x.c as [string, number, string[], number, number, number, number][]) {
    concepts[id] = { p: p / 100, misconceptions: m, attempts: at, ...(nr ? { nextReview: nr * MIN } : {}), ...(iv ? { interval: iv } : {}), ...(up ? { updated: up * MIN } : {}) };
  }
  const pr = x.pr as [string, string, string[], string] | null;
  return {
    version: 1,
    profile: pr ? { name: pr[0], band: pr[1], interests: pr[2], ...(pr[3] ? { track: pr[3] } : {}) } : null,
    diagnosticDone: !!x.d,
    concepts,
    week: { key: x.w[0], minutes: x.w[1], goal: x.w[2] },
    points: x.pt,
    solidThisWeek: x.sw,
    reflections: [],
    log: [],
    savedAt: x.sa ? x.sa * MIN : undefined,
    pythonDone: (x as { py?: string[] }).py ?? [],
    classDone: (x as { cl?: string[] }).cl ?? []
  };
}

export async function progressCode(s: AppState): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(compact(s)));
  if (canCompress()) return `BM1-${b64url(await pipe(json, new CompressionStream('deflate-raw')))}`;
  return `BM0-${b64url(json)}`;
}

export interface Parsed { state: AppState; kind: 'file' | 'code' | 'legacy'; exportedAt?: number; partial: boolean }

/** Read anything a person might bring: a profile file, its text, a progress code (with or without line breaks), or an older code. */
export async function parseAny(input: string): Promise<Parsed> {
  const text = input.replace(/^﻿/, '').trim();
  if (!text) throw new Error('Nothing to read yet.');
  if (text.startsWith('{')) {
    let obj: Record<string, unknown>;
    try { obj = JSON.parse(text); } catch { throw new Error('This looks like a profile file, but part of it is missing. Try the file itself rather than copied text.'); }
    if (obj.format === PROFILE_FORMAT) {
      const st = normalize(obj.state);
      if (!st) throw new Error('This profile file is damaged or from an app that is not Bedrock Math.');
      return { state: st, kind: 'file', exportedAt: Date.parse(String(obj.exportedAt)) || undefined, partial: false };
    }
    const st = normalize(obj);
    if (st) return { state: st, kind: 'file', partial: false };
    throw new Error('That file is not a Bedrock Math profile.');
  }
  const code = text.replace(/\s+/g, '');
  if (/^BM[01]-[A-Za-z0-9_-]+$/.test(code)) {
    let bytes: Uint8Array;
    try { bytes = unb64url(code.slice(4)); } catch { throw new Error('That code has a typo in it. Copy it again in full.'); }
    if (code[2] === '1') {
      if (!canCompress()) throw new Error('This browser can’t open compressed codes. Use the profile file instead.');
      try { bytes = await pipe(bytes, new DecompressionStream('deflate-raw')); } catch { throw new Error('That code is cut short. Copy it again in full, from BM1- to the end.'); }
    }
    let x: ReturnType<typeof compact>;
    try { x = JSON.parse(new TextDecoder().decode(bytes)); } catch { throw new Error('That code is cut short. Copy it again in full.'); }
    const st = x && x.v === 1 && Array.isArray(x.c) ? normalize(expand(x)) : null;
    if (!st) throw new Error('That code is from a newer or different app.');
    return { state: st, kind: 'code', partial: true };
  }
  // Codes made by the first version of the prototype: base64 of the whole state.
  try {
    const st = normalize(JSON.parse(decodeURIComponent(escape(atob(code)))));
    if (st) return { state: st, kind: 'legacy', partial: false };
  } catch { /* fall through */ }
  throw new Error('That isn’t a Bedrock profile file or progress code.');
}

export function qrSvg(text: string): string {
  const qr = qrcode(0, 'L');
  qr.addData(text, 'Byte');
  qr.make();
  return qr.createSvgTag({ cellSize: 4, margin: 4, scalable: true });
}

// ---------- reports ----------
const csvCell = (v: unknown) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const iso = (ms?: number) => (ms ? new Date(ms).toISOString().slice(0, 16).replace('T', ' ') : '');

export function progressCsv(s: AppState): string {
  const rows = [['concept_id', 'concept', 'strand', 'tier', 'tracks', 'status', 'mastery_percent', 'misconceptions', 'attempts', 'next_review', 'last_changed']];
  for (const c of CONCEPTS) {
    const r = s.concepts[c.id];
    rows.push([c.id, c.name, STRAND_LABEL[c.strand], String(c.tier), (c.tracks ?? []).join(' '), r ? STATUS_WORD[statusOf(s, c.id)] : 'Not placed yet',
      r ? String(Math.round(r.p * 100)) : '', r ? r.misconceptions.map((m) => MISCONCEPTIONS[m]?.name ?? m).join('; ') : '', r ? String(r.attempts) : '', iso(r?.nextReview), iso(r?.updated)]);
  }
  return rows.map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

export function activityCsv(s: AppState): string {
  const rows = [['time', 'concept_id', 'concept', 'correct']];
  for (const l of s.log) rows.push([iso(l.t), l.c, BY_ID[l.c]?.name ?? l.c, l.ok ? 'yes' : 'no']);
  return rows.map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

/** Python course lessons finished (exercise entries look like 'lesson-id/1' and are not counted). */
export const pyLessons = (s: AppState) => (s.pythonDone ?? []).filter((x) => !x.includes('/')).length;
/** Class lessons finished (Calculus, Matrix algebra, Economic models). */
export const classLessons = (s: AppState) => (s.classDone ?? []).filter((x) => !x.includes('/')).length;

export function reportMarkdown(s: AppState): string {
  const name = s.profile?.name || 'Learner';
  const by = (st: string) => CONCEPTS.filter((c) => s.concepts[c.id] && statusOf(s, c.id) === st);
  const sum = summaryOf(s);
  const lines = [
    `# ${name}: Bedrock Math progress`, '',
    `Report made ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.`, '',
    `- ${sum.solid} solid, ${sum.cracked + sum.flagged} to firm up, ${sum.ready} ready to learn (${sum.placed} of ${CONCEPTS.length} concepts placed)`,
    `- ${Math.round(s.week.minutes)} of ${s.week.goal} minutes this week`,
    `- ${s.points} Brain points for effort and strategy`,
    ...(pyLessons(s) ? [`- ${pyLessons(s)} Python course ${pyLessons(s) === 1 ? 'lesson' : 'lessons'} finished`] : []),
    ...(classLessons(s) ? [`- ${classLessons(s)} class ${classLessons(s) === 1 ? 'lesson' : 'lessons'} finished (Calculus, Matrix algebra, Economic models)`] : []), ''
  ];
  const section = (title: string, list: typeof CONCEPTS, extra?: (id: string) => string) => {
    if (!list.length) return;
    lines.push(`## ${title}`, '');
    for (const c of list) lines.push(`- ${c.name} (Tier ${c.tier}, ${STRAND_LABEL[c.strand]})${extra ? extra(c.id) : ''}`);
    lines.push('');
  };
  section('Being fixed', by('flagged'), (id) => `: ${s.concepts[id].misconceptions.map((m) => MISCONCEPTIONS[m]?.parent).filter(Boolean).join('; ')}`);
  section('Cracked: right but not sure yet', by('cracked'));
  section('Solid', by('solid'));
  section('Ready to learn next', by('ready'));
  if (s.reflections.length) {
    lines.push('## In their own words', '');
    for (const r of s.reflections.slice(-5)) lines.push(`- ${BY_ID[r.conceptId]?.name}: “${r.text}”`);
    lines.push('');
  }
  if (s.tutorLog?.length) lines.push(`## AI tutor`, '', `${s.tutorLog.length} questions asked to the tutor recently.`, '');
  return lines.join('\n');
}

// ---------- saving files ----------
export type SaveOutcome = 'saved' | 'declined' | 'failed';

/** Offer a file to the viewer: through claude.ai's download prompt when hosted, else a normal browser download. */
export async function saveFile(filename: string, data: string, mime: string): Promise<SaveOutcome> {
  const dl = await capability<DownloadsNs>('downloads');
  if (dl) {
    try { await dl.save({ filename, data }); return 'saved'; } catch (e) {
      const code = (e as { code?: string })?.code;
      if (code === 'declined') return 'declined';
      if (code !== 'unavailable' && code !== 'not_granted' && code !== 'capability_disabled') return 'failed';
    }
  }
  try {
    const url = URL.createObjectURL(new Blob([data], { type: mime }));
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    return 'saved';
  } catch {
    return 'failed';
  }
}

export function canShareFiles(): boolean {
  try {
    const f = new File(['{}'], 'test.json', { type: 'application/json' });
    return typeof navigator.share === 'function' && !!navigator.canShare?.({ files: [f] });
  } catch { return false; }
}

export async function shareFile(filename: string, data: string, mime: string): Promise<boolean> {
  try {
    await navigator.share({ files: [new File([data], filename, { type: mime })], title: 'Bedrock Math profile' });
    return true;
  } catch { return false; }
}

export async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}

/** The whole app as one HTML file, rebuilt from this page (only in a built copy, not the dev server). */
export function offlineAppHtml(): string | null {
  // The published page marks its style and script with ids; other builds fall back to the inline module script
  // that holds the app (the largest one) and the app's own styles.
  const script = document.getElementById('bedrock-app')
    ?? [...document.querySelectorAll('script[type="module"]:not([src])')].sort((a, b) => (b.textContent?.length ?? 0) - (a.textContent?.length ?? 0))[0];
  const style = document.getElementById('bedrock-style')
    ?? [...document.querySelectorAll('style')].find((x) => x.textContent?.includes('--brand') && x.textContent.includes('.rail'));
  if (!style?.textContent || !script?.textContent || !script.textContent.includes('bedrock-math-v1')) return null;
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Bedrock Math</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Atkinson+Hyperlegible:wght@400;700&display=swap">
<style id="bedrock-style">${style.textContent}</style>
</head>
<body>
<div id="root"></div>
<script type="module" id="bedrock-app">${script.textContent}</script>
</body>
</html>
`;
}
