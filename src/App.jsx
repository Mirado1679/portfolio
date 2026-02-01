import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Languages from './components/Languages'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [animate, setAnimate] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(false), 300)
    return () => clearTimeout(timer)
  }, [currentPage])

  const handleNavClick = (page) => {
    setCurrentPage(page)
    setMenuOpen(false)
  }

  const pages = {
    home: <Header onNavigate={setCurrentPage} />,
    about: <About onNavigate={setCurrentPage} />,
    experience: <Experience onNavigate={setCurrentPage} />,
    skills: <Skills onNavigate={setCurrentPage} />,
    education: <Education onNavigate={setCurrentPage} />,
    languages: <Languages onNavigate={setCurrentPage} />,
    contact: <Contact onNavigate={setCurrentPage} />
  }

  return (
    <div className="app">
      <nav className="navbar-main">
        <div className="logo-main" onClick={() => handleNavClick('home')} role="button" aria-label="Accueil">
          <img src="/valisoa.png" alt="MA" className="logo-img" />
        </div>
        <button 
          className={`hamburger-menu ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-main ${menuOpen ? 'active' : ''}`}>
          <li onClick={() => handleNavClick('home')}>Accueil</li>
          <li onClick={() => handleNavClick('about')}>À propos</li>
          <li onClick={() => handleNavClick('experience')}>Expériences</li>
          <li onClick={() => handleNavClick('skills')}>Compétences</li>
          <li onClick={() => handleNavClick('education')}>Formations</li>
          <li onClick={() => handleNavClick('languages')}>Langues</li>
          <li onClick={() => handleNavClick('contact')}>Contact</li>
        </ul>
      </nav>
      <main className={`page-container ${animate ? 'fade-out' : 'fade-in'}`}>
        {pages[currentPage]}
      </main>
      {currentPage !== 'home' && <Footer />}
    </div>
  )
}

export default App
