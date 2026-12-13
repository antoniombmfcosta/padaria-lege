import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Clock, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { BAKERY_INFO, MENU_ITEMS } from '../data/bakeryData';

const PILLARS = [
  {
    stat: '1908',
    label: 'Raízes em Atibaia',
    desc: 'Tradição centenária que acompanha o crescimento da cidade.',
  },
  {
    stat: '2 Lojas',
    label: 'Centro & Alameda',
    desc: 'Av. da Saudade, 163 e Al. Prof. Lucas Nogueira Garcez, 1677.',
  },
  {
    stat: '25 min',
    label: 'Fornadas contínuas',
    desc: 'Pão francês crocante e quentinho saindo ao longo de todo o dia.',
  },
  {
    stat: '100%',
    label: 'Receitas da casa',
    desc: 'Do pão na chapa aos sonhos clássicos de creme feitos diariamente.',
  },
];

export default function Home() {
  const featuredItems = MENU_ITEMS.slice(0, 3);

  const openFabio = () => {
    window.dispatchEvent(new CustomEvent('open-fabio-mascot'));
  };

  return (
    <>
      <section className="hero-section">
        <img
          src="./images/hero-bakery.jpg"
          alt="Balcão da Padaria Legè com pães artesanais recém-saídos do forno"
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
              Mais de um século tirando memórias <em>quentinhas</em> do forno.
            </h1>
            <p className="hero-subtitle">
              A mais antiga padaria de Atibaia une o ritual do pão fresco da madrugada, a confeitaria clássica e a hospitalidade de quem recebe gerações à mesa.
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
                Chamar o Fábio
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
              <span className="eyebrow">Nossa História · Página do António</span>
              <h2 className="section-heading">
                Onde Atibaia acorda junto com o cheiro de pão assado.
              </h2>
              <p className="lead-text" style={{ marginBottom: 18 }}>
                Desde 1908, a tradição da Padaria Legè faz parte da paisagem afetiva de Atibaia. Do primeiro café no balcão do Centro aos encontros de fim de tarde na Alameda Lucas, cada detalhe preserva o tempo da fermentação e o cuidado artesanal.
              </p>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Mais do que uma padaria, somos um ponto de encontro entre avós que trazem suas lembranças e uma nova geração que descobre os sabores clássicos da cidade.
              </p>

              <div className="quote-box">
                <p>
                  “A receita continua a mesma: respeito ao tempo da massa, forno sempre aceso e sorriso pronto no balcão.”
                </p>
                <span>Fábio · Anfitrião da Padaria Legè</span>
              </div>

              <div style={{ marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/historia" className="btn btn-primary">
                  Conhecer a linha do tempo
                  <ArrowRight size={16} />
                </Link>
                <Link to="/unidades" className="btn btn-secondary">
                  Ver endereços
                </Link>
              </div>
            </div>

            <div className="editorial-image-frame">
              <img
                src="./images/menu-paes.jpg"
                alt="Cesta de pães franceses e artesanais da Padaria Legè"
              />
              <span className="editorial-caption-pill">
                Fornadas contínuas · Centro &amp; Vila Thais
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="container">
          <div className="section-head-row">
            <div>
              <span className="eyebrow">Clássicos do Balcão</span>
              <h2 className="section-heading" style={{ marginBottom: 6 }}>
                Sabores que contam a nossa história
              </h2>
              <p className="lead-text">
                Passe o mouse ou toque em cada item para descobrir o segredo de preparo da casa.
              </p>
            </div>
            <Link to="/cardapio" className="btn btn-secondary">
              Ver cardápio completo
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="menu-grid">
            {featuredItems.map((item) => (
              <article className="menu-card" key={item.id}>
                <div className="menu-card-media">
                  <img src={item.image} alt={item.name} />
                  <span className="menu-card-tag">{item.tag}</span>
                  <span className="menu-card-hover-badge">{item.price}</span>
                </div>
                <div className="menu-card-body">
                  <span className="menu-card-category">{item.category}</span>
                  <h3 className="menu-card-title">{item.name}</h3>
                  <p className="menu-card-desc">{item.description}</p>
                  <div className="menu-card-secret">{item.secret}</div>
                </div>
              </article>
            ))}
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
              <span className="eyebrow">UGC &amp; Comunidade · Página da Karen</span>
              <h3 className="serif-title" style={{ fontSize: '1.85rem' }}>
                Crie conteúdo com a Legè
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
                Você cria vídeos autênticos de gastronomia, rotina ou lifestyle em Atibaia e região? Conheça nosso programa de criadores com Kit de Mídia, degustação e remuneração de R$ 300 a R$ 600.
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
