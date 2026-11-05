import { useEffect, useRef, useState } from 'react';
import { CONCEPTS } from '../data/concepts';
import { updateDevice, useDevice } from '../engine/device';
import { getState, mergeIn, mergeStates, normalize, replaceState } from '../engine/store';
import { onSync, setSyncEnabled, syncAvailable, syncNow, syncStatus } from '../engine/sync';
import {
  activityCsv, canShareFiles, copyText, fileName, parseAny, profileJson, progressCode, progressCsv, qrSvg, reportMarkdown,
  saveFile, shareFile, summaryOf, type Parsed
} from '../engine/transfer';
import { isHosted } from '../engine/runtime';
import { isInstalled } from './UpdateToast';
import type { AppState } from '../engine/types';
import './tutor.css';

const ago = (t?: number) => {
  if (!t) return '';
  const d = Math.round((Date.now() - t) / 60000);
  if (d < 2) return 'just now';
  if (d < 60) return `${d} minutes ago`;
  if (d < 48 * 60) return `${Math.round(d / 60)} hours ago`;
  return `${Math.round(d / 1440)} days ago`;
};
const summaryLine = (s: AppState) => {
  const x = summaryOf(s);
  return `${x.solid} solid · ${x.cracked + x.flagged} to firm up · ${x.ready} ready · ${x.placed} of ${CONCEPTS.length} placed · ${x.points} points`;
};

/* eslint-disable @typescript-eslint/no-explicit-any */
declare const BarcodeDetector: any;

