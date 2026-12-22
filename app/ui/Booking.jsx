'use client';
// Онлайн-запис: шухляда поверх будь-якої сторінки. Питає лише те, чого ще не знає.
// Посилання з #zapys (наприклад, у шапці Instagram) відкриває запис одразу.
import { useEffect, useMemo, useRef, useState } from 'react';
import { CONTACT, DOCTORS, doctor as getDoctor } from '../client';
import { BOOKABLE, svc as getSvc, price } from '../services';
import { days, slotsFor, dayShort, dayLabel, dayLong, monthOf, hoursOf, key } from '../slots';
import { Close, Check, Phone, Arrow } from './Icons';

const EMPTY = { service: null, doctor: null, date: null, t: null };
const nextStep = (v) => (!v.service ? 'service' : !v.doctor ? 'doctor' : !v.t ? 'time' : 'contact');
const Q = { service: 'Що потрібно зробити?', doctor: 'До кого записати?', time: 'Коли вам зручно?', contact: 'Як з\u00a0вами зв’язатися?' };

function mask(v) {
  const d = v.replace(/\D/g, '').replace(/^380|^38(?=0)|^0/, '').slice(0, 9);
  if (!d) return '';
  return `0${d.slice(0, 2)}${d.length > 2 ? ` ${d.slice(2, 5)}` : ''}${d.length > 5 ? ` ${d.slice(5, 7)}` : ''}${d.length > 7 ? ` ${d.slice(7, 9)}` : ''}`;
}

