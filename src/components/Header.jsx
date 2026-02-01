function Header({ onNavigate }) {
  return (
    <header className="header">
      <div className="hero">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <div className="site-logo" onClick={() => onNavigate('home')} role="button" aria-label="Accueil">
          {/* <img src="/Mirado.png" alt="Logo Mirado" className="logo-img" /> */}
        </div>

        <div className="hero-wrapper">
          <div className="hero-content">
            <div className="hero-glow"></div>
            <h1 className="hero-title">ANDRIANASOLO Mirado Herivalisoa</h1>
            <p className="subtitle">Informaticien - Développeur Backend</p>
            <p className="hero-desc">
              Spécialisé en React, Angular, Spring Boot et Flutter
            </p>
            <button onClick={() => onNavigate('about')} className="cta-button">
              Découvrir mon profil
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
