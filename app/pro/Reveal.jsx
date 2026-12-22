'use client';
// Група, що з'являється однією хвилею. Ролі задає розмітка, а не затримки вручну:
//   data-reveal="lead"    — головний елемент: їде найдалі й найдовше
//   data-reveal="support" — другорядні: коротший рух, ідуть слідом з проміжками, що скорочуються
//   data-reveal="fade"    — декор: лише прозорість
// Правило: один вхід на контейнер. Якщо контейнер сам анімується — дітей не позначати.
import { useRef } from 'react';
import { gsap, useGSAP, MOTION, reducedMotion } from './gsap';

export default function Reveal({ as: Tag = 'div', children, className = '', when = 'scroll', delay = 0, start = 'top 82%', ...rest }) {
  const ref = useRef(null);
  useGSAP(() => {
    const root = ref.current;
    const q = (role) => gsap.utils.toArray(`[data-reveal="${role}"]`, root);
    const all = gsap.utils.toArray('[data-reveal]', root);
    if (!all.length) return;
    if (reducedMotion()) { gsap.set(all, { opacity: 1 }); return; }
    const tl = gsap.timeline({
      delay,
      defaults: { ease: MOTION.ease },
      scrollTrigger: when === 'scroll' ? { trigger: root, start, once: true } : undefined,
    });
    const lead = q('lead'), support = q('support'), fade = q('fade');
    if (lead.length) tl.fromTo(lead, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: MOTION.lead, stagger: 0.08 }, 0);
    if (support.length) tl.fromTo(support, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: MOTION.support, stagger: { each: 0.08, ease: 'power2.out' } }, lead.length ? 0.1 : 0);
    if (fade.length) tl.fromTo(fade, { opacity: 0 }, { opacity: 1, duration: MOTION.fade }, 0);
  }, { scope: ref });
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>;
}