function calendar(v, s, who) {
  const [h, m] = v.t.split(':').map(Number);
  const p = (n) => String(n).padStart(2, '0');
  const day = key(v.date).replace(/-/g, '');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Smile//UA', 'BEGIN:VEVENT', `UID:${day}${v.t}@smile`, `DTSTART;TZID=Europe/Kyiv:${day}T${p(h)}${p(m)}00`, `DTEND;TZID=Europe/Kyiv:${day}T${p(h + 1)}${p(m)}00`, `SUMMARY:Стоматологія Smile: ${s.title}`, `DESCRIPTION:${who.replace(/\u00a0/g, ' ')}\\, ${CONTACT.phone}`, `LOCATION:Кременчук\\, вул. ${CONTACT.address.replace(/,/g, '\\,')}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
  a.download = 'smile-zapys.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export default function Booking() {
  const dlg = useRef(null), head = useRef(null), body = useRef(null);
  const [open, setOpen] = useState(false);
  const [v, setV] = useState(EMPTY);
  const [step, setStep] = useState('service');
  const [form, setForm] = useState({ name: '', phone: '' });
  const [err, setErr] = useState({});
  const list = useMemo(() => (open ? days(14) : []), [open]);
  const [day, setDay] = useState(null);

  useEffect(() => {
    const show = (e) => {
      const d = e.detail || {};
      const nv = { service: d.service || null, doctor: d.doctor || (d.t ? 'any' : null), date: d.date || null, t: d.t || null };
      setV(nv); setDay(d.date || null); setErr({}); setStep(nextStep(nv)); setOpen(true);
      if (!dlg.current.open) dlg.current.showModal();
      document.documentElement.classList.add('locked');
    };
    const hash = () => { if (location.hash === '#zapys') { show({}); history.replaceState(null, '', location.pathname); } };
    window.addEventListener('zapys', show); window.addEventListener('hashchange', hash); hash();
    return () => { window.removeEventListener('zapys', show); window.removeEventListener('hashchange', hash); };
  }, []);
  useEffect(() => { if (open) { body.current?.scrollTo(0, 0); head.current?.focus({ preventScroll: true }); } }, [step, open]);

  const close = () => dlg.current.close();
  const closed = () => { setOpen(false); document.documentElement.classList.remove('locked'); };
  const put = (patch) => { const nv = { ...v, ...patch }; setV(nv); setStep(nextStep(nv)); };

  const s = v.service && getSvc(v.service);
  const d = v.doctor && v.doctor !== 'any' ? getDoctor(v.doctor) : null;
  const who = d ? d.short : 'Вільна лікарка на цей час';
  const able = s ? s.docs : DOCTORS.map((x) => x.id);
  const pool = d ? [d.id] : able;
  const services = d ? BOOKABLE.filter((x) => x.docs.includes(d.id)) : BOOKABLE;
  const active = day || list.find((x) => slotsFor(x, pool).some((y) => y.free));
  const slots = active ? slotsFor(active, pool) : [];

  const pickService = (slug) => {
    const fits = !d || getSvc(slug).docs.includes(d.id);
    // якщо лікарку скинули або вікно «будь-якої» більше не вільне — час питаємо знову
    const keep = v.t && fits && slotsFor(v.date, d ? [d.id] : getSvc(slug).docs).some((x) => x.t === v.t && x.free);
    put({ service: slug, ...(fits ? {} : { doctor: null }), ...(keep ? {} : { date: null, t: null }) });
  };
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Напишіть, як до вас звертатися';
    if (form.phone.replace(/\D/g, '').length !== 10) er.phone = 'Потрібно 10 цифр, наприклад 093 123 45 67';
    setErr(er);
    if (er.name) e.currentTarget.elements.name.focus();
    else if (er.phone) e.currentTarget.elements.phone.focus();
    else setStep('done');
  };

  const chips = [['service', s?.title], ['doctor', v.doctor && (d ? d.short : 'Будь-яка лікарка')], ['time', v.t && `${dayLabel(v.date)}, ${v.t}`]].filter(([k, t]) => t && k !== step);

  return (
    <dialog ref={dlg} className="bk" aria-labelledby="bk-q" onClose={closed} onClick={(e) => e.target === dlg.current && close()} data-lenis-prevent>
      <div className="bk__in">
        <div className="bk__top">
          <span>Онлайн-запис <em>Демо</em></span>
          <button type="button" className="sq" onClick={close} aria-label="Закрити запис"><Close /></button>
        </div>
        {step !== 'done' && chips.length > 0 && (
          <div className="bk__chips">{chips.map(([k, t]) => <button key={k} type="button" onClick={() => setStep(k)} aria-label={`Змінити: ${t}`}>{t}<span>змінити</span></button>)}</div>
        )}
        <div className="bk__body" ref={body} key={step}>
          {step !== 'done' && <h2 id="bk-q" ref={head} tabIndex={-1}>{Q[step]}</h2>}

          {step === 'service' && (
            <ul className="bk__list">{services.map((x) => (
              <li key={x.slug}><button type="button" aria-pressed={v.service === x.slug} onClick={() => pickService(x.slug)}><b>{x.title}</b><span>{x.line}</span><i>{price(x)}</i></button></li>
            ))}</ul>
          )}

          {step === 'doctor' && (
            <ul className="bk__docs">
              {DOCTORS.filter((x) => able.includes(x.id)).map((x) => (
                <li key={x.id}><button type="button" aria-pressed={v.doctor === x.id} onClick={() => put({ doctor: x.id, date: null, t: null })}><img src={x.img} alt="" style={{ objectPosition: x.pos }} /><span><b>{x.name}</b>{x.role}</span></button></li>
              ))}
              {able.length > 1 && <li><button type="button" onClick={() => put({ doctor: 'any', date: null, t: null })}><u><Arrow /></u><span><b>Будь-яка вільна</b>Покажемо більше годин на вибір</span></button></li>}
            </ul>
          )}

          {step === 'time' && active && (
            <>
              <div className="bk__days">{list.map((x) => {
                const n = slotsFor(x, pool).filter((y) => y.free).length;
                return <button key={key(x)} type="button" disabled={!n} aria-pressed={key(x) === key(active)} aria-label={`${dayLong(x)}, ${n ? `вільних годин: ${n}` : hoursOf(x) ? 'усе зайнято' : 'зачинено'}`} onClick={() => setDay(x)}><small>{dayShort(x)}</small><b>{x.getDate()}</b></button>;
              })}</div>
              <p className="bk__day">{dayLong(active)}</p>
              {[['Зранку', 0, 12], ['Вдень', 12, 16], ['Увечері', 16, 24]].map(([n, a, b]) => {
                const part = slots.filter((x) => +x.t.split(':')[0] >= a && +x.t.split(':')[0] < b);
                return part.some((x) => x.free) && (
                  <div className="bk__part" key={n}><h3>{n}</h3><div>{part.filter((x) => x.free).map((x) => <button key={x.t} type="button" aria-pressed={v.t === x.t && key(v.date) === key(active)} onClick={() => put({ date: active, t: x.t })}>{x.t}</button>)}</div></div>
                );
              })}
            </>
          )}

          {step === 'contact' && s && (
            <form onSubmit={submit} noValidate>
              <label>Ваше ім’я<input name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!err.name} aria-describedby={err.name ? 'e-name' : undefined} /></label>
              {err.name && <p className="bk__err" role="alert" id="e-name">{err.name}</p>}
              <label>Телефон<input name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="093 123 45 67" value={form.phone} onChange={(e) => setForm({ ...form, phone: mask(e.target.value) })} aria-invalid={!!err.phone} aria-describedby={err.phone ? 'e-phone' : undefined} /></label>
              {err.phone && <p className="bk__err" role="alert" id="e-phone">{err.phone}</p>}
              <button className="cta cta--full">Записатися на {dayLabel(v.date)}, {v.t}<i><Check /></i></button>
              <p className="bk__note">Демо-версія: дані нікуди не надсилаються.</p>
            </form>
          )}

          {step === 'done' && s && (
            <div className="bk__done">
              <h2 id="bk-q" ref={head} tabIndex={-1}>{form.name.trim().split(' ')[0]}, чекаємо на&nbsp;вас</h2>
              <p className="bk__when"><b>{v.t}</b>{dayLong(v.date)}</p>
              <dl><div><dt>Послуга</dt><dd>{s.title}, {price(s)}</dd></div><div><dt>Лікарка</dt><dd>{who}</dd></div><div><dt>Адреса</dt><dd>Кременчук, {CONTACT.address}</dd></div></dl>
              <div className="bk__acts">
                <button type="button" className="cta cta--full" onClick={() => calendar(v, s, who)}>Додати в календар<i><Arrow /></i></button>
                <a className="link" href={CONTACT.route} target="_blank" rel="noreferrer">Прокласти маршрут</a>
              </div>
              <p className="bk__note">Демо-версія: запис не потрапив до клініки. На готовому сайті він прийде адміністратору.</p>
            </div>
          )}
        </div>
        {step !== 'done' && <a className="bk__call" href={CONTACT.phoneHref}><Phone />Простіше голосом? <b>{CONTACT.phone}</b></a>}
      </div>
    </dialog>
  );
}
