import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <p className={styles.copy}>© {new Date().getFullYear()} lyber. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
