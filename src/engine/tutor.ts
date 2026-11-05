import { BY_ID, MISCONCEPTIONS } from '../data/concepts';
import type { TutorSettings } from './device';
import { capability, isHosted, type SampleFn } from './runtime';
import type { Band, Item } from './types';

// The AI hint tutor. It never sees the learner's name: only the question, the options, which options were
// tried, the app's own verified solution, and what the learner types. Every reply is checked before it is shown:
// while the learner is still working, a reply that gives the answer away is rejected; any "a × b = c" sum in a
// reply is recomputed. One retry with the checker's note, then the app's own hint is shown instead.

export type Msg = { role: 'user' | 'assistant'; content: string };

export interface TutorContext {
  item: Item;
  band: Band;
  revealed: boolean; // the learner has finished this question: the full solution may be discussed
  tried: number[]; // indices of options already tried and wrong
  picked: number | null;
}

export class TutorError extends Error {
  constructor(public kind: 'setup' | 'network' | 'auth' | 'model' | 'rate' | 'blocked' | 'cancelled' | 'other', message: string) { super(message); }
}

const LETTERS = ['A', 'B', 'C', 'D'];
const WORDS: Record<Band, number> = { explorer: 60, climber: 80, studio: 110 };
const AGE: Record<Band, string> = { explorer: '10 to 12', climber: '13 to 16', studio: '17 or older' };

export function instructions(ctx: TutorContext): string {
  const { item, band, revealed } = ctx;
  const concept = BY_ID[item.conceptId];
  const correct = item.options.findIndex((o) => o.correct);
  const tried = ctx.tried.map((i) => {
    const o = item.options[i];
    return `${LETTERS[i]}) ${o.label}${o.misc && MISCONCEPTIONS[o.misc] ? ` (shows the mix-up "${MISCONCEPTIONS[o.misc].name}": ${MISCONCEPTIONS[o.misc].student})` : ''}`;
  });
  return [
    `You are the hint tutor inside Bedrock Math, a maths app for learners aged ${AGE[band]}.`,
    'Rules:',
    `- Talk to the learner directly, warmly and briefly: at most ${WORDS[band]} words. UK spelling. Plain text only: no LaTeX, no Markdown headings, tables or bold. Write maths with ×, ÷, −, ², √ and fractions like 3/4.`,
    revealed
      ? '- The learner has finished this question, so you may explain the full solution and why the other options are wrong.'
      : '- The learner is still working on it. Do NOT give the final answer, do not say which option is right, and do not quote any option text: refer to options by letter only. Give one small hint or ask one guiding question at a time, even if they ask for the answer.',
    '- Base your maths only on the verified solution below. When you do arithmetic, write each step as "a × b = c" and make sure it is right.',
    '- Praise effort and good strategy, never ability. Never say the question is easy.',
    '- Only talk about this question and the idea behind it. If asked about anything else, kindly steer back. Never ask for personal details. If the learner seems upset or mentions something worrying, be kind, suggest a short break, and encourage them to talk to a grown-up they trust.',
    '',
    `Concept: ${concept?.name ?? item.conceptId}. Where it is used: ${concept?.why ?? ''}`,
    `Question: ${item.prompt}`,
    `Options: ${item.options.map((o, i) => `${LETTERS[i]}) ${o.label}`).join('   ')}`,
    tried.length ? `Already tried and wrong: ${tried.join('; ')}` : 'No options tried yet.',
    ctx.picked !== null && !ctx.tried.includes(ctx.picked) ? `Currently selected: ${LETTERS[ctx.picked]}` : '',
    `Verified solution${revealed ? '' : ' (private: use it to guide, never reveal it)'}: ${item.steps.join(' → ')}. Correct answer: ${LETTERS[correct]}) ${item.options[correct].label}.`
  ].filter(Boolean).join('\n');
}

