import React from 'react';
import { Clock, ExternalLink, Gift, MapPin } from 'lucide-react';
import { BAKERY_INFO } from '../data/bakeryData';

export default function LocationsPage() {
  return (
    <>
      <section className="page-hero-band">
        <div className="container">
          <span className="eyebrow">Unidades &amp; Encomendas · Atibaia/SP</span>
          <h1 className="page-title">Duas casas para receber você todos os dias.</h1>
          <p className="lead-text">
            Seja para o pão quentinho logo cedo no Centro ou para um encontro sem pressa na Alameda Lucas Nogueira Garcez, a Padaria Legè espera por você.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="two-col-grid">
            {BAKERY_INFO.locations.map((loc) => (
              <article className="surface-card" key={loc.id}>
                <div className="icon-badge">
                  <MapPin size={22} />
                </div>
                <span className="eyebrow">{loc.cityState}</span>
                <h2 className="serif-title" style={{ fontSize: '1.75rem' }}>
                  {loc.name}
                </h2>
                <p style={{ fontSize: '1.04rem', fontWeight: 600, marginBottom: 8 }}>
                  {loc.address}
                </p>
                <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
                  {loc.highlight}
                </p>
                <p style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', color: 'var(--accent-terracotta)', fontWeight: 600, marginBottom: 24 }}>
                  <Clock size={16} />
                  {loc.hours}
                </p>
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Abrir rota no Google Maps
                  <ExternalLink size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="editorial-split">
            <div>
              <span className="eyebrow">
                <Gift size={14} />
                Encomendas &amp; Cestas Especiais
              </span>
              <h2 className="section-heading">
                Leve a mesa da Legè para o seu evento ou presente.
              </h2>
              <p className="lead-text">
                Montamos tábuas de pães artesanais, kits de café da manhã para empresas em Atibaia, cestas comemorativas e bolos sob encomenda preparados no dia da entrega.
              </p>
            </div>
            <div className="surface-card" style={{ backgroundColor: 'var(--bg-espresso-soft)', borderColor: 'rgba(251, 248, 243, 0.14)', color: 'var(--text-on-dark)' }}>
              <h3 className="serif-title" style={{ fontSize: '1.5rem' }}>
                Atendimento direto no balcão
              </h3>
              <p style={{ color: 'var(--text-on-dark-muted)', marginBottom: 16 }}>
                Visite qualquer uma das duas unidades com pelo menos 24h de antecedência para personalizar sua encomenda de pães, lanches ou confeitaria.
              </p>
              <span style={{ fontSize: '0.88rem', color: '#EBC384', fontWeight: 600 }}>
                Instagram oficial para novidades: {BAKERY_INFO.instagram}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
