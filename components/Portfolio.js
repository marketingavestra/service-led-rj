'use client';
import { useEffect } from 'react';
import styles from './Portfolio.module.css';

const WA = 'https://wa.me/5521970334513?text=Ola%2C%20vim%20pelo%20site%20e%20gostaria%20de%20um%20orcamento';

const PROJECTS = [
  { id: 1, video: '/video%201.mp4', name: 'Projeto 01', type: 'LED Instalacao', span: 'tall' },
  { id: 2, video: '/video%202.mp4', name: 'Projeto 02', type: 'LED Instalacao', span: 'normal' },
  { id: 3, video: '/video%203.mp4', name: 'Projeto 03', type: 'LED Instalacao', span: 'normal' },
  { id: 4, video: '/video%204.mp4', name: 'Projeto 04', type: 'LED Instalacao', span: 'tall' },
  { id: 5, video: '/video%205.mp4', name: 'Projeto 05', type: 'LED Instalacao', span: 'normal' },
  { id: 6, video: '/video%206.mp4', name: 'Projeto 06', type: 'LED Instalacao', span: 'normal' },
];

export default function Portfolio() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.06 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section} id="portfolio">
      <div className={`${styles.header} wrap`}>
        <div className="reveal">
          <span className={styles.eyebrow}>Portfolio</span>
          <h2 className={styles.h2}>Projetos realizados.</h2>
        </div>
        <p className={`${styles.sub} reveal`}>
          Cada espaco tem uma historia. Cada luz, uma intencao.
        </p>
      </div>

      <div className={styles.grid}>
        {PROJECTS.map((p, i) => (
          <a
            key={p.id}
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.card} ${p.span === 'tall' ? styles.tall : ''} reveal`}
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <video
              className={styles.video}
              src={p.video}
              autoPlay
              muted
              loop
              playsInline
            />
            <div className={styles.overlay}>
              <div className={styles.overlayContent}>
                <span className={styles.overlayType}>{p.type}</span>
                <h3 className={styles.overlayName}>{p.name}</h3>
                <span className={styles.overlayAction}>
                  Solicitar orcamento
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </div>
            <div className={styles.cardInfo}>
              <span className={styles.cardType}>{p.type}</span>
              <span className={styles.cardName}>{p.name}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
