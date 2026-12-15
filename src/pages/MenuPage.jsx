import React, { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/bakeryData';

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
          <span className="eyebrow">Cardápio · Padaria Legè</span>
          <h1 className="page-title">Do forno a lenha para o seu balcão favorito.</h1>
          <p className="lead-text">
            Navegue pelas 4 categorias da casa. Passe o mouse sobre qualquer produto — ou toque no celular — para revelar a descrição completa e o destaque da cozinha.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-pills" role="tablist" aria-label="Categorias do cardápio">
            {MENU_CATEGORIES.map((category) => {
              const count =
                category === 'Todos'
                  ? MENU_ITEMS.length
                  : MENU_ITEMS.filter((i) => i.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`filter-pill${selectedCategory === category ? ' active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(category);
                    setExpandedId(null);
                  }}
                >
                  {category} <span className="filter-pill-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="menu-grid">
            {filteredItems.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <article
                  key={item.id}
                  className={`menu-card menu-card-reveal${isExpanded ? ' is-expanded' : ''}`}
                  onClick={() => handleCardClick(item.id)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(item.id);
                    }
                  }}
                >
                  <div className="menu-card-media">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </div>

                  <div className="menu-card-body">
                    <span className="menu-card-category">{item.category}</span>
                    <h2 className="menu-card-title">{item.name}</h2>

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

          <div className="editorial-disclaimer">
            <strong>Recomendação editorial:</strong> Imagens produzidas em caráter ilustrativo para esta apresentação acadêmica. Na entrega oficial à Padaria Legè, recomendamos substituir pelas fotografias reais de cada produto e confirmar os valores vigentes no balcão.
          </div>
        </div>
      </section>
    </>
  );
}
