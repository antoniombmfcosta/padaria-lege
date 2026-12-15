import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Menu, X } from 'lucide-react';
import { BAKERY_INFO } from '../data/bakeryData';

const NAV_ITEMS = [
  { to: '/', label: 'Início', end: true },
  { to: '/historia', label: 'História' },
  { to: '/cardapio', label: 'Cardápio' },
  { to: '/criadores', label: 'Criadores' },
  { to: '/unidades', label: 'Unidades' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="heritage-strip">
        <strong>{BAKERY_INFO.tagline}</strong> · Tradição desde {BAKERY_INFO.foundedYear} · Centro &amp; Alameda Lucas Nogueira Garcez
      </div>
      <header className="site-header">
        <div className="container navbar-inner">
          <Link to="/" className="brand-mark" onClick={() => setMobileOpen(false)}>
            <img
              src="./images/logo-padaria-lege.jpg"
              alt="Logo Padaria Legè"
              className="brand-logo-img"
            />
            <span className="brand-text-stack">
              <span className="brand-name" style={{ fontSize: '1.28rem' }}>Padaria Legè</span>
              <span className="brand-sub">Atibaia · Desde 1908</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/unidades" className="nav-cta-pill">
            <MapPin size={15} />
            Visitar em Atibaia
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={`mobile-drawer${mobileOpen ? ' open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </header>
    </>
  );
}
