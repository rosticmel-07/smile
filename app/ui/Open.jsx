'use client';
import { useEffect, useState } from 'react';
import { openState } from '../slots';
export default function Open() {
  const [s, set] = useState(null);
  useEffect(() => { const f = () => set(openState()); f(); const t = setInterval(f, 60000); return () => clearInterval(t); }, []);
  return <p className={`open ${s?.open ? 'is-open' : ''}`}>{s ? s.text : '\u00a0'}</p>;
}
