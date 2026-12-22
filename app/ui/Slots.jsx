'use client';
// Найближчі вільні вікна: людина тисне на готовий час, а не шукає його в календарі.
import { useEffect, useState } from 'react';
import { nextFree, dayLabel, key } from '../slots';
import Book from './Book';
export default function Slots({ docs, doctor, service, className = '' }) {
  const [list, setList] = useState([]);
  const id = docs.join();
  useEffect(() => setList(nextFree(id.split(','))), [id]);
  return (
    <div className={`slots ${className}`}>
      {list.length ? list.map((s) => <Book key={key(s.date)} doctor={doctor} service={service} date={s.date} t={s.t}><span>{dayLabel(s.date)}</span><b>{s.t}</b></Book>) : [0, 1, 2].map((i) => <i key={i} />)}
    </div>
  );
}
