'use client';
// Назва бренду як графіка: текст сам підганяється рівно під ширину контейнера.
// rise=true — при скролі слово піднімається з-під нижнього краю (scrub).
// font='display' | 'body': вузький дисплейний шрифт на всю ширину виходить зависоким — тоді брати 'body'.
import { useEffect, useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from './gsap';

export default function Wordmark({ text, className = '', rise = true, font = 'display' }) {
  const box = useRef(null);
  const word = useRef(null);

  useEffect(() => {
    const fit = () => {
      const b = box.current, w = word.current;
      if (!b || !w) return;
      w.style.fontSize = '100px';
      const k = b.clientWidth / w.scrollWidth;
      w.style.fontSize = `${Math.floor(100 * k * 100) / 100}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [text]);

  useGSAP(() => {
    if (!rise || reducedMotion()) return;
    gsap.fromTo(word.current, { yPercent: 38 }, {
      yPercent: 0,
      ease: 'none',
      scrollTrigger: { trigger: box.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
    });
  }, { scope: box });

  return (
    <div ref={box} className={`overflow-hidden leading-none ${className}`} aria-hidden="true">
      <span ref={word} className={`inline-block whitespace-nowrap ${font === 'body' ? 'font-[family-name:var(--font-body)] font-semibold' : 'font-[family-name:var(--font-display)]'} leading-[0.8] tracking-[-0.04em] will-change-transform`}>{text}</span>
    </div>
  );
}
