function Contact({ onNavigate }) {
  const contactInfo = [
    {
      type: "Téléphone",
      value: "034 63 316 21",
      icon: "📱"
    },
    {
      type: "Email",
      value: "andrianasmirado@gmail.com",
      icon: "📧"
    },
    {
      type: "Adresse",
      value: "Lot II F 14 M Bis Andraisoro, Antananarivo, Madagascar",
      icon: "📍"
    }
  ]

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Me Contacter</h2>
        <div className="contact-content">
          <div className="contact-info-grid">
            {contactInfo.map((info, idx) => (
              <div key={idx} className="contact-info-card">
                <span className="contact-icon">{info.icon}</span>
                <h3>{info.type}</h3>
                <p>{info.value}</p>
              </div>
            ))}
          </div>
          <div className="contact-message">
            <p>Vous avez un projet passionnant en tête ? Parlons-en !</p>
            <p>Je suis toujours ouvert à de nouvelles opportunités et à collaborer sur des projets innovants.</p>
            <button onClick={() => onNavigate('home')} className="btn-back">
              ← Retour à l'accueil
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

