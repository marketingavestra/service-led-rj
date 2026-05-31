'use client';
import { useState, useEffect } from 'react';
import styles from './FAQ.module.css';

const FAQS = [
  {
    q: 'Quanto tempo leva uma instalacao?',
    a: 'Depende do escopo. Uma sala de estar leva entre 4 e 8 horas. Um apartamento completo, 1 a 2 dias. Projetos comerciais maiores sao orçados individualmente com cronograma detalhado.',
  },
  {
    q: 'Voces atendem em qual regiao do RJ?',
    a: 'Atendemos toda a cidade do Rio de Janeiro e regiao metropolitana. Zona Sul, Barra da Tijuca, Zona Norte, Centro e Grande Rio. Entre em contato para confirmar disponibilidade na sua localidade.',
  },
  {
    q: 'A instalacao tem garantia?',
    a: 'Sim. Toda instalacao feita pela Service Led tem garantia de 1 ano. Isso cobre defeitos de mao de obra e falhas nos componentes instalados.',
  },
  {
    q: 'Qual a diferenca entre LED residencial e comercial?',
    a: 'No residencial, o foco e o conforto visual, reducao de energia e estetica do ambiente. No comercial, entram fatores como iluminancia necessaria por norma, temperatura de cor que favorece produto ou servico, e durabilidade para uso intenso.',
  },
  {
    q: 'Voces fazem projeto antes da instalacao?',
    a: 'Sim. Para projetos medios e grandes, fazemos uma visita tecnica, levantamento do espaco e proposta com Memorial Descritivo antes de qualquer instalacao.',
  },
  {
    q: 'Como solicito um orcamento?',
    a: 'Pelo WhatsApp, direto com o Nivaldo. Envie fotos do espaco, descricao do que precisa e sua localizacao. O orcamento retorna em ate 24 horas.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section} id="faq">
      <div className={`${styles.inner} wrap`}>
        <div className={`${styles.header} reveal`}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.h2}>Perguntas frequentes.</h2>
        </div>

        <div className={styles.list}>
          {FAQS.map((item, i) => (
            <div
              key={i}
              className={`${styles.item} ${open === i ? styles.open : ''} reveal`}
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <button
                className={styles.question}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{item.q}</span>
                <span className={styles.icon} aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </span>
              </button>
              <div className={styles.answer}>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