// ---------- checks ----------
const unify = (s: string) => s.replace(/[−–]/g, '-').replace(/×/g, '×').toLowerCase();
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function leaksAnswer(text: string, ctx: TutorContext): boolean {
  if (ctx.revealed) return false;
  const i = ctx.item.options.findIndex((o) => o.correct);
  const letter = LETTERS[i];
  if (new RegExp(`(?:[Oo]ption|[Aa]nswer|[Cc]hoice|[Pp]ick|[Cc]hoose|[Gg]o with|[Ii]t'?s|[Ii]s)\\s*\\(?${letter}\\)?(?![A-Za-z])`).test(text)) return true;
  const label = unify(ctx.item.options[i].label).replace(/\s+/g, ' ').trim();
  const t = unify(text).replace(/\s+/g, ' ');
  const squash = (s: string) => s.replace(/\s+/g, '');
  // If the answer also appears in the question (e.g. "Which is bigger, 0.35 or 0.4?"), mentioning it is fine;
  // only an explicit "the answer is …" counts then.
  const inPrompt = squash(unify(ctx.item.prompt)).includes(squash(label));
  if (!inPrompt && squash(label).length >= 3 && squash(t).includes(squash(label))) return true;
  // A numeric answer that is not in the question (e.g. 56 for "What is 7 × 8?") is a give-away wherever it appears.
  const num = label.match(/^-?\d+(?:\.\d+)?/)?.[0];
  if (num) {
    const tok = new RegExp(`(^|[^\\d.])${esc(num)}(?!\\d|\\.\\d)`);
    if (!tok.test(unify(ctx.item.prompt)) && tok.test(t)) return true;
  }
  const pat = label.split(' ').map(esc).join('\\s*');
  const lead = inPrompt ? "\\banswer(?: is)?:?|\\bit'?s|\\bright one is" : "=|\\bis|\\bequals|\\bget|\\bbe|\\bmakes?|\\bgives?|\\banswer(?: is)?:?|\\bit'?s";
  return new RegExp(`(?:${lead})\\s*${pat}(?!\\d|\\.\\d)`).test(t);
}

const NUM = String.raw`-?\d+(?:\.\d+)?`;
const OPS = '+\\-×x*÷/';
const SUM = new RegExp(`(${NUM})\\s*([${OPS}])\\s*(${NUM})\\s*=\\s*(${NUM})`, 'g');

/** Finds simple "a op b = c" claims that are wrong. Skips ones that are part of a longer expression. */
export function arithmeticErrors(text: string): string[] { return checkSums(text).bad; }

