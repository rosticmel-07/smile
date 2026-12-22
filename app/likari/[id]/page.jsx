import { DOCTORS, CLIPS, doctor } from '../../client';
import { SERVICES } from '../../services';
import RevealText from '../../pro/RevealText';
import { PageTop, Doctors, ServiceRows, Cta } from '../../ui/Blocks';
import Slots from '../../ui/Slots';
import Clip from '../../ui/Clip';

export const dynamicParams = false;
export const generateStaticParams = () => DOCTORS.map(({ id }) => ({ id }));
export async function generateMetadata({ params }) { const d = doctor((await params).id); return { title: d.short, description: d.lead }; }

export default async function Page({ params }) {
  const d = doctor((await params).id);
  const clip = CLIPS[d.clip];
  return (
    <>
      <PageTop back={['Усі лікарі', '/likari/']} title={d.name} lead={d.lead} img={d.hero} pos={d.heroPos} alt={d.heroAlt} className="ih--doc">
        <div className="near"><h2>Найближчі вільні години</h2><Slots docs={[d.id]} doctor={d.id} /></div>
        <Cta doctor={d.id}>Записатися {d.to}</Cta>
      </PageTop>
      <section className="words wrap sec">
        <Clip id={d.clip} />
        <figure><RevealText as="blockquote" className="words__q">{`«${clip.quote}»`}</RevealText><figcaption>{d.id === 'diana-anatska' ? 'Діана Анацька' : 'Лікарка'} у&nbsp;відео клініки</figcaption></figure>
      </section>
      <section className="srv srv--one">
        <div className="srv__l"><RevealText as="h2" className="h2">З чим до неї йдуть</RevealText><ServiceRows list={SERVICES.filter((s) => s.docs.includes(d.id))} /></div>
      </section>
      <section className="sec wrap"><h2 className="h2">Інші лікарки</h2><Doctors list={DOCTORS.filter((x) => x.id !== d.id)} wide={false} /></section>
    </>
  );
}
