import { useEffect, useRef, useState } from 'react';
import { useDevice } from '../engine/device';
import { update } from '../engine/store';
import { askTutor, PROVIDER_LABEL, TutorError, type Msg, type TutorContext } from '../engine/tutor';
import './tutor.css';

interface Bubble { role: 'user' | 'assistant'; text: string; checked?: number; replaced?: boolean; retried?: boolean }

export function TutorPanel({ ctx, onClose, chips: customChips }: { ctx: TutorContext; onClose: () => void; chips?: string[] }) {
  const dev = useDevice();
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [live, setLive] = useState('');
  const [error, setError] = useState<TutorError | null>(null);
  const ctl = useRef<AbortController | null>(null);
  const asked = useRef(false);
  const end = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => ctl.current?.abort(), []);
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [bubbles, live, pending]);
  useEffect(() => { inputRef.current?.focus({ preventScroll: true }); }, []);

  const chips = customChips ?? (ctx.revealed
    ? ['Explain it another way', 'Why are the other answers wrong?', 'Where would I use this?']
    : [ctx.tried.length ? 'Why was my answer wrong?' : 'I don’t know where to start', 'Give me a small hint', 'Explain the idea behind it']);

  async function send(text: string) {
    const q = text.trim();
    if (!q || pending) return;
    setError(null);
    setDraft('');
    const history: Msg[] = [...bubbles.map((b) => ({ role: b.role, content: b.text })), { role: 'user', content: q }];
    setBubbles((b) => [...b, { role: 'user', text: q }]);
    setPending(true);
    setLive('');
    update((d) => {
      d.tutorLog = [...(d.tutorLog ?? []), { t: Date.now(), c: ctx.item.conceptId, q: q.slice(0, 200), provider: dev.tutor.provider }];
      if (!asked.current) d.points += 2; // asking for help is a strategy
    });
    asked.current = true;
    const c = new AbortController();
    ctl.current = c;
    try {
      const r = await askTutor(dev.tutor, ctx, history, (t) => setLive(t), c.signal);
      setBubbles((b) => [...b, { role: 'assistant', text: r.text, checked: r.checked, replaced: r.replaced, retried: r.retried }]);
    } catch (e) {
      const err = e instanceof TutorError ? e : new TutorError('other', 'Something went wrong. Try again.');
      // Take the unanswered message back out of the conversation so it can be sent again.
      setBubbles((b) => b.slice(0, -1));
      setDraft(q);
      if (err.kind !== 'cancelled') setError(err);
    } finally {
      setPending(false);
      setLive('');
      ctl.current = null;
    }
  }

  return (
    <section className="tutor" aria-label="AI tutor">
      <div className="tutor-head">
        <strong>AI tutor</strong>
        <span className="pill">{PROVIDER_LABEL[dev.tutor.provider]}</span>
        <span className="grow" />
        <button type="button" className="btn ghost tutor-close" onClick={onClose}>Close</button>
      </div>
      <div className="tutor-log" aria-live="polite">
        {!bubbles.length && !pending && (
          <p className="small muted">{ctx.revealed ? 'Ask about the solution, or why the other answers don’t work.' : 'Ask for a nudge. The tutor helps you think it through; it won’t just tell you the answer.'}</p>
        )}
        {bubbles.map((b, i) => (
          <div key={i} className={`bubble ${b.role}`}>
            <p>{b.text}</p>
            {b.role === 'assistant' && (b.checked || b.replaced || b.retried) ? (
              <p className="tutor-note">
                {b.replaced ? 'The tutor’s reply didn’t pass the app’s checks, so this hint is from the app.' : b.checked ? `Sums checked by the app ✓` : 'Checked and corrected by the app.'}
              </p>
            ) : null}
          </div>
        ))}
        {pending && (
          <div className="bubble assistant">
            {live ? <p>{live}</p> : <p className="muted"><span className="dots" aria-hidden="true"><i /><i /><i /></span> {ctx.revealed ? 'Thinking…' : 'Thinking, then checking the reply…'}</p>}
          </div>
        )}
        {error && (
          <div className="feedback flag small" role="alert">
            {error.message}
            {(error.kind === 'setup' || error.kind === 'auth' || error.kind === 'model' || error.kind === 'network') && <> <a href="#me-tutor">Tutor settings</a></>}
          </div>
        )}
        <div ref={end} />
      </div>
      {!pending && (
        <div className="row tutor-chips">
          {chips.map((c) => <button key={c} type="button" className="chip small" onClick={() => send(c)}>{c}</button>)}
        </div>
      )}
      <form className="tutor-form" onSubmit={(e) => { e.preventDefault(); void send(draft); }}>
        <label className="sr" htmlFor="tutor-input">Message the tutor</label>
        <input ref={inputRef} id="tutor-input" type="text" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask about this question…" maxLength={400} autoComplete="off" />
        {pending
          ? <button type="button" className="btn" onClick={() => ctl.current?.abort()}>Stop</button>
          : <button type="submit" className="btn primary" disabled={!draft.trim()}>Send</button>}
      </form>
      <p className="small muted">The tutor sees this question and what you type, never your name. It can make mistakes; the app checks its sums and the hint ladder is always here.</p>
    </section>
  );
}
