function Education() {
  const educations = [
    {
      id: 1,
      title: "Certificat International",
      issuer: "HackerRank",
      subjects: "Java, Node.js, Software Engineer, JavaScript, SQL",
      year: "2024-2025",
      icon: "🏆"
    },
    {
      id: 2,
      title: "Licence en Informatique",
      issuer: "EMIT Fianarantsoa",
      subjects: "Génie logiciel, Développement web et mobile",
      year: "2023-2024",
      icon: "📚"
    }
  ]

  return (
    <section id="education" className="education">
      <div className="container">
        <h2>Formations & Certifications</h2>
        <div className="education-grid">
          {educations.map((edu) => (
            <div key={edu.id} className="education-card">
              <div className="edu-icon">{edu.icon}</div>
              <h3>{edu.title}</h3>
              <p className="edu-issuer">{edu.issuer}</p>
              <p className="edu-subjects">{edu.subjects}</p>
              <span className="edu-year">{edu.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
