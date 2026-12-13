import React from 'react';
import { Link } from 'react-router-dom';
import { BAKERY_INFO } from '../data/bakeryData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-name" style={{ color: '#FBF8F3', marginBottom: 8 }}>
              Padaria Legè
            </div>
            <p style={{ color: 'rgba(251, 248, 243, 0.72)', fontSize: '0.92rem', maxWidth: '34ch', margin: '0 0 14px' }}>
              A mais antiga padaria de Atibaia. Mais de um século unindo fornadas frescas, confeitaria clássica e hospitalidade.
            </p>
            <span style={{ fontSize: '0.8rem', color: '#C69249', fontWeight: 600 }}>
              Atibaia · São Paulo · Desde {BAKERY_INFO.foundedYear}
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
          <span>© {new Date().getFullYear()} Padaria Legè · Atibaia/SP. Todos os direitos reservados.</span>
          <span>Piloto Acadêmico · António Costa, Karen &amp; Vitor</span>
        </div>
      </div>
    </footer>
  );
}
