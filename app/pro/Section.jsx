// Одна схема секції на всю сторінку: (підпис) → великий заголовок зліва → короткий текст справа → вміст під ними.
// tone чергуємо: light / dark. Підпис ставити лише тоді, коли він щось повідомляє.
import Reveal from './Reveal';
import RevealText from './RevealText';

const TONE = {
  light: 'bg-light text-dark',
  light2: 'bg-light-2 text-dark',
  dark: 'bg-dark text-light',
};

export default function Section({ id, tone = 'light', label, title, text, action, children, className = '' }) {
  return (
    <section id={id} className={`${TONE[tone] || TONE.light} py-[clamp(72px,10vw,150px)] ${className}`}>
      <div className="wrap">
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            {label && <p className="t-label mb-4">{label}</p>}
            <RevealText as="h2" className="t-h2">{title}</RevealText>
          </div>
          {(text || action) && (
            <Reveal className="md:col-span-4 md:col-start-9">
              {text && <p data-reveal="support" className="t-lead opacity-80">{text}</p>}
              {action && <div data-reveal="support" className="mt-5">{action}</div>}
            </Reveal>
          )}
        </div>
        {children && <div className="mt-[clamp(36px,5vw,72px)]">{children}</div>}
      </div>
    </section>
  );
}
