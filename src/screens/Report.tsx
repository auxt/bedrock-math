import { useState } from 'react';
import { BY_ID, CONCEPTS, MISCONCEPTIONS, STRAND_LABEL } from '../data/concepts';
import { TerrainMap, Legend } from '../components/TerrainMap';
import { BackIcon } from '../components/Icons';
import { statusOf } from '../engine/graph';
import { classLessons, fileName, pyLessons, saveFile, summaryOf } from '../engine/transfer';
import type { AppState } from '../engine/types';

export function Report({ state }: { state: AppState }) {
  const [msg, setMsg] = useState('');
  const name = state.profile?.name || 'Learner';
  const sum = summaryOf(state);
  const by = (st: string) => CONCEPTS.filter((c) => state.concepts[c.id] && statusOf(state, c.id) === st);
  const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const tutor = state.tutorLog ?? [];

  async function downloadPage() {
    const root = document.getElementById('report-root');
    if (!root) return;
    const css = [...document.querySelectorAll('style')].map((s) => s.textContent ?? '').join('\n');
    const html = `<!doctype html><html lang="en-GB" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${name}: Bedrock Math report</title><style>${css}\n.no-print{display:none!important}body{padding:24px}</style></head><body>${root.outerHTML}</body></html>`;
    const r = await saveFile(fileName(state, 'report', 'html'), html, 'text/html');
    setMsg(r === 'saved' ? 'Report saved as a web page.' : r === 'failed' ? 'The download didn’t start here; use Print instead.' : '');
  }

  const List = ({ title, ids, cls, extra }: { title: string; ids: typeof CONCEPTS; cls?: string; extra?: (id: string) => string }) => ids.length ? (
    <div className={`card stack ${cls ?? ''}`} style={{ gap: 6 }}>
      <h3>{title} · {ids.length}</h3>
      <ul style={{ margin: 0, paddingLeft: 20 }}>{ids.map((c) => <li key={c.id}>{c.name} <span className="small muted">Tier {c.tier}, {STRAND_LABEL[c.strand]}</span>{extra ? <span className="small">: {extra(c.id)}</span> : null}</li>)}</ul>
    </div>
  ) : null;

  return (
    <div className="container report" style={{ maxWidth: 900 }}>
      <div className="row no-print">
        <a className="back" href="#me-reports"><BackIcon /> Back</a>
        <span className="grow" />
        <button type="button" className="btn primary" onClick={() => window.print()}>Print or save as PDF</button>
        <button type="button" className="btn" onClick={downloadPage}>Download as web page</button>
      </div>
      {msg && <p role="status" className="small no-print">{msg}</p>}
      <div id="report-root" className="stack" style={{ gap: 16 }}>
        <div>
          <div className="eyebrow">Bedrock Math · progress report</div>
          <h1 style={{ marginTop: 4 }}>{name}’s terrain: maths and computing</h1>
          <p className="small muted">{date}</p>
        </div>
        <div className="row" style={{ alignItems: 'stretch' }}>
          {[[sum.solid, 'solid'], [sum.cracked + sum.flagged, 'to firm up'], [sum.ready, 'ready to learn'], [Math.round(state.week.minutes), `of ${state.week.goal} min this week`], [state.points, 'Brain points'], ...(pyLessons(state) ? [[pyLessons(state), 'Python lessons done']] : []), ...(classLessons(state) ? [[classLessons(state), 'class lessons done']] : [])].map(([n, l]) => (
            <div key={String(l)} className="card grow" style={{ flexBasis: 140 }}><div className="num" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{n}</div><div className="small muted">{l}</div></div>
          ))}
        </div>
        <div className="card stack"><div className="mapwrap"><TerrainMap state={state} selected={null} onSelect={() => {}} /></div><Legend /></div>
        <List title="Being fixed" cls="flag" ids={by('flagged')} extra={(id) => state.concepts[id].misconceptions.map((m) => MISCONCEPTIONS[m]?.parent).filter(Boolean).join('; ')} />
        <List title="Cracked: right but not sure yet" ids={by('cracked')} />
        <List title="Solid" ids={by('solid')} />
        <List title="Ready to learn next" ids={by('ready')} />
        {state.reflections.length > 0 && (
          <div className="card stack" style={{ gap: 6 }}>
            <h3>In their own words</h3>
            {state.reflections.slice(-5).map((r) => <p key={r.t} className="small"><strong>{BY_ID[r.conceptId]?.name}:</strong> “{r.text}”</p>)}
          </div>
        )}
        <div className="card stack" style={{ gap: 6 }}>
          <h3>AI tutor</h3>
          {tutor.length
            ? <>
                <p className="small">{tutor.length} question{tutor.length === 1 ? '' : 's'} asked recently. The latest:</p>
                <ul style={{ margin: 0, paddingLeft: 20 }}>{tutor.slice(-5).reverse().map((x) => <li key={x.t} className="small">{BY_ID[x.c]?.name}: “{x.q}”</li>)}</ul>
              </>
            : <p className="small muted">The tutor hasn’t been used.</p>}
        </div>
        <p className="small muted">Made by Bedrock Math, a prototype. Learning data stays on the learner’s device unless they choose to move it.</p>
      </div>
    </div>
  );
}
