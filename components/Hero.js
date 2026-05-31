'use client';
import { useEffect } from 'react';
import styles from './Hero.module.css';

const WA = 'https://wa.me/5521970334513?text=Ola%2C%20vim%20pelo%20site%20e%20gostaria%20de%20um%20orcamento';

export default function Hero() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.glowSecondary} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.tag}>
          <span className={styles.tagDot} />
          Rio de Janeiro, RJ
        </div>

        <h1 className={styles.h1}>
          <span className={styles.h1Line}>Luz que</span>
          <span className={styles.h1Line}>transforma</span>
          <span className={`${styles.h1Line} ${styles.h1Accent}`}>ambientes.</span>
        </h1>

        <p className={styles.sub}>
          Instalacao LED residencial, comercial e para eventos. Trabalho que aparece. Resultado que fica.
        </p>

        <div className={styles.actions}>
          <a href={WA} target="_blank" rel="noopener noreferrer" className={styles.ctaPrimary}>
            Pedir orcamento
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#portfolio" className={styles.ctaSecondary}>
            Ver projetos
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.meta}>
          <span>+200 projetos</span>
          <span className={styles.metaDot} />
          <span>5 anos de experiencia</span>
          <span className={styles.metaDot} />
          <span>1 ano de garantia</span>
        </div>
        <a href="#servicos" className={styles.scrollDown} aria-label="Rolar para baixo">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 3V15M9 15L4 10M9 15L14 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </section>
  );
}
