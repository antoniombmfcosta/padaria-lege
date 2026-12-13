import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BAKERY_INFO, TIMELINE_STEPS } from '../data/bakeryData';

export default function HistoryPage() {
  return (
    <>
      <section className="page-hero-band">
        <div className="container">
          <span className="eyebrow">Nossa História · Desde {BAKERY_INFO.foundedYear}</span>
          <h1 className="page-title">A memória afetiva de Atibaia em forma de pão.</h1>
          <p className="lead-text">
            Mais do que números no calendário, carregar o título de padaria mais antiga da cidade significa manter vivo o ritual da primeira fornada da manhã e o carinho em cada receita.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="timeline-grid">
            {TIMELINE_STEPS.map((step) => (
              <article className="timeline-card" key={step.year}>
                <div className="timeline-year">{step.year}</div>
                <h2 className="serif-title" style={{ fontSize: '1.45rem' }}>
                  {step.title}
                </h2>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="container">
          <div className="editorial-split">
            <div className="editorial-image-frame">
              <img
                src="./images/menu-cafe.jpg"
                alt="Café da manhã tradicional na Padaria Legè em Atibaia"
              />
              <span className="editorial-caption-pill">
                Ritual da manhã · Pão na chapa e café fresco
              </span>
            </div>
            <div>
              <span className="eyebrow">O Ofício da Madrugada</span>
              <h2 className="section-heading">
                Antes da cidade despertar, o forno já está aceso.
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
                O trabalho na Padaria Legè começa quando as ruas de Atibaia ainda estão em silêncio. É nesse ritmo disciplinado que a massa descansa no tempo certo, os recheios são preparados do zero e a vitrine ganha cor antes das 6h da manhã.
              </p>
              <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
                Essa combinação de constância e afeto explica por que tantas famílias seguem escolhendo a Legè para o café cotidiano e para as datas especiais.
              </p>
              <Link to="/cardapio" className="btn btn-primary">
                Conhecer o Cardápio
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
