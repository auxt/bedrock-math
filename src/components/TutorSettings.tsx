import { useEffect, useRef, useState } from 'react';
import { hashPin, updateDevice, useDevice, type TutorProvider } from '../engine/device';
import { capability, isHosted } from '../engine/runtime';
import { offlineAppHtml, saveFile } from '../engine/transfer';
import { listModels, PROVIDER_LABEL, testTutor, TutorError } from '../engine/tutor';
import './tutor.css';

const OLLAMA_HELP = `1. Install Ollama from ollama.com and start it.
2. Download a model, for example:
     ollama pull qwen2.5:7b    (good on most laptops)
     ollama pull qwen2.5:3b    (smaller and faster, makes more mistakes)
3. Use Bedrock on the same computer, in one of two ways:

   A. From a local address (works with Ollama as it is).
      In the folder that holds bedrock-math-offline.html, run:
        python3 -m http.server 8080
      then open http://localhost:8080/bedrock-math-offline.html

   B. By double-clicking the file. Ollama blocks pages opened from a file
      until you allow them. Run this, then quit and restart Ollama:
        macOS:    launchctl setenv OLLAMA_ORIGINS "*"
        Windows:  setx OLLAMA_ORIGINS "*"
        Linux:    sudo systemctl edit ollama   and add the two lines
                    [Service]
                    Environment="OLLAMA_ORIGINS=*"
      "*" lets any web page open in your browser use your local models
      (not your files). Option A avoids that.`;

