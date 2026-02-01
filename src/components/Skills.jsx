function Skills({ onNavigate }) {
  const skillGroups = [
    {
      name: "Angular",
      level: 4,
      color: "#DD0031"
    },
    {
      name: "Spring Boot",
      level: 5,
      color: "#6DB33F"
    },
    {
      name: "Node.js",
      level: 5,
      color: "#339933"
    },
    {
      name: "Flutter",
      level: 4,
      color: "#02569B"
    },
    {
      name: "React",
      level: 5,
      color: "#61DAFB"
    },
    {
      name: "MongoDB",
      level: 5,
      color: "#13AA52"
    },
    {
      name: "PostgreSQL",
      level: 4,
      color: "#336791"
    },
    {
      name: "JavaScript",
      level: 5,
      color: "#F7DF1E"
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Compétences Techniques</h2>
        <div className="skills-grid">
          {skillGroups.map((skill, idx) => (
            <div key={idx} className="skill-card">
              <div className="skill-header">
                <h3>{skill.name}</h3>
              </div>
              <div className="skill-rating">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`star ${i < skill.level ? 'filled' : ''}`}
                    style={{ color: i < skill.level ? skill.color : '#ddd' }}
                  >
                    ★
                  </span>
                ))}
              </div>
              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{
                    width: `${(skill.level / 5) * 100}%`,
                    backgroundColor: skill.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="section-nav">
          <button onClick={() => onNavigate('contact')} className="btn-secondary">
            Me contacter →
          </button>
        </div>
      </div>
    </section>
  )
}

export default Skills

