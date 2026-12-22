'use client';
// Телефон: закріплена смуга дій. З'являється, коли перший екран прокручено, і ховається біля форми.
// heroId / formId — id секцій першого екрана й форми; action — головна кнопка; phone — дзвінок.
import { useEffect, useState } from 'react';

export default function StickyBar({ heroId = 'top', formId = 'action', action = { label: 'Головна дія', href: '#action' }, phone }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const hero = document.getElementById(heroId);
    const form = document.getElementById(formId);
    const seen = { hero: !!hero, form: false };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { seen[e.target === hero ? 'hero' : 'form'] = e.isIntersecting; });
      setOn(!seen.hero && !seen.form);
    }, { threshold: 0.05 });
    if (hero) io.observe(hero);
    if (form) io.observe(form);
    return () => io.disconnect();
  }, [heroId, formId]);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 grid gap-2 bg-dark/90 p-2.5 pb-[max(10px,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 ease-[var(--ease-out-soft)] md:hidden ${phone ? 'grid-cols-[1fr_auto]' : ''} ${on ? 'translate-y-0' : 'translate-y-full'}`} aria-hidden={!on}>
      <a href={action.href} tabIndex={on ? 0 : -1} className="btn btn--accent">{action.label}</a>
      {phone && (
        <a href={phone.href} tabIndex={on ? 0 : -1} className="btn btn--glass px-5" aria-label={`Подзвонити ${phone.label}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
        </a>
      )}
    </div>
  );
}
