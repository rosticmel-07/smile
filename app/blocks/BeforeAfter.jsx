'use client';
// «Було / стало»: шов сам проїжджає при вході в екран, далі його тягнуть мишкою, пальцем або стрілками.
// slant — нахил шва у % ширини (0 — вертикальний). Нахил і підписи підбирати під клієнта:
// це заготовка механіки, а не готовий фірмовий момент.
import { useRef, useState } from 'react';
import { gsap, useGSAP, MOTION, reducedMotion } from '../pro/gsap';

export default function BeforeAfter({ before, after, altBefore = '', altAfter = '', labels = ['Було', 'Стало'], slant = 0, rest = 46, className = '' }) {
  const box = useRef(null);
  const pos = useRef({ p: rest });
  const [val, setVal] = useState(rest);
  const drag = useRef(false);

  const apply = (p) => {
    const v = Math.min(94, Math.max(6, p));
    pos.current.p = v;
    box.current?.style.setProperty('--p', `${v}%`);
    setVal(Math.round(v));
  };

  useGSAP(() => {
    if (reducedMotion()) { apply(rest); return; }
    apply(90);
    gsap.to(pos.current, {
      p: rest,
      duration: 1.5,
      ease: MOTION.ease,
      onUpdate: () => apply(pos.current.p),
      scrollTrigger: { trigger: box.current, start: 'top 68%', once: true },
    });
  }, { scope: box });

  const stop = () => gsap.killTweensOf(pos.current);
  const fromEvent = (e) => {
    const r = box.current.getBoundingClientRect();
    apply(((e.clientX - r.left) / r.width) * 100);
  };
  const down = (e) => { drag.current = true; stop(); box.current.setPointerCapture?.(e.pointerId); fromEvent(e); };
  const move = (e) => { if (drag.current) fromEvent(e); };
  const up = () => { drag.current = false; };
  const key = (e) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); apply(pos.current.p - step); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stop(); apply(pos.current.p + step); }
  };

  return (
    <div ref={box} className={`ba ${className}`} style={{ '--s': `${slant}%` }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <img src={before} alt={altBefore} loading="lazy" decoding="async" className="grade" />
      <img src={after} alt={altAfter} loading="lazy" decoding="async" className="ba__after grade" />
      <div className="ba__seam" />
      <span className="ba__tag left-3.5 bg-dark/70 text-white backdrop-blur-md">{labels[0]}</span>
      <span className="ba__tag right-3.5 bg-white text-dark">{labels[1]}</span>
      <button type="button" className="ba__handle" role="slider" aria-label={`Межа між «${labels[0]}» і «${labels[1]}»`} aria-valuemin={6} aria-valuemax={94} aria-valuenow={val} onKeyDown={key}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
      </button>
    </div>
  );
}
