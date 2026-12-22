'use client';
// Фото всередині рамки повільно їде при скролі (scrub). Рамка не рухається — рухається лише зображення.
// mobile — окремий (вертикальний) кадр для екранів до 767px.
// grade=true накладає спільну кольорову обробку сторінки (--grade у globals.css).
import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from './gsap';

export default function ParallaxImage({ src, alt = '', className = '', strength = 8, grade = true, priority = false, position = 'center', mobile }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (reducedMotion()) return;
    const img = ref.current.querySelector('img');
    gsap.fromTo(img, { yPercent: -strength }, {
      yPercent: strength,
      ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }, { scope: ref });
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <picture className="block h-full w-full">
        {mobile && <source media="(max-width: 767px)" srcSet={mobile} />}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={`h-full w-full object-cover will-change-transform ${grade ? 'grade' : ''}`}
        style={{ scale: String(1 + (strength * 2) / 100 + 0.02), objectPosition: position }}
      />
      </picture>
    </div>
  );
}
