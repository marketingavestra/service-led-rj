'use client';
import { useEffect } from 'react';
import styles from './Services.module.css';

const WA = 'https://wa.me/5521970334513?text=Ola%2C%20vim%20pelo%20site%20e%20gostaria%20de%20um%20orcamento';

const SERVICES = [
  {
    num: '01',
    title: 'Residencial',
    desc: 'Salas, quartos, cozinhas, areas externas. LED que valoriza o imovel e reduz o consumo de energia.',
    tags: ['Fita LED', 'Spot embutido', 'Iluminacao de destaque'],
  },
  {
    num: '02',
    title: 'Comercial',
    desc: 'Lojas, restaurantes, escritorios, clinicas. Iluminacao que vende, acolhe e comunica a identidade do negocio.',
    tags: ['Trilho de spot', 'Painel LED', 'Iluminacao de vitrine'],
  },
  {
    num: '03',
    title: 'Eventos',
    desc: 'Casamentos, festas, eventos corporativos. Cenografia de luz que cria atmosfera e impressiona os convidados.',
    tags: ['Luz cenigrafica', 'LED RGB', 'Efeitos especiais'],
  },
  {
    num: '04',
    title: 'Manutencao',
    desc: 'Substituicao, reparo e atualizacao de sistemas LED. Atendimento rapido com garantia de 1 ano em toda instalacao.',
    tags: ['Diagnostico gratuito', 'Pecas originais', 'Garantia 1 ano'],
  },
];

export default function Services() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section} id="servicos">
      <div className={`${styles.inner} wrap`}>
        <div className={`${styles.header} reveal`}>
          <span className={styles.eyebrow}>Servicos</span>
          <h2 className={styles.h2}>
            O que a gente faz.
          </h2>
        </div>

        <div className={styles.list}>
          {SERVICES.map((s, i) => (
            <a
              key={s.num}
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.row} reveal`}
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <span className={styles.num}>{s.num}</span>
              <div className={styles.rowMain}>
                <h3 className={styles.rowTitle}>{s.title}</h3>
                <p className={styles.rowDesc}>{s.desc}</p>
                <div className={styles.tags}>
                  {s.tags.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
              <span className={styles.arrow} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
