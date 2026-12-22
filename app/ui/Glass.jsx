'use client';
// Фірмовий момент: двері з матового скла з їхнього холу. Скло наїжджає на фото, за ним змінюється етап, скло від'їжджає.
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from '../pro/gsap';
import { CASES } from '../client';

function Pane({ stages, i }) {
  const [shown, setShown] = useState(0);
  const pane = useRef(null);
  const last = useRef(0);
  useEffect(() => {
    if (i === last.current) return;
    const back = i < last.current;
    last.current = i;
    if (reducedMotion()) { setShown(i); return; }
    gsap.killTweensOf(pane.current);
    const from = back ? 101 : -101;
    gsap.timeline()
      .set(pane.current, { visibility: 'visible' })
      .fromTo(pane.current, { xPercent: from }, { xPercent: 0, duration: 0.5, ease: 'power3.out' })
      .add(() => setShown(i), 0.46)
      .to(pane.current, { xPercent: -from, duration: 0.75, ease: 'power3.inOut' }, 0.6)
      .set(pane.current, { visibility: 'hidden' });
  }, [i]);
  return (
    <div className="pane">
      {stages.map((s, n) => <img key={s.img} src={s.img} alt={n === shown ? s.alt : ''} aria-hidden={n !== shown} className={n === shown ? 'is-on' : ''} loading="lazy" />)}
      <div className="pane__glass" ref={pane} aria-hidden="true" />
    </div>
  );
}

function Tabs({ stages, i, go, label }) {
  return <div className="stages" role="group" aria-label={label}>{stages.map((s, n) => <button key={s.label} type="button" aria-pressed={n === i} onClick={() => go(n)}>{s.label}</button>)}</div>;
}

/** Етапи перемикають кнопками */
export function GlassTabs({ id }) {
  const { stages, title } = CASES[id];
  const [i, setI] = useState(0);
  return (
    <div className="gt">
      <Pane stages={stages} i={i} />
      <Tabs stages={stages} i={i} go={setI} label={`Етапи роботи: ${title}`} />
      <p className="gt__text" aria-live="polite">{stages[i].text}</p>
    </div>
  );
}

/** Етапи змінює прокрутка */
export function GlassScroll({ id, only, more, children }) {
  const { title, stages: all } = CASES[id];
  const stages = only ? all.filter((s) => only.includes(s.label)) : all;
  const box = useRef(null);
  const [i, setI] = useState(0);
  useGSAP(() => {
    ScrollTrigger.create({ trigger: box.current, start: 'top top', end: 'bottom bottom', onUpdate: (t) => setI(Math.min(stages.length - 1, Math.floor(t.progress * stages.length * 0.999))) });
  }, { scope: box });
  const go = (n) => {
    const r = box.current.getBoundingClientRect();
    const run = r.height - window.innerHeight;
    window.scrollTo({ top: window.scrollY + r.top + (run * (n + 0.5)) / stages.length, behavior: 'smooth' });
  };
  return (
    <section className="gs" ref={box} style={{ '--n': stages.length }}>
      <div className="gs__pin">
        <div className="gs__t">
          {children}
          <div className="gs__now"><Tabs stages={stages} i={i} go={go} label={`Етапи роботи: ${title}`} /><p aria-live="polite">{stages[i].text}</p>{more}</div>
        </div>
        <Pane stages={stages} i={i} />
      </div>
    </section>
  );
}
