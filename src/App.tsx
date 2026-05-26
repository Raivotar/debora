import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Bed, Car, Square, Search, MessageCircle, ArrowRight, Building, Key, TrendingUp, Menu, X } from 'lucide-react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  const properties = [
    {
      id: 1,
      image: '/house1.png',
      title: 'Mansão Contemporânea',
      price: 'R$ 4.500.000',
      bedrooms: 4,
      parking: 4,
      area: 450
    },
    {
      id: 2,
      image: '/apt1.png',
      title: 'Apartamento Alto Padrão Centro',
      price: 'R$ 1.200.000',
      bedrooms: 3,
      parking: 2,
      area: 120
    },
    {
      id: 3,
      image: '/house2.png',
      title: 'Casa Condomínio Fechado',
      price: 'R$ 2.800.000',
      bedrooms: 3,
      parking: 3,
      area: 280
    }
  ];

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <img src="/logo.png" alt="Elleve Imobiliária" className="logo-img" />
          
          <nav className="nav-links">
            <a href="#comprar" className="nav-link">{t('header.buy')}</a>
            <a href="#alugar" className="nav-link">{t('header.rent')}</a>
            <a href="#sobre" className="nav-link">{t('header.about')}</a>
            <a href="#anunciar" className="nav-link">{t('header.advertise')}</a>
            <button className="btn-primary">
              <MessageCircle size={20} />
              {t('header.whatsapp')}
            </button>
          </nav>

          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="mobile-nav">
            <a href="#comprar" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>{t('header.buy')}</a>
            <a href="#alugar" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>{t('header.rent')}</a>
            <a href="#sobre" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>{t('header.about')}</a>
            <a href="#anunciar" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>{t('header.advertise')}</a>
            <button className="btn-primary mobile-nav-btn">
              <MessageCircle size={20} />
              {t('header.whatsapp')}
            </button>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <img src="/1.jpg" alt="Background" className="hero-bg" />
          <div className="hero-overlay"></div>
          
          <div className="hero-content">
            <h1 className="hero-title">{t('hero.title')}</h1>
            <p className="hero-subtitle">{t('hero.subtitle')}</p>
            
            <div className="search-bar">
              <input type="text" placeholder={t('hero.search.type')} className="search-input" />
              <input type="text" placeholder={t('hero.search.city')} className="search-input" />
              <button className="btn-primary" style={{ flexShrink: 0 }}>
                <Search size={20} />
                {t('hero.search.button')}
              </button>
            </div>
          </div>
        </section>

        {/* Curation Section */}
        <section className="section" id="comprar">
          <div className="container">
            <h2 className="section-title">{t('curation.title')}</h2>
            <p className="section-subtitle">{t('curation.subtitle')}</p>
            
            <div className="curation-grid">
              {properties.map(prop => (
                <div key={prop.id} className="property-card">
                  <div className="property-img-wrap">
                    <img src={prop.image} alt={prop.title} className="property-img" />
                  </div>
                  <div className="property-content">
                    <div className="property-price">{prop.price}</div>
                    <h3 className="property-title">{prop.title}</h3>
                    
                    <div className="property-meta">
                      <div className="meta-item">
                        <Bed size={16} /> {prop.bedrooms} {t('curation.bedrooms')}
                      </div>
                      <div className="meta-item">
                        <Car size={16} /> {prop.parking} {t('curation.parking')}
                      </div>
                      <div className="meta-item">
                        <Square size={16} /> {prop.area}{t('curation.area')}
                      </div>
                    </div>
                    
                    <div className="property-actions">
                      <button className="btn-outline" style={{ border: 'none', padding: 0 }}>
                        {t('curation.details_btn')} <ArrowRight size={16} />
                      </button>
                      <button className="btn-whatsapp-icon" title={t('curation.whatsapp_btn')}>
                        <MessageCircle size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section about-section" id="sobre">
          <div className="container about-grid">
            <div className="about-img-wrap">
              <img src="/2.jpg" alt="Debora Broker" className="about-img" />
            </div>
            <div className="about-content">
              <h2 style={{ marginBottom: '0.5rem' }}>{t('about.title')}</h2>
              <h3 style={{ color: 'var(--color-secondary)', marginBottom: '1.5rem', fontWeight: 500 }}>{t('about.subtitle')}</h3>
              <p style={{ marginBottom: '1rem' }}>{t('about.p1')}</p>
              <p style={{ marginBottom: '1rem' }}>{t('about.p2')}</p>
              <p style={{ marginBottom: '2rem' }}>{t('about.p3')}</p>
              
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button className="btn-primary">
                  {t('about.consulting')}
                </button>
                <a href="#" className="btn-outline">
                  {t('about.instagram')}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="section">
          <div className="container">
            <h2 className="section-title">{t('services.title')}</h2>
            <div className="services-grid" style={{ marginTop: '3rem' }}>
              
              <div className="service-card">
                <div className="service-icon">
                  <Building size={32} />
                </div>
                <h3 className="service-title">{t('services.card1.title')}</h3>
                <p style={{ color: 'var(--color-text-light)' }}>{t('services.card1.desc')}</p>
              </div>

              <div className="service-card">
                <div className="service-icon">
                  <Key size={32} />
                </div>
                <h3 className="service-title">{t('services.card2.title')}</h3>
                <p style={{ color: 'var(--color-text-light)' }}>{t('services.card2.desc')}</p>
              </div>

              <div className="service-card">
                <div className="service-icon">
                  <TrendingUp size={32} />
                </div>
                <h3 className="service-title">{t('services.card3.title')}</h3>
                <p style={{ color: 'var(--color-text-light)' }}>{t('services.card3.desc')}</p>
              </div>

            </div>
          </div>
        </section>

        {/* Capture Section */}
        <section className="capture-section" id="anunciar">
          <div className="container">
            <h2 className="section-title">{t('capture.title')}</h2>
            <p className="section-subtitle">{t('capture.subtitle')}</p>
            <button className="btn-primary" style={{ backgroundColor: 'var(--color-white)', color: 'var(--color-primary)' }}>
              {t('capture.button')}
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <img src="/logo.png" alt="Elleve Logo" style={{ height: '80px', maxWidth: '250px', objectFit: 'contain', marginBottom: '1.5rem', borderRadius: '8px' }} />
              <p>{t('about.p3')}</p>
            </div>
            <div className="footer-col">
              <h3>{t('footer.links')}</h3>
              <ul className="footer-links">
                <li><a href="#comprar">{t('header.buy')}</a></li>
                <li><a href="#alugar">{t('header.rent')}</a></li>
                <li><a href="#sobre">{t('header.about')}</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>{t('footer.contact')}</h3>
              <ul className="footer-links">
                <li>WhatsApp: (19) 99828-5888</li>
                <li>Mogi Guaçu, SP</li>
                <li>{t('footer.creci')}</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            {t('footer.rights')}
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
