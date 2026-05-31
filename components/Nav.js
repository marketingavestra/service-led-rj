'use client';
import { useState, useEffect } from 'react';
import Logo from './Logo';
import styles from './Nav.module.css';

const WA = 'https://wa.me/5521970334513?text=Ola%2C%20vim%20pelo%20site%20e%20gostaria%20de%20um%20orcamento';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`${styles.inner} wrap`}>
        <a href="#" className={styles.logo}>
          <Logo className={styles.logoIcon} />
          <span className={styles.logoText}>Service Led</span>
        </a>
        <div className={styles.links}>
          <a href="#servicos">Servicos</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#faq">FAQ</a>
          <a href="#contato">Contato</a>
        </div>
        <a href={WA} target="_blank" rel="noopener noreferrer" className={styles.cta}>
          Orcamento
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </nav>
  );
}
