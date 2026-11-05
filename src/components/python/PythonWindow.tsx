import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { APP_PYTHON_URL, normOutput, onPyStatus, pyStatus, runPython, stopPython, warmPython, type PyError, type PyStatus, type RunResult } from '../../engine/python';
import { isHosted } from '../../engine/runtime';
import { PyChart } from './PyChart';
import './python.css';

export function usePyStatus(): PyStatus {
  const [s, set] = useState(pyStatus());
  useEffect(() => onPyStatus(set), []);
  return s;
}

/** Inline code in Python text: `x = 1` becomes code; **bold** stays bold. */
export function CodeText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return <>{parts.map((p, i) => p.startsWith('`') && p.length > 1 ? <code key={i} className="py-inline">{p.slice(1, -1)}</code> : p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>)}</>;
}

const TIPS: Record<string, string> = {
  SyntaxError: 'Python could not read this line. Check brackets, quote marks and colons, and that nothing is missing.',
  IndentationError: 'The spaces at the start of a line don’t line up. Lines in the same block need the same indent (4 spaces per level).',
  TabError: 'Tabs and spaces are mixed. Use 4 spaces for each level.',
  NameError: 'Python doesn’t know this name. Check the spelling (capitals count) and that it is defined before this line.',
  TypeError: 'Two kinds of value that don’t mix, such as text and a number. int(), float() and str() convert between them.',
  ValueError: 'The kind of value is right but the value itself isn’t allowed here.',
  ZeroDivisionError: 'Something was divided by zero.',
  IndexError: 'A list position that doesn’t exist. Positions start at 0, so the last one is len(list) − 1.',
  KeyError: 'That key isn’t in the dictionary.',
  AttributeError: 'That value doesn’t have this method or property. Check the spelling.',
  ModuleNotFoundError: 'That module isn’t available here. You can use the standard library (math, random, statistics…), numpy and bedrock.',
  ImportError: 'That name can’t be imported. Check the spelling.',
  EOFError: 'input() ran out of lines: add one line in the Input box for each input().',
  RecursionError: 'A function kept calling itself without stopping.',
  OverflowError: 'A number got too big for a float.',
  Timeout: '',
  Stopped: '',
  Unavailable: ''
};

function firstDiff(got: string, want: string): string {
  const a = normOutput(got).split('\n'), b = normOutput(want).split('\n');
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i] !== b[i]) {
      if (a[i] === undefined) return `Your program stopped printing too early: line ${i + 1} should be “${b[i]}”.`;
      if (b[i] === undefined) return `Your program printed more lines than expected, starting with “${a[i]}” on line ${i + 1}.`;
      return `Line ${i + 1} should be “${b[i]}” but your program printed “${a[i]}”.`;
    }
  }
  return '';
}

function ErrorBox({ e }: { e: PyError }) {
  const last = e.message.split('\n').filter(Boolean).pop() ?? e.message;
  const tip = TIPS[e.type] ?? '';
  const quiet = e.type === 'Stopped' || e.type === 'Timeout' || e.type === 'Unavailable';
  return (
    <div className={`py-error${quiet ? ' quiet' : ''}`} role="alert">
      <p><strong>{e.line ? `Line ${e.line}: ` : ''}</strong>{quiet ? e.message : last}</p>
      {tip && <p className="small">{tip}</p>}
      {e.type === 'Unavailable' && !location.href.startsWith(APP_PYTHON_URL.split('#')[0]) && <p className="small">Open the <a href={APP_PYTHON_URL} target="_blank" rel="noopener">Bedrock web app</a> to run Python: it works offline once installed.</p>}
      {!quiet && e.trace && e.trace.trim() !== last.trim() && <details><summary className="small">Full error message</summary><pre>{e.trace}</pre></details>}
    </div>
  );
}

// ---------- the editor: a textarea with line numbers and Python-friendly keys ----------
function insertText(ta: HTMLTextAreaElement, text: string, from: number, to: number, set: (v: string) => void) {
  ta.focus();
  ta.setSelectionRange(from, to);
  let ok = false;
  try { ok = text ? document.execCommand('insertText', false, text) : document.execCommand('delete', false); } catch { ok = false; }
  if (!ok) { ta.setRangeText(text, from, to, 'end'); set(ta.value); }
}

