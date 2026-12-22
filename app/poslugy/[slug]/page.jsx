import Link from 'next/link';
import { DOCTORS, CASES, CLIPS } from '../../client';
import { SERVICES, svc, price, fmt } from '../../services';
import RevealText from '../../pro/RevealText';
import { PageTop, Doctors, ServiceRows, Faq, Cta } from '../../ui/Blocks';
import { Check } from '../../ui/Icons';
import { GlassTabs } from '../../ui/Glass';
import Slots from '../../ui/Slots';
import Clip from '../../ui/Clip';

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) { const s = svc((await params).slug); return { title: s.title, description: s.lead }; }

export default async function Page({ params }) {
  const s = svc((await params).slug);
  const docs = DOCTORS.filter((d) => s.docs.includes(d.id));
  const at = SERVICES.indexOf(s);
  const more = [1, 2, 3].map((n) => SERVICES[(at + n) % SERVICES.length]);
  return (
    <>
      <PageTop back={['Усі послуги', '/poslugy/']} title={s.title} lead={s.lead} img={s.img} pos={s.pos} alt={s.alt}>
        <dl className="facts">
          <div><dt>Ціна</dt><dd>{price(s)}{s.promo && <small>у&nbsp;грудні замість {fmt(s.from)}&nbsp;грн</small>}</dd></div>
          <div><dt>Час</dt><dd>{s.time}</dd></div>
        </dl>
        <Cta service={s.slug}>Записатися на {s.acc}</Cta>
      </PageTop>

      <section className="sec wrap signs">
        <RevealText as="h2" className="h2">{s.before ? 'Кому підійде' : 'Коли варто прийти'}</RevealText>
        <ul>{s.signs.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <section className="how">
        <div className="how__l"><RevealText as="h2" className="h2">Як це проходить</RevealText>
          {s.before && <div className="how__b"><h3>Що перевіряємо перед процедурою</h3><ul>{s.before.map((x) => <li key={x}><Check />{x}</li>)}</ul></div>}
        </div>
        <ol>{s.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>

      {s.clip && !s.case && (
        <section className="words wrap sec">
          <Clip id={s.clip} />
          {CLIPS[s.clip].quote
            ? <figure><RevealText as="blockquote" className="words__q">{`«${CLIPS[s.clip].quote}»`}</RevealText><figcaption>Лікарка у&nbsp;відео клініки</figcaption></figure>
            : <figure><RevealText as="h2" className="words__q">{CLIPS[s.clip].title}</RevealText></figure>}
        </section>
      )}

      {s.case && (
        <section className={`sec wrap job ${s.clip ? '' : 'job--one'}`}>
          <div className="job__h"><RevealText as="h2" className="h2">{s.case === 'hihiyena' ? 'Один візит, до\u00a0й\u00a0після' : CASES[s.case].title}</RevealText><p>Робота клініки. Перемикайте етапи, щоб побачити різницю.</p></div>
          <div className="job__b"><GlassTabs id={s.case} />{s.clip && <Clip id={s.clip} />}</div>
        </section>
      )}

      <section className="sec wrap care">
        <div><h2 className="h3">Після процедури</h2><ul>{s.after.map((x) => <li key={x}><Check />{x}</li>)}</ul></div>
        <div><h2 className="h3">Часті запитання</h2><Faq items={s.faq} /></div>
      </section>

      <section className={`wrap who ${docs.length > 1 ? '' : 'who--one'}`}>
        <div className="who__h"><h2 className="h2">{docs.length > 1 ? 'До кого записатися' : 'Хто приймає'}</h2><div className="near"><h3>Найближчі вільні години</h3><Slots docs={s.docs} service={s.slug} /></div></div>
        <Doctors list={docs} wide={false} />
      </section>

      <section className="srv srv--one srv--light"><div className="srv__l"><h2 className="h2">Інші послуги</h2><ServiceRows list={more} /><Link className="link" href="/poslugy/">Усі послуги</Link></div></section>
    </>
  );
}
