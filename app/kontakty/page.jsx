import { CONTACT } from '../client';
import { PageTop, Visit, Pain, Cta } from '../ui/Blocks';
export const metadata = { title: 'Контакти' };
export default function Page() {
  return (
    <>
      <PageTop title={'Кременчук,\nСоборна,\u00a027'} lead="Запишіться онлайн за хвилину або зателефонуйте.">
        <div className="hx__cta"><Cta>Записатися на&nbsp;прийом</Cta><a className="link" href={CONTACT.route} target="_blank" rel="noreferrer">Прокласти маршрут</a></div>
      </PageTop>
      <Visit title={'Коли приходити'} />
      <Pain />
    </>
  );
}
