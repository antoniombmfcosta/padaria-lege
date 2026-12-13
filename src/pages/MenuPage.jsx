import React, { useMemo, useState } from 'react';
import { MENU_ITEMS } from '../data/bakeryData';

const CATEGORIES = [
  'Todos',
  'Pães & Fornada',
  'Sanduíches & Chapa',
  'Confeitaria & Doces',
  'Cafeteria',
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [expandedId, setExpandedId] = useState(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Todos') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleCardClick = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <section className="page-hero-band">
        <div className="container">
          <span className="eyebrow">Cardápio Interativo · Piloto do Vitor</span>
          <h1 className="page-title">Do forno para o seu balcão favorito.</h1>
          <p className="lead-text">
            Explore nossas especialidades por categoria. No computador, passe o mouse sobre qualquer prato; no celular, toque no card para revelar o segredo de preparo.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-pills" role="tablist" aria-label="Categorias do cardápio">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill${selectedCategory === category ? ' active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {filteredItems.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <article
                  key={item.id}
                  className={`menu-card${isExpanded ? ' is-expanded' : ''}`}
                  onClick={() => handleCardClick(item.id)}
                >
                  <div className="menu-card-media">
                    <img src={item.image} alt={item.name} />
                    <span className="menu-card-tag">{item.tag}</span>
                    <span className="menu-card-hover-badge">{item.price}</span>
                  </div>
                  <div className="menu-card-body">
                    <span className="menu-card-category">{item.category}</span>
                    <div className="menu-card-top">
                      <h2 className="menu-card-title">{item.name}</h2>
                    </div>
                    <p className="menu-card-desc">{item.description}</p>
                    <div className="menu-card-secret">{item.secret}</div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="pilot-handoff-note">
            <strong>Nota do Piloto · Espaço do Vitor:</strong> Este cardápio já está configurado com filtros por categoria, efeito de zoom suave na foto, destaque da tag dourada e abertura de detalhes no <em>hover</em> (desktop) e no toque (celular). Basta enviar no Word ou Canva os nomes reais, descrições curtas, tags e fotos dos produtos que substituímos instantaneamente.
          </div>
        </div>
      </section>
    </>
  );
}
