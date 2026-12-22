'use client';
import { useState } from 'react';
import { CONTACT } from '../client';
import { Pin } from './Icons';
export default function Map() {
  const [on, setOn] = useState(false);
  return (
    <div className="map">
      {on ? <iframe src={CONTACT.embed} title="Стоматологія Smile на карті Google" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : (
        <><img src="/img/v3/fasad.jpg" alt="Фасад клініки: золота вивіска Smile, сходи з поручнем і скляні двері" loading="lazy" /><button type="button" className="cta cta--light" onClick={() => setOn(true)}>Показати на карті<i><Pin /></i></button></>
      )}
    </div>
  );
}
