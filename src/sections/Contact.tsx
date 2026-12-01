import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { CONTACT } from '@/lib/config';
import { GENERAL_WHATSAPP_MESSAGE, whatsappLink } from '@/lib/whatsapp';
import styles from './Contact.module.css';

function Arrow() {
  return (
    <svg className={styles.arrow} width="28" height="14" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Contact() {
  return (
    <section id="contato" className={styles.section} aria-labelledby="contato-title">
      <Container>
        <div className={styles.grid}>
          <div>
            <h2 id="contato-title" className={styles.title}>
              Vamos conversar sobre o seu <em>negócio?</em>
            </h2>
            <p className={styles.lead}>Fale com a lyber e descubra como deixar o seu negócio no automático.</p>
            {CONTACT.hasWhatsApp ? (
              <div className={styles.cta}>
                <Button arrow href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  Falar no WhatsApp
                </Button>
              </div>
            ) : null}
          </div>

          <ul className={styles.links}>
            {CONTACT.hasWhatsApp && (
              <li>
                <a
                  className={styles.link}
                  href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className={styles.label}>WhatsApp</span>
                  <span className={styles.value}>{CONTACT.whatsappDisplay}</span>
                  <Arrow />
                </a>
              </li>
            )}
            {CONTACT.hasInstagram && (
              <li>
                <a className={styles.link} href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">
                  <span className={styles.label}>Instagram</span>
                  <span className={styles.value}>@{CONTACT.instagramHandle}</span>
                  <Arrow />
                </a>
              </li>
            )}
          </ul>
        </div>
      </Container>
    </section>
  );
}