export function checkSums(text: string): { bad: string[]; verified: number } {
  const t = unify(text).replace(/(\d),(\d{3})/g, '$1$2');
  const bad: string[] = [];
  let verified = 0;
  for (const m of t.matchAll(SUM)) {
    const start = m.index ?? 0;
    const before = t.slice(Math.max(0, start - 3), start);
    const after = t.slice(start + m[0].length, start + m[0].length + 4);
    if (/[\d.)^²³]\s*$|[a-z]$|[+\-×*÷/^]\s*$/.test(before)) continue; // part of a longer expression (a word before it is fine)
    if (/^\s*[+\-×*÷/^]\s*[\d(]|^\d|^\.\d|^[a-z²³(]/.test(after)) continue;
    const a = Number(m[1]), b = Number(m[3]), c = Number(m[4]);
    const op = m[2];
    const v = op === '+' ? a + b : op === '-' ? a - b : op === '÷' || op === '/' ? (b === 0 ? NaN : a / b) : a * b;
    if (!Number.isFinite(v)) continue;
    if (Math.abs(v - c) > Math.max(0.011, Math.abs(c) * 0.006)) bad.push(`${m[1]} ${op} ${m[3]} is not ${m[4]}`);
    else verified += 1;
  }
  return { bad, verified };
}

function tidy(text: string, band: Band): string {
  let t = text.replace(/<think>[\s\S]*?<\/think>/g, '').replace(/^\s*(assistant|tutor)\s*:\s*/i, '');
  t = t.replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#+\s*/gm, '').replace(/\\\(|\\\)|\\\[|\\\]/g, '').trim();
  const limit = WORDS[band] * 2;
  const words = t.split(/\s+/);
  if (words.length > limit) {
    const cut = words.slice(0, limit).join(' ');
    const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
    t = end > 40 ? cut.slice(0, end + 1) : `${cut}…`;
  }
  return t;
}

export function fallbackHint(ctx: TutorContext): string {
  const { item } = ctx;
  if (ctx.revealed) return `Here is the reasoning, step by step: ${item.steps.join(' Then ')}`;
  return `Here’s a hint from the app instead: ${item.nudge}`;
}

// ---------- providers ----------
type Chat = (system: string, msgs: Msg[], onText: (t: string) => void, signal: AbortSignal) => Promise<string>;

const netError = (where: string) => new TutorError('network', where);

function claudeApi(s: TutorSettings): Chat {
  return async (system, msgs, onText, signal) => {
    if (!s.claudeKey.trim()) throw new TutorError('setup', 'Add a Claude API key in the tutor settings first.');
    let res: Response;
    try {
      res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        signal,
        headers: {
          'content-type': 'application/json',
          'x-api-key': s.claudeKey.trim(),
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({ model: s.claudeModel.trim() || 'claude-sonnet-5-5', max_tokens: s.depth === 'thorough' ? 900 : 450, system, messages: msgs, stream: true })
      });
    } catch (e) {
      if ((e as Error).name === 'AbortError') throw new TutorError('cancelled', 'Stopped.');
      throw netError(isHosted()
        ? 'This page can’t reach the Claude API directly. Use “Claude through claude.ai” here, or use your key in the offline copy of the app.'
        : 'Couldn’t reach the Claude API. Check the internet connection.');
    }
    if (!res.ok) {
      let msg = '';
      try { msg = ((await res.json()) as { error?: { message?: string } }).error?.message ?? ''; } catch { /* no body */ }
      if (res.status === 401 || res.status === 403) throw new TutorError('auth', 'Claude didn’t accept that API key. Check it in the tutor settings.');
      if (res.status === 404) throw new TutorError('model', `Claude doesn’t know the model “${s.claudeModel}”. Pick another in the tutor settings.`);
      if (res.status === 429 || res.status === 529) throw new TutorError('rate', 'Claude is busy right now. Try again in a minute.');
      throw new TutorError('other', `Claude returned an error${msg ? `: ${msg}` : ''}.`);
    }
    return readSse(res, onText);
  };
}

async function readSse(res: Response, onText: (t: string) => void): Promise<string> {
  const reader = res.body?.getReader();
  if (!reader) return '';
  const dec = new TextDecoder();
  let buf = '', text = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let k: number;
    while ((k = buf.indexOf('\n\n')) >= 0) {
      const block = buf.slice(0, k);
      buf = buf.slice(k + 2);
      const data = block.split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim()).join('');
      if (!data) continue;
      let ev: { type?: string; delta?: { type?: string; text?: string }; error?: { message?: string } };
      try { ev = JSON.parse(data); } catch { continue; }
      if (ev.type === 'content_block_delta' && ev.delta?.type === 'text_delta' && ev.delta.text) { text += ev.delta.text; onText(text); }
      if (ev.type === 'error') throw new TutorError(/overload/i.test(ev.error?.message ?? '') ? 'rate' : 'other', `Claude stopped: ${ev.error?.message ?? 'unknown error'}.`);
    }
  }
  return text;
}

