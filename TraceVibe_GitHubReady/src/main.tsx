import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Shield, Eye, BookOpen, Globe2, Sparkles, TerminalSquare, Download, Gauge } from 'lucide-react';
import { collectSignals, TraceReport } from './lib/fingerprint';
import './styles/app.css';

const lessons = [
  { stage: 'Stage 1', title: 'Read the Surface', text: 'Learn what your browser quietly reveals before you type a single word.' },
  { stage: 'Stage 2', title: 'Run the Lab', text: 'Collect local-only signals and turn them into an exposure report.' },
  { stage: 'Stage 3', title: 'Harden the Setup', text: 'Use practical controls to reduce noisy, unnecessary tracking surface.' },
];

function scoreClass(score: number) { return score >= 70 ? 'bad' : score >= 40 ? 'mid' : 'good'; }

function App() {
  const [report, setReport] = useState<TraceReport | null>(null);
  const [lang, setLang] = useState<'en' | 'fr'>('en');
  const copy = useMemo(() => ({
    en: { eyebrow: 'Browser privacy, taught like a lab', headline: 'See what your browser says before you say anything.', sub: 'TraceVibe is a dark interactive learning app that turns browser fingerprinting into visual lessons, local scans, and beginner-friendly security thinking.', cta: 'Run local scan', doc: 'Open learning path' },
    fr: { eyebrow: 'Confidentialité navigateur, version lab', headline: 'Vois ce que ton navigateur révèle avant même de parler.', sub: 'TraceVibe transforme le fingerprinting navigateur en leçons visuelles, scans locaux et réflexes sécurité accessibles.', cta: 'Lancer le scan local', doc: 'Voir le parcours' }
  }), []);

  const t = copy[lang];
  return <main>
    <nav className="nav"><div className="brand"><Eye size={22}/><span>TraceVibe</span></div><div className="navlinks"><a href="#labs">Labs</a><a href="#lessons">Learning</a><a href="#docs">Docs</a><button onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}><Globe2 size={15}/>{lang.toUpperCase()}</button></div></nav>
    <section className="hero">
      <div className="heroText"><p className="eyebrow"><Sparkles size={16}/>{t.eyebrow}</p><h1>{t.headline}</h1><p className="sub">{t.sub}</p><div className="actions"><button className="primary" onClick={() => setReport(collectSignals())}><Shield size={18}/>{t.cta}</button><a className="secondary" href="#lessons"><BookOpen size={18}/>{t.doc}</a></div></div>
      <div className="console"><div className="consoleTop"><span></span><span></span><span></span><b>trace://local-report</b></div><pre>{`signal.canvas_hash    ${report?.signals[0]?.value ?? 'pending'}\nsignal.webgl_gpu      ${report?.signals[1]?.value ?? 'pending'}\nsignal.timezone       ${report?.signals[2]?.value ?? 'pending'}\nmode                  local_only\nverdict               ${report?.verdict ?? 'run scan'}`}</pre></div>
    </section>
    <section id="labs" className="panel">
      <div><p className="eyebrow"><Gauge size={16}/>Interactive Lab</p><h2>Exposure Report</h2><p className="muted">Runs in the browser. No account. No upload. No fake “phone scan” claims.</p></div>
      {report ? <div className="report"><div className={`score ${scoreClass(report.score)}`}>{report.score}<small>/100</small></div><div><h3>{report.verdict}</h3><p className="muted">Generated {new Date(report.generatedAt).toLocaleString()}</p></div>{report.signals.map(s => <article className="signal" key={s.label}><b>{s.label}</b><code>{s.value}</code><p>{s.explanation}</p></article>)}</div> : <div className="empty"><TerminalSquare size={40}/><p>Run the scan to generate a local browser exposure card.</p></div>}
    </section>
    <section id="lessons" className="lessons">{lessons.map((l, i) => <article key={l.stage}><span>{l.stage}</span><h3>{l.title}</h3><p>{l.text}</p><div className="miniMap"><i style={{width: `${35 + i * 25}%`}}></i></div></article>)}</section>
    <section id="docs" className="docs"><h2>Built like a course, shipped like a product.</h2><p>Includes multilingual docs, learning stages, visual diagrams, schemas, tests, and a GitHub Actions workflow.</p><a className="primary link" href="https://github.com/" target="_blank" rel="noreferrer"><Download size={18}/>Prepare for GitHub</a></section>
  </main>;
}

createRoot(document.getElementById('root')!).render(<App />);
