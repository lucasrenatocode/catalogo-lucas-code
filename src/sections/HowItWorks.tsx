import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './HowItWorks.module.css';

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Três fragmentos de interface (decorativos). */
function PickFragment() {
  return (
    <div className={styles.frag} aria-hidden="true">
      <div className={styles.chips}>
        {['26', '27', '28', '29', '30'].map((d) => (
          <span key={d} data-on={d === '29'}>
            {d}
          </span>
        ))}
      </div>
      <div className={styles.pills}>
        {['09:00', '10:00', '14:00', '15:00'].map((t) => (
          <span key={t} data-on={t === '14:00'}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ConfirmFragment() {
  return (
    <div className={`${styles.frag} ${styles.center}`} aria-hidden="true">
      <span className={styles.badgeOk}>
        <Check />
      </span>
      <p className={styles.fragTitle}>Horário reservado</p>
      <p className={styles.fragSub}>Quinta, 14:00</p>
    </div>
  );
}

function ControlFragment() {
  return (
    <div className={styles.frag} aria-hidden="true">
      {[
        ['09:00', 74],
        ['11:00', 52],
        ['14:00', 64],
      ].map(([t, w], i) => (
        <div key={t} className={styles.line}>
          <span className={styles.lineTime}>{t}</span>
          <span className={styles.lineBar} data-hot={i === 2} style={{ width: `${w}%` }} />
        </div>
      ))}
    </div>
  );
}

const STEPS = [
  {
    n: '01',
    title: 'O cliente escolhe',
    text: 'Ele vê os dias e horários livres e marca sozinho, pelo celular, a qualquer hora.',
    visual: <PickFragment />,
  },
  {
    n: '02',
    title: 'Tudo confirmado',
    text: 'O horário é reservado na hora. Ninguém marca em cima de ninguém.',
    visual: <ConfirmFragment />,
  },
  {
    n: '03',
    title: 'Você no controle',
    text: 'A agenda e os clientes ficam organizados num só lugar, e o seu dia fica claro.',
    visual: <ControlFragment />,
  },
] as const;

export function HowItWorks() {
  return (
    <section id="como-funciona" className={styles.section} aria-labelledby="como-title">
      <Container>
        <SectionHeading
          id="como-title"
          title={
            <>
              Agenda online, <em>sem vai e volta</em>
            </>
          }
          lead="Menos mensagens para marcar horário, mais tempo para o que importa no seu negócio."
        />
        <ol className={styles.list}>
          {STEPS.map((s) => (
            <li key={s.n} className={styles.card}>
              <div className={styles.visual}>{s.visual}</div>
              <div className={styles.body}>
                <span className={styles.num}>{s.n}</span>
                <h3 className={styles.title}>{s.title}</h3>
                <p className={styles.text}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
