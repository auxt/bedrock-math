import { useEffect, useState } from 'react';
import { BY_ID } from './data/concepts';
import { ClassIcon, CodeIcon, LearnIcon, MapIcon, MeIcon, ParentIcon, ReviewIcon } from './components/Icons';
import { Explain, Topics, type ExplainTab } from './screens/Topics';
import { PythonHome, PythonLesson } from './screens/PythonCourse';
import { ClassCoursePage, ClassesHome, ClassLessonPage } from './screens/Classes';
import { update, useAppState } from './engine/store';
import { Home } from './screens/Home';
import { Lesson } from './screens/Lesson';
import { Me } from './screens/Me';
import { Onboarding } from './screens/Onboarding';
import { Parent } from './screens/Parent';
import { Placement } from './screens/Placement';
import { Report } from './screens/Report';
import { Review } from './screens/Review';
import { startSync } from './engine/sync';
import { UpdateToast } from './components/UpdateToast';

function useHash(): string {
  const [h, setH] = useState(() => location.hash.replace(/^#/, ''));
  useEffect(() => {
    const on = () => { setH(location.hash.replace(/^#/, '')); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return h;
}

// Count active minutes on learning screens (only while the tab is visible and the learner is interacting).
function useMinutes(active: boolean) {
  useEffect(() => {
    if (!active) return;
    let last = Date.now();
    const touch = () => { last = Date.now(); };
    window.addEventListener('pointerdown', touch);
    window.addEventListener('keydown', touch);
    const t = window.setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - last < 90000) update((d) => { d.week.minutes += 0.25; });
    }, 15000);
    return () => { window.clearInterval(t); window.removeEventListener('pointerdown', touch); window.removeEventListener('keydown', touch); };
  }, [active]);
}

export function App() {
  const state = useAppState();
  const hash = useHash();
  let route = hash || 'home';
  // Without a profile only onboarding and "bring progress here" (Me) are reachable.
  if (!state.profile && !route.startsWith('me')) route = 'start';
  const learnId = route.startsWith('learn-') ? route.slice(6) : null;
  // #explain-<id>, #explain-<id>/lectures, #explain-<id>/lectures/2, #explain-<id>/real-life, #explain-<id>/python
  const [explainId, tabRaw, explainSub] = route.startsWith('explain-') ? route.slice(8).split('/') : [''];
  const explainTab: ExplainTab = (['lectures', 'real-life', 'python'] as const).find((t) => t === tabRaw) ?? 'overview';
  const active = route.startsWith('placement') || route === 'review' || !!learnId || route.startsWith('python') || route.startsWith('explain-') || route.startsWith('class');
  useMinutes(active);

  useEffect(() => {
    document.documentElement.dataset.band = state.profile?.band ?? 'climber';
  }, [state.profile?.band]);

  useEffect(() => { void startSync(); }, []);

  // In the installed web app, ask the browser to keep progress even when storage runs low.
  useEffect(() => {
    if (document.querySelector('link[rel="manifest"]')) void navigator.storage?.persist?.().catch(() => false);
  }, []);

  let screen: JSX.Element;
  if (route === 'start') screen = <Onboarding />;
  else if (route === 'placement') screen = <Placement state={state} />;
  else if (route === 'placement-new') screen = <Placement key="new" state={state} onlyNew />;
  else if (route === 'review') screen = <Review state={state} />;
  else if (route === 'parent') screen = <Parent state={state} />;
  else if (route === 'me' || route.startsWith('me-')) screen = <Me state={state} section={route.slice(3) || undefined} />;
  else if (route === 'report') screen = <Report state={state} />;
  else if (route === 'topics') screen = <Topics state={state} />;
  else if (route.startsWith('explain-') && BY_ID[explainId]) screen = <Explain key={explainId + '/' + explainTab} state={state} id={explainId} tab={explainTab} sub={explainSub} />;
  else if (route === 'classes') screen = <ClassesHome state={state} />;
  else if (route.startsWith('classes/')) screen = <ClassCoursePage key={route} state={state} courseId={route.slice(8)} />;
  else if (route.startsWith('class/')) screen = <ClassLessonPage key={route} state={state} lessonId={route.slice(6)} />;
  else if (route === 'python') screen = <PythonHome state={state} />;
  else if (route.startsWith('python/')) screen = <PythonLesson key={route} state={state} lessonId={route.slice(7)} />;
  else if (learnId && BY_ID[learnId]) screen = <Lesson key={learnId} state={state} id={learnId} />;
  else screen = <Home state={state} />;

  const nav = [
    { href: '#home', label: 'Map', icon: <MapIcon />, on: route === 'home' || !!learnId || route.startsWith('placement') },
    { href: '#topics', label: 'Learn', icon: <LearnIcon />, on: route === 'topics' || route.startsWith('explain-') },
    { href: '#classes', label: 'Classes', icon: <ClassIcon />, on: route.startsWith('class') },
    { href: '#python', label: 'Python', icon: <CodeIcon />, on: route === 'python' || route.startsWith('python/') },
    { href: '#review', label: 'Checkup', icon: <ReviewIcon />, on: route === 'review' },
    { href: '#parent', label: 'Parents', icon: <ParentIcon />, on: route === 'parent' },
    { href: '#me', label: 'Me', icon: <MeIcon />, on: route.startsWith('me') || route === 'report' }
  ];

  return (
    <div className="shell">
      {route !== 'start' ? (
        <nav className="rail" aria-label="Main">
          <a className="logo" href="#home" aria-label="Bedrock Math home">
            <svg viewBox="-195 -242.5 390 390" width="32" height="32" aria-hidden="true">
              <g stroke="var(--night)" strokeWidth="12" strokeLinejoin="round">
                <polygon points="-187.5,50 -150,-15 -75,-15 -37.5,50 -75,115 -150,115" fill="#1F5FD6" />
                <polygon points="37.5,50 75,-15 150,-15 187.5,50 150,115 75,115" fill="#1F5FD6" />
                <polygon points="-75,-15 -37.5,-80 37.5,-80 75,-15 37.5,50 -37.5,50" fill="#4D86FF" />
                <polygon points="-75,-145 -37.5,-210 37.5,-210 75,-145 37.5,-80 -37.5,-80" fill="#F2A33A" />
              </g>
            </svg>
          </a>
          {nav.map((n) => (
            <a key={n.href} className="navlink" href={n.href} aria-current={n.on ? 'page' : undefined}>{n.icon}{n.label}</a>
          ))}
        </nav>
      ) : <div aria-hidden="true" />}
      <main className="main" style={route === 'start' ? { gridColumn: '1 / -1' } : undefined}>{screen}</main>
      <UpdateToast />
    </div>
  );
}
