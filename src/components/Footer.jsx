function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ANDRIANASOLO Mirado Herivalisoa</h3>
            <p>Informaticien & Développeur Backend</p>
          </div>
          <div className="footer-section">
            <h4>Liens rapides</h4>
            <ul>
              <li><a href="#about">À propos</a></li>
              <li><a href="#experience">Expériences</a></li>
              <li><a href="#skills">Compétences</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} ANDRIANASOLO Mirado Herivalisoa. Tous droits réservés.</p>
          <p>Conçu avec <span className="heart">❤</span> en React</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
