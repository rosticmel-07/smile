'use client';
// Заголовок «приходить» рядками з-під маски. Один раз: на завантаженні (when="load") або при появі (when="scroll").
// Рядки ділить SplitText і переділяє сам після завантаження шрифту чи зміни ширини (autoSplit).
import { useRef } from 'react';
import { gsap, SplitText, useGSAP, MOTION, reducedMotion } from './gsap';

export default function RevealText({ as: Tag = 'h2', children, className = '', when = 'scroll', delay = 0, stagger = 0.09 }) {
  const ref = useRef(null);
  useGSAP(() => {
    const el = ref.current;
    if (reducedMotion()) { gsap.set(el, { visibility: 'visible' }); return; }
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 108,
          duration: MOTION.lead + 0.15,
          ease: MOTION.easeText,
          stagger,
          delay,
          scrollTrigger: when === 'scroll' ? { trigger: el, start: 'top 85%', once: true } : undefined,
        });
      },
    });
  }, { scope: ref });
  // Явний перенос у тексті перетворюємо на <br>: SplitText рядки з white-space: pre-line не бачить.
  const body = typeof children === 'string' ? children.split(String.fromCharCode(10)).flatMap((l, i) => (i ? [<br key={i} />, l] : [l])) : children;
  return <Tag ref={ref} className={`rt ${className}`}>{body}</Tag>;
}
