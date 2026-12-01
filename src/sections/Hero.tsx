import { Button } from '@/components/ui/Button';
import { CONTACT } from '@/lib/config';
import { GENERAL_WHATSAPP_MESSAGE, whatsappLink } from '@/lib/whatsapp';
import { HeroMock } from './HeroMock';
import styles from './Hero.module.css';

function SparkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Mobile: título → texto → botões → ilustração. Desktop: texto à esquerda, ilustração à direita.
 * A ordem visual muda só por CSS (grid areas); a ordem do DOM segue a leitura.
 */
export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.grid}>
        <div className={styles.copy}>
          <div className={styles.heading}>
            <p className={`${styles.badge} ${styles.fade}`}>
              <SparkIcon />
              Agendamentos inteligentes
            </p>
            <h1 id="hero-title" className={`${styles.title} ${styles.rise}`} style={{ ['--d' as string]: '0ms', ['--y' as string]: '22px' }}>
              Seu negócio <em>no automático</em>
            </h1>
          </div>

          <p className={`${styles.lead} ${styles.rise}`} style={{ ['--d' as string]: '90ms', ['--y' as string]: '14px' }}>
            Agendamento online e organização de clientes. Mais tempo para você, mais praticidade para os seus clientes.
          </p>

          <div className={`${styles.actions} ${styles.rise}`} style={{ ['--d' as string]: '160ms', ['--y' as string]: '10px' }}>
            {CONTACT.hasWhatsApp ? (
              <>
                <Button arrow href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  Falar no WhatsApp
                </Button>
                <Button href="#catalogo" variant="secondary">
                  Ver catálogo
                </Button>
              </>
            ) : (
              <Button arrow href="#catalogo">
                Ver catálogo
              </Button>
            )}
          </div>
        </div>

        <div className={`${styles.visual} ${styles.rise}`} style={{ ['--d' as string]: '120ms', ['--y' as string]: '32px' }}>
          <HeroMock />
        </div>
      </div>
    </section>
  );
}
