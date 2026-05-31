'use client';
import { useState, useEffect } from 'react';
import styles from './Contact.module.css';

const WA = 'https://wa.me/5521970334513?text=Ola%2C%20vim%20pelo%20site%20e%20gostaria%20de%20um%20orcamento';

export default function Contact() {
  const [nome, setNome] = useState('');
  const [phone, setPhone] = useState('');
  const [servico, setServico] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, whatsapp: phone, servico }),
      });
      setSent(true);
    } catch {
      setSent(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.section} id="contato">
      <div className={styles.glow} aria-hidden="true" />
      <div className={`${styles.inner} wrap`}>
        <div className={`${styles.left} reveal`}>
          <span className={styles.eyebrow}>Contato</span>
          <h2 className={styles.h2}>
            Pronto para transformar seu espaco?
          </h2>
          <p className={styles.sub}>
            Envie uma mensagem pelo formulario ou fale diretamente pelo WhatsApp. O orcamento chega em ate 24 horas.
          </p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className={styles.waBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Falar pelo WhatsApp
          </a>
          <div className={styles.info}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Localizacao</span>
              <span>Rio de Janeiro, RJ</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Telefone</span>
              <span>(21) 97033-4513</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Horario</span>
              <span>Seg - Sab, 8h as 18h</span>
            </div>
          </div>
        </div>

        <div className={`${styles.right} reveal`} style={{ transitionDelay: '.15s' }}>
          {sent ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13L9 17L19 7" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <h3>Mensagem enviada.</h3>
              <p>Retornamos em ate 24 horas com o orcamento.</p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className={styles.successWa}>
                Ou fale agora pelo WhatsApp
              </a>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="nome">Nome</label>
                <input
                  id="nome"
                  className={styles.input}
                  type="text"
                  placeholder="Seu nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                  maxLength={100}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="phone">WhatsApp</label>
                <input
                  id="phone"
                  className={styles.input}
                  type="tel"
                  placeholder="(21) 9 0000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  maxLength={20}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="servico">Servico</label>
                <select
                  id="servico"
                  className={styles.input}
                  value={servico}
                  onChange={(e) => setServico(e.target.value)}
                >
                  <option value="">Selecione</option>
                  <option value="residencial">Residencial</option>
                  <option value="comercial">Comercial</option>
                  <option value="evento">Evento</option>
                  <option value="manutencao">Manutencao</option>
                </select>
              </div>
              <button type="submit" className={styles.submit} disabled={loading}>
                {loading ? 'Enviando...' : 'Solicitar orcamento'}
                {!loading && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