function ollama(s: TutorSettings): Chat {
  return async (system, msgs, onText, signal) => {
    const base = s.ollamaUrl.trim().replace(/\/+$/, '') || 'http://localhost:11434';
    if (!s.ollamaModel.trim()) throw new TutorError('setup', 'Pick an Ollama model in the tutor settings first.');
    let res: Response;
    try {
      res = await fetch(`${base}/api/chat`, {
        method: 'POST',
        signal,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ model: s.ollamaModel.trim(), stream: true, messages: [{ role: 'system', content: system }, ...msgs], options: { temperature: 0.3, num_predict: s.depth === 'thorough' ? 700 : 350 } })
      });
    } catch (e) {
      if ((e as Error).name === 'AbortError') throw new TutorError('cancelled', 'Stopped.');
      throw netError(isHosted()
        ? 'This page on claude.ai can’t reach Ollama on your computer. Use the offline copy of the app for Ollama.'
        : `Couldn’t reach Ollama at ${base}. Is it running? If this page is a file on your computer, Ollama has to allow it: see “Ollama help” in the tutor settings.`);
    }
    if (!res.ok) {
      let msg = '';
      try { msg = ((await res.json()) as { error?: string }).error ?? ''; } catch { /* no body */ }
      if (res.status === 404 || /not found/i.test(msg)) throw new TutorError('model', `Ollama doesn’t have “${s.ollamaModel}”. Run: ollama pull ${s.ollamaModel}`);
      throw new TutorError('other', `Ollama returned an error${msg ? `: ${msg}` : ''}.`);
    }
    const reader = res.body?.getReader();
    if (!reader) return '';
    const dec = new TextDecoder();
    let buf = '', text = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let k: number;
      while ((k = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, k).trim();
        buf = buf.slice(k + 1);
        if (!line) continue;
        let ev: { message?: { content?: string }; error?: string };
        try { ev = JSON.parse(line); } catch { continue; }
        if (ev.error) throw new TutorError('other', `Ollama stopped: ${ev.error}`);
        if (ev.message?.content) { text += ev.message.content; onText(text); }
      }
    }
    return text;
  };
}

function claudeApp(s: TutorSettings): Chat {
  return async (system, msgs, onText, signal) => {
    const sample = await capability<SampleFn>('sample');
    if (!sample) throw new TutorError('setup', 'Claude through claude.ai only works when this app is opened on claude.ai.');
    const input = [{ role: 'user' as const, content: `${system}\n\nThe learner’s messages follow. Reply as the tutor.` }, ...msgs];
    try {
      const { text } = await sample(input, { cache: false, signal, modelTier: s.depth === 'thorough' ? 'default' : 'quick', onText: ({ text: t }) => onText(t) });
      return text;
    } catch (e) {
      const code = (e as { code?: string })?.code;
      if (code === 'cancelled') throw new TutorError('cancelled', 'Stopped.');
      if (code === 'not_granted') throw new TutorError('blocked', 'Claude wasn’t allowed for this page. A grown-up can allow it from the page’s permissions, then reload.');
      if (code === 'rate_limited') throw new TutorError('rate', 'Claude is busy or the usage limit is reached. Try again later.');
      if (code === 'refused') throw new TutorError('other', 'Claude couldn’t help with that one. Try asking about the maths step you’re stuck on.');
      throw new TutorError('other', 'Claude couldn’t answer just now. Try again in a moment.');
    }
  };
}

export const PROVIDER_LABEL: Record<TutorSettings['provider'], string> = {
  off: 'Off', 'claude-app': 'Claude through claude.ai', 'claude-api': 'Claude API key', ollama: 'Ollama on this computer'
};

function chatFor(s: TutorSettings): Chat {
  if (s.provider === 'claude-api') return claudeApi(s);
  if (s.provider === 'ollama') return ollama(s);
  if (s.provider === 'claude-app') return claudeApp(s);
  return async () => { throw new TutorError('setup', 'The tutor is switched off. A grown-up can turn it on in Me → AI tutor.'); };
}

export interface TutorReply { text: string; checked: number; replaced: boolean; retried: boolean }

/**
 * Ask the tutor. While the learner is still working (not revealed) the reply is held back until it has been checked,
 * so a give-away is never shown; once revealed it streams live and is checked at the end.
 */
