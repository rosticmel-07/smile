'use client';
// Єдине місце реєстрації GSAP. Усі примітиви імпортують звідси.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Одна родина кривих і тривалостей на весь сайт — щоб рух читався як одна система.
export const MOTION = {
  ease: 'power3.out',
  easeText: 'power4.out',
  lead: 0.9,     // головний елемент
  support: 0.7,  // другорядні
  fade: 0.5,     // декор: лише прозорість
};

export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
