import React, { useState } from 'react';
import { Award, BookOpen, Camera, CheckCircle2, Film, Package, Send, Sparkles } from 'lucide-react';

const MEDIA_KIT = [
  {
    icon: BookOpen,
    title: 'Guia Visual & Tom da Marca',
    text: 'Paleta editorial, logo oficial da Padaria Legè, fontes recomendadas e referências de enquadramento.',
  },
  {
    icon: Package,
    title: 'Voucher de Degustação na Loja',
    text: 'Seleção de pães artesanais, sanduíche na chapa, sonho de creme e café para compor as cenas.',
  },
  {
    icon: Film,
    title: 'Acesso Guiado às Fornadas',
    text: 'Horários combinados para captar o vapor do pão saindo do forno e os detalhes do balcão sem pressa.',
  },
  {
    icon: Sparkles,
    title: 'Selos Históricos “Desde 1908”',
    text: 'Figurinhas e elementos gráficos leves para valorizar o storytelling em Reels e TikTok.',
  },
];

const GUIDELINES = [
  'Formato vertical (9:16), resolução mínima 1080p, duração recomendada entre 30 e 60 segundos.',
  'Preferir luz natural das janelas ou iluminação quente do balcão — evitar flash direto.',
  'Captar sons reais e texturas: casca do pão estalando, queijo derretendo na chapa, café sendo servido.',
  'Contar uma história verdadeira: o ritual da manhã em Atibaia, memória afetiva ou dica de onde ir na cidade.',
];

const INITIAL_FORM = {
  name: '',
  contact: '',
  handle: '',
  city: 'Atibaia - SP',
  followers: 'Entre 2 mil e 10 mil',
  portfolioUrl: '',
  unit: 'Unidade Centro (Av. da Saudade)',
  idea: '',
};

