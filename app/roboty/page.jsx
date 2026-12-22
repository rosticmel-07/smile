import Link from 'next/link';
import { CONTACT } from '../client';
import { PageTop, Cta } from '../ui/Blocks';
import { GlassTabs } from '../ui/Glass';
import Clip from '../ui/Clip';
export const metadata = { title: 'Роботи' };
export default function Page() {
  return (
    <>
      <PageTop title={'Показуємо\nй\u00a0те, що довелося\nпереробити'} lead="Фото з&nbsp;кабінету клініки. Перемикайте етапи, щоб побачити, як змінювався результат." />
      <section className="sec sec--top wrap job">
        <div className="job__h"><h2 className="h2">Коронка на&nbsp;передній зуб</h2><p>На примірці відтінок і&nbsp;форма ще відрізнялися, тому коронку відправили на&nbsp;доопрацювання.</p></div>
        <div className="job__b"><GlassTabs id="koronka" /><Clip id="koronka" /></div>
        <Link className="link" href="/poslugy/koronky-ta-mosty/">Докладніше про коронки</Link>
      </section>
      <section className="wrap job job--rev">
        <div className="job__h"><h2 className="h2">Професійна гігієна</h2><p>Зняли камінь і&nbsp;наліт. Колір емалі не&nbsp;змінювали, це природний відтінок зубів.</p></div>
        <div className="job__b"><GlassTabs id="hihiyena" /><Clip id="hihiyena" /></div>
        <Link className="link" href="/poslugy/profesiyna-hihiyena/">Докладніше про гігієну</Link>
      </section>
      <section className="more wrap">
        <h2 className="h2">Нові роботи з’являються в&nbsp;Instagram</h2>
        <div><Cta>Записатися на&nbsp;прийом</Cta><a className="link" href={CONTACT.instagram} target="_blank" rel="noreferrer">Відкрити Instagram</a></div>
      </section>
    </>
  );
}
