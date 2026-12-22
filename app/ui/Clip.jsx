'use client';
// Ролик клініки: спершу кадр і кнопка, відео вантажиться лише після натискання.
import { useEffect, useRef, useState } from 'react';
import { CLIPS } from '../client';
import { Play } from './Icons';
export default function Clip({ id, className = '' }) {
  const c = CLIPS[id];
  const [on, setOn] = useState(false);
  const v = useRef(null);
  useEffect(() => { if (on) v.current?.focus({ preventScroll: true }); }, [on]); // фокус не губиться, коли кнопка зникає
  return (
    <div className={`clip ${className}`}>
      {on ? <video ref={v} src={c.src} poster={c.poster} controls autoPlay playsInline aria-label={c.title} /> : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Дивитися відео: ${c.title}`}>
          <img src={c.poster} alt="" style={{ objectPosition: c.pos }} loading="lazy" />
          <span><i><Play /></i><em>{c.title}</em><small>{c.time}</small></span>
        </button>
      )}
    </div>
  );
}
