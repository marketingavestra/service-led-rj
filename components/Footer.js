import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} wrap`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.dot} />
            <span className={styles.name}>Service Led</span>
          </div>
          <nav className={styles.nav} aria-label="Rodape">
            <a href="#servicos">Servicos</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#faq">FAQ</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className={styles.social}>
            <a
              href="https://www.instagram.com/serviceled.rj/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
              @serviceled.rj
            </a>
            <a
              href="https://www.tiktok.com/@nivaldo.lacerda.q"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="TikTok"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9a8.16 8.16 0 0 0 4.77 1.52V7.08a4.85 4.85 0 0 1-1-.39z"/>
              </svg>
              @nivaldo.lacerda.q
            </a>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>Rio de Janeiro, RJ · (21) 97033-4513</p>
          <p>© {year} Service Led. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
