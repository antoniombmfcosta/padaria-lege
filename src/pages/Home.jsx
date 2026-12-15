import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Sparkles } from 'lucide-react';
import { BAKERY_INFO, MENU_ITEMS } from '../data/bakeryData';

const HERITAGE_FACTS = [
  {
    stat: '1908',
    label: 'Raízes em Atibaia',
    desc: 'Fundada por Basílio Pedro Legè com tradição artesanal italiana.',
  },
  {
    stat: 'Forno a lenha',
    label: 'Aceso todo dia',
    desc: 'O calor que garante casca crocante e sabor inesquecível.',
  },
  {
    stat: '2 unidades',
    label: 'Centro & Alameda',
    desc: 'Av. da Saudade, 163 e Al. Prof. Lucas Nogueira Garcez, 1677.',
  },
  {
    stat: '17 clássicos',
    label: 'Pães, brunch & doces',
    desc: 'Da fermentação natural aos cannolis e panquecas especiais.',
  },
];

export default function Home() {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured);
  const [expandedId, setExpandedId] = useState(null);

  const openFabio = () => {
    window.dispatchEvent(new CustomEvent('open-fabio-mascot'));
  };

  return (
    <>
      <section className="hero-section">
        <img
          src="./images/hero-bakery.jpg"
          alt="Balcão da Padaria Legè com pães artesanais recém-saídos do forno a lenha"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Mais de um século tirando memórias <em>quentinhas</em> do forno a lenha.
            </h1>
            <p className="hero-subtitle">
              A mais antiga padaria de Atibaia nasceu em 1908 das mãos de Basílio Pedro Legè e segue unindo raízes italianas, panificação artesanal e novas gerações à mesa.
            </p>
            <div className="hero-actions">
              <Link to="/cardapio" className="btn btn-light">
                Explorar Cardápio
                <ArrowRight size={17} />
              </Link>
              <Link to="/historia" className="btn btn-outline-light">
                Nossa História
              </Link>
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={openFabio}
              >
                Falar com o Fábio
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="heritage-band">
        <div className="container">
          <div className="heritage-ledger">
            {HERITAGE_FACTS.map((item) => (
              <div className="heritage-ledger-item" key={item.stat}>
                <div className="pillar-stat">{item.stat}</div>
                <div className="pillar-label">{item.label}</div>
                <p className="pillar-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="editorial-split">
            <div>
              <h2 className="section-heading">
                Tudo começou com um forno a lenha.
              </h2>
              <p className="lead-text" style={{ marginBottom: 18 }}>
                A Padaria Legè nasceu das mãos de <strong>Basílio Pedro Legè</strong>, imigrante italiano que trouxe para Atibaia a tradição da panificação artesanal europeia: receitas originais, ingredientes escolhidos a dedo e cada fornada feita no tempo certo.
              </p>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Avós, pais e netos dividem as mesmas mesas para o pão na chapa, os sonhos açucarados da tarde e os pães doces dos fins de semana — mantendo viva a memória afetiva da cidade.
              </p>

              <div className="quote-box">
                <p>
                  “Seguimos fiéis ao que Basílio começou: fazer pão de verdade, com tempo, com fogo e com carinho em cada receita.”
                </p>
                <span>Padaria Legè · Tradição em Atibaia desde 1908</span>
              </div>

              <div style={{ marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/historia" className="btn btn-primary">
                  Ler história completa
                  <ArrowRight size={16} />
                </Link>
                <Link to="/unidades" className="btn btn-secondary">
                  Ver unidades
                </Link>
              </div>
            </div>

            <div className="editorial-image-frame">
              <img
                src="./images/history-cart-1908.jpg"
                alt="Registro histórico da carroça de entregas da Padaria Legè em Atibaia"
              />
              <span className="editorial-caption-pill">
                Acervo histórico · Entregas da Padaria Legè em Atibaia
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="container">
          <div className="section-head-row">
            <div>
              <h2 className="section-heading" style={{ marginBottom: 6 }}>
                Sabores que unem tradição e brunch
              </h2>
              <p className="lead-text">
                Passe o mouse ou toque em cada prato para descobrir a descrição e o destaque da casa.
              </p>
            </div>
            <Link to="/cardapio" className="btn btn-secondary">
              Ver os 17 itens do cardápio
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="menu-grid">
            {featuredItems.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <article
                  className={`menu-card menu-card-reveal${isExpanded ? ' is-expanded' : ''}`}
                  key={item.id}
                  onClick={() => setExpandedId((prev) => (prev === item.id ? null : item.id))}
                >
                  <div className="menu-card-media">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="menu-card-body">
                    <h3 className="menu-card-title">{item.name}</h3>
                    <div className="menu-card-hint">
                      <span className="hint-desktop">Passe o mouse para detalhes</span>
                      <span className="hint-touch">Toque para ver detalhes</span>
                    </div>
                    <div className="menu-card-drawer">
                      <p className="menu-card-desc">{item.description}</p>
                      <div className="menu-card-highlight-pill">
                        <Sparkles size={13} />
                        <span>{item.tag}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="editorial-split">
            <div>
              <h2 className="section-heading">
                Venha tomar um café conosco em Atibaia
              </h2>
              <p className="lead-text" style={{ marginBottom: 18 }}>
                Esperamos você diariamente com fornadas contínuas, café passado na hora e confeitaria clássica em nossas duas casas na cidade.
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.94rem', color: 'var(--accent-terracotta)', fontWeight: 600, marginBottom: 24 }}>
                <Clock size={16} />
                {BAKERY_INFO.hours}
              </p>
              <Link to="/unidades" className="btn btn-primary">
                <MapPin size={16} />
                Ver endereços e rotas
              </Link>
            </div>

            <div className="locations-ledger">
              {BAKERY_INFO.locations.map((loc) => (
                <div className="locations-ledger-row" key={loc.id}>
                  <h3 className="serif-title" style={{ fontSize: '1.35rem', marginBottom: 6 }}>
                    {loc.name}
                  </h3>
                  <p style={{ fontWeight: 600, margin: '0 0 4px' }}>{loc.address}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: 0 }}>{loc.highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
