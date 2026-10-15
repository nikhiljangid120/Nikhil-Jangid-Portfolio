import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Hand, RotateCcw } from 'lucide-react';

const AvatarScene = lazy(() => import('./AvatarScene'));
class AvatarBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function InteractiveAvatar() {
  const stage = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [awake, setAwake] = useState(true);
  const [greeting, setGreeting] = useState(0);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => { setFailed(true); setRequested(false); }, []);
  const interactive = requested && !reduced && !failed;
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 });
    if (stage.current) observer.observe(stage.current);
    const visibility = () => setAwake(!document.hidden);
    document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, []);
  useEffect(() => {
    if (!interactive || ready) return;
    const timer = window.setTimeout(onFailure, 10000);
    return () => window.clearTimeout(timer);
  }, [interactive, ready, onFailure]);
  return <div className="profile-panel mx-auto w-full max-w-[380px]">
    <div ref={stage} className="profile-stage relative overflow-hidden rounded-2xl border border-border bg-card" onPointerMove={(event) => {
      if (!interactive) return;
      const rect = event.currentTarget.getBoundingClientRect();
      target.current = { x: Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1)), y: Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1)) };
    }} onPointerLeave={() => { target.current = { x: 0, y: 0 }; }} onPointerUp={(event) => { if (event.pointerType !== 'mouse') target.current = { x: 0, y: 0 }; }}>
      <img src="/profile.jpg" alt="Nikhil Jangid" width="1024" height="1024" className="absolute inset-0 h-full w-full object-cover" />
      {interactive && <div className={`profile-avatar absolute inset-0 ${ready ? 'is-ready' : ''}`} aria-hidden="true"><AvatarBoundary onFailure={onFailure}><Suspense fallback={null}><AvatarScene target={target} greeting={greeting} expression="happy" palette="mint" active={visible && awake} onReady={onReady} onFailure={onFailure} /></Suspense></AvatarBoundary></div>}
      <div className="profile-caption"><span>{interactive && ready ? 'A little digital personality.' : 'Nikhil Jangid'}</span><span>{interactive && ready ? 'Move your cursor. Say hello.' : 'Software Engineer · Jaipur'}</span></div>
    </div>
    <div className="profile-actions" aria-live="polite">
      {interactive && ready ? <><button type="button" onClick={() => setGreeting(value => value + 1)}><Hand size={15} /> Say hello</button><button type="button" onClick={() => setRequested(false)}><RotateCcw size={14} /> Back to portrait</button></> : <><span>{failed ? 'The portrait is ready. 3D is unavailable on this device.' : interactive ? 'Loading the digital version…' : 'The person behind the projects.'}</span>{!reduced && !failed && <button type="button" disabled={interactive} onClick={() => { setReady(false); setRequested(true); }}>{interactive ? 'Loading…' : 'Meet the digital version'}{!interactive && <span aria-hidden="true">↗</span>}</button>}</>}
    </div>
  </div>;
}