export function TutorSettings() {
  const dev = useDevice();
  const t = dev.tutor;
  const hosted = isHosted();
  const [unlocked, setUnlocked] = useState(!t.pinHash);
  const [pin, setPin] = useState('');
  const [pinMsg, setPinMsg] = useState('');
  const [models, setModels] = useState<string[]>([]);
  const [busy, setBusy] = useState<'' | 'models' | 'test'>('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [hasSample, setHasSample] = useState(false);
  const ctl = useRef<AbortController | null>(null);

  useEffect(() => { void capability('sample').then((s) => setHasSample(!!s)); }, []);
  useEffect(() => () => ctl.current?.abort(), []);
  useEffect(() => { setModels([]); setMsg(null); }, [t.provider]);

  const set = (fn: (x: typeof t) => void) => updateDevice((d) => fn(d.tutor));

  const providers: { id: TutorProvider; note: string; show: boolean }[] = [
    { id: 'off', note: 'Hint ladder only. Nothing leaves this device.', show: true },
    { id: 'claude-app', note: 'Uses the Claude account of whoever opens this page on claude.ai. No key needed.', show: hosted },
    { id: 'claude-api', note: hosted ? 'Your own key from console.anthropic.com. Usually works only in the offline copy of the app.' : 'Your own key from console.anthropic.com. Stored only on this device.', show: true },
    { id: 'ollama', note: hosted ? 'A model running on your own computer. Works in the offline copy of the app.' : 'A model running on this computer. Free, private, works without internet.', show: true }
  ];

  async function loadModels() {
    setBusy('models'); setMsg(null);
    try {
      const m = await listModels(t);
      setModels(m);
      if (t.provider === 'ollama' && m.length && !m.includes(t.ollamaModel)) set((x) => { x.ollamaModel = m[0]; });
      setMsg(m.length ? { ok: true, text: `Connected: ${m.length} model${m.length === 1 ? '' : 's'} found.` } : { ok: false, text: t.provider === 'ollama' ? 'Ollama is running but has no models yet. Run: ollama pull qwen2.5:7b' : 'Connected, but no models were listed.' });
    } catch (e) {
      setMsg({ ok: false, text: e instanceof TutorError ? e.message : 'Couldn’t connect.' });
    } finally { setBusy(''); }
  }

  async function runTest() {
    setBusy('test'); setMsg(null);
    ctl.current = new AbortController();
    try { setMsg({ ok: true, text: await testTutor(t, ctl.current.signal) }); } catch (e) {
      setMsg({ ok: false, text: e instanceof TutorError ? e.message : 'The test didn’t work.' });
    } finally { setBusy(''); }
  }

  async function downloadOffline() {
    const html = offlineAppHtml();
    if (!html) { setMsg({ ok: false, text: 'This copy of the app can’t rebuild itself. Ask for the offline file.' }); return; }
    const r = await saveFile('bedrock-math-offline.html', html, 'text/html');
    setMsg(r === 'saved' ? { ok: true, text: 'Saved bedrock-math-offline.html. Open it in a browser on the computer that runs Ollama, then bring your progress across with your profile file.' } : r === 'declined' ? null : { ok: false, text: 'The download didn’t start.' });
  }

  if (!unlocked) {
    return (
      <div className="card stack" id="me-tutor">
        <h2>AI tutor</h2>
        <p className="small muted">Tutor settings are locked by a grown-up. Currently: <strong>{PROVIDER_LABEL[t.provider]}</strong>.</p>
        <form className="row" onSubmit={async (e) => { e.preventDefault(); if ((await hashPin(pin)) === t.pinHash) { setUnlocked(true); setPinMsg(''); } else setPinMsg('That PIN isn’t right.'); setPin(''); }}>
          <label className="field" htmlFor="tutor-pin">PIN<input id="tutor-pin" type="password" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value)} autoComplete="off" /></label>
          <button type="submit" className="btn" style={{ alignSelf: 'flex-end' }}>Unlock</button>
        </form>
        {pinMsg && <p role="status" className="small">{pinMsg}</p>}
      </div>
    );
  }

  return (
    <div className="card stack" id="me-tutor">
      <div className="row" style={{ alignItems: 'baseline' }}><h2>AI tutor</h2><span className="small muted">For a grown-up to set up</span></div>
      <p className="small muted">The tutor gives hints on practice questions and explains answers after checks. It never gives the answer away while you’re still working: the app checks every reply first, and recomputes its sums. It sees the question and what is typed, never a name.</p>
      <div className="stack" style={{ gap: 8 }}>
        <strong id="tutor-provider">Who answers</strong>
        <div className="stack" role="radiogroup" aria-labelledby="tutor-provider" style={{ gap: 8 }}>
          {providers.filter((p) => p.show).map((p) => (
            <label key={p.id} className="note row" style={{ gap: 10, alignItems: 'flex-start', cursor: 'pointer', flexWrap: 'nowrap' }}>
              <input type="radio" name="tutor-provider" checked={t.provider === p.id} onChange={() => set((x) => { x.provider = p.id; })} style={{ marginTop: 4, width: 20, height: 20, flexShrink: 0 }} />
              <span><strong>{PROVIDER_LABEL[p.id]}</strong><br /><span className="small muted">{p.note}</span></span>
            </label>
          ))}
        </div>
      </div>

      {t.provider === 'claude-app' && !hasSample && <p className="feedback crack small">Claude isn’t available in this view yet. It appears once claude.ai has loaded the page; if it doesn’t, pick another option.</p>}

      {t.provider === 'claude-api' && (
        <div className="stack">
          <label className="field" htmlFor="tutor-key">API key
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <input id="tutor-key" type={showKey ? 'text' : 'password'} value={t.claudeKey} onChange={(e) => set((x) => { x.claudeKey = e.target.value; })} placeholder="sk-ant-…" autoComplete="off" spellCheck={false} style={{ flex: 1, minWidth: 0 }} />
              <button type="button" className="btn" onClick={() => setShowKey((v) => !v)}>{showKey ? 'Hide' : 'Show'}</button>
            </div>
          </label>
          <p className="small muted">Kept only in this browser. It is never put in profile files, codes or sync.</p>
          <label className="field" htmlFor="tutor-model">Model
            <input id="tutor-model" type="text" list="tutor-models" value={t.claudeModel} onChange={(e) => set((x) => { x.claudeModel = e.target.value; })} spellCheck={false} />
            <datalist id="tutor-models">{models.map((m) => <option key={m} value={m} />)}</datalist>
          </label>
          <div className="row"><button type="button" className="btn" disabled={!!busy || !t.claudeKey.trim()} onClick={loadModels}>{busy === 'models' ? 'Checking…' : 'Check key and list models'}</button></div>
        </div>
      )}

      {t.provider === 'ollama' && (
        <div className="stack">
          <label className="field" htmlFor="tutor-url">Ollama address
            <input id="tutor-url" type="url" value={t.ollamaUrl} onChange={(e) => set((x) => { x.ollamaUrl = e.target.value; })} spellCheck={false} />
          </label>
          <div className="row" style={{ alignItems: 'flex-end' }}>
            <label className="field grow" htmlFor="tutor-omodel">Model
              {models.length
                ? <select id="tutor-omodel" value={t.ollamaModel} onChange={(e) => set((x) => { x.ollamaModel = e.target.value; })}>{models.map((m) => <option key={m} value={m}>{m}</option>)}</select>
                : <input id="tutor-omodel" type="text" value={t.ollamaModel} onChange={(e) => set((x) => { x.ollamaModel = e.target.value; })} placeholder="qwen2.5:7b" spellCheck={false} />}
            </label>
            <button type="button" className="btn" disabled={!!busy} onClick={loadModels}>{busy === 'models' ? 'Connecting…' : 'Connect and list models'}</button>
          </div>
          <details className="help"><summary>Ollama help</summary><pre>{OLLAMA_HELP}</pre></details>
          <p className="small muted">Small local models make more mistakes than Claude. The app still blocks give-aways and checks sums, but choose the biggest model the computer runs comfortably.</p>
        </div>
      )}

      {t.provider !== 'off' && (
        <>
          <div className="stack" style={{ gap: 8 }}>
            <strong id="tutor-depth">Replies</strong>
            <div className="row" role="group" aria-labelledby="tutor-depth">
              <button type="button" className="chip" aria-pressed={t.depth === 'fast'} onClick={() => set((x) => { x.depth = 'fast'; })}>Fast</button>
              <button type="button" className="chip" aria-pressed={t.depth === 'thorough'} onClick={() => set((x) => { x.depth = 'thorough'; })}>Thorough (slower)</button>
            </div>
          </div>
          <div className="row"><button type="button" className="btn primary" disabled={!!busy} onClick={runTest}>{busy === 'test' ? 'Testing…' : 'Test the tutor'}</button>
            {busy === 'test' && <button type="button" className="btn ghost" onClick={() => ctl.current?.abort()}>Stop</button>}</div>
        </>
      )}

      {msg && <p role="status" className={`feedback small ${msg.ok ? 'good' : 'flag'}`}>{msg.text}</p>}

      {hosted && (t.provider === 'ollama' || t.provider === 'claude-api') && (
        <div className="note stack" style={{ gap: 8 }}>
          <p className="small">The offline copy is the whole app in one file. Open it on the computer that runs Ollama, or anywhere with your API key.</p>
          <div className="row"><button type="button" className="btn" onClick={downloadOffline}>Download the offline app</button></div>
        </div>
      )}

      <div className="stack" style={{ gap: 8 }}>
        <strong>Grown-up PIN</strong>
        {t.pinHash
          ? <div className="row"><span className="small muted">These settings are locked with a PIN.</span><button type="button" className="btn ghost" onClick={() => set((x) => { x.pinHash = undefined; })}>Remove PIN</button><button type="button" className="btn ghost" onClick={() => setUnlocked(false)}>Lock now</button></div>
          : (
            <form className="row" style={{ alignItems: 'flex-end' }} onSubmit={async (e) => { e.preventDefault(); if (newPin.length < 4) return; const h = await hashPin(newPin); set((x) => { x.pinHash = h; }); setNewPin(''); setUnlocked(false); }}>
              <label className="field" htmlFor="tutor-newpin">Lock these settings (4+ digits)<input id="tutor-newpin" type="password" inputMode="numeric" value={newPin} onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 8))} autoComplete="off" /></label>
              <button type="submit" className="btn" disabled={newPin.length < 4}>Set PIN</button>
            </form>
          )}
      </div>
    </div>
  );
}