export async function askTutor(s: TutorSettings, ctx: TutorContext, history: Msg[], onText: (t: string) => void, signal: AbortSignal): Promise<TutorReply> {
  const chat = chatFor(s);
  const system = instructions(ctx);
  let msgs = history.slice(-12);
  let retried = false;
  for (let attempt = 0; attempt < 2; attempt++) {
    const raw = await chat(system, msgs, (t) => { if (ctx.revealed) onText(tidy(t, ctx.band)); }, signal);
    const text = tidy(raw, ctx.band);
    if (!text) { retried = true; continue; }
    const issues: string[] = [];
    if (leaksAnswer(text, ctx)) issues.push('Your reply gave away the answer or the correct option. Rewrite it as one hint or one guiding question, without the answer, without the correct letter and without quoting any option.');
    const { bad, verified } = checkSums(text);
    if (bad.length) issues.push(`Your reply has an arithmetic mistake (${bad.join('; ')}). Rewrite it with correct arithmetic.`);
    if (!issues.length) { onText(text); return { text, checked: verified, replaced: false, retried }; }
    retried = true;
    msgs = [...msgs, { role: 'assistant', content: text }, { role: 'user', content: `(Message from the app’s checker, not the learner.) ${issues.join(' ')}` }];
  }
  const text = fallbackHint(ctx);
  onText(text);
  return { text, checked: 0, replaced: true, retried };
}

// ---------- settings helpers ----------
export async function listModels(s: TutorSettings): Promise<string[]> {
  if (s.provider === 'ollama') {
    const base = s.ollamaUrl.trim().replace(/\/+$/, '') || 'http://localhost:11434';
    let res: Response;
    try { res = await fetch(`${base}/api/tags`); } catch { throw netError(isHosted() ? 'This page on claude.ai can’t reach Ollama on your computer. Use the offline copy of the app.' : `Couldn’t reach Ollama at ${base}. Is it running, and does it allow this page? See “Ollama help”.`); }
    if (!res.ok) throw new TutorError('other', `Ollama answered with an error (${res.status}).`);
    const j = (await res.json()) as { models?: { name: string }[] };
    return (j.models ?? []).map((m) => m.name).sort();
  }
  if (s.provider === 'claude-api') {
    if (!s.claudeKey.trim()) throw new TutorError('setup', 'Paste an API key first.');
    let res: Response;
    try {
      res = await fetch('https://api.anthropic.com/v1/models?limit=100', { headers: { 'x-api-key': s.claudeKey.trim(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' } });
    } catch { throw netError(isHosted() ? 'This page can’t reach the Claude API directly. Use “Claude through claude.ai” here, or your key in the offline copy.' : 'Couldn’t reach the Claude API. Check the internet connection.'); }
    if (res.status === 401 || res.status === 403) throw new TutorError('auth', 'Claude didn’t accept that API key.');
    if (!res.ok) throw new TutorError('other', `The Claude API answered with an error (${res.status}).`);
    const j = (await res.json()) as { data?: { id: string }[] };
    return (j.data ?? []).map((m) => m.id);
  }
  if (s.provider === 'claude-app') return (await capability('sample')) ? ['quick', 'default'] : [];
  return [];
}

/** A short end-to-end test with a fixed sum, so a grown-up can see the tutor works and checks itself. */
export async function testTutor(s: TutorSettings, signal: AbortSignal): Promise<string> {
  const item: Item = {
    conceptId: 'mult', prompt: 'What is 7 × 8?',
    options: [{ label: '56', correct: true }, { label: '54', correct: false }, { label: '15', correct: false, misc: 'add-instead' }, { label: '78', correct: false }],
    steps: ['7 × 8 = 56'], nudge: 'Try 7 × 4 first, then double it.'
  };
  const r = await askTutor(s, { item, band: 'climber', revealed: false, tried: [], picked: null }, [{ role: 'user', content: 'I’m stuck. Can you give me a hint?' }], () => {}, signal);
  return r.replaced ? `Connected, but the reply didn’t pass the checks, so the app’s own hint was shown: “${r.text}”` : `Connected. Sample hint: “${r.text}”`;
}
