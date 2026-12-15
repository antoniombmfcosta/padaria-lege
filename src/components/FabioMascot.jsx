import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';

const TOPICS = [
  {
    id: 'historia',
    label: '🥖 Nossa história desde 1908',
    reply:
      'A Legè nasceu das mãos de Basílio Pedro Legè, imigrante italiano que acendeu nosso forno a lenha em Atibaia em 1908! Cada fornada preserva o tempo certo da massa e mais de um século de tradição.',
    ctaLabel: 'Ler história completa',
    route: '/historia',
  },
  {
    id: 'provar',
    label: '🥪 O que provar hoje?',
    reply:
      'Hoje recomendo a Baguete Francesa de Fermentação Natural, nosso Toast no Pão Italiano, a Panqueca nº 6 (Festival de Sobremesas!) ou o Cannoli de Creme e Doce de Leite.',
    ctaLabel: 'Explorar os 17 itens do Cardápio',
    route: '/cardapio',
  },
  {
    id: 'unidades',
    label: '📍 Onde ficam as unidades?',
    reply:
      'Esperamos você em dois endereços em Atibaia: na Loja 1 (Av. da Saudade, 163 – Centro) e na Loja 2 (Al. Prof. Lucas Nogueira Garcez, 1677 – Vila Thais), todos os dias das 6h às 21h30.',
    ctaLabel: 'Ver endereços e mapas',
    route: '/unidades',
  },
  {
    id: 'ugc',
    label: '🎬 Quero criar conteúdo (UGC)',
    reply:
      'Adoramos receber criadores locais! Temos um programa de UGC com Kit de Mídia oficial, degustação na loja e remuneração estimada entre R$ 300 e R$ 600.',
    ctaLabel: 'Ir para página de Criadores',
    route: '/criadores',
  },
];

export default function FabioMascot() {
  const [isOpen, setIsOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [activeTopic, setActiveTopic] = useState(null);
  const closeTimerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOpenEvent = () => {
      setIsOpen(true);
      setPinned(true);
    };
    window.addEventListener('open-fabio-mascot', handleOpenEvent);
    return () => {
      window.removeEventListener('open-fabio-mascot', handleOpenEvent);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (pinned) return;
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 280);
  };

  const handleToggleTap = () => {
    if (isOpen) {
      setIsOpen(false);
      setPinned(false);
    } else {
      setIsOpen(true);
      setPinned(true);
    }
  };

  const handleClose = (e) => {
    e.stopPropagation();
    setIsOpen(false);
    setPinned(false);
  };

  const currentTopic = TOPICS.find((t) => t.id === activeTopic);

  return (
    <div
      className="fabio-widget-root"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isOpen && (
        <div className="fabio-panel" role="dialog" aria-label="Anfitrião Fábio da Padaria Legè">
          <div className="fabio-panel-header">
            <img
              src="./images/fabio-mascot.jpg"
              alt="Ilustração do Fábio, anfitrião da Padaria Legè"
              className="fabio-portrait-lg"
            />
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.08rem', lineHeight: 1.2 }}>
                Fábio · Legè
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--accent-terracotta)', fontWeight: 600 }}>
                Anfitrião da casa · Atibaia
              </div>
            </div>
            <button
              type="button"
              className="fabio-close-btn"
              onClick={handleClose}
              aria-label="Minimizar conversa com Fábio"
            >
              <X size={16} />
            </button>
          </div>

          <div className="fabio-panel-body">
            <div className="fabio-speech-bubble">
              {currentTopic ? (
                <>
                  <p style={{ margin: '0 0 12px' }}>{currentTopic.reply}</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: '9px 16px', fontSize: '0.82rem', width: '100%' }}
                    onClick={() => {
                      navigate(currentTopic.route);
                      setIsOpen(false);
                      setPinned(false);
                    }}
                  >
                    {currentTopic.ctaLabel}
                    <ArrowRight size={14} />
                  </button>
                </>
              ) : (
                <>
                  Olá! Eu sou o <strong>Fábio</strong>. Seja bem-vindo à padaria mais antiga de Atibaia. Como posso te guiar hoje?
                </>
              )}
            </div>

            <div className="fabio-options">
              {TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  className={`fabio-option-btn${activeTopic === topic.id ? ' selected' : ''}`}
                  onClick={() => {
                    setPinned(true);
                    setActiveTopic(topic.id);
                  }}
                >
                  <span>{topic.label}</span>
                  <ArrowRight size={14} color="var(--accent-terracotta)" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        className="fabio-trigger"
        onClick={handleToggleTap}
        aria-expanded={isOpen}
        aria-label="Conversar com o Fábio, anfitrião da Padaria Legè"
      >
        <img
          src="./images/fabio-mascot.jpg"
          alt="Fábio"
          className="fabio-avatar-sm"
        />
        <span className="fabio-trigger-label">
          <strong>Fale com o Fábio</strong>
          <span>Passe o mouse ou toque</span>
        </span>
      </button>
    </div>
  );
}
