function Languages() {
  const languages = [
    {
      name: "Malagasy",
      level: "Langue maternelle",
      flag: "🇲🇬",
      proficiency: 5
    },
    {
      name: "Français",
      level: "Niveau courant",
      flag: "🇫🇷",
      proficiency: 4
    },
    {
      name: "Anglais",
      level: "Niveau intermédiaire",
      flag: "EN",
      proficiency: 3
    }
  ]

  return (
    <section id="languages" className="languages">
      <div className="container">
        <h2>Langues</h2>
        <div className="languages-grid">
          {languages.map((lang, idx) => (
            <div key={idx} className="language-card">
              <span className="flag">{lang.flag}</span>
              <h3>{lang.name}</h3>
              <p>{lang.level}</p>
              <div className="language-bar">
                <div
                  className="language-progress"
                  style={{ width: `${(lang.proficiency / 5) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Languages
