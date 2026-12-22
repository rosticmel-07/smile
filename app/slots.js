import { SCHEDULE, CLOSED } from './client';

// Демо-генератор вільних вікон: детермінований, щоб показ виглядав однаково на кожному екрані.
const DAY = ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const DAY_FULL = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'п’ятниця', 'субота'];
const MONTH = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];

export const kyivNow = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Kyiv' }));

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) / 4294967295;
}

const pad = (n) => String(n).padStart(2, '0');
export const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dayShort = (d) => DAY[d.getDay()];
export const monthOf = (d) => MONTH[d.getMonth()];
export const hoursOf = (d) => (CLOSED.includes(`${pad(d.getMonth() + 1)}-${pad(d.getDate())}`) ? null : SCHEDULE[d.getDay()]);

export function days(n = 14) {
  const now = kyivNow();
  return Array.from({ length: n }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + i));
}

/** docs — масив id лікарів: вікно вільне, якщо вільна хоча б одна */
export function slotsFor(date, docs) {
  const w = hoursOf(date);
  if (!w) return [];
  const now = kyivNow();
  const min = key(date) === key(now) ? now.getHours() * 60 + now.getMinutes() + 60 : 0;
  const out = [];
  for (let m = w[0] * 60; m <= w[1] * 60 - 60; m += 30) {
    const t = `${Math.floor(m / 60)}:${pad(m % 60)}`;
    out.push({ t, free: m >= min && docs.some((d) => hash(`${key(date)}|${d}|${t}`) > 0.62) });
  }
  return out;
}

export function nextFree(docs, count = 3) {
  const res = [];
  for (const d of days(14)) {
    const s = slotsFor(d, docs).filter((x) => x.free);
    if (s.length) res.push({ date: d, t: s[res.length % Math.min(3, s.length)].t });
    if (res.length >= count) break;
  }
  return res;
}

export function dayLabel(d) {
  const now = kyivNow();
  const diff = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  if (diff === 0) return 'сьогодні';
  if (diff === 1) return 'завтра';
  return `${DAY[d.getDay()]}, ${d.getDate()} ${MONTH[d.getMonth()]}`;
}
export const dayLong = (d) => `${DAY_FULL[d.getDay()]}, ${d.getDate()} ${MONTH[d.getMonth()]}`;

/** Стан «відчинено зараз» для контактів */
export function openState() {
  const now = kyivNow();
  const w = hoursOf(now);
  const h = now.getHours() + now.getMinutes() / 60;
  if (w && h >= w[0] && h < w[1]) return { open: true, text: `Зараз відчинено, до ${w[1]}:00` };
  if (w && h < w[0]) return { open: false, text: `Відчинимося сьогодні о ${w[0]}:00` };
  const next = days(8).slice(1).find((d) => hoursOf(d));
  return { open: false, text: `Зачинено. Відчинимося: ${dayLabel(next)}, о ${hoursOf(next)[0]}:00` };
}
