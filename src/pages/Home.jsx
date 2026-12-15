import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Clock, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { BAKERY_INFO, MENU_ITEMS } from '../data/bakeryData';

const PILLARS = [
  {
    stat: '1908',
    label: 'Raízes em Atibaia',
    desc: 'Fundada por Basílio Pedro Legè com tradição artesanal italiana.',
  },
  {
    stat: 'Lenha',
    label: 'Forno aceso todo dia',
    desc: 'O calor que garante casca crocante e sabor inesquecível.',
  },
  {
    stat: '2 Lojas',
    label: 'Centro & Alameda',
    desc: 'Av. da Saudade, 163 e Al. Prof. Lucas Nogueira Garcez, 1677.',
  },
  {
    stat: '17+',
    label: 'Clássicos & Brunch',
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
            <span className="hero-badge">
              <Sparkles size={13} />
              Patrimônio vivo de Atibaia · Desde {BAKERY_INFO.foundedYear}
            </span>
            <h1 className="hero-title">
              Mais de um século tirando memórias <em>quentinhas</em> do forno a lenha.
            </h1>
            <p className="hero-subtitle">
              A mais antiga padaria de Atibaia nasceu das mãos de Basílio Pedro Legè e segue unindo raízes italianas, panificação artesanal e novas gerações à mesa.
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

      <div className="container">
        <div className="pillars-grid">
          {PILLARS.map((pillar) => (
            <div className="pillar-card" key={pillar.stat}>
              <div className="pillar-stat">{pillar.stat}</div>
              <div className="pillar-label">{pillar.label}</div>
              <p className="pillar-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="editorial-split">
            <div>
              <span className="eyebrow">Nossa História · Desde 1908</span>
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
              <span className="eyebrow">Destaques do Cardápio</span>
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
                    <span className="menu-card-category">{item.category}</span>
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
          <div className="two-col-grid">
            <div className="surface-card-warm">
              <div className="icon-badge">
                <Camera size={22} />
              </div>
              <span className="eyebrow">Programa de Criadores · UGC</span>
              <h3 className="serif-title" style={{ fontSize: '1.85rem' }}>
                Crie conteúdo com a Legè
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
                Você cria vídeos autênticos de gastronomia, rotina ou lifestyle em Atibaia e região? Conheça nosso programa de criadores com Kit de Mídia oficial, degustação na loja e remuneração de R$ 300 a R$ 600.
              </p>
              <Link to="/criadores" className="btn btn-primary">
                Quero me candidatar
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="surface-card">
              <div className="icon-badge">
                <UtensilsCrossed size={22} />
              </div>
              <span className="eyebrow">Atibaia · Duas Unidades</span>
              <h3 className="serif-title" style={{ fontSize: '1.85rem' }}>
                Venha tomar um café conosco
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>
                <strong>Centro:</strong> {BAKERY_INFO.locations[0].address}
                <br />
                <strong>Alameda:</strong> {BAKERY_INFO.locations[1].address}
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', color: 'var(--accent-terracotta)', fontWeight: 600, marginBottom: 22 }}>
                <Clock size={16} />
                {BAKERY_INFO.hours}
              </p>
              <Link to="/unidades" className="btn btn-secondary">
                <MapPin size={16} />
                Como chegar
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