export function Transfer({ state }: { state: AppState }) {
  const dev = useDevice();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [code, setCode] = useState('');
  const [showQr, setShowQr] = useState(false);
  const [paste, setPaste] = useState('');
  const [parsed, setParsed] = useState<Parsed | null>(null);
  const [parseErr, setParseErr] = useState('');
  const [over, setOver] = useState(false);
  const [scanning, setScanning] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const share = canShareFiles();
  const canScan = typeof BarcodeDetector !== 'undefined';
  const hasProgress = Object.keys(state.concepts).length > 0;

  const say = (ok: boolean, text: string) => setMsg({ ok, text });
  const exported = () => updateDevice((d) => { d.lastExport = Date.now(); });

  async function downloadProfile() {
    const r = await saveFile(fileName(state, 'profile', 'json'), profileJson(state), 'application/json');
    if (r === 'saved') { exported(); say(true, 'Profile file saved. Open Bedrock on the other device, go to Me, and drop the file on “Bring progress here”.'); }
    else if (r === 'failed') say(false, 'The download didn’t start here. Use “Copy profile text” or the progress code instead.');
  }
  async function shareProfile() {
    if (await shareFile(fileName(state, 'profile', 'json'), profileJson(state), 'application/json')) { exported(); say(true, 'Profile file shared.'); }
  }
  async function makeCode(qr: boolean) {
    const c = await progressCode(state);
    setCode(c);
    setShowQr(qr);
    exported();
    if (qr) { setMsg(null); return; }
    const ok = await copyText(c);
    say(ok, ok ? 'Progress code copied. Paste it into “Bring progress here” on the other device.' : 'Select the code below and copy it.');
  }
  async function copyProfileText() {
    const ok = await copyText(profileJson(state));
    if (ok) exported();
    say(ok, ok ? 'The whole profile is copied as text. Paste it into “Bring progress here” on the other device.' : 'Copying isn’t allowed here. Use the profile file or the progress code.');
  }

  async function read(text: string) {
    setParseErr(''); setParsed(null); setMsg(null);
    try { setParsed(await parseAny(text)); } catch (e) { setParseErr((e as Error).message); }
  }
  async function readFile(f: File | undefined) {
    if (!f) return;
    if (f.size > 5_000_000) { setParseErr('That file is too big to be a Bedrock profile.'); return; }
    await read(await f.text());
  }
  async function scanImage(f: File | undefined) {
    if (!f || !canScan) return;
    try {
      const det = new BarcodeDetector({ formats: ['qr_code'] });
      const codes = await det.detect(await createImageBitmap(f));
      if (!codes.length) { setParseErr('No QR code found in that picture.'); return; }
      setPaste(codes[0].rawValue);
      await read(codes[0].rawValue);
    } catch { setParseErr('Couldn’t read a QR code from that picture.'); }
  }

  function apply(mode: 'merge' | 'replace') {
    if (!parsed) return;
    const before = JSON.stringify(getState());
    const fresh = !getState().profile;
    updateDevice((d) => { d.undo = { t: Date.now(), json: before }; });
    if (mode === 'merge') mergeIn(parsed.state); else replaceState(parsed.state);
    setParsed(null); setPaste('');
    say(true, mode === 'merge' ? 'Merged. Each concept now shows its most recent result from either device.' : 'Replaced. This device now has the imported progress.');
    if (fresh && getState().profile) location.hash = 'home';
  }
  function undo() {
    const u = dev.undo;
    if (!u) return;
    const s = normalize(JSON.parse(u.json));
    if (s) replaceState(s);
    updateDevice((d) => { d.undo = undefined; });
    say(true, 'Import undone. This device is back to how it was.');
  }

  const after = parsed ? mergeStates(getState(), parsed.state) : null;

  return (
    <>
      <div className="card stack" id="me-move">
        <h2>Take your progress with you</h2>
        <p className="small muted">Progress lives in this browser. Use any of these to carry it to a phone, tablet or another computer. {dev.lastExport ? `Last saved copy: ${ago(dev.lastExport)}.` : 'No copy saved yet.'}</p>
        {isInstalled() && <p className="note small">This home-screen app keeps its own progress, separate from the browser. To bring progress in from the browser or another device, use a profile file, code or QR code.</p>}
        <div className="grid2">
          <div className="note stack" style={{ gap: 8 }}>
            <strong>Profile file</strong>
            <span className="small muted">Everything, including history and reflections. Best for moving and backups.</span>
            <div className="row">
              <button type="button" className="btn primary" onClick={downloadProfile}>Download profile (.json)</button>
              {share && <button type="button" className="btn" onClick={shareProfile}>Share…</button>}
            </div>
          </div>
          <div className="note stack" style={{ gap: 8 }}>
            <strong>Progress code</strong>
            <span className="small muted">Short text or a QR code. Keeps your map, points and review dates.</span>
            <div className="row">
              <button type="button" className="btn" onClick={() => makeCode(false)}>Copy code</button>
              <button type="button" className="btn" onClick={() => makeCode(true)}>Show QR code</button>
            </div>
          </div>
        </div>
        {code && (
          <div className="stack">
            {showQr && (
              <>
                <div className="qr" role="img" aria-label="QR code of your progress code" dangerouslySetInnerHTML={{ __html: qrSvg(code) }} />
                <p className="small muted">On the other device, scan this with the camera, copy the text it shows (it starts BM1-), and paste it into “Bring progress here”.</p>
              </>
            )}
            <label className="field" htmlFor="me-code">Your progress code · {code.length} characters
              <textarea id="me-code" readOnly rows={3} className="codebox" value={code} onFocus={(e) => e.currentTarget.select()} />
            </label>
          </div>
        )}
        <div className="row"><button type="button" className="btn ghost" onClick={copyProfileText}>Copy profile text</button><span className="small muted">for email or notes, when downloads are blocked</span></div>
        {msg && <p role="status" className={`feedback small ${msg.ok ? 'good' : 'flag'}`}>{msg.text}</p>}
      </div>

      <div className="card stack" id="me-bring">
        <h2>Bring progress here</h2>
        <div className={`drop${over ? ' over' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); void readFile(e.dataTransfer.files?.[0]); }}>
          <p><strong>Drop a profile file here</strong></p>
          <div className="row" style={{ justifyContent: 'center', marginTop: 8 }}>
            <button type="button" className="btn" onClick={() => fileRef.current?.click()}>Choose file</button>
            {canScan && <label className="btn" htmlFor="me-qrimg">{scanning ? 'Reading…' : 'Read a QR photo'}</label>}
          </div>
          <input ref={fileRef} id="me-file" type="file" accept=".json,application/json,.txt,text/plain" className="sr" onChange={(e) => { void readFile(e.target.files?.[0]); e.target.value = ''; }} />
          {canScan && <input id="me-qrimg" type="file" accept="image/*" capture="environment" className="sr" onChange={async (e) => { setScanning(true); await scanImage(e.target.files?.[0]); setScanning(false); e.target.value = ''; }} />}
        </div>
        <label className="field" htmlFor="me-paste">Or paste a progress code or profile text
          <textarea id="me-paste" rows={3} className="codebox" value={paste} onChange={(e) => { setPaste(e.target.value); setParsed(null); setParseErr(''); }} placeholder="BM1-…" />
        </label>
        <div className="row"><button type="button" className="btn" disabled={!paste.trim()} onClick={() => read(paste)}>Read it</button></div>
        {parseErr && <p role="alert" className="feedback flag small">{parseErr}</p>}
        {parsed && after && (
          <div className="preview stack">
            <strong>Found: {parsed.state.profile?.name ? `${parsed.state.profile.name}’s progress` : 'progress'}{parsed.exportedAt ? `, saved ${new Date(parsed.exportedAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}` : ''}</strong>
            <p className="small">{summaryLine(parsed.state)}</p>
            {parsed.partial && <p className="small muted">A progress code carries the map, points and review dates. Activity history and reflections only travel in the profile file.</p>}
            {hasProgress ? (
              <>
                <p className="small muted">This device: {summaryLine(state)}<br />After merging: {summaryLine(after)}</p>
                <div className="row">
                  <button type="button" className="btn primary" onClick={() => apply('merge')}>Merge (keep the best of both)</button>
                  <button type="button" className="btn" onClick={() => apply('replace')}>Replace this device’s progress</button>
                  <button type="button" className="btn ghost" onClick={() => setParsed(null)}>Cancel</button>
                </div>
              </>
            ) : (
              <div className="row">
                <button type="button" className="btn primary" onClick={() => apply('replace')}>Use this progress</button>
                <button type="button" className="btn ghost" onClick={() => setParsed(null)}>Cancel</button>
              </div>
            )}
          </div>
        )}
        {dev.undo && Date.now() - dev.undo.t < 7 * 86400000 && !parsed && (
          <div className="row"><span className="small muted">Imported {ago(dev.undo.t)}.</span><button type="button" className="btn ghost" onClick={undo}>Undo the import</button></div>
        )}
      </div>

      <SyncCard />

      <div className="card stack" id="me-reports">
        <h2>Reports</h2>
        <p className="small muted">For grown-ups, teachers or a spreadsheet. These can’t be imported back.</p>
        <div className="row">
          <a className="btn" href="#report">Printable report</a>
          <button type="button" className="btn" onClick={() => saveFile(fileName(state, 'progress', 'csv'), progressCsv(state), 'text/csv')}>Progress table (.csv)</button>
          <button type="button" className="btn" onClick={() => saveFile(fileName(state, 'activity', 'csv'), activityCsv(state), 'text/csv')}>Activity log (.csv)</button>
          <button type="button" className="btn" onClick={() => saveFile(fileName(state, 'report', 'md'), reportMarkdown(state), 'text/markdown')}>Summary (.md)</button>
        </div>
      </div>
    </>
  );
}

function SyncCard() {
  const dev = useDevice();
  const [avail, setAvail] = useState<boolean | null>(isHosted() ? null : false);
  const [, tick] = useState(0);
  useEffect(() => onSync(() => tick((n) => n + 1)), []);
  useEffect(() => { if (isHosted()) void syncAvailable().then(setAvail); }, []);
  const { status, message } = syncStatus();
  return (
    <div className="card stack" id="me-sync">
      <h2>Keep devices in step</h2>
      {avail === false && <p className="small muted">{isHosted() ? 'Sync isn’t available for this account on this page. Use the profile file or code above.' : 'Sync works when Bedrock is opened on claude.ai. In this copy, use the profile file or code above.'}</p>}
      {avail === null && <p className="small muted">Checking whether sync is available…</p>}
      {avail && (
        <>
          <p className="small muted">Saves your progress to your claude.ai account, privately, so it’s the same wherever you open Bedrock on claude.ai. Changes from both devices are merged.</p>
          <div className="row">
            <button type="button" className={`btn ${dev.sync.enabled ? '' : 'primary'}`} onClick={() => setSyncEnabled(!dev.sync.enabled)}>{dev.sync.enabled ? 'Turn sync off' : 'Turn sync on'}</button>
            {dev.sync.enabled && <button type="button" className="btn ghost" disabled={status === 'syncing'} onClick={() => syncNow()}>{status === 'syncing' ? 'Syncing…' : 'Sync now'}</button>}
            {dev.sync.enabled && <span className="small muted" role="status">{status === 'error' ? message : dev.sync.lastSync ? `Synced ${ago(dev.sync.lastSync)}` : ''}</span>}
          </div>
        </>
      )}
    </div>
  );
}
