function Experience({ onNavigate }) {
  const experiences = [
    {
      id: 1,
      title: "Développeur React/JS/Next JS/MongoDB",
      company: "IBR, Ambohimanory",
      period: "2025 - 2026",
      desc: [
        "Conception et implémentation de solutions logicielles",
        "Participation à la planification et à la coordination des projets de développement"
      ],
      icon: "⚛️"
    },
    {
      id: 2,
      title: "Développeur Angular/Spring Boot/PostgreSQL",
      company: "Freelance",
      period: "2024 - 2025",
      desc: [
        "Développement et maintenance d'applications",
        "Collaboration avec clients",
        "Participation à la planification et à la coordination des projets"
      ],
      icon: "🅰️"
    },
    {
      id: 3,
      title: "Développeur Flutter",
      company: "IBR, Ambohimanory",
      period: "2023 - 2024",
      desc: [
        "Conception et implémentation de solutions logicielles",
        "Participation à la planification et à la coordination des projets de développement"
      ],
      icon: "📱"
    },
    {
      id: 4,
      title: "Stagiaire Angular/Symfony/MYSQL",
      company: "ESCA, Antaimena",
      period: "2022 - 2023",
      desc: [
        "Supervision et structuration de bases de données",
        "Assurer une gestion efficace de la base de données"
      ],
      icon: "🎓"
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>Expériences Professionnelles</h2>
        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-marker">
                <span className="marker-icon">{exp.icon}</span>
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>{exp.title}</h3>
                  <span className="period">{exp.period}</span>
                </div>
                <p className="company">{exp.company}</p>
                <ul className="desc-list">
                  {exp.desc.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="section-nav">
          <button onClick={() => onNavigate('skills')} className="btn-secondary">
            Voir mes compétences →
          </button>
        </div>
      </div>
    </section>
  )
}

export default Experience

