// Спільні блоки сторінок. Серверні: інтерактив лише всередині Book, Slots, Clip, Glass, Map.
import Link from 'next/link';
import { CONTACT, DOCTORS, HOURS, NAV, PAIN, REVIEWS, DEMO_NOTE } from '../client';
import { SERVICES, price } from '../services';
import RevealText from '../pro/RevealText';
import Wordmark from '../pro/Wordmark';
import { Top } from './Header';
import { Arrow, Back, Phone, Plus } from './Icons';
import Book from './Book';
import Slots from './Slots';
import Open from './Open';
import Map from './Map';

export const Cta = ({ children, className = '', ...p }) => <Book className={`cta ${className}`} {...p}>{children}<i><Arrow /></i></Book>;

/** Перший екран внутрішніх сторінок: та сама рама й колір скла, фото праворуч */
export function PageTop({ back, title, lead, img, pos, alt, children, className = '' }) {
  return (
    <section className={`ih ${img ? '' : 'ih--plain'} ${className}`}>
      <Top />
      <div className="ih__t">
        {back && <Link className="back" href={back[1]}><Back />{back[0]}</Link>}
        <RevealText as="h1" when="load" delay={0.1}>{title}</RevealText>
        {lead && <p className="ih__lead">{lead}</p>}
        {children}
      </div>
      {img && <div className="ih__ph"><img src={img} alt={alt} style={{ objectPosition: pos }} fetchPriority="high" /></div>}
    </section>
  );
}

export function Doctors({ list = DOCTORS, wide = true }) {
  return (
    <div className={`docs ${wide ? '' : 'docs--two'}`}>
      {list.map((d) => (
        <Link className="doc" key={d.id} href={`/likari/${d.id}/`}>
          <div className="doc__ph"><img src={d.img} alt={d.alt} style={{ '--pos': d.pos }} loading="lazy" /></div>
          <div className="doc__t"><div><h3>{d.name}</h3><p>{d.role}</p></div><span className="doc__go"><Arrow /></span></div>
        </Link>
      ))}
    </div>
  );
}

export function ServiceRows({ list = SERVICES }) {
  return <ul className="rows">{list.map((s) => <li key={s.slug}><Link href={`/poslugy/${s.slug}/`}><b>{s.title}</b><span>{s.line}</span><em>{price(s)}</em><Arrow /></Link></li>)}</ul>;
}

export function Pain() {
  return (
    <section className="pain">
      <div><h2 className="h2">Болить зараз?</h2><p>Телефонуйте, так швидше, ніж через форму. Скажемо, коли зможемо прийняти, і&nbsp;що робити до&nbsp;візиту.</p>
        <a className="pain__tel" href={CONTACT.phoneHref}><Phone />{CONTACT.phone}</a></div>
      <figure><blockquote>«{PAIN.text}»</blockquote><figcaption>{PAIN.by}</figcaption></figure>
    </section>
  );
}

export function Reviews() {
  const [a, ...rest] = REVIEWS;
  return (
    <section className="sec wrap rev">
      <figure className="rev__main"><blockquote>«{a.text}»</blockquote><figcaption>{a.by}, відгук на&nbsp;{a.src}</figcaption></figure>
      <div className="rev__side">
        <p className="rev__score"><b>4,9</b><span>65&nbsp;відгуків у&nbsp;Google<a className="link" href={CONTACT.map} target="_blank" rel="noreferrer">Прочитати всі</a></span></p>
        {rest.map((r) => <figure key={r.by}><blockquote>«{r.text}»</blockquote><figcaption>{r.by}, {r.src}</figcaption></figure>)}
      </div>
    </section>
  );
}

export function Visit({ title = 'Соборна, 27', as = 'h2' }) {
  return (
    <section className="visit" id="yak-znaity">
      <Map />
      <div className="visit__t">
        <RevealText as={as} className="h2">{title}</RevealText>
        <Open />
        <dl>{HOURS.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
        <p className="visit__how">Шукайте золоту вивіску Smile. Вхід із вулиці, кілька сходинок із поручнем.</p>
        <div className="visit__tel"><a href={CONTACT.phoneHref}>{CONTACT.phone}</a><a href={CONTACT.phone2Href}>{CONTACT.phone2}</a></div>
        <a className="link" href={CONTACT.route} target="_blank" rel="noreferrer">Прокласти маршрут</a>
      </div>
    </section>
  );
}

export function Faq({ items }) {
  return <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}<Plus /></summary><p>{a}</p></details>)}</div>;
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot__cta">
        <h2 className="h2">Найближчі вільні години</h2>
        <div><Slots docs={DOCTORS.map((d) => d.id)} /><Book className="link">Обрати інший час</Book></div>
      </div>
      <div className="foot__cols">
        <nav aria-label="Розділи сайту">{NAV.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</nav>
        <nav aria-label="Послуги">{SERVICES.slice(0, 6).map((s) => <Link key={s.slug} href={`/poslugy/${s.slug}/`}>{s.title}</Link>)}</nav>
        <div><a href={CONTACT.phoneHref}>{CONTACT.phone}</a><a href={CONTACT.phone2Href}>{CONTACT.phone2}</a><Link href="/kontakty/">Кременчук, {CONTACT.address}</Link></div>
        <div><a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={CONTACT.facebook} target="_blank" rel="noreferrer">Facebook</a></div>
      </div>
      <Wordmark text="Посмішка успіху" className="foot__word" />
      <p className="foot__note">{DEMO_NOTE}</p>
    </footer>
  );
}