export function CodeEditor({ value, onChange, onRun, label, errorLine, maxRows = 26 }: { value: string; onChange: (v: string) => void; onRun?: () => void; label: string; errorLine?: number | null; maxRows?: number }) {
  const ta = useRef<HTMLTextAreaElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const esc = useRef(false);
  const lines = value.split('\n').length;
  const rows = Math.min(maxRows, Math.max(3, lines));

  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    const el = e.currentTarget;
    const { selectionStart: s, selectionEnd: en, value: v } = el;
    const lineStart = v.lastIndexOf('\n', s - 1) + 1;
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); onRun?.(); return; }
    if (e.key === 'Escape') { esc.current = true; return; }
    if (e.key === 'Tab') {
      if (esc.current) { esc.current = false; return; } // Esc then Tab leaves the editor
      e.preventDefault();
      if (s === en && !e.shiftKey) { insertText(el, ' '.repeat(4 - ((s - lineStart) % 4)), s, en, onChange); return; }
      const endLine = v.indexOf('\n', Math.max(s, en - 1));
      const blockEnd = endLine === -1 ? v.length : endLine;
      const block = v.slice(lineStart, blockEnd);
      const next = block.split('\n').map((l) => e.shiftKey ? l.replace(/^ {1,4}/, '') : '    ' + l).join('\n');
      insertText(el, next, lineStart, blockEnd, onChange);
      el.setSelectionRange(lineStart, lineStart + next.length);
      return;
    }
    esc.current = false;
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey && s === en) {
      e.preventDefault();
      const line = v.slice(lineStart, s);
      const indent = line.match(/^ */)![0];
      const opens = /:\s*$/.test(line.replace(/#.*$/, ''));
      const closes = /^\s*(return|pass|break|continue|raise)\b/.test(line);
      const extra = opens ? '    ' : '';
      const ind = closes && !opens ? indent.slice(0, Math.max(0, indent.length - 4)) : indent;
      insertText(el, '\n' + ind + extra, s, en, onChange);
      return;
    }
    if (e.key === 'Backspace' && s === en && s > lineStart) {
      const before = v.slice(lineStart, s);
      if (/^ +$/.test(before)) { e.preventDefault(); insertText(el, '', s - (before.length % 4 || 4), s, onChange); }
    }
  }

  return (
    <div className="py-editor">
      <div className="py-gutter" ref={gutter} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => <div key={i} className={errorLine === i + 1 ? 'bad' : undefined}>{i + 1}</div>)}
      </div>
      <textarea ref={ta} className="py-code" value={value} rows={rows} wrap="off" spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off"
        aria-label={label} aria-describedby="py-keys-help" data-gramm="false"
        onChange={(e) => onChange(e.target.value)} onKeyDown={onKey} onFocus={() => warmPython()}
        onScroll={(e) => { if (gutter.current) gutter.current.scrollTop = e.currentTarget.scrollTop; }} />
    </div>
  );
}

// ---------- the window ----------
export interface PythonWindowProps {
  code: string;
  stdin?: string;
  expected?: string;
  mode?: 'run' | 'exercise';
  title?: string;   // shown in the window's top bar
  label?: string;   // names the window for screen readers when there is no title (e.g. a heading sits just above)
  onPass?: () => void;
  passed?: boolean;
}

