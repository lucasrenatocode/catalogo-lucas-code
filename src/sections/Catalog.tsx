import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CATALOG, type CatalogItem } from '@/data/catalog';
import { CONTACT } from '@/lib/config';
import { formatBRL } from '@/lib/format';
import { GENERAL_WHATSAPP_MESSAGE, productWhatsAppMessage, whatsappLink } from '@/lib/whatsapp';
import styles from './Catalog.module.css';

/** Imagens em src/assets/catalog, indexadas pelo nome do arquivo. */
const images = import.meta.glob('../assets/catalog/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const imageByName = new Map(Object.entries(images).map(([path, url]) => [path.split('/').pop() as string, url]));

function Card({ item }: { item: CatalogItem }) {
  const src = item.image ? imageByName.get(item.image) : undefined;
  return (
    <li className={styles.card}>
      <div className={styles.media}>
        {src ? (
          <img src={src} alt="" loading="lazy" decoding="async" className={styles.img} />
        ) : (
          <span className={styles.monogram} aria-hidden="true">
            {item.name.charAt(0)}
          </span>
        )}
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{item.name}</h3>
        {item.description ? <p className={styles.desc}>{item.description}</p> : null}
        <p className={styles.price}>
          {item.price !== undefined ? formatBRL(item.price) : 'Sob consulta'}
          {item.priceNote ? <span className={styles.note}> {item.priceNote}</span> : null}
        </p>
        {CONTACT.hasWhatsApp ? (
          <Button
            size="sm"
            variant="secondary"
            href={whatsappLink(productWhatsAppMessage(item.name))}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir pelo WhatsApp
          </Button>
        ) : null}
      </div>
    </li>
  );
}

/** Estado vazio com cara de vitrine: três cartões-fantasma onde os produtos vão aparecer. */
function EmptyCatalog() {
  return (
    <div className={styles.emptyWrap}>
      <ul className={styles.ghosts} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <li key={i} className={styles.ghost}>
            <span className={styles.ghostMedia} />
            <span className={styles.ghostLine} style={{ width: '58%' }} />
            <span className={styles.ghostLine} style={{ width: '82%' }} />
            <span className={styles.ghostPill} />
          </li>
        ))}
      </ul>
      <div className={styles.emptyText}>
        <h3 className={styles.emptyTitle}>Catálogo em breve</h3>
        <p>Estamos montando as opções. Enquanto isso, conte o que o seu negócio precisa.</p>
        {CONTACT.hasWhatsApp ? (
          <Button arrow href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export function Catalog() {
  return (
    <section id="catalogo" className={styles.section} aria-labelledby="catalogo-title">
      <Container>
        <SectionHeading
          id="catalogo-title"
          title={
            <>
              Nosso <em>catálogo</em>
            </>
          }
          lead="Conheça o que a lyber oferece para deixar o seu negócio no automático."
        />
        {CATALOG.length === 0 ? (
          <EmptyCatalog />
        ) : (
          <ul className={styles.grid}>
            {CATALOG.map((item) => (
              <Card key={item.name} item={item} />
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
