import Link from 'next/link';
import { HERO, PROOF, FIRST } from './client';
import { SERVICES } from './services';
import RevealText from './pro/RevealText';
import { Top } from './ui/Header';
import { Cta, Doctors, ServiceRows, Pain, Reviews, Visit } from './ui/Blocks';
import { GlassScroll } from './ui/Glass';

export default function Page() {
  return (
    <>
      <section className="hx">
        <picture className="hx__ph">
          <source media="(max-width: 899px)" srcSet="/img/v3/hero-m.jpg" />
          <img src="/img/v3/hero.jpg" alt="Лікарка клініки Smile усміхається на тлі матового скла" fetchPriority="high" />
        </picture>
        <Top />
        <div className="hx__copy">
          <RevealText as="h1" when="load" delay={0.25}>{HERO.title}</RevealText>
          <div className="hx__low">
            <p className="hx__lead">{HERO.lead}</p>
            <div className="hx__cta"><Cta>{HERO.cta}</Cta><Link className="link" href="/likari/">Обрати лікаря</Link></div>
          </div>
        </div>
        <figure className="say">
          <blockquote>{PROOF.quote}</blockquote>
          <figcaption>{PROOF.by}</figcaption>
          <footer><b>{PROOF.value}</b><span>{PROOF.text}</span></footer>
        </figure>
      </section>

      <section className="sec wrap">
        <div className="docs__head">
          <RevealText as="h2" className="h2">{'Подивіться,\nхто вас лікуватиме'}</RevealText>
          <p>На сторінці кожної лікарки є відео, перелік послуг і&nbsp;найближчі вільні години. Познайомитися можна ще до&nbsp;візиту.</p>
        </div>
        <Doctors />
      </section>

      <section className="srv">
        <div className="srv__l">
          <RevealText as="h2" className="h2">{'З чим можна\nприйти'}</RevealText>
          <ServiceRows list={SERVICES.slice(0, 7)} />
          <Link className="link" href="/poslugy/">Усі послуги</Link>
        </div>
        <div className="srv__ph"><img src="/img/v3/kabinet.jpg" alt="Кабінет стоматології Smile у Кременчуці" loading="lazy" /></div>
      </section>

      {/* Кадр з обточеним зубом лишаємо на сторінці робіт: головна обіцяє «не страшно» */}
      <GlassScroll id="koronka" only={['До', 'Корекція', 'Після']} more={<Link className="link" href="/roboty/">Уся робота, етап за&nbsp;етапом</Link>}>
        <h2 className="h2">Коронка не&nbsp;збіглася за&nbsp;відтінком. Ми&nbsp;відправили її на&nbsp;доопрацювання</h2>
      </GlassScroll>

      <Pain />
      <Reviews />

      <section className="first">
        <div className="first__ph"><img src="/img/v3/khol.jpg" alt="Хол клініки: світлі крісла, мармурова підлога й матове скло" loading="lazy" /></div>
        <div className="first__t">
          <RevealText as="h2" className="h2">{'Як пройде\nперший візит'}</RevealText>
          <ol>{FIRST.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
          <Cta service="konsultatsiya">Записатися на&nbsp;консультацію</Cta>
        </div>
      </section>

      <Visit title={'Ми в\u00a0центрі,\nна\u00a0Соборній,\u00a027'} />
    </>
  );
}
