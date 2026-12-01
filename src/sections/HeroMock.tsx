import { useEffect, useState } from 'react';
import styles from './HeroMock.module.css';

const WEEK = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const DAYS = [26, 27, 28, 29, 30, 31];
const SLOTS = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

/**
 * Roteiro da demonstração (ms em cada passo):
 * 0 → horário 09:00 marcado · 1 → troca para 14:00 · 2 → confirmado (aviso + agenda do dia) → recomeça.
 * Só opacity/transform mudam na tela. Com "reduzir movimento" fica parado no passo final.
 */
type Step = { slot: number; done: boolean; ms: number };
const STEPS: Step[] = [
  { slot: 0, done: false, ms: 2800 },
  { slot: 3, done: false, ms: 1700 },
  { slot: 3, done: true, ms: 3400 },
];
const LAST = STEPS[STEPS.length - 1] as Step;

function useDemo() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(STEPS.length - 1);
      return;
    }
    let timer = 0;
    let current = 0;
    const tick = () => {
      timer = window.setTimeout(() => {
        current = (current + 1) % STEPS.length;
        setStep(current);
        tick();
      }, (STEPS[current] ?? LAST).ms);
    };
    const onVisibility = () => {
      window.clearTimeout(timer);
      if (!document.hidden) tick();
    };
    tick();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return STEPS[step] ?? LAST;
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Ilustração do app de agendamento (decorativa: nada aqui é dado real). */
export function HeroMock() {
  const { slot, done } = useDemo();

  return (
    <div className={styles.stage} aria-hidden="true">
      <span className={styles.glow} />

      {/* Camada de trás: agenda do dia */}
      <div className={styles.agenda}>
        <p className={styles.agendaTitle}>Agenda de hoje</p>
        <div className={styles.row}>
          <span className={styles.time}>09:00</span>
          <span className={styles.bar} style={{ width: '70%' }} />
        </div>
        <div className={styles.row}>
          <span className={styles.time}>11:00</span>
          <span className={styles.bar} style={{ width: '48%' }} />
        </div>
        <div className={styles.row} data-new={done}>
          <span className={styles.time}>14:00</span>
          <span className={styles.barFree} />
          <span className={`${styles.bar} ${styles.barNew}`} style={{ width: '62%' }} />
        </div>
      </div>

      {/* Celular */}
      <div className={styles.phone}>
        <span className={styles.notch} />
        <p className={styles.label}>Escolha um dia</p>
        <div className={styles.week}>
          {WEEK.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className={styles.days}>
          {DAYS.map((d, i) => (
            <span key={d} data-on={i === 3}>
              {d}
            </span>
          ))}
        </div>

        <p className={styles.label}>Escolha um horário</p>
        <div className={styles.slots}>
          {SLOTS.map((t, i) => (
            <span key={t} className={styles.slot} data-on={i === slot}>
              {t}
            </span>
          ))}
        </div>

        <span className={styles.cta}>
          <span className={styles.ctaIdle} data-hidden={done}>
            Confirmar agendamento
          </span>
          <span className={styles.ctaDone} data-hidden={!done}>
            <Check /> Agendado
          </span>
        </span>
      </div>

      {/* Aviso que chega quando confirma */}
      <div className={styles.toast} data-on={done}>
        <span className={styles.toastIcon}>
          <Check />
        </span>
        <span className={styles.toastText}>
          <strong>Novo agendamento</strong>
          <small>Quinta, 14:00</small>
        </span>
      </div>
    </div>
  );
}
