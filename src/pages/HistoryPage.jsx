import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import { BAKERY_INFO, HISTORY_CHAPTERS } from '../data/bakeryData';

export default function HistoryPage() {
  return (
    <>
      <section className="page-hero-band">
        <div className="container">
          <span className="eyebrow">Nossa História · Desde {BAKERY_INFO.foundedYear}</span>
          <h1 className="page-title">
            Desde 1908, a memória afetiva de Atibaia em forma de pão.
          </h1>
          <p className="lead-text">
            Nascida das mãos do imigrante italiano <strong>{BAKERY_INFO.founder}</strong>, a Padaria Legè mantém o forno a lenha aceso há mais de um século unindo tradição europeia e hospitalidade atibaiense.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="archival-photo-showcase">
            <div className="archival-photo-frame">
              <img
                src="./images/history-cart-1908.jpg"
                alt="Registro histórico da antiga carroça de entregas da Padaria Legè em Atibaia"
              />
            </div>
            <div className="archival-photo-caption">
              <span>
                <strong>Acervo Histórico · Padaria Legè:</strong> Antiga carroça de entregas percorrendo as ruas de Atibaia nos primeiros anos da padaria.
              </span>
              <span>Registro preservado · Desde 1908</span>
            </div>
          </div>

          <div className="timeline-grid">
            {HISTORY_CHAPTERS.map((chapter) => (
              <article className="timeline-card" key={chapter.num}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>
                    {chapter.era}
                  </span>
                  <span className="timeline-year" style={{ fontSize: '1.5rem', marginBottom: 0, opacity: 0.45 }}>
                    {chapter.num}
                  </span>
                </div>
                <h2 className="serif-title" style={{ fontSize: '1.55rem', marginBottom: 14 }}>
                  {chapter.title}
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {chapter.paragraphs.map((text, idx) => (
                    <p key={idx} style={{ color: 'var(--text-muted)', margin: 0 }}>
                      {text}
                    </p>
                  ))}
                </div>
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
                src="./images/hero-bakery.jpg"
                alt="Fornada artesanal saindo do forno a lenha da Padaria Legè"
              />
              <span className="editorial-caption-pill">
                Forno a lenha aceso todos os dias · Tradição desde 1908
              </span>
            </div>
            <div>
              <span className="eyebrow">
                <Flame size={14} />
                Raízes Italianas &amp; Forno a Lenha
              </span>
              <h2 className="section-heading">
                Com tempo, com fogo e com carinho em cada receita.
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
                Expandir, para nós, não é mudar quem somos. É levar mais longe o sabor de uma história centenária, preservando o ritual da primeira fornada da manhã enquanto abraçamos novas gerações e experiências digitais.
              </p>
              <div className="quote-box" style={{ marginTop: 18, marginBottom: 26, backgroundColor: '#FFFFFF' }}>
                <p>
                  “Porque na Legè cada fornada carrega mais de um século de tradição — e o começo de muitas histórias ainda por vir.”
                </p>
                <span>Legado de {BAKERY_INFO.founder} · Atibaia/SP</span>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/cardapio" className="btn btn-primary">
                  Explorar o Cardápio
                  <ArrowRight size={16} />
                </Link>
                <Link to="/unidades" className="btn btn-secondary">
                  Visitar nossas unidades
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
