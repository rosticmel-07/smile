'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CONTACT, NAV, HOURS } from '../client';
import Book from './Book';
import { Phone, Menu, Close, Arrow } from './Icons';

const Logo = () => <Link className="logo" href="/" aria-label="Smile, на головну"><img src="/img/logo.png" alt="" />Smile</Link>;
function Nav() {
  const p = usePathname();
  return <nav aria-label="Головне меню">{NAV.map(([t, h]) => <Link key={h} href={h} aria-current={p.startsWith(h) ? 'page' : undefined}>{t}</Link>)}</nav>;
}
const openMenu = () => window.dispatchEvent(new Event('menu'));

/** Шапка всередині першого екрана кожної сторінки */
export function Top() {
  return (
    <header className="top">
      <Logo /><Nav />
      <a className="top__tel" href={CONTACT.phoneHref} aria-label={`Подзвонити ${CONTACT.phone}`}><Phone /><span>{CONTACT.phone}</span></a>
    </header>
  );
}

/** Плаваюча панель: на комп'ютері з'являється після першого екрана, на телефоні — знизу, під великим пальцем */
export function Dock() {
  const [on, setOn] = useState(false);
  const menu = useRef(null);
  const path = usePathname();
  // на сторінці послуги чи лікарки запис уже знає, про що мова
  const [, dir, id] = path.split('/');
  const svc = dir === 'poslugy' && id ? id : undefined;
  const doc = dir === 'likari' && id ? id : undefined;
  useEffect(() => {
    const f = () => setOn(window.scrollY > window.innerHeight * 0.75);
    const m = () => { menu.current.showModal(); document.documentElement.classList.add('locked'); };
    f(); window.addEventListener('scroll', f, { passive: true }); window.addEventListener('menu', m);
    return () => { window.removeEventListener('scroll', f); window.removeEventListener('menu', m); };
  }, []);
  useEffect(() => { if (menu.current?.open) menu.current.close(); }, [path]);
  return (
    <>
      <div className={`fly ${on ? 'is-on' : ''}`} inert={!on}>
        <Logo /><Nav />
        <Book className="fly__cta" service={svc} doctor={doc}>Записатися</Book>
      </div>
      <div className="tab">
        <a className="sq" href={CONTACT.phoneHref} aria-label={`Подзвонити ${CONTACT.phone}`}><Phone /></a>
        <Book className="tab__cta" service={svc} doctor={doc}>Записатися</Book>
        <button type="button" className="sq" onClick={openMenu} aria-label="Відкрити меню"><Menu /></button>
      </div>
      <dialog className="menu" ref={menu} aria-label="Меню" onClose={() => document.documentElement.classList.remove('locked')} data-lenis-prevent>
        <div className="menu__top"><Logo /><button type="button" className="sq" onClick={() => menu.current.close()} aria-label="Закрити меню"><Close /></button></div>
        <nav aria-label="Меню">{NAV.map(([t, h]) => <Link key={h} href={h} onClick={() => menu.current.close()} aria-current={path.startsWith(h) ? 'page' : undefined}>{t}<Arrow /></Link>)}</nav>
        <div className="menu__low">
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a><p>Кременчук, {CONTACT.address}<br />{HOURS[0][0].toLowerCase()}, {HOURS[0][1]}</p>
        </div>
      </dialog>
    </>
  );
}
