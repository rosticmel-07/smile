import Link from 'next/link';
import { SERVICES, price } from '../services';
import { PageTop, Pain, Cta } from '../ui/Blocks';
import { Arrow } from '../ui/Icons';
export const metadata = { title: 'Послуги' };
// Людина знає симптом, а не назву процедури: спершу вибір «що турбує», далі повний перелік.
const FEEL = [
  ['Болить зуб', 'likuvannya-kanaliv'], ['Реагує на\u00a0холодне', 'likuvannya-kariesu'], ['Відколовся зуб', 'restavratsiya-zubiv'], ['Кровлять ясна', 'likuvannya-yasen'],
  ['Немає зуба', 'implantatsiya'], ['Хочу світліші зуби', 'vidbilyuvannya'], ['Росте зуб мудрості', 'vydalennya-zubiv'], ['Давно не\u00a0був у\u00a0стоматолога', 'profesiyna-hihiyena'],
];
export default function Page() {
  const groups = [...new Set(SERVICES.map((s) => s.group))];
  return (
    <>
      <PageTop title="Що вас турбує?" className="ih--feel">
        <div className="feel">{FEEL.map(([t, s]) => <Link key={t} href={`/poslugy/${s}/`}>{t}<Arrow /></Link>)}</div>
      </PageTop>
      <section className="sec wrap all">
        {groups.map((g) => (
          <div key={g} className="all__g"><h2>{g}</h2>
            <div>{SERVICES.filter((s) => s.group === g).map((s) => (
              <Link key={s.slug} href={`/poslugy/${s.slug}/`} className="all__s"><img src={s.img} alt="" style={{ objectPosition: s.pos }} loading="lazy" /><span><b>{s.title}</b>{s.line}</span><em>{price(s)}</em></Link>
            ))}</div>
          </div>
        ))}
        <div className="all__end"><p>Не знаєте, що саме потрібно? Почніть з&nbsp;огляду.</p><Cta service="konsultatsiya">Записатися на&nbsp;консультацію</Cta></div>
      </section>
      <Pain />
    </>
  );
}
