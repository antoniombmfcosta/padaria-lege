import React from 'react';
import { Link } from 'react-router-dom';
import { BAKERY_INFO } from '../data/bakeryData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              src="./images/logo-padaria-lege.jpg"
              alt="Logo Padaria Legè"
              className="footer-logo-img"
            />
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '34ch', margin: '0 0 12px' }}>
              A mais antiga padaria de Atibaia. Desde 1908, mantendo o forno a lenha aceso com raízes italianas, panificação artesanal e hospitalidade.
            </p>
            <span style={{ fontSize: '0.82rem', color: 'var(--accent-terracotta)', fontWeight: 700 }}>
              Atibaia · São Paulo · {BAKERY_INFO.instagram}
            </span>
          </div>

          <div>
            <h4 className="footer-heading">Unidade Centro</h4>
            <ul className="footer-list">
              <li>{BAKERY_INFO.locations[0].address}</li>
              <li>{BAKERY_INFO.locations[0].cityState}</li>
              <li>{BAKERY_INFO.hours}</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Unidade Alameda</h4>
            <ul className="footer-list">
              <li>{BAKERY_INFO.locations[1].address}</li>
              <li>{BAKERY_INFO.locations[1].cityState}</li>
              <li>{BAKERY_INFO.hours}</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Páginas</h4>
            <ul className="footer-list">
              <li><Link to="/">Início</Link></li>
              <li><Link to="/historia">Nossa História</Link></li>
              <li><Link to="/cardapio">Cardápio</Link></li>
              <li><Link to="/criadores">Criadores (UGC)</Link></li>
              <li><Link to="/unidades">Unidades &amp; Rotas</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Padaria Legè · Atibaia/SP. Tradição desde {BAKERY_INFO.foundedYear}.</span>
          <span>Projeto Acadêmico · António Costa, Karen &amp; Vitor</span>
        </div>
      </div>
    </footer>
  );
}
