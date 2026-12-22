import { DOCTORS } from '../client';
import { PageTop, Doctors, Pain, Cta } from '../ui/Blocks';
import Clip from '../ui/Clip';
export const metadata = { title: 'Лікарі' };
export default function Page() {
  return (
    <>
      <PageTop title={'Оберіть лікарку\nдо\u00a0візиту'} lead="Подивіться, як вони пояснюють, і запишіться до тієї, з якою вам спокійно." />
      <section className="sec sec--top wrap"><Doctors /></section>
      <section className="talk wrap">
        <h2 className="h2">Послухайте їх</h2>
        <div className="talk__row">{DOCTORS.map((d) => <Clip key={d.id} id={d.clip} />)}</div>
        <Cta>Записатися на&nbsp;прийом</Cta>
      </section>
      <Pain />
    </>
  );
}