export default function CreatorsPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero-band">
        <div className="container">
          <span className="eyebrow">Programa de Criadores · UGC · Piloto da Karen</span>
          <h1 className="page-title">Conte a história da Legè do seu jeito.</h1>
          <p className="lead-text">
            Convidamos criadores de conteúdo locais e apaixonados por gastronomia para produzir vídeos autênticos sobre a padaria mais antiga de Atibaia — com Kit de Mídia oficial, orientações criativas e cachê estimado entre R$ 300 e R$ 600.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ marginBottom: 34 }}>
            <span className="eyebrow">01 · O que você recebe</span>
            <h2 className="section-heading">Kit de Mídia Oficial para Criadores</h2>
          </div>

          <div className="four-col-grid">
            {MEDIA_KIT.map((item) => {
              const Icon = item.icon;
              return (
                <div className="surface-card" key={item.title} style={{ padding: 24 }}>
                  <div className="icon-badge">
                    <Icon size={20} />
                  </div>
                  <h3 className="serif-title" style={{ fontSize: '1.22rem', marginBottom: 8 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="container">
          <div className="two-col-grid">
            <div className="surface-card">
              <span className="eyebrow">02 · Orientações Criativas</span>
              <h2 className="section-heading" style={{ fontSize: '1.9rem' }}>
                Como produzir conteúdos que conectam
              </h2>
              <ul style={{ paddingLeft: 20, margin: '18px 0 0', display: 'flex', flexDirection: 'column', gap: 12, color: 'var(--text-muted)' }}>
                {GUIDELINES.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="surface-card" style={{ backgroundColor: 'var(--bg-espresso)', color: 'var(--text-on-dark)' }}>
              <span className="eyebrow">03 · Remuneração Estimada</span>
              <h2 className="section-heading" style={{ fontSize: '1.9rem', color: '#FFFFFF' }}>
                Investimento por produção: R$ 300 a R$ 600
              </h2>
              <p style={{ color: 'var(--text-on-dark-muted)', marginBottom: 20 }}>
                Os valores variam conforme o formato, número de entregas e direitos de uso nas redes da Padaria Legè:
              </p>

              <div style={{ display: 'grid', gap: 14 }}>
                <div style={{ padding: 16, borderRadius: 12, backgroundColor: 'rgba(251, 248, 243, 0.08)', border: '1px solid rgba(198, 146, 73, 0.32)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <strong>Combo Descoberta</strong>
                    <span style={{ color: '#EBC384', fontWeight: 700 }}>R$ 300</span>
                  </div>
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-on-dark-muted)' }}>
                    1 Reels/TikTok editado (30–45s) + 3 fotos em alta qualidade + degustação.
                  </span>
                </div>

                <div style={{ padding: 16, borderRadius: 12, backgroundColor: 'rgba(251, 248, 243, 0.08)', border: '1px solid rgba(198, 146, 73, 0.5)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <strong>Combo Experiência Completa</strong>
                    <span style={{ color: '#EBC384', fontWeight: 700 }}>R$ 600</span>
                  </div>
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-on-dark-muted)' }}>
                    2 vídeos verticais com storytelling + cobertura em Stories + material bruto sem texto.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="candidatura">
        <div className="container" style={{ maxWidth: 880 }}>
          <div style={{ textAlign: 'center', marginBottom: 34 }}>
            <span className="eyebrow">
              <Camera size={14} />
              04 · Questionário de Candidatura
            </span>
            <h2 className="section-heading">Inscreva seu perfil para a próxima seleção</h2>
            <p className="lead-text" style={{ margin: '0 auto' }}>
              Preencha seus dados abaixo. Nossa equipe analisa cada perfil com atenção e retorna pelo WhatsApp ou e-mail.
            </p>
          </div>

          <div className="surface-card">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '24px 12px' }}>
                <div className="icon-badge" style={{ width: 58, height: 58, margin: '0 auto 16px' }}>
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="serif-title" style={{ fontSize: '1.9rem' }}>
                  Candidatura registrada com sucesso!
                </h3>
                <p style={{ color: 'var(--text-muted)', maxWidth: '50ch', margin: '0 auto 24px' }}>
                  Obrigado, <strong>{formData.name || 'criador(a)'}</strong>! Recebemos os dados do perfil <strong>{formData.handle || '@criador'}</strong> para a <strong>{formData.unit}</strong>. Em breve enviaremos o Kit de Mídia e os próximos passos.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData(INITIAL_FORM);
                  }}
                >
                  Enviar outra candidatura
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="ugc-form-grid">
                <div className="form-field">
                  <label htmlFor="ugc-name">Nome completo *</label>
                  <input
                    id="ugc-name"
                    name="name"
                    required
                    placeholder="Ex.: Mariana Souza"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="ugc-contact">WhatsApp ou E-mail *</label>
                  <input
                    id="ugc-contact"
                    name="contact"
                    required
                    placeholder="(11) 99999-9999 ou voce@email.com"
                    value={formData.contact}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="ugc-handle">@ do Instagram ou TikTok *</label>
                  <input
                    id="ugc-handle"
                    name="handle"
                    required
                    placeholder="@seuperfil"
                    value={formData.handle}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="ugc-city">Cidade / Região *</label>
                  <input
                    id="ugc-city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="ugc-followers">Faixa de seguidores / alcance</label>
                  <select
                    id="ugc-followers"
                    name="followers"
                    value={formData.followers}
                    onChange={handleChange}
                  >
                    <option>Até 2 mil (Nano / Portfólio UGC)</option>
                    <option>Entre 2 mil e 10 mil</option>
                    <option>Entre 10 mil e 50 mil</option>
                    <option>Acima de 50 mil</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="ugc-unit">Unidade de preferência para gravar</label>
                  <select
                    id="ugc-unit"
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                  >
                    <option>Unidade Centro (Av. da Saudade)</option>
                    <option>Unidade Alameda (Lucas Nogueira Garcez)</option>
                    <option>Ambas as unidades</option>
                  </select>
                </div>

                <div className="form-field full">
                  <label htmlFor="ugc-portfolio">Link de um vídeo ou portfólio seu *</label>
                  <input
                    id="ugc-portfolio"
                    name="portfolioUrl"
                    type="url"
                    required
                    placeholder="https://instagram.com/reel/..."
                    value={formData.portfolioUrl}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field full">
                  <label htmlFor="ugc-idea">Qual história ou formato você gostaria de gravar na Legè? *</label>
                  <textarea
                    id="ugc-idea"
                    name="idea"
                    rows={4}
                    required
                    placeholder="Conte sua ideia de roteiro, produtos que quer mostrar e por que sua audiência vai amar..."
                    value={formData.idea}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field full" style={{ marginTop: 6 }}>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <Send size={16} />
                    Enviar candidatura para Criadores Legè
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="pilot-handoff-note">
            <Award size={16} style={{ verticalAlign: 'text-bottom', marginRight: 6, color: 'var(--accent-terracotta)' }} />
            <strong>Nota do Piloto · Espaço da Karen:</strong> Esta página já reúne os 4 pilares do programa de UGC (Kit de Mídia, Orientações, Valores de R$ 300 a R$ 600 e Questionário funcional). Você pode sugerir o nome definitivo da aba no menu (ex.: <em>Criadores</em>, <em>Comunidade</em> ou <em>Colab Legè</em>) e enviar no Word/Canva os textos finais para ajustarmos!
          </div>
        </div>
      </section>
    </>
  );
}
