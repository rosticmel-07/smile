import Link from 'next/link';
import { PRICES, CONSULT, fmt } from '../services';
import { PageTop, Pain, Cta } from '../ui/Blocks';
import Book from '../ui/Book';
import { Plus } from '../ui/Icons';
export const metadata = { title: 'Ціни' };
export default function Page() {
  return (
    <>
      <PageTop title={'Ціну знаєте\nдо\u00a0початку лікування'} lead="Після огляду лікарка називає повну суму й пояснює, з чого вона складається." />
      <section className="sec sec--top wrap price">
        <aside className="promo">
          <h2>Гігієна в&nbsp;грудні</h2>
          <p><b>{fmt(1300)}&nbsp;грн</b><s>{fmt(1500)}&nbsp;грн</s></p>
          <span>До 31&nbsp;грудня. Процедуру варто проходити раз на&nbsp;6&nbsp;місяців.</span>
          <Cta service="profesiyna-hihiyena" className="cta--light">Записатися</Cta>
        </aside>
        <div>
          {PRICES.map((g) => (
            <section key={g.group} className="price__g"><h2>{g.group}</h2>
              <ul>{g.rows.map(([t, p, slug, old, from]) => (
                <li key={t}>{slug === CONSULT.slug ? <span>{t}</span> : <Link href={`/poslugy/${slug}/`}>{t}</Link>}<b>{old ? <s>{fmt(old)}</s> : null}{from ? 'від ' : ''}{fmt(p)}&nbsp;грн</b><Book service={slug} className="sq" aria-label={`Записатися: ${t}`}><Plus /></Book></li>
              ))}</ul>
            </section>
          ))}
          <p className="price__n">Ціни, крім гігієни, наведено як приклад для демо-версії сайту.</p>
        </div>
      </section>
      <Pain />
    </>
  );
}