export function PythonWindow({ code, stdin, expected, mode = 'run', title, label, onPass, passed }: PythonWindowProps) {
  const [text, setText] = useState(code);
  const [input, setInput] = useState(stdin ?? '');
  const [res, setRes] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [showWant, setShowWant] = useState(false);
  const [verdict, setVerdict] = useState<{ ok: boolean; msg: string } | null>(null);
  const status = usePyStatus();
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);
  useEffect(() => { setText(code); setRes(null); setVerdict(null); }, [code]);
  const usesInput = stdin !== undefined || /\binput\s*\(/.test(text);

  async function run(check = false) {
    if (busy) return;
    setBusy(true);
    setVerdict(null);
    setRes({ stdout: '', stderr: '', error: null, charts: [], ms: 0 });
    const r = await runPython(text, { stdin: usesInput ? (input.endsWith('\n') || !input ? input : input + '\n') : '', onUpdate: (x) => { if (mounted.current) setRes(x); } });
    if (!mounted.current) return;
    setRes(r);
    setBusy(false);
    if (expected !== undefined && !r.error) {
      const ok = normOutput(r.stdout) === normOutput(expected);
      if (check) {
        setVerdict(ok ? { ok, msg: 'That’s right: your program prints exactly what was asked.' } : { ok, msg: firstDiff(r.stdout, expected) || 'Not quite yet.' });
        if (ok) onPass?.();
      } else if (ok) setVerdict({ ok, msg: mode === 'exercise' ? 'Your output matches. Press Check to count it.' : 'Output matches the expected output.' });
    } else if (check && r.error) setVerdict({ ok: false, msg: 'Fix the error first, then check again.' });
  }

  const starting = busy && status.phase === 'starting';
  const changed = text !== code || !!res;
  return (
    <section className={`pywin${mode === 'exercise' ? ' exercise' : ''}`} aria-label={title || label ? `Python: ${title || label}` : 'Python window'}>
      <div className="py-bar">
        <span className="py-tag">Python</span>
        {title && <span className="py-title">{title}</span>}
        <span className="grow" />
        {passed && <span className="pill solid">Done</span>}
      </div>
      <CodeEditor value={text} onChange={setText} onRun={() => void run(false)} label={title || label ? `Code: ${title || label}` : 'Python code'} errorLine={res?.error?.line ?? null} />
      {usesInput && (
        <label className="py-input-label small">Input (one line for each <code className="py-inline">input()</code>)
          <textarea className="py-input" rows={Math.min(5, Math.max(2, input.split('\n').length))} value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" />
        </label>
      )}
      <div className="py-tools">
        {busy
          ? <button type="button" className="btn py-stop" onClick={() => stopPython()}>Stop</button>
          : <button type="button" className={`btn ${mode === 'exercise' ? '' : 'primary'} py-run`} onClick={() => void run(false)} title="Ctrl/Cmd + Enter">Run</button>}
        {mode === 'exercise' && expected !== undefined && !busy && <button type="button" className="btn primary py-check" onClick={() => void run(true)}>Check my answer</button>}
        <button type="button" className="btn ghost py-reset" disabled={busy || !changed} onClick={() => { setText(code); setInput(stdin ?? ''); setRes(null); setVerdict(null); }}>Reset</button>
        {expected !== undefined && <button type="button" className="btn ghost py-want" aria-expanded={showWant} onClick={() => setShowWant((x) => !x)}>{showWant ? 'Hide expected output' : 'What it should print'}</button>}
        <span className="small muted py-status" aria-live="polite">
          {starting ? status.detail : busy ? (status.detail || 'Running…') : res && !res.error ? `Ran in ${res.ms < 1000 ? `${Math.max(1, Math.round(res.ms))} ms` : `${(res.ms / 1000).toFixed(1)} s`}` : ''}
        </span>
      </div>
      {status.phase === 'idle' && !res && !pyStatus().source && <p className="small muted py-note">The first Run starts Python{isHosted() ? '' : ' (it downloads once, about 16 MB, and then works offline)'}.</p>}
      {showWant && expected !== undefined && <div className="py-want-box"><div className="eyebrow">Expected output</div><pre>{expected || '(prints nothing: it draws a chart)'}</pre></div>}
      {res && (res.stdout || res.stderr || res.error || res.charts.length > 0) && (
        <div className="py-result">
          {res.stdout && <pre className="py-out" aria-label="Output">{res.stdout}</pre>}
          {res.truncated && <p className="small muted">Output cut short after 2000 lines.</p>}
          {res.stderr && <pre className="py-stderr" aria-label="Warnings">{res.stderr}</pre>}
          {res.error && <ErrorBox e={res.error} />}
          {res.charts.map((c, i) => <PyChart key={i} spec={c} index={i} />)}
        </div>
      )}
      {res && !busy && !res.error && !res.stdout && !res.charts.length && <p className="small muted">The program finished without printing anything.</p>}
      {verdict && (mode === 'exercise' || !verdict.ok
        ? <p className={`feedback ${verdict.ok ? 'good' : 'crack'} py-verdict`}>{verdict.msg}</p>
        : <p className="small py-match"><span aria-hidden="true">✓</span> {verdict.msg}</p>)}
    </section>
  );
}

/** Shown once per page: how the editor keys work. */
export function EditorKeysHelp() {
  return <p id="py-keys-help" className="sr">In the code editor, Tab indents and Shift+Tab un-indents. Press Escape then Tab to move out of the editor. Ctrl or Command with Enter runs the code.</p>;
}
