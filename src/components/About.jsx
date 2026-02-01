function About({ onNavigate }) {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>À Propos</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Je suis un informaticien passionné par la création d'applications web et mobiles innovantes. 
              Avec une expertise en développement full stack, j'aide les entreprises à transformer leurs idées 
              en solutions technologiques performantes et scalables.
            </p>
            <p>
              Actuellement basé à Andraisoro, je suis stagiaire comme développeur React/Node.js/MongoDB 
              chez IBR Ambohimamory. Titulaire d'une licence en informatique et certifié internationalement 
              en développement logiciel.
            </p>
            <button onClick={() => onNavigate('experience')} className="btn-secondary">
              Voir mes expériences →
            </button>
          </div>
          <div className="about-stats">
            <div className="stat">
              <h3>4+</h3>
              <p>Années d'expérience</p>
            </div>
            <div className="stat">
              <h3>10+</h3>
              <p>Projets complétés</p>
            </div>
            <div className="stat">
              <h3>6+</h3>
              <p>Technologies maîtrisées</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

